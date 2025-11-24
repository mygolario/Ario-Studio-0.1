import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutSection } from "./components/AboutSection";
import { ContactForm } from "./components/ContactForm";
import { FeaturedWork } from "./components/FeaturedWork";
import { Footer } from "./components/Footer";
import { Packages } from "./components/Packages";
import { ProcessTimeline } from "./components/ProcessTimeline";
import { Services } from "./components/Services";
import { WhyUs } from "./components/WhyUs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background-light text-slate-900 dark:bg-background-dark dark:text-white">
      <Header />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-32 pb-24 pt-32">
        <Hero />
        <section id="services" className="section-wrapper space-y-16">
          <Packages />
          <Services />
        </section>
        <WhyUs />
        <ProcessTimeline />
        <FeaturedWork />
        <AboutSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
