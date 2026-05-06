import { Services } from '../components/Services';
import { Contact } from '../components/Contact';

export function ServicesPage() {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive digital solutions tailored to your unique needs.
          </p>
        </div>
      </div>
      <Services />
      <Contact />
    </div>
  );
}
