import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const bookingSchema = z.object({
  name: z.string().min(2, 'Name is required').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(5, 'Phone number is required').max(50),
  company: z.string().max(100).optional(),
  
  projectType: z.string().min(1, 'Please select a project type'),
  
  description: z.string().min(10, 'Please provide a detailed description').max(5000),
  problem: z.string().min(10, 'Please describe the problem you want to solve').max(5000),
  hasExistingWebsite: z.enum(['Yes', 'No']),
  referenceLinks: z.string().max(1000).optional(),
  
  designStyle: z.string().min(1, 'Please select a design style'),
  colors: z.string().max(500).optional(),
  inspirationLinks: z.string().max(1000).optional(),
  
  budget: z.string().min(1, 'Please select a budget range'),
  timeline: z.string().min(1, 'Please select a timeline'),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const steps = [
  { id: 'client-info', title: 'Client Info' },
  { id: 'project-type', title: 'Project Type' },
  { id: 'project-details', title: 'Project Details' },
  { id: 'design-prefs', title: 'Design Preferences' },
  { id: 'budget-timeline', title: 'Budget & Timeline' },
  { id: 'review', title: 'Review & Submit' },
];

const projectTypes = [
  'Website Design', 'E-commerce Website', 'Portfolio Website', 
  'Graphic Design', 'Branding', 'UI/UX Design', 'Other'
];

const designStyles = ['Modern', 'Minimal', 'Corporate', 'Creative'];
const budgets = ['₦50k – ₦100k', '₦100k – ₦300k', '₦300k+'];
const timelines = ['Urgent (1–2 weeks)', 'Normal (2–4 weeks)', 'Flexible'];

export function BookingForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    formState: { errors, isSubmitting },
    reset
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      hasExistingWebsite: 'No',
    },
    mode: 'onTouched'
  });

  const formValues = watch();

  const handleNext = async () => {
    let fieldsToValidate: any[] = [];
    
    switch (currentStep) {
      case 0:
        fieldsToValidate = ['name', 'email', 'phone', 'company'];
        break;
      case 1:
        fieldsToValidate = ['projectType'];
        break;
      case 2:
        fieldsToValidate = ['description', 'problem', 'hasExistingWebsite', 'referenceLinks'];
        break;
      case 3:
        fieldsToValidate = ['designStyle', 'colors', 'inspirationLinks'];
        break;
      case 4:
        fieldsToValidate = ['budget', 'timeline'];
        break;
    }

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onSubmit = async (data: BookingFormValues) => {
    setSubmitError(null);
    try {
      const submissionData = {
        ...data,
        timestamp: new Date().toISOString(),
        status: 'new'
      };
      
      await addDoc(collection(db, 'projectRequests'), submissionData);
      setIsSuccess(true);
      reset();
      setCurrentStep(0);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('There was an error submitting your request. Please try again later.');
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-bold mb-4">Project Request Received!</h2>
        <p className="text-muted-foreground text-lg mb-8">
          Thank you for reaching out. Our team will review your project details and get back to you within 24 hours with a custom quote.
        </p>
        <Button onClick={() => setIsSuccess(false)} size="lg">
          Start Another Project
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-muted -z-10 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-500"
            style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
          ></div>
          
          {steps.map((step, index) => (
            <div key={step.id} className="flex flex-col items-center gap-2">
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors duration-300 ${
                  index <= currentStep ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}
              >
                {index + 1}
              </div>
              <span className={`text-xs font-medium hidden sm:block ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                {step.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Card className="border-border/50 shadow-lg overflow-hidden">
        <CardContent className="p-6 sm:p-10">
          {submitError && (
            <div className="mb-6 p-4 bg-destructive/10 text-destructive rounded-lg text-sm">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {/* Step 1: Client Info */}
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Let's get to know you</h3>
                      <p className="text-muted-foreground">Please provide your contact information so we can reach out.</p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name *</label>
                        <Input placeholder="John Doe" {...register('name')} className={errors.name ? 'border-destructive' : ''} />
                        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address *</label>
                        <Input type="email" placeholder="john@example.com" {...register('email')} className={errors.email ? 'border-destructive' : ''} />
                        {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                      </div>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone / WhatsApp *</label>
                        <Input placeholder="+234 800 000 0000" {...register('phone')} className={errors.phone ? 'border-destructive' : ''} />
                        {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Company Name (Optional)</label>
                        <Input placeholder="Your Company Ltd" {...register('company')} />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Project Type */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">What do you need help with?</h3>
                      <p className="text-muted-foreground">Select the primary service you are looking for.</p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      {projectTypes.map((type) => (
                        <div 
                          key={type}
                          onClick={() => setValue('projectType', type, { shouldValidate: true })}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            formValues.projectType === type 
                              ? 'border-primary bg-primary/5' 
                              : 'border-border hover:border-primary/50 hover:bg-muted/50'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-medium">{type}</span>
                            {formValues.projectType === type && <CheckCircle2 className="w-5 h-5 text-primary" />}
                          </div>
                        </div>
                      ))}
                    </div>
                    {errors.projectType && <p className="text-xs text-destructive">{errors.projectType.message}</p>}
                  </div>
                )}

                {/* Step 3: Project Details */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Tell us about your project</h3>
                      <p className="text-muted-foreground">The more details you provide, the better we can understand your needs.</p>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Project Description *</label>
                      <Textarea 
                        placeholder="Describe your project in detail. What are the main features or requirements?" 
                        className={`min-h-[120px] ${errors.description ? 'border-destructive' : ''}`}
                        {...register('description')} 
                      />
                      {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">What problem are you trying to solve? *</label>
                      <Textarea 
                        placeholder="e.g., We need more leads, our current site is outdated, we need a brand identity..." 
                        className={`min-h-[100px] ${errors.problem ? 'border-destructive' : ''}`}
                        {...register('problem')} 
                      />
                      {errors.problem && <p className="text-xs text-destructive">{errors.problem.message}</p>}
                    </div>

                    <div className="space-y-4">
                      <label className="text-sm font-medium">Do you have an existing website?</label>
                      <div className="flex gap-4">
                        {['Yes', 'No'].map((option) => (
                          <label key={option} className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              value={option} 
                              {...register('hasExistingWebsite')} 
                              className="w-4 h-4 text-primary focus:ring-primary"
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Reference Links (Optional)</label>
                      <Input placeholder="Links to your current site or competitors" {...register('referenceLinks')} />
                    </div>
                  </div>
                )}

                {/* Step 4: Design Preferences */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Design Preferences</h3>
                      <p className="text-muted-foreground">Help us understand your visual style.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Preferred Design Style *</label>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {designStyles.map((style) => (
                          <div 
                            key={style}
                            onClick={() => setValue('designStyle', style, { shouldValidate: true })}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                              formValues.designStyle === style 
                                ? 'border-primary bg-primary/5' 
                                : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{style}</span>
                              {formValues.designStyle === style && <CheckCircle2 className="w-5 h-5 text-primary" />}
                            </div>
                          </div>
                        ))}
                      </div>
                      {errors.designStyle && <p className="text-xs text-destructive">{errors.designStyle.message}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Brand Colors (Optional)</label>
                      <Input placeholder="e.g., Blue and White, or specific hex codes" {...register('colors')} />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium">Inspiration Links (Optional)</label>
                      <Textarea 
                        placeholder="Links to websites or designs you love" 
                        className="min-h-[80px]"
                        {...register('inspirationLinks')} 
                      />
                    </div>
                  </div>
                )}

                {/* Step 5: Budget & Timeline */}
                {currentStep === 4 && (
                  <div className="space-y-8">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Budget & Timeline</h3>
                      <p className="text-muted-foreground">This helps us propose the best solution within your constraints.</p>
                    </div>
                    
                    <div className="space-y-3">
                      <label className="text-sm font-medium">Estimated Budget *</label>
                      <div className="grid sm:grid-cols-3 gap-4">
                        {budgets.map((budget) => (
                          <div 
                            key={budget}
                            onClick={() => setValue('budget', budget, { shouldValidate: true })}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                              formValues.budget === budget 
                                ? 'border-primary bg-primary/5' 
                                : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                          >
                            <span className="font-medium text-sm">{budget}</span>
                          </div>
                        ))}
                      </div>
                      {errors.budget && <p className="text-xs text-destructive">{errors.budget.message}</p>}
                    </div>

                    <div className="space-y-3">
                      <label className="text-sm font-medium">Desired Timeline *</label>
                      <div className="grid sm:grid-cols-3 gap-4">
                        {timelines.map((timeline) => (
                          <div 
                            key={timeline}
                            onClick={() => setValue('timeline', timeline, { shouldValidate: true })}
                            className={`p-4 rounded-xl border-2 cursor-pointer transition-all text-center ${
                              formValues.timeline === timeline 
                                ? 'border-primary bg-primary/5' 
                                : 'border-border hover:border-primary/50 hover:bg-muted/50'
                            }`}
                          >
                            <span className="font-medium text-sm">{timeline}</span>
                          </div>
                        ))}
                      </div>
                      {errors.timeline && <p className="text-xs text-destructive">{errors.timeline.message}</p>}
                    </div>
                  </div>
                )}

                {/* Step 6: Review */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Review Your Request</h3>
                      <p className="text-muted-foreground">Please review your details before submitting.</p>
                    </div>
                    
                    <div className="bg-muted/30 rounded-xl p-6 space-y-6 text-sm">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-muted-foreground mb-1">Name</p>
                          <p className="font-medium">{formValues.name}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Email</p>
                          <p className="font-medium">{formValues.email}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Phone</p>
                          <p className="font-medium">{formValues.phone}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Company</p>
                          <p className="font-medium">{formValues.company || 'N/A'}</p>
                        </div>
                      </div>
                      
                      <hr className="border-border" />
                      
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-muted-foreground mb-1">Project Type</p>
                          <p className="font-medium">{formValues.projectType}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Design Style</p>
                          <p className="font-medium">{formValues.designStyle}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Budget</p>
                          <p className="font-medium">{formValues.budget}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground mb-1">Timeline</p>
                          <p className="font-medium">{formValues.timeline}</p>
                        </div>
                      </div>

                      <hr className="border-border" />

                      <div>
                        <p className="text-muted-foreground mb-1">Description</p>
                        <p className="font-medium whitespace-pre-wrap">{formValues.description}</p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-10 pt-6 border-t border-border flex items-center justify-between">
              <Button 
                type="button" 
                variant="outline" 
                onClick={handleBack}
                disabled={currentStep === 0 || isSubmitting}
                className={currentStep === 0 ? 'invisible' : ''}
              >
                <ChevronLeft className="w-4 h-4 mr-2" /> Back
              </Button>
              
              {currentStep < steps.length - 1 ? (
                <Button type="button" onClick={handleNext}>
                  Next Step <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90 text-white">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
                    </>
                  ) : (
                    'Request Project Quote'
                  )}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground">
          Your information is secure. We don't share your details.
        </p>
      </div>
    </div>
  );
}
