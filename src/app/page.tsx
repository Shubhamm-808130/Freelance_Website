import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStackSphere from "@/components/TechStackSphere";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import ClientProjects from "@/components/ClientProjects";
import ClientReviews from "@/components/ClientReviews";
import Process from "@/components/Process";
import Team from "@/components/Team";
import WhyUs from "@/components/WhyUs";
import AuditBanner from "@/components/AuditBanner";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TechStackSphere />
        <Services />
        <Projects />
        <ClientProjects />
        <ClientReviews />
        <Process />
        <Team />
        <WhyUs />
        <AuditBanner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
