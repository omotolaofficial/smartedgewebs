import React, { useState, useEffect } from 'react';
import { collection, getDocs, doc, deleteDoc, addDoc, updateDoc, orderBy, query, writeBatch } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from '../../firebase';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Loader2, Trash2, Plus, X, Edit2, Image as ImageIcon, Download } from 'lucide-react';

interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
  timestamp: string;
}

export function Portfolio() {
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Website Design');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [currentImageUrl, setCurrentImageUrl] = useState('');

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

  useEffect(() => {
    fetchProjects();
  }, []);

  const loadDemoProjects = async () => {
    setIsLoading(true);
    try {
      const demoProjects = [
        {
          title: 'Wisdom of God Website',
          category: 'Website Design',
          description: 'A modern, responsive website built with React, Tailwind CSS, and a custom CMS.',
          imageUrl: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        },
        {
          title: 'Sunglow Logistics',
          category: 'UI/UX Design',
          description: 'Mobile application and admin dashboard design created in Figma.',
          imageUrl: 'https://images.unsplash.com/photo-1526506114642-54cb5e6cfae1?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        },
        {
          title: 'Local Cafe Branding',
          category: 'Graphic Design',
          description: 'Complete brand identity including logo design, menu layouts, and social media assets.',
          imageUrl: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        },
        {
          title: 'Tech Startup Landing',
          category: 'Website Design',
          description: 'High-converting landing page optimized for SEO and user acquisition.',
          imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        },
        {
          title: 'RCCG Pittsburgh',
          category: 'Print Design',
          description: 'Event flyers, banners, and promotional print materials.',
          imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        },
        {
          title: 'Boutique E-commerce',
          category: 'Website Design',
          description: 'Custom Shopify e-commerce store with integrated branding.',
          imageUrl: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?q=80&w=2400&auto=format&fit=crop',
          timestamp: new Date().toISOString(),
        }
      ];

      const batch = writeBatch(db);
      demoProjects.forEach((project) => {
        const docRef = doc(collection(db, 'portfolio'));
        batch.set(docRef, project);
      });
      
      await batch.commit();
      await fetchProjects();
    } catch (error) {
      console.error("Error loading demo projects:", error);
      alert("Failed to load demo projects.");
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory('Website Design');
    setImageFile(null);
    setCurrentImageUrl('');
    setIsModalOpen(false);
  };

  const handleEdit = (project: PortfolioProject) => {
    setEditingId(project.id);
    setTitle(project.title);
    setDescription(project.description);
    setCategory(project.category);
    setCurrentImageUrl(project.imageUrl);
    setImageFile(null);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteDoc(doc(db, 'portfolio', id));
        
        // Try to delete image from storage if it's a firebase storage URL
        if (imageUrl.includes('firebasestorage')) {
          try {
            const imageRef = ref(storage, imageUrl);
            await deleteObject(imageRef);
          } catch (imgError) {
            console.error("Error deleting image from storage:", imgError);
          }
        }
        
        setProjects(projects.filter(p => p.id !== id));
      } catch (error) {
        console.error("Error deleting project:", error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      let finalImageUrl = currentImageUrl;

      // Upload new image if selected
      if (imageFile) {
        const fileRef = ref(storage, `portfolio/${Date.now()}_${imageFile.name}`);
        const snapshot = await uploadBytes(fileRef, imageFile);
        finalImageUrl = await getDownloadURL(snapshot.ref);
      }

      if (!finalImageUrl) {
        alert("Please provide an image.");
        setIsSubmitting(false);
        return;
      }

      const projectData = {
        title,
        description,
        category,
        imageUrl: finalImageUrl,
        timestamp: editingId ? projects.find(p => p.id === editingId)?.timestamp || new Date().toISOString() : new Date().toISOString()
      };

      if (editingId) {
        await updateDoc(doc(db, 'portfolio', editingId), projectData);
        setProjects(projects.map(p => p.id === editingId ? { ...p, ...projectData } : p));
      } else {
        const docRef = await addDoc(collection(db, 'portfolio'), projectData);
        setProjects([{ id: docRef.id, ...projectData }, ...projects]);
      }

      resetForm();
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Portfolio Manager</h1>
        <Button onClick={() => { resetForm(); setIsModalOpen(true); }}>
          <Plus className="w-4 h-4 mr-2" /> Add Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-muted/30 rounded-xl border border-border border-dashed flex flex-col items-center justify-center">
            <p className="mb-4">No portfolio projects found. Click "Add Project" to create one.</p>
            <Button onClick={loadDemoProjects} variant="outline" className="gap-2">
              <Download className="w-4 h-4" /> Load Demo Projects
            </Button>
          </div>
        ) : (
          projects.map((project) => (
            <Card key={project.id} className="overflow-hidden group flex flex-col">
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="icon" variant="secondary" className="h-8 w-8 shadow-sm" onClick={() => handleEdit(project)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="destructive" className="h-8 w-8 shadow-sm" onClick={() => handleDelete(project.id, project.imageUrl)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-5 flex-1 flex flex-col">
                <div className="text-xs font-medium text-primary mb-2">{project.category}</div>
                <h3 className="font-bold text-lg mb-2 line-clamp-1">{project.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">{project.description}</p>
                <div className="text-xs text-muted-foreground mt-auto pt-4 border-t border-border">
                  Added: {new Date(project.timestamp).toLocaleDateString()}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
              <CardTitle>{editingId ? 'Edit Project' : 'Add New Project'}</CardTitle>
              <Button variant="ghost" size="icon" onClick={resetForm} disabled={isSubmitting}>
                <X className="w-5 h-5" />
              </Button>
            </CardHeader>
            <CardContent className="overflow-y-auto p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Title *</label>
                  <Input 
                    required 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)} 
                    placeholder="e.g., E-commerce Redesign for TechBrand"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Website Design">Website Design</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Branding">Branding</option>
                    <option value="Print Design">Print Design</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Description *</label>
                  <Textarea 
                    required 
                    value={description} 
                    onChange={(e) => setDescription(e.target.value)} 
                    placeholder="Describe the project, challenges, and solutions..."
                    className="min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Project Image *</label>
                  
                  {currentImageUrl && !imageFile && (
                    <div className="mb-4 relative aspect-video w-full max-w-sm rounded-lg overflow-hidden border border-border">
                      <img src={currentImageUrl} alt="Current" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-muted/30 hover:bg-muted/50 border-border transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-muted-foreground">
                        <ImageIcon className="w-8 h-8 mb-2" />
                        <p className="text-sm font-medium">
                          {imageFile ? imageFile.name : 'Click to upload image'}
                        </p>
                        <p className="text-xs mt-1">SVG, PNG, JPG or GIF (MAX. 800x400px)</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setImageFile(e.target.files[0]);
                          }
                        }}
                        required={!editingId && !currentImageUrl}
                      />
                    </label>
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-border">
                  <Button type="button" variant="outline" onClick={resetForm} disabled={isSubmitting}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                    {editingId ? 'Update Project' : 'Save Project'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
