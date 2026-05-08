import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TestimonialSection from "@/components/TestimonialSection";
import OffplanProjects from "@/components/OffplanProjects";
import HappyClients from "@/components/HappyClients";
import ClientsMentions from "@/components/ClientsMentions";
import RoomInspiration from "@/components/RoomInspiration";
import HappyClientSection from "@/components/HappyClientSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main>
<Navbar />
<Hero />
<TestimonialSection />
<OffplanProjects />
<HappyClients />
<ClientsMentions />
<RoomInspiration />
<HappyClientSection />
<FAQSection />
<Footer />
    </main>
  );
}