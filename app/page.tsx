import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" className="flex min-h-screen items-center justify-center">
          <h1 className="font-heading text-5xl font-bold">Anumeha Jain</h1>
        </section>
        <section id="work" className="min-h-[50vh] py-24" />
        <section id="about" className="min-h-[50vh] py-24" />
        <section id="interests" className="min-h-[50vh] py-24" />
        <section id="contact" className="min-h-[50vh] py-24" />
      </main>
      <Footer />
    </>
  );
}
