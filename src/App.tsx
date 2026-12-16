import { useEffect } from "react";
import { useRoute } from "./router";
import { isCountry } from "./data";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { ToastProvider } from "./toast";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { TourDetailPage } from "./pages/TourDetailPage";
import { BlogIndexPage, BlogPostPage } from "./pages/BlogPages";
import { DestinationPage } from "./pages/DestinationPage";
import { QuizPage } from "./pages/QuizPage";
import { SearchPage } from "./pages/SearchPage";
import { AboutPage, LegalPage, NotFound } from "./pages/MiscPages";
import { AdminPage } from "./pages/AdminPage";

export default function App() {
  const route = useRoute();
  const [a, b] = route.segments;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [route.path]);

  let page;
  if (!a) page = <HomePage />;
  else if (a === "tour" && b) page = <TourDetailPage slug={b} params={route.params} />;
  else if (a === "blog" && b) page = <BlogPostPage slug={b} />;
  else if (a === "blog") page = <BlogIndexPage />;
  else if (a === "destinations" && b && isCountry(b)) page = <DestinationPage country={b} />;
  else if (a === "quiz") page = <QuizPage />;
  else if (a === "search") page = <SearchPage params={route.params} />;
  else if (a === "about") page = <AboutPage />;
  else if (a === "contact") page = <AboutPage contact />;
  else if (a === "privacy") page = <LegalPage section="privacy" />;
  else if (a === "disclosure") page = <LegalPage section="disclosure" />;
  else if (a === "admin") page = <AdminPage />;
  else page = <NotFound />;

  return (
    <ErrorBoundary>
      <ToastProvider>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{page}</main>
          <Footer />
        </div>
      </ToastProvider>
    </ErrorBoundary>
  );
}
