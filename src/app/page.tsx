import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { Benefits } from "@/components/home/Benefits";
import { Statistics } from "@/components/home/Statistics";
import { Testimonials } from "@/components/home/Testimonials";
import { MembershipCTA } from "@/components/home/MembershipCTA";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Benefits />
        <Statistics />
        <Testimonials />
        <MembershipCTA />
      </main>
      <Footer />
    </>
  );
}
