import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button, buttonVariants } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const contactSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitError(null);
    try {
      const messageData = {
        ...data,
        timestamp: new Date().toISOString(),
        status: 'unread'
      };
      
      await addDoc(collection(db, 'messages'), messageData);
      reset();
    } catch (error) {
      console.error('Error submitting message:', error);
      setSubmitError('There was an error sending your message. Please try again later.');
    }
  };

  const whatsappNumber = "2348130574089";
  const whatsappMessage = "Hello SmartEdge! I'm interested in your services.";
  const whatsappUrl = `https://wa.me/2348130574089?text=${encodeURIComponent(whatsappMessage)}`;
  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Get In Touch</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Got a project idea or need a website for your business?</h3>
            <p className="text-muted-foreground text-lg mb-10 max-w-md">
              Send a message and we’ll help you turn it into a clear, working solution.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Email Us</h4>
                  <p className="text-muted-foreground">smartedgewebsolutions@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-muted-foreground">+234 8130 5740 89</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Location</h4>
                  <p className="text-muted-foreground">Abuja, FCT, Nigeria</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <a 
                href={whatsappUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#25D366] bg-white px-6 py-3 text-[#25D366] font-semibold transition-colors hover:bg-[#25D366]/10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-[#25D366]">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.472-.149-.672.15-.198.297-.767.967-.941 1.165-.173.198-.347.223-.644.075-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.447-.52.149-.173.198-.297.298-.496.099-.198.05-.372-.025-.521-.075-.148-.672-1.611-.921-2.207-.242-.579-.487-.5-.672-.51l-.573-.01c-.198 0-.52.074-.791.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.289.173-1.414-.074-.124-.272-.198-.57-.347zM12.004 2C6.48 2 2 6.48 2 12.004c0 2.082.67 4.022 1.817 5.635L2 22l4.48-1.176A9.943 9.943 0 0012.005 22C17.526 22 22 17.524 22 12.004S17.526 2 12.004 2zm0 18.251c-1.559 0-3.039-.452-4.3-1.229l-.307-.182-2.65.697.708-2.584-.2-.326A7.98 7.98 0 014.006 12.003c0-4.418 3.587-8.004 8.001-8.004 4.417 0 8.004 3.586 8.004 8.004s-3.587 8.004-8.003 8.004z" />
                </svg>
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <Card className="border-border/50 shadow-lg">
            <CardContent className="p-8">
              {isSubmitSuccessful ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                    <Mail className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. We'll get back to you shortly.
                  </p>
                  <Button onClick={() => reset()} variant="outline" className="mt-4">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
                  {submitError && (
                    <div className="p-4 bg-destructive/10 text-destructive rounded-lg text-sm">
                      {submitError}
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                      <Input id="firstName" placeholder="Omotola" {...register('firstName')} className={errors.firstName ? 'border-destructive' : ''} />
                      {errors.firstName && <p className="text-xs text-destructive">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                      <Input id="lastName" placeholder="Abiodun" {...register('lastName')} className={errors.lastName ? 'border-destructive' : ''} />
                      {errors.lastName && <p className="text-xs text-destructive">{errors.lastName.message}</p>}
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                    <Input id="email" type="email" placeholder="omotola@example.com" {...register('email')} className={errors.email ? 'border-destructive' : ''} />
                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="service" className="text-sm font-medium">Service Needed</label>
                    <select 
                      id="service" 
                      {...register('service')}
                      className={`flex h-10 w-full items-center justify-between rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.service ? 'border-destructive' : 'border-input'}`}
                    >
                      <option value="">Select a service</option>
                      <option value="Website Design">Website Design</option>
                      <option value="Graphic Design">Graphic Design</option>
                      <option value="Flyer/Print Design">Flyer/Print Design</option>
                      <option value="Other">Other</option>
                    </select>
                    {errors.service && <p className="text-xs text-destructive">{errors.service.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">Message</label>
                    <Textarea id="message" placeholder="Tell us about your project..." className={`min-h-[120px] ${errors.message ? 'border-destructive' : ''}`} {...register('message')} />
                    {errors.message && <p className="text-xs text-destructive">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" className="w-full h-12 text-base" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
