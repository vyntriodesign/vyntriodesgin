import { HeroSection } from '../components/sections/HeroSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { StatsSection } from '../components/sections/StatsSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { BloomVisionSection } from '../components/sections/BloomVisionSection';
import { FinalCTA } from '../components/FinalCTA';

interface HomePageProps {
  onOpenBooking?: () => void;
}

export default function HomePage({ onOpenBooking = () => {} }: HomePageProps) {
  return (
    <main className="bg-[#000000]">
      <HeroSection onOpenBooking={onOpenBooking} />
      <SelectedWorkSection />
      <TestimonialsSection />
      <StatsSection />
      <ServicesSection onOpenBooking={onOpenBooking} />
      <BloomVisionSection />
      <FinalCTA onOpenBooking={onOpenBooking} />
    </main>
  );
}
