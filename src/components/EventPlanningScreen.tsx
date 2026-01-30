import { useState, useEffect } from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Plus, X, Search, Check, UserPlus, Gift, Phone, Mail, Shield, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Event, EventParticipant, EventRequirement, Freelancer } from '@/types/temple';
import { mockFreelancers } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface EventPlanningScreenProps {
  onBack: () => void;
  onComplete?: (event: Event) => void;
}

const requirementTypes = [
  { id: 'flowers', label: 'Flowers', icon: '🌸' },
  { id: 'food', label: 'Food/Prasadam', icon: '🍽️' },
  { id: 'decoration', label: 'Decoration', icon: '🎨' },
  { id: 'photography', label: 'Photography', icon: '📸' },
  { id: 'priest', label: 'Priest Services', icon: '🙏' },
  { id: 'music', label: 'Music', icon: '🎵' },
  { id: 'other', label: 'Other', icon: '➕' },
];

const occasionTypes = [
  'Wedding',
  'Birthday',
  'Anniversary',
  'Naming Ceremony',
  'Griha Pravesh',
  'Pooja',
  'Festival Celebration',
  'Other',
];

export function EventPlanningScreen({ onBack, onComplete }: EventPlanningScreenProps) {
  const [step, setStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSupplierSearch, setShowSupplierSearch] = useState<string | null>(null);
  const [showContactPicker, setShowContactPicker] = useState(false);
  const [showAddKnownSupplier, setShowAddKnownSupplier] = useState<string | null>(null);
  const [knownSupplierForm, setKnownSupplierForm] = useState({ name: '', phone: '' });
  const [contactsPermission, setContactsPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [availableContacts, setAvailableContacts] = useState<Array<{ name: string; phone: string; email?: string }>>([]);
  const [contactSearchQuery, setContactSearchQuery] = useState('');
  const [selectedContactIds, setSelectedContactIds] = useState<Set<string>>(new Set());
  
  const [formData, setFormData] = useState({
    occasion: '',
    occasionOther: '',
    date: '',
    location: '',
    templeId: '',
    templeName: '',
    participants: [] as EventParticipant[],
    requirements: [] as EventRequirement[],
  });

  const [currentRequirement, setCurrentRequirement] = useState<{
    type: string;
    description: string;
    supplierId?: string;
    supplierName?: string;
    supplierPhone?: string;
  } | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Request contacts permission and load contacts
  const requestContactsPermission = async () => {
    try {
      // Check if Contact Picker API is available
      // This API is available in Chrome/Edge on Android and some mobile browsers
      interface NavigatorWithContacts extends Navigator {
        contacts?: {
          select: (properties: string[], options?: { multiple?: boolean }) => Promise<ContactData[]>;
        };
      }
      interface ContactData {
        name?: string | string[];
        tel?: string | string[];
        email?: string | string[];
      }
      const nav = navigator as NavigatorWithContacts;
      
      // Try Contact Picker API first (most reliable for mobile)
      if (nav.contacts && typeof nav.contacts.select === 'function') {
        try {
          // Request contacts - this opens the native contact picker
          const contacts = await nav.contacts.select(['name', 'tel', 'email'], { multiple: true });
          
          if (contacts && Array.isArray(contacts) && contacts.length > 0) {
            const formattedContacts = contacts
              .map((contact: ContactData, index: number) => {
                // Handle different contact data structures from different browsers
                let name = 'Unknown';
                let phone = '';
                let email = '';
                
                if (contact.name) {
                  name = Array.isArray(contact.name) ? contact.name[0] : contact.name;
                }
                if (contact.tel) {
                  phone = Array.isArray(contact.tel) ? contact.tel[0] : contact.tel;
                }
                if (contact.email) {
                  email = Array.isArray(contact.email) ? contact.email[0] : contact.email;
                }
                
                // Only include contacts with at least a name and phone number
                if (name && name !== 'Unknown' && phone && phone.trim()) {
                  return {
                    id: `contact-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
                    name: String(name).trim(),
                    phone: String(phone).trim(),
                    email: email ? String(email).trim() : undefined,
                  };
                }
                return null;
              })
              .filter((contact): contact is { id: string; name: string; phone: string; email?: string } => contact !== null);
            
            if (formattedContacts.length > 0) {
              setAvailableContacts(formattedContacts);
              setContactsPermission('granted');
              setShowContactPicker(true);
              setSelectedContactIds(new Set());
              setContactSearchQuery('');
              return;
            } else {
              // No valid contacts selected
              console.log('No valid contacts with phone numbers selected');
            }
          }
        } catch (err: unknown) {
          // Handle different error types
          const error = err as { name?: string; message?: string };
          if (error?.name === 'AbortError') {
            // User cancelled - don't show error, just return
            return;
          } else if (error?.name === 'NotAllowedError' || error?.name === 'SecurityError') {
            console.log('Contact access denied by user');
            setContactsPermission('denied');
            return;
          } else {
            console.error('Contact Picker API error:', err);
            // Continue to fallback
          }
        }
      }

      // Fallback: For devices without Contact Picker API support
      // Use mock contacts for demo/testing
      // In production, you might integrate with:
      // - A backend API that syncs contacts
      // - A library like react-native-contacts (for React Native)
      // - Or prompt user to manually enter contacts
      const mockContacts: Array<{ id: string; name: string; phone: string; email?: string }> = [
        { id: 'c1', name: 'John Doe', phone: '+91 98765 43210', email: 'john@example.com' },
        { id: 'c2', name: 'Jane Smith', phone: '+91 98765 43211', email: 'jane@example.com' },
        { id: 'c3', name: 'Robert Johnson', phone: '+91 98765 43212', email: 'robert@example.com' },
        { id: 'c4', name: 'Sarah Williams', phone: '+91 98765 43213', email: 'sarah@example.com' },
        { id: 'c5', name: 'Michael Brown', phone: '+91 98765 43214', email: 'michael@example.com' },
        { id: 'c6', name: 'Priya Sharma', phone: '+91 98765 43215', email: 'priya@example.com' },
        { id: 'c7', name: 'Rajesh Kumar', phone: '+91 98765 43216', email: 'rajesh@example.com' },
        { id: 'c8', name: 'Anita Patel', phone: '+91 98765 43217', email: 'anita@example.com' },
      ];
      
      // Use mock contacts for demo
      setAvailableContacts(mockContacts);
      setContactsPermission('granted');
      setShowContactPicker(true);
      setSelectedContactIds(new Set());
      setContactSearchQuery('');
    } catch (error) {
      console.error('Error requesting contacts permission:', error);
      setContactsPermission('denied');
    }
  };

  // Handle contact selection
  const handleSelectContacts = () => {
    if (selectedContactIds.size === 0) {
      return;
    }

    const selectedContacts = availableContacts.filter(contact => selectedContactIds.has(contact.id));
    
    // Filter out contacts that are already added (by phone number to prevent duplicates)
    const existingPhones = new Set(formData.participants.map(p => p.phone.trim().toLowerCase()));
    const newContacts = selectedContacts.filter(contact => 
      !existingPhones.has(contact.phone.trim().toLowerCase())
    );
    
    if (newContacts.length === 0) {
      // All selected contacts are already added
      setSelectedContactIds(new Set());
      setShowContactPicker(false);
      setContactSearchQuery('');
      return;
    }
    
    const newParticipants: EventParticipant[] = newContacts.map((contact, index) => ({
      id: `participant-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 9)}`,
      name: contact.name,
      phone: contact.phone,
      email: contact.email,
    }));

    setFormData(prev => ({
      ...prev,
      participants: [...prev.participants, ...newParticipants],
    }));

    // Reset state
    setSelectedContactIds(new Set());
    setShowContactPicker(false);
    setContactSearchQuery('');
  };

  const toggleContactSelection = (contactId: string) => {
    setSelectedContactIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(contactId)) {
        newSet.delete(contactId);
      } else {
        newSet.add(contactId);
      }
      return newSet;
    });
  };

  // Reset contact picker state when closed
  useEffect(() => {
    if (!showContactPicker) {
      setSelectedContactIds(new Set());
      setContactSearchQuery('');
    }
  }, [showContactPicker]);

  const filteredContacts = availableContacts.filter(contact =>
    contact.name.toLowerCase().includes(contactSearchQuery.toLowerCase()) ||
    contact.phone.includes(contactSearchQuery) ||
    (contact.email && contact.email.toLowerCase().includes(contactSearchQuery.toLowerCase()))
  );

  const validateStep = (currentStep: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.occasion.trim()) newErrors.occasion = 'Occasion is required';
      if (!formData.date.trim()) newErrors.date = 'Date is required';
      if (!formData.location.trim()) newErrors.location = 'Location is required';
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
    if (step > 1) {
      setStep(step - 1);
    } else {
      onBack();
    }
  };


  const handleRemoveParticipant = (id: string) => {
    setFormData(prev => ({
      ...prev,
      participants: prev.participants.filter(p => p.id !== id),
    }));
  };

  const handleAddRequirement = () => {
    if (!currentRequirement || !currentRequirement.type || !currentRequirement.description.trim()) {
      return;
    }

    const newRequirement: EventRequirement = {
      id: Date.now().toString(),
      type: currentRequirement.type as EventRequirement['type'],
      description: currentRequirement.description,
      supplierId: currentRequirement.supplierId,
      supplierName: currentRequirement.supplierName,
      supplierPhone: currentRequirement.supplierPhone,
      custom: currentRequirement.type === 'other',
    };

    setFormData(prev => ({
      ...prev,
      requirements: [...prev.requirements, newRequirement],
    }));

    setCurrentRequirement(null);
    setShowSupplierSearch(null);
  };

  const handleRemoveRequirement = (id: string) => {
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.filter(r => r.id !== id),
    }));
  };

  const handleSelectSupplier = (requirementId: string, freelancer: Freelancer) => {
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.map(req =>
        req.id === requirementId
          ? { 
              ...req, 
              supplierId: freelancer.id, 
              supplierName: freelancer.name, 
              supplierPhone: freelancer.contact,
              isManualSupplier: false // Selected from existing list
            }
          : req
      ),
    }));
    setShowSupplierSearch(null);
  };

  const handleAddKnownSupplier = (requirementId: string) => {
    if (!knownSupplierForm.name.trim() || !knownSupplierForm.phone.trim()) {
      return;
    }
    
    setFormData(prev => ({
      ...prev,
      requirements: prev.requirements.map(req =>
        req.id === requirementId
          ? { 
              ...req, 
              supplierName: knownSupplierForm.name, 
              supplierPhone: knownSupplierForm.phone,
              supplierId: undefined,
              isManualSupplier: true // Added manually by devotee
            }
          : req
      ),
    }));
    
    setKnownSupplierForm({ name: '', phone: '' });
    setShowAddKnownSupplier(null);
  };

  const handleInviteSupplier = (requirementId: string) => {
    const requirement = formData.requirements.find(r => r.id === requirementId);
    if (requirement?.supplierPhone) {
      // In a real app, this would send an invite via SMS/WhatsApp
      const message = `You've been invited to provide ${getRequirementTypeLabel(requirement.type)} services for an event. Contact: ${requirement.supplierPhone}`;
      if (navigator.share) {
        navigator.share({
          title: 'Event Invitation',
          text: message,
        }).catch(() => {
          // Fallback to SMS link
          window.location.href = `sms:${requirement.supplierPhone}?body=${encodeURIComponent(message)}`;
        });
      } else {
        window.location.href = `sms:${requirement.supplierPhone}?body=${encodeURIComponent(message)}`;
      }
    }
  };

  const filteredFreelancers = mockFreelancers.filter(f =>
    f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.service.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmit = async () => {
    if (!validateStep(step)) return;
    if (formData.participants.length === 0) {
      setErrors({ participants: 'At least one participant is required' });
      return;
    }

    const newEvent: Event = {
      id: `event-${Date.now()}`,
      occasion: formData.occasion === 'Other' ? formData.occasionOther : formData.occasion,
      date: formData.date,
      location: formData.location,
      templeId: formData.templeId,
      templeName: formData.templeName,
      participants: formData.participants,
      requirements: formData.requirements,
      status: 'invited',
      creditsEarned: 50, // Credits for planning an event
      createdAt: new Date().toISOString(),
      userId: 'current-user', // Replace with actual user ID
    };

    onComplete?.(newEvent);
    onBack();
  };

  const getRequirementTypeLabel = (type: string) => {
    return requirementTypes.find(rt => rt.id === type)?.label || type;
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={handleBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-serif text-xl font-semibold flex-1">Plan My Event</h1>
        </div>
        {/* Progress indicator */}
        <div className="flex gap-2 px-4 pb-4">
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
      </div>

      <div className="p-4 space-y-4">
        <AnimatePresence mode="wait">
          {/* Step 1: Event Details */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <Label htmlFor="occasion">Occasion *</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {occasionTypes.map(occasion => (
                    <button
                      key={occasion}
                      onClick={() => {
                        setFormData({ ...formData, occasion, occasionOther: '' });
                        setErrors({ ...errors, occasion: '' });
                      }}
                      className={cn(
                        "p-3 rounded-lg border transition-colors text-left",
                        formData.occasion === occasion
                          ? "border-accent bg-accent/10"
                          : "border-border"
                      )}
                    >
                      <span className="text-sm font-medium">{occasion}</span>
                    </button>
                  ))}
                </div>
                {formData.occasion === 'Other' && (
                  <Input
                    placeholder="Specify occasion..."
                    value={formData.occasionOther}
                    onChange={(e) => setFormData({ ...formData, occasionOther: e.target.value })}
                    className="mt-2"
                  />
                )}
                {errors.occasion && <p className="text-xs text-destructive mt-1">{errors.occasion}</p>}
              </div>

              <div>
                <Label htmlFor="date">Date *</Label>
                <div className="relative mt-2">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="pl-10"
                  />
                </div>
                {errors.date && <p className="text-xs text-destructive mt-1">{errors.date}</p>}
              </div>

              <div>
                <Label htmlFor="location">Location *</Label>
                <div className="relative mt-2">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    id="location"
                    placeholder="e.g., Sri Venkateswara Temple, Tirupati"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="pl-10"
                  />
                </div>
                {errors.location && <p className="text-xs text-destructive mt-1">{errors.location}</p>}
              </div>
            </motion.div>
          )}

          {/* Step 2: Participants */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div>
                <Label>Add Participants from Contacts</Label>
                <Card className="p-4 mt-2">
                  <div className="space-y-3">
                    {contactsPermission === 'prompt' && (
                      <div className="text-center py-4">
                        <Shield className="w-12 h-12 mx-auto mb-3 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground mb-4">
                          We need access to your contacts to select participants for your event.
                        </p>
                        <Button
                          variant="gold"
                          onClick={requestContactsPermission}
                          className="w-full"
                        >
                          <UserPlus className="w-4 h-4 mr-2" />
                          Allow Contacts Access
                        </Button>
                      </div>
                    )}

                    {contactsPermission === 'granted' && !showContactPicker && (
                      <Button
                        variant="outline"
                        onClick={() => setShowContactPicker(true)}
                        className="w-full"
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Select from Contacts
                      </Button>
                    )}

                    {contactsPermission === 'denied' && (
                      <div className="text-center py-4">
                        <p className="text-sm text-muted-foreground mb-2">
                          Contacts permission was denied. Please enable it in your browser settings.
                        </p>
                        <Button
                          variant="outline"
                          onClick={requestContactsPermission}
                          className="w-full"
                        >
                          Try Again
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              </div>

              {formData.participants.length > 0 && (
                <div>
                  <Label>Selected Participants ({formData.participants.length})</Label>
                  <div className="space-y-2 mt-2">
                    {formData.participants.map(participant => (
                      <Card key={participant.id} className="p-3 flex items-center justify-between">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{participant.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="w-3 h-3 text-muted-foreground" />
                            <p className="text-xs text-muted-foreground">{participant.phone}</p>
                          </div>
                          {participant.email && (
                            <div className="flex items-center gap-2 mt-1">
                              <Mail className="w-3 h-3 text-muted-foreground" />
                              <p className="text-xs text-muted-foreground">{participant.email}</p>
                            </div>
                          )}
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveParticipant(participant.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </Card>
                    ))}
                  </div>
                </div>
              )}
              {errors.participants && <p className="text-xs text-destructive">{errors.participants}</p>}
            </motion.div>
          )}

          {/* Step 3: Requirements */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {!currentRequirement ? (
                <>
                  <div>
                    <Label>Add Requirements</Label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {requirementTypes.map(type => (
                        <button
                          key={type.id}
                          onClick={() => setCurrentRequirement({
                            type: type.id,
                            description: '',
                            supplierId: undefined,
                            supplierName: undefined,
                            supplierPhone: undefined,
                          })}
                          className="p-3 rounded-lg border border-border hover:bg-secondary transition-colors text-left"
                        >
                          <span className="text-2xl mb-1 block">{type.icon}</span>
                          <span className="text-sm font-medium">{type.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {formData.requirements.length > 0 && (
                    <div>
                      <Label>Requirements ({formData.requirements.length})</Label>
                      <div className="space-y-2 mt-2">
                        {formData.requirements.map(req => (
                          <Card key={req.id} className="p-3">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <p className="font-medium text-sm">{getRequirementTypeLabel(req.type)}</p>
                                <p className="text-xs text-muted-foreground mt-1">{req.description}</p>
                                {req.supplierName && (
                                  <div className="mt-2 space-y-1">
                                    <p className="text-xs text-accent font-medium">Supplier: {req.supplierName}</p>
                                    {req.supplierPhone && (
                                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Phone className="w-3 h-3" />
                                        {req.supplierPhone}
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemoveRequirement(req.id)}
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </div>
                            {!req.supplierName && (
                              <div className="flex gap-2 mt-2">
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setShowSupplierSearch(req.id)}
                                  className="flex-1"
                                >
                                  <Search className="w-3 h-3 mr-1" />
                                  Find Supplier
                                </Button>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => {
                                    setShowAddKnownSupplier(req.id);
                                    setKnownSupplierForm({ name: '', phone: '' });
                                  }}
                                  className="flex-1"
                                >
                                  <Plus className="w-3 h-3 mr-1" />
                                  Add Known
                                </Button>
                              </div>
                            )}
                            {req.supplierName && req.supplierPhone && req.isManualSupplier && (
                              <div className="mt-2">
                                <Button
                                  variant="gold"
                                  size="sm"
                                  onClick={() => handleInviteSupplier(req.id)}
                                  className="w-full"
                                >
                                  <Send className="w-3 h-3 mr-1" />
                                  Invite Supplier
                                </Button>
                              </div>
                            )}
                          </Card>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <Card className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Add {getRequirementTypeLabel(currentRequirement.type)}</h3>
                    <Button variant="ghost" size="icon" onClick={() => setCurrentRequirement(null)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div>
                    <Label>Description *</Label>
                    <Textarea
                      placeholder="Describe your requirement..."
                      value={currentRequirement.description}
                      onChange={(e) => setCurrentRequirement({ ...currentRequirement, description: e.target.value })}
                      className="mt-2 min-h-[100px]"
                    />
                  </div>
                  <Button
                    variant="gold"
                    onClick={handleAddRequirement}
                    className="w-full"
                    disabled={!currentRequirement.description.trim()}
                  >
                    Add Requirement
                  </Button>
                </Card>
              )}

              {/* Contact Picker Modal */}
              {showContactPicker && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center">
                  {/* Backdrop */}
                  <div 
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => {
                      setShowContactPicker(false);
                      setContactSearchQuery('');
                      setSelectedContactIds(new Set());
                    }}
                  />
                  {/* Modal Content */}
                  <div className="relative bg-background rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] m-4 flex flex-col border border-border">
                    <div className="flex items-center justify-between p-4 border-b border-border">
                      <div>
                        <h3 className="font-semibold">Select Contacts</h3>
                        {selectedContactIds.size > 0 && (
                          <p className="text-xs text-muted-foreground mt-1">
                            {selectedContactIds.size} selected
                          </p>
                        )}
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => {
                        setShowContactPicker(false);
                        setContactSearchQuery('');
                        setSelectedContactIds(new Set());
                      }}>
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="relative p-4 border-b border-border">
                      <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search contacts..."
                        value={contactSearchQuery}
                        onChange={(e) => setContactSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {filteredContacts.length > 0 ? (
                      filteredContacts.map(contact => (
                        <Card
                          key={contact.id}
                          className={cn(
                            "p-3 cursor-pointer transition-colors",
                            selectedContactIds.has(contact.id)
                              ? "bg-accent/10 border-accent"
                              : "hover:bg-secondary"
                          )}
                          onClick={() => toggleContactSelection(contact.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={cn(
                              "w-5 h-5 rounded border flex items-center justify-center flex-shrink-0",
                              selectedContactIds.has(contact.id)
                                ? "bg-accent border-accent"
                                : "border-border"
                            )}>
                              {selectedContactIds.has(contact.id) && (
                                <Check className="w-3 h-3 text-accent-foreground" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm truncate">{contact.name}</p>
                              <div className="flex items-center gap-2 mt-1">
                                <Phone className="w-3 h-3 text-muted-foreground" />
                                <p className="text-xs text-muted-foreground truncate">{contact.phone}</p>
                              </div>
                              {contact.email && (
                                <div className="flex items-center gap-2 mt-1">
                                  <Mail className="w-3 h-3 text-muted-foreground" />
                                  <p className="text-xs text-muted-foreground truncate">{contact.email}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </Card>
                      ))
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p>No contacts found</p>
                      </div>
                    )}
                    </div>
                    <div className="p-4 border-t border-border bg-background rounded-b-2xl">
                      <Button
                        variant="gold"
                        onClick={handleSelectContacts}
                        className="w-full"
                        disabled={selectedContactIds.size === 0}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Add {selectedContactIds.size > 0 ? `${selectedContactIds.size} ` : ''}Selected
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Add Known Supplier Modal */}
              {showAddKnownSupplier && (
                <div className="fixed inset-0 bg-background z-50 p-4 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Add Known Supplier</h3>
                    <Button variant="ghost" size="icon" onClick={() => {
                      setShowAddKnownSupplier(null);
                      setKnownSupplierForm({ name: '', phone: '' });
                    }}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="space-y-4 flex-1">
                    <div>
                      <Label htmlFor="supplierName">Supplier Name *</Label>
                      <Input
                        id="supplierName"
                        placeholder="e.g., John's Flower Shop"
                        value={knownSupplierForm.name}
                        onChange={(e) => setKnownSupplierForm({ ...knownSupplierForm, name: e.target.value })}
                        className="mt-2"
                      />
                    </div>
                    <div>
                      <Label htmlFor="supplierPhone">Phone Number *</Label>
                      <div className="relative mt-2">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          id="supplierPhone"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={knownSupplierForm.phone}
                          onChange={(e) => setKnownSupplierForm({ ...knownSupplierForm, phone: e.target.value })}
                          className="pl-10"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border">
                    <Button
                      variant="gold"
                      onClick={() => handleAddKnownSupplier(showAddKnownSupplier)}
                      className="w-full"
                      disabled={!knownSupplierForm.name.trim() || !knownSupplierForm.phone.trim()}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Supplier
                    </Button>
                  </div>
                </div>
              )}

              {/* Supplier Search Modal */}
              {showSupplierSearch && (
                <div className="fixed inset-0 bg-background z-50 p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">Find Supplier</h3>
                    <Button variant="ghost" size="icon" onClick={() => setShowSupplierSearch(null)}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search suppliers/freelancers..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                    {filteredFreelancers.map(freelancer => (
                      <Card
                        key={freelancer.id}
                        className="p-3 cursor-pointer hover:bg-secondary transition-colors"
                        onClick={() => handleSelectSupplier(showSupplierSearch, freelancer)}
                      >
                        <p className="font-medium text-sm">{freelancer.name}</p>
                        <p className="text-xs text-muted-foreground">{freelancer.service}</p>
                        {freelancer.location && (
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {freelancer.location}
                          </p>
                        )}
                      </Card>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 4: Review & Send */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <Card className="p-4">
                <h3 className="font-semibold mb-3">Event Summary</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-muted-foreground">Occasion:</span>
                    <span className="ml-2 font-medium">{formData.occasion === 'Other' ? formData.occasionOther : formData.occasion}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date:</span>
                    <span className="ml-2 font-medium">{formData.date}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Location:</span>
                    <span className="ml-2 font-medium">{formData.location}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Participants:</span>
                    <span className="ml-2 font-medium">{formData.participants.length}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Requirements:</span>
                    <span className="ml-2 font-medium">{formData.requirements.length}</span>
                  </div>
                </div>
              </Card>

              <Card className="p-4 bg-accent/10 border-accent/20">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5 text-accent" />
                  <h3 className="font-semibold">Credits Reward</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  You'll earn <span className="font-semibold text-accent">50 credits</span> for planning this event!
                </p>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Actions */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border safe-area-bottom">
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleBack} className="flex-1">
            {step === 1 ? 'Cancel' : 'Back'}
          </Button>
          {step < 4 ? (
            <Button variant="gold" onClick={handleNext} className="flex-1">
              Next
            </Button>
          ) : (
            <Button variant="gold" onClick={handleSubmit} className="flex-1">
              <Users className="w-4 h-4 mr-2" />
              Send Invites
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

