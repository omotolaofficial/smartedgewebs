import { Portfolio } from '../components/Portfolio';
import { Contact } from '../components/Contact';

export function PortfolioPage() {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Projects</h1>
          <p className="text-xl text-muted-foreground">
            Take a look at some of our recent work and how we help businesses build a stronger online presence.
          </p>
        </div>
      </div>
      <Portfolio />
      <Contact />
    </div>
  );
}
