import { Navbar } from "@/components/ui/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section id="work" className="min-h-[50vh] py-24" />
        <section id="about" className="min-h-[50vh] py-24" />
        <section id="interests" className="min-h-[50vh] py-24" />
        <section id="contact" className="min-h-[50vh] py-24" />
      </main>
      <Footer />
    </>
  );
}
