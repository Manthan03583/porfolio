import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Navbar from "@/components/Navbar";
import Work from "@/components/Work";

export default function Home(): React.JSX.Element {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main id="top">
        <Header />
        <About />
        <Work />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
