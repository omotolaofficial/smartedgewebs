import { Hero } from '../components/Hero';
import { AboutSection } from '../components/AboutSection';
import { Services } from '../components/Services';
import { Portfolio } from '../components/Portfolio';
import { Testimonials } from '../components/Testimonials';
import { Contact } from '../components/Contact';
import { WhyChooseUs } from '../components/WhyChooseUs';

export function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <Services />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <Contact />
    </>
  );
}
