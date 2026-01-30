import { useState } from 'react';
import { X, Upload, MapPin, Clock, Phone, Building2, Sparkles, Camera, Check, UserPlus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Temple } from '@/types/temple';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface ContributeTempleSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (temple: Omit<Temple, 'id' | 'rating' | 'reviewCount'>) => void;
}

const facilityOptions = [
  { id: 'parking', label: 'Parking' },
  { id: 'prasadam', label: 'Prasadam' },
  { id: 'restrooms', label: 'Restrooms' },
  { id: 'wheelchair', label: 'Wheelchair Access' },
  { id: 'shoestorage', label: 'Shoe Storage' },
  { id: 'waterstation', label: 'Water Station' },
  { id: 'giftshop', label: 'Gift Shop' },
  { id: 'meditation', label: 'Meditation Hall' },
];

const etiquetteOptions = [
  'Traditional attire preferred',
  'Modest clothing required',
  'No leather items allowed',
  'Head covering required',
  'Footwear not allowed inside',
  'Others',
];

interface Freelancer {
  id: string;
  name: string;
  service: string;
  contact: string;
  email?: string;
  rate?: string;
}

export function ContributeTempleSheet({ isOpen, onClose, onSubmit }: ContributeTempleSheetProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    deity: '',
    location: '',
    city: '',
    state: '',
    morningTimings: '',
    eveningTimings: '',
    description: '',
    history: '',
    etiquettes: [] as string[],
    etiquetteOther: '',
    facilities: [] as string[],
    contactNumber: '',
    freelancers: [] as Freelancer[],
    images: [] as string[],
  });

  // Current freelancer being added
  const [currentFreelancer, setCurrentFreelancer] = useState<Freelancer>({
    id: '',
    name: '',
    service: '',
    contact: '',
    email: '',
    rate: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = 'Temple name is required';
      if (!formData.deity.trim()) newErrors.deity = 'Deity name is required';
      if (!formData.city.trim()) newErrors.city = 'City is required';
      if (!formData.state.trim()) newErrors.state = 'State is required';
    } else if (currentStep === 2) {
      if (!formData.morningTimings.trim()) newErrors.morningTimings = 'Morning timings required';
      if (!formData.eveningTimings.trim()) newErrors.eveningTimings = 'Evening timings required';
    } else if (currentStep === 3) {
      if (!formData.description.trim()) newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const temple: Omit<Temple, 'id' | 'rating' | 'reviewCount'> = {
      name: formData.name,
      deity: formData.deity,
      location: formData.location || formData.city,
      city: formData.city,
      state: formData.state,
      image: '/placeholder.svg',
      timings: {
        morning: formData.morningTimings,
        evening: formData.eveningTimings,
      },
      description: formData.description,
      isPopular: false,
      freelancers: formData.freelancers,
      etiquettes: formData.etiquettes,
      etiquetteOther: formData.etiquetteOther || undefined,
    };
    
    onSubmit(temple);
    setIsSubmitting(false);
    setIsSuccess(true);
    
    // Reset after success
    setTimeout(() => {
      setIsSuccess(false);
      setStep(1);
      setFormData({
        name: '',
        deity: '',
        location: '',
        city: '',
        state: '',
        morningTimings: '',
        eveningTimings: '',
        description: '',
        history: '',
        etiquettes: [],
        etiquetteOther: '',
        facilities: [],
        contactNumber: '',
        freelancers: [],
        images: [],
      });
      setCurrentFreelancer({
        id: '',
        name: '',
        service: '',
        contact: '',
        email: '',
        rate: '',
      });
      onClose();
    }, 2000);
  };

  const handleImageUpload = () => {
    // Simulate image upload
    const newImage = `/placeholder.svg?${Date.now()}`;
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, newImage],
    }));
  };

  const toggleFacility = (facility: string) => {
    setFormData(prev => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter(f => f !== facility)
        : [...prev.facilities, facility],
    }));
  };

  const toggleEtiquette = (code: string) => {
    setFormData(prev => ({
      ...prev,
      etiquettes: prev.etiquettes.includes(code)
        ? prev.etiquettes.filter(c => c !== code)
        : [...prev.etiquettes, code],
      // Clear other text if "Others" is deselected
      etiquetteOther: code === 'Others' && prev.etiquettes.includes(code) ? '' : prev.etiquetteOther,
    }));
  };

  const handleAddFreelancer = () => {
    if (!currentFreelancer.name.trim() || !currentFreelancer.service.trim() || !currentFreelancer.contact.trim()) {
      return;
    }
    
    const newFreelancer: Freelancer = {
      ...currentFreelancer,
      id: Date.now().toString(),
    };
    
    setFormData(prev => ({
      ...prev,
      freelancers: [...prev.freelancers, newFreelancer],
    }));
    
    // Reset current freelancer form
    setCurrentFreelancer({
      id: '',
      name: '',
      service: '',
      contact: '',
      email: '',
      rate: '',
    });
  };

  const handleRemoveFreelancer = (id: string) => {
    setFormData(prev => ({
      ...prev,
      freelancers: prev.freelancers.filter(f => f.id !== id),
    }));
  };

  if (isSuccess) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl">
          <div className="flex flex-col items-center justify-center h-full">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6"
            >
              <Check className="w-10 h-10 text-green-600" />
            </motion.div>
            <h2 className="font-serif text-2xl font-bold text-foreground mb-2">Thank You!</h2>
            <p className="text-muted-foreground text-center max-w-xs">
              Your temple contribution has been submitted and will be reviewed shortly.
            </p>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl overflow-hidden">
        <SheetHeader className="pb-4">
          <SheetTitle className="font-serif text-xl">Add New Temple</SheetTitle>
          {/* Progress indicator */}
          <div className="flex gap-2 mt-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={cn(
                  "h-1 flex-1 rounded-full transition-colors",
                  s <= step ? "bg-accent" : "bg-secondary"
                )}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Step {step} of 4: {
              step === 1 ? 'Basic Details' :
              step === 2 ? 'Timings & Contact' :
              step === 3 ? 'Description & History' :
              'Facilities & Gallery'
            }
          </p>
        </SheetHeader>

        <div className="overflow-y-auto h-[calc(100%-180px)] pb-4">
          <AnimatePresence mode="wait">
            {/* Step 1: Basic Details */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="name">Temple Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Sri Venkateswara Temple"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={errors.name ? 'border-destructive' : ''}
                  />
                  {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
                </div>

                <div>
                  <Label htmlFor="deity">Deity Name(s) *</Label>
                  <Input
                    id="deity"
                    placeholder="e.g., Lord Venkateswara"
                    value={formData.deity}
                    onChange={(e) => setFormData({ ...formData, deity: e.target.value })}
                    className={errors.deity ? 'border-destructive' : ''}
                  />
                  {errors.deity && <p className="text-xs text-destructive mt-1">{errors.deity}</p>}
                </div>

                <div>
                  <Label htmlFor="location">Locality / Area</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Tirumala Hills"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="city">City *</Label>
                    <Input
                      id="city"
                      placeholder="e.g., Tirupati"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={errors.city ? 'border-destructive' : ''}
                    />
                    {errors.city && <p className="text-xs text-destructive mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      placeholder="e.g., Andhra Pradesh"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className={errors.state ? 'border-destructive' : ''}
                    />
                    {errors.state && <p className="text-xs text-destructive mt-1">{errors.state}</p>}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 2: Timings & Contact */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div className="p-4 bg-secondary/50 rounded-xl">
                  <div className="flex items-center gap-2 mb-4">
                    <Clock className="w-5 h-5 text-accent" />
                    <h3 className="font-medium text-foreground">Temple Timings</h3>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <Label htmlFor="morningTimings">Morning Timings *</Label>
                      <Input
                        id="morningTimings"
                        placeholder="e.g., 5:00 AM - 12:00 PM"
                        value={formData.morningTimings}
                        onChange={(e) => setFormData({ ...formData, morningTimings: e.target.value })}
                        className={errors.morningTimings ? 'border-destructive' : ''}
                      />
                      {errors.morningTimings && <p className="text-xs text-destructive mt-1">{errors.morningTimings}</p>}
                    </div>
                    <div>
                      <Label htmlFor="eveningTimings">Evening Timings *</Label>
                      <Input
                        id="eveningTimings"
                        placeholder="e.g., 4:00 PM - 9:00 PM"
                        value={formData.eveningTimings}
                        onChange={(e) => setFormData({ ...formData, eveningTimings: e.target.value })}
                        className={errors.eveningTimings ? 'border-destructive' : ''}
                      />
                      {errors.eveningTimings && <p className="text-xs text-destructive mt-1">{errors.eveningTimings}</p>}
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="contactNumber">Contact Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      id="contactNumber"
                      placeholder="+91 98765 43210"
                      value={formData.contactNumber}
                      onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div>
                  <Label>Freelancers</Label>
                  <div className="space-y-3 mt-2">
                    {formData.freelancers.map((freelancer) => (
                      <div key={freelancer.id} className="p-3 rounded-lg border border-border bg-secondary/50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{freelancer.name}</p>
                            <p className="text-xs text-muted-foreground">{freelancer.service}</p>
                            <p className="text-xs text-muted-foreground mt-1">{freelancer.contact}</p>
                            {freelancer.email && (
                              <p className="text-xs text-muted-foreground">{freelancer.email}</p>
                            )}
                            {freelancer.rate && (
                              <p className="text-xs text-muted-foreground">{freelancer.rate}</p>
                            )}
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRemoveFreelancer(freelancer.id)}
                            className="h-6 w-6"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                    <div className="space-y-2 p-3 rounded-lg border border-dashed border-border">
                      <Input
                        placeholder="Freelancer Name"
                        value={currentFreelancer.name}
                        onChange={(e) => setCurrentFreelancer({ ...currentFreelancer, name: e.target.value })}
                      />
                      <Input
                        placeholder="Service Type"
                        value={currentFreelancer.service}
                        onChange={(e) => setCurrentFreelancer({ ...currentFreelancer, service: e.target.value })}
                      />
                      <Input
                        placeholder="Contact Number"
                        value={currentFreelancer.contact}
                        onChange={(e) => setCurrentFreelancer({ ...currentFreelancer, contact: e.target.value })}
                      />
                      <Input
                        placeholder="Email (optional)"
                        value={currentFreelancer.email || ''}
                        onChange={(e) => setCurrentFreelancer({ ...currentFreelancer, email: e.target.value })}
                      />
                      <Input
                        placeholder="Rate (optional)"
                        value={currentFreelancer.rate || ''}
                        onChange={(e) => setCurrentFreelancer({ ...currentFreelancer, rate: e.target.value })}
                      />
                      <Button
                        variant="gold"
                        size="sm"
                        onClick={handleAddFreelancer}
                        className="w-full"
                        disabled={!currentFreelancer.name.trim() || !currentFreelancer.service.trim() || !currentFreelancer.contact.trim()}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Invite Freelancer
                      </Button>
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Etiquettes</Label>
                  <div className="space-y-2 mt-2">
                    {etiquetteOptions.map((code) => (
                      <button
                        key={code}
                        onClick={() => toggleEtiquette(code)}
                        className={cn(
                          "w-full flex items-center gap-3 p-3 rounded-lg border transition-colors text-left",
                          formData.etiquettes.includes(code)
                            ? "border-accent bg-accent/10"
                            : "border-border"
                        )}
                      >
                        <div className={cn(
                          "w-5 h-5 rounded border flex items-center justify-center",
                          formData.etiquettes.includes(code)
                            ? "bg-accent border-accent"
                            : "border-border"
                        )}>
                          {formData.etiquettes.includes(code) && (
                            <Check className="w-3 h-3 text-accent-foreground" />
                          )}
                        </div>
                        <span className="text-sm text-foreground">{code}</span>
                      </button>
                    ))}
                    {formData.etiquettes.includes('Others') && (
                      <div className="mt-2">
                        <Input
                          placeholder="Specify other etiquette..."
                          value={formData.etiquetteOther}
                          onChange={(e) => setFormData({ ...formData, etiquetteOther: e.target.value })}
                          className="mt-2"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: Description & History */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label htmlFor="description">Temple Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Brief description about the temple, its significance, and what devotees can expect..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className={cn("min-h-[120px]", errors.description ? 'border-destructive' : '')}
                  />
                  {errors.description && <p className="text-xs text-destructive mt-1">{errors.description}</p>}
                </div>

                <div>
                  <Label htmlFor="history">Temple History</Label>
                  <Textarea
                    id="history"
                    placeholder="Share the historical background, legends, and significant events related to this temple..."
                    value={formData.history}
                    onChange={(e) => setFormData({ ...formData, history: e.target.value })}
                    className="min-h-[160px]"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Include founding story, renovations, and notable events
                  </p>
                </div>
              </motion.div>
            )}

            {/* Step 4: Facilities & Gallery */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                <div>
                  <Label>Facilities Available</Label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {facilityOptions.map((facility) => (
                      <button
                        key={facility.id}
                        onClick={() => toggleFacility(facility.id)}
                        className={cn(
                          "flex items-center gap-2 p-3 rounded-lg border transition-colors",
                          formData.facilities.includes(facility.id)
                            ? "border-accent bg-accent/10"
                            : "border-border"
                        )}
                      >
                        <div className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center",
                          formData.facilities.includes(facility.id)
                            ? "bg-accent border-accent"
                            : "border-border"
                        )}>
                          {formData.facilities.includes(facility.id) && (
                            <Check className="w-2.5 h-2.5 text-accent-foreground" />
                          )}
                        </div>
                        <span className="text-sm text-foreground">{facility.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Gallery Images</Label>
                  <p className="text-xs text-muted-foreground mb-3">
                    Add photos of the temple, deity, and surroundings
                  </p>
                  
                  <div className="grid grid-cols-3 gap-2">
                    {formData.images.map((img, idx) => (
                      <div key={idx} className="aspect-square rounded-lg bg-secondary overflow-hidden">
                        <img src={img} alt="Temple" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    <button
                      onClick={handleImageUpload}
                      className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 hover:bg-secondary/50 transition-colors"
                    >
                      <Camera className="w-6 h-6 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">Add Photo</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border safe-area-bottom">
          <div className="flex gap-3">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Back
              </Button>
            )}
            {step < 4 ? (
              <Button variant="gold" onClick={handleNext} className="flex-1">
                Next
              </Button>
            ) : (
              <Button 
                variant="gold" 
                onClick={handleSubmit} 
                className="flex-1"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Temple'}
              </Button>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
