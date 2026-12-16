import { useEffect, useState } from "react";

export type BookingType = "tour" | "flight" | "hotel";

export interface Booking {
  id: string;
  type: BookingType;
  title: string;
  detail: string;
  date: string;
  qty: number;
  total: number;
  createdAt: string;
}

const KEY = "magik-bookings";
const listeners = new Set<() => void>();

function read(): Booking[] {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    return [];
  }
}

function write(list: Booking[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable */
  }
  listeners.forEach((l) => l());
}

export function addBooking(b: Omit<Booking, "id" | "createdAt">): Booking {
  const booking: Booking = {
    ...b,
    id: `MGT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
    createdAt: new Date().toISOString(),
  };
  write([booking, ...read()]);
  return booking;
}

export function removeBooking(id: string) {
  write(read().filter((b) => b.id !== id));
}

export function useBookings(): Booking[] {
  const [list, setList] = useState<Booking[]>(read);
  useEffect(() => {
    const update = () => setList(read());
    listeners.add(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return list;
}

export function openBookings() {
  window.dispatchEvent(new CustomEvent("open-bookings"));
}
