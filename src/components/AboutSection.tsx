import { motion } from 'motion/react';
import ceoImage from '../assets/CEO.jpeg';

export function AboutSection() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Image Column */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <img 
                src={ceoImage} 
                alt="Omotola Abiodun - Founder of SmartEdge Web Solutions" 
                className="w-full max-w-xs mx-auto lg:max-w-sm rounded-xl shadow-lg border border-border/30 object-cover object-top aspect-[3/4]"
                loading="lazy"
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 to-transparent pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 text-center lg:text-left"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              About SmartEdge Web Solutions
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I'm Omotola Abiodun, a web designer and frontend developer focused on helping businesses and individuals build clean, modern websites that are both functional and visually appealing.
              </p>
              <p>
                At SmartEdge Web Solutions, I work with a team of experienced creatives and developers, including graphic designers, UI specialists, and branding designers, to deliver thoughtful and well-crafted digital solutions.
              </p>
              <p>
                We started SmartEdge Web Solutions with a simple idea: to build websites that are clear, modern, and easy to use, while helping people establish a strong online presence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}