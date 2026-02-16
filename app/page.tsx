import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";

// Dynamic imports per componenti below-the-fold (code splitting)
const Gallery = dynamic(() => import("@/components/Gallery"), {
  loading: () => (
    <section className="bg-cream-dark py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-2 h-4 w-32 animate-pulse rounded bg-brown/10" />
          <div className="mx-auto h-10 w-64 animate-pulse rounded bg-brown/10" />
        </div>
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="mb-4 aspect-[4/3] animate-pulse rounded-xl bg-brown/10" />
          ))}
        </div>
      </div>
    </section>
  ),
});

const BookingForm = dynamic(() => import("@/components/BookingForm"), {
  loading: () => (
    <section className="bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <div className="mx-auto mb-2 h-4 w-40 animate-pulse rounded bg-brown/10" />
          <div className="mx-auto h-10 w-72 animate-pulse rounded bg-brown/10" />
        </div>
        <div className="space-y-6 rounded-2xl bg-white p-10 shadow-card">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-12 animate-pulse rounded-lg bg-brown/5" />
          ))}
          <div className="h-14 animate-pulse rounded-full bg-brown/10" />
        </div>
      </div>
    </section>
  ),
});

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Amenities />
        <Location />
        <Reviews />
        <BookingForm />
      </main>
      <Footer />
    </>
  );
}
