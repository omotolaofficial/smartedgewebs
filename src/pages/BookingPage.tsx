import { BookingForm } from '../components/BookingForm';

export function BookingPage() {
  return (
    <div className="pt-24 pb-20 bg-muted/10 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Start Your Project</h1>
          <p className="text-xl text-muted-foreground">
            Fill out the form below to help us understand your needs. We'll review your request and get back to you with a custom proposal.
          </p>
        </div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <BookingForm />
      </div>
    </div>
  );
}
