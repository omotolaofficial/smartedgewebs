import { WhyChooseUs } from '../components/WhyChooseUs';
import { Testimonials } from '../components/Testimonials';

export function AboutPage() {
  return (
    <div className="pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About SmartEdge</h1>
          <p className="text-xl text-muted-foreground">
            We build clean, modern websites for clients who want a strong and professional online presence
          </p>
        </div>
      </div>
      <WhyChooseUs />
      <Testimonials />
    </div>
  );
}
