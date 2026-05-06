import { CheckCircle2, Clock, Trophy, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const features = [
  {
    title: 'Expert Team',
    description: 'We are a skilled team focused on building fast, modern websites that help businesses and ministries grow online.',
    icon: Users,
  },
  {
    title: 'Fast Delivery',
    description: 'We deliver websites and designs on time, with quality work that helps you launch your project without delays.',
    icon: Clock,
  },
  {
    title: 'High-Quality Design',
    description: 'We build clean, modern websites that are designed to look great and help your business or ministry grow online.',
    icon: Trophy,
  },
  {
    title: 'We Work With You',
    description: 'We work closely with you from start to finish to create websites and designs that reflect your ideas and goals.',
    icon: CheckCircle2,
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">We build websites and designs that help your business grow not just look good.</h3>
            <p className="text-muted-foreground text-lg mb-8">
              At SmartEdge, we keep things simple and practical, creating solutions that help businesses and ministries attract the right people and grow online.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-primary/5 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2400&auto=format&fit=crop" 
              alt="Team working together" 
              className="rounded-3xl shadow-xl w-full h-auto object-cover aspect-square md:aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
