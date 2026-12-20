import Slideshow from "@/app/components/Slideshow";
import FarmhouseCards from "@/app/components/FarmhouseCards";
import ClientReview from '@/app/components/ClientReview';
import Footer from "@/app/components/Footer";
import { WhyChooseUs, HomeFAQ } from "@/app/components/HomeInfo";

export default function GurgaonHome() {
  return (
    <div style={{ margin: 0, padding: 0 }}>
      <Slideshow />
      <div style={{ marginTop: '2rem', position: 'relative', zIndex: 2 }}>
        <div className="fh"><FarmhouseCards title="Our Properties" /></div>
        <WhyChooseUs />
        <ClientReview />
        <HomeFAQ />
        <Footer />
      </div>
    </div>
  );
}
