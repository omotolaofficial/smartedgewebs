import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import pastorImage from "../assets/pastor.jpg"; // Local image for testimonial  
import adeboyeImage from "../assets/adeboyet.jpg"; // Local image for testimonial



const testimonials = [
  {
    quote: "Our church website now looks clean and easy to use. Members can find information quickly, and it has made communication much smoother.",
    author: "Pastor Kunle Kunbi.",
    role: "RCCG Wisdom of God",
    image: pastorImage // Local image for pastor
  },
  {
    quote: "The website SmartEdge built for my logistics business is simple, fast, and easy for my customers to use. It made it easier for people to reach me and understand my services.",
    author: "Mr Adeboye Tope",
    role: "Owner, Sunglow Logistics Company",
    image: adeboyeImage // Local image for business owner"
  },
  {
    quote: "The flyers and event materials for our annual conference looked really good and matched exactly what we wanted. Everything was delivered on time and made the event feel more organized.",
    author: "Marcus T.",
    role: "Event Director",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Testimonials</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">What our clients say</h3>
          <p className="text-muted-foreground text-lg">
            We can talk about what we do, but our clients explain it better.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-background border-border/50">
              <CardContent className="p-8">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.author} 
                    className="w-12 h-12 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
