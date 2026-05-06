import { Contact } from '../components/Contact';

export function ContactPage() {
  return (
    <div className="pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            Have a project in mind? Let’s talk and see how we can help.
          </p>
        </div>
      </div>
      <Contact />
    </div>
  );
}
