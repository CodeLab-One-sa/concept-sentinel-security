import Nav from "@/components/nav";
import Hero from "@/components/hero";
import Dispatch from "@/components/dispatch";
import Credentials from "@/components/credentials";
import Services from "@/components/services";
import Coverage from "@/components/coverage";
import Process from "@/components/process";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import Contact from "@/components/contact";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Dispatch />
        <Credentials />
        <Services />
        <Coverage />
        <Process />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
