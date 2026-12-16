import { useEffect, useState } from "react";
import { addBooking, openBookings, type Booking, type BookingType } from "../bookings";
import { useToast } from "../toast";
import { Button, Modal } from "../ui";
import { cn } from "../utils/cn";
import { IconCalendar, IconCheck, IconCircleCheck, IconUsers } from "../icons";

export interface Bookable {
  type: BookingType;
  title: string;
  detail: string;
  price: number;
  unit: string;
  qtyLabel: string;
  qtyMin: number;
  qtyMax: number;
  image?: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  item: Bookable | null;
  defaultDate?: string;
  defaultQty?: number;
}

const today = new Date().toISOString().slice(0, 10);
const inputCls = "h-11 w-full rounded-lg border border-line bg-white px-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";

export function BookingModal({ open, onClose, item, defaultDate = "", defaultQty = 2 }: Props) {
  const [date, setDate] = useState(defaultDate);
  const [qty, setQty] = useState(defaultQty);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState<Booking | null>(null);
  const push = useToast();

  useEffect(() => {
    if (!open) return;
    setDone(null);
    setError("");
    setDate(defaultDate);
    setQty(defaultQty);
  }, [open, defaultDate, defaultQty]);

  if (!item) return null;

  const total = item.price * qty;

  const confirm = () => {
    if (!date) {
      setError("Please choose a date.");
      return;
    }
    if (name.trim().length < 2) {
      setError("Please enter the lead traveller's name.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const booking = addBooking({ type: item.type, title: item.title, detail: item.detail, date, qty, total });
    setDone(booking);
    push("Booking confirmed — your voucher is on its way to your inbox.");
  };

  return (
    <Modal open={open} onClose={onClose} title={done ? "You're booked!" : "Confirm your booking"} width="max-w-lg">
      {done ? (
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-soft text-success">
            <IconCircleCheck size={34} />
          </div>
          <p className="mt-4 text-lg font-semibold">{done.title}</p>
          <p className="text-sm text-muted">
            Reference <span className="font-mono font-semibold text-ink">{done.id}</span>
          </p>
          <dl className="mt-5 divide-y divide-line rounded-xl border border-line text-sm">
            <div className="flex justify-between px-4 py-2.5">
              <dt className="text-muted">Date</dt>
              <dd className="font-medium">{done.date}</dd>
            </div>
            <div className="flex justify-between px-4 py-2.5">
              <dt className="text-muted">{item.qtyLabel}</dt>
              <dd className="font-medium">
                {done.qty} {item.unit}
              </dd>
            </div>
            <div className="flex justify-between px-4 py-2.5">
              <dt className="text-muted">Total paid</dt>
              <dd className="font-semibold text-brand">{done.total.toLocaleString("en-US", { style: "currency", currency: "USD" })}</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-muted">Free cancellation up to 24 hours before departure. Instant confirmation by email.</p>
          <div className="mt-5 flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                onClose();
                openBookings();
              }}
            >
              View my bookings
            </Button>
            <Button className="flex-1" onClick={onClose}>
              Done
            </Button>
          </div>
        </div>
      ) : (
        <div>
          <div className="flex gap-3 rounded-xl bg-surface p-3">
            {item.image && <img src={item.image} alt="" className="h-16 w-20 shrink-0 rounded-lg object-cover" />}
            <div className="min-w-0">
              <p className="font-semibold leading-snug">{item.title}</p>
              <p className="text-xs text-muted">{item.detail}</p>
              <p className="mt-1 text-sm">
                <span className="font-semibold text-brand">{item.price.toLocaleString("en-US", { style: "currency", currency: "USD" })}</span>
                <span className="text-muted"> / {item.unit}</span>
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
                <IconCalendar size={14} /> {item.type === "hotel" ? "Check-in" : "Travel date"}
              </span>
              <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className={cn(inputCls, !date && "text-muted")} />
            </label>
            <label className="block">
              <span className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-muted">
                <IconUsers size={14} /> {item.qtyLabel}
              </span>
              <select value={qty} onChange={(e) => setQty(Number(e.target.value))} className={inputCls}>
                {Array.from({ length: item.qtyMax - item.qtyMin + 1 }, (_, i) => item.qtyMin + i).map((n) => (
                  <option key={n} value={n}>
                    {n} {item.unit}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-muted">Lead traveller</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-muted">Email for vouchers</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
            </label>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-xl border border-line px-4 py-3">
            <span className="text-sm text-muted">
              {qty} × {item.price.toLocaleString("en-US", { style: "currency", currency: "USD" })}
            </span>
            <span className="text-lg font-bold tabular-nums">
              {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
              <span className="ml-1 text-xs font-normal text-muted">total</span>
            </span>
          </div>

          {error && <p className="mt-3 rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{error}</p>}

          <ul className="mt-3 space-y-1 text-xs text-muted">
            {["No booking fees", "Instant confirmation", "Free cancellation up to 24 hours"].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <IconCheck size={13} className="text-success" /> {t}
              </li>
            ))}
          </ul>

          <Button className="mt-4 w-full" size="lg" onClick={confirm}>
            Confirm & pay {total.toLocaleString("en-US", { style: "currency", currency: "USD" })}
          </Button>
          <p className="mt-2 text-center text-[11px] text-muted">
            Offered by our partner via Travelpayouts. You'll be redirected to the partner's secure checkout.
          </p>
        </div>
      )}
    </Modal>
  );
}
