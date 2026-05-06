import { Monitor, PenTool, Layout, Smartphone, Search, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

const services = [
  {
    title: 'Website Design',
    description: 'We create fast, modern websites that build trust and help you attract the right customers online.',
    icon: Monitor,
  },
  {
    title: 'Graphic Design',
    description: 'We design clear, engaging graphics that help your brand stand out and connect with people on social media, flyers, and promotions.',
    icon: PenTool,
  },
  {
    title: 'Flyer & Print Design',
    description: 'We design clean, eye-catching flyers, brochures, and banners that help you promote events, ministries, or businesses and reach more people.',
    icon: Layout,
  },
  {
    title: 'Mobile Optimization',
    description: 'We make sure your website looks great and works smoothly on all mobile devices, giving users a better browsing experience anywhere they visit from.',
    icon: Smartphone,
  },
  {
    title: 'SEO Setup',
    description: 'We optimize your website to rank better on Google and help the right people find your business or ministry.',
    icon: Search,
  },
  {
    title: 'Fast Turnaround',
    description: 'We deliver websites and designs quickly, ensuring quality work that helps you launch and grow without delay.',
    icon: Zap,
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Websites and designs that help you grow online</h3>
          <p className="text-muted-foreground text-lg">
            We build fast, modern websites and graphics for small businesses, ministries, and non-profits to help them reach more people and grow online.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="border-border/50 bg-background hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
