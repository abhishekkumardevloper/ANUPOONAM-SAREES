import HeroSection from '../components/home/HeroSection';
import FeaturedCollections from '../components/home/FeaturedCollections';
import BestSellers from '../components/home/BestSellers';
import BrandStory from '../components/home/BrandStory';
import CraftsmanshipSection from '../components/home/CraftsmanshipSection';
import ShopByOccasion from '../components/home/ShopByOccasion';
import Testimonials from '../components/home/Testimonials';
import InstagramSection from '../components/home/InstagramSection';
import Newsletter from '../components/home/Newsletter';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturedCollections />
      <BestSellers />
      <BrandStory />
      <CraftsmanshipSection />
      <ShopByOccasion />
      <Testimonials />
      <InstagramSection />
      <Newsletter />
    </div>
  );
}
