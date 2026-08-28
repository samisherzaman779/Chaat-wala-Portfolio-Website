import Nav from "@/components/Nav";
import MobileNav from "@/components/MobileNav";
import Hero from "@/components/Hero";
import SignatureDish from "@/components/SignatureDish";
import Menu from "@/components/Menu";
import Builder from "@/components/Builder";
import Story from "@/components/Story";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import FinalCta from "@/components/FinalCta";
import Footer from "@/components/Footer";
import MobileBar from "@/components/MobileBar";
import ProductModal from "@/components/ProductModal";
import Lightbox from "@/components/Lightbox";
import ChatWidget from "@/components/ChatWidget";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Nav />
      <MobileNav />

      <main id="main">
        <Hero />
        <SignatureDish />
        <Menu />
        <Builder />
        <Story />
        <Gallery />
        <Reviews />
        <Location />
        <FinalCta />
      </main>

      <Footer />
      <MobileBar />

      <ProductModal />
      <Lightbox />
      <ChatWidget />
      <ScrollReveal />
    </>
  );
}
