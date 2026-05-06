import { useState, useEffect } from 'react';
import { ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import pastorImage from "../assets/edit-flyer.jpeg"; // Local image for fallback project
import wisdomimage from "../assets/wisdomimage.png"; // Local image for fallback project
import sunglowimage from "../assets/sunglowpage.png"; // Local image for fallback project
import kikeimage from "../assets/kike-original.png";


interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  timestamp: string;
}

const fallbackProjects: PortfolioProject[] = [
  {
    id: 'fallback-1',
    title: 'RCCG Wisdom of God Website',
    category: 'Website Design',
    description: 'A modern, responsive website designed to help the ministry reach more people online and make it easy for members and visitors to access important information and updates.',
    imageUrl: wisdomimage,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'fallback-2',
    title: 'Sunglow Logistics',
    category: 'UI/UX Design',
    description: 'A user-focused interface and dashboard design created to improve how logistics operations are managed and understood.',
    imageUrl: sunglowimage,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'fallback-3',
    title: 'Local Cafe Branding',
    category: 'Graphic Design',
    description: 'A full brand identity created for a local café, including logo, menu design, and social media visuals to create a consistent and attractive brand presence.',
    imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2400&auto=format&fit=crop',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'fallback-4',
    title: 'Tech Startup Landing',
    category: 'Website Design',
    description: 'A modern landing page designed to help a tech startup improve visibility on Google and attract more users.',
    imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2400&auto=format&fit=crop',
    timestamp: new Date().toISOString(),
  },
  {
    id: 'fallback-5',
    title: 'RCCG Living Spring Pittsburgh',
    category: 'Print Design',
    description: 'Flyers, banners, and print materials created to effectively promote church events and engage members and visitors.',
    imageUrl: pastorImage,
    timestamp: new Date().toISOString(),
  },
  {
    id: 'fallback-6',
    title: 'Kike’s Kitchen',
    category: 'Website Design',
    description: 'A modern food ordering website designed for showcasing meals, allowing customers to place orders, and schedule food delivery seamlessly.',
    imageUrl: kikeimage,
    timestamp: new Date().toISOString(),
  },
];

const categories = ['All', 'Website Design', 'Graphic Design', 'UI/UX Design', 'Branding', 'Print Design'];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const q = query(collection(db, 'portfolio'), orderBy('timestamp', 'desc'));
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioProject));
        setProjects(data);
      } catch (error) {
        console.error("Error fetching portfolio:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const displayProjects = projects.length > 0 ? projects : fallbackProjects;

  const filteredProjects = displayProjects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-primary font-semibold tracking-wide uppercase text-sm mb-3">Projects</h2>
            <h3 className="text-3xl md:text-4xl font-bold">Recent projects we’ve worked on</h3>
          </div>
          <p className="text-muted-foreground max-w-md">
            Take a look at our recent work in web design, branding, and print design for businesses and ministries.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : (
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group overflow-hidden border-border/50 bg-background cursor-pointer h-full flex flex-col">
                    <div className="relative h-64 overflow-hidden">
                      <img 
                        src={project.imageUrl} 
                        alt={project.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <ExternalLink className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6 flex-grow flex flex-col">
                      <div className="text-sm text-primary font-medium mb-2">{project.category}</div>
                      <h4 className="text-xl font-bold mb-2">{project.title}</h4>
                      <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-grow">{project.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
