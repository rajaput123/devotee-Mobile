import { Freelancer } from '@/types/temple';
import { ArrowLeft, Star, Phone, Mail, MapPin, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface FreelancerProfileProps {
  freelancer: Freelancer;
  onBack: () => void;
}

export function FreelancerProfile({ freelancer, onBack }: FreelancerProfileProps) {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="flex items-center gap-4 p-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-serif text-xl font-semibold flex-1">Freelancer Profile</h1>
        </div>
      </div>

      {/* Profile Header */}
      <div className="p-6 bg-gradient-to-br from-accent/10 to-primary/10">
        <div className="flex items-start gap-4">
          <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
            <span className="text-3xl font-semibold text-accent">
              {freelancer.name.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="font-serif text-2xl font-bold text-foreground mb-1">
              {freelancer.name}
            </h2>
            <p className="text-muted-foreground mb-2">{freelancer.service}</p>
            {freelancer.rating && (
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">{freelancer.rating}</span>
                </div>
                {freelancer.reviewCount && (
                  <span className="text-sm text-muted-foreground">
                    ({freelancer.reviewCount} reviews)
                  </span>
                )}
              </div>
            )}
            {freelancer.location && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{freelancer.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="p-4 space-y-3">
        <Card className="p-4">
          <h3 className="font-semibold text-foreground mb-3">Contact Information</h3>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-muted-foreground" />
              <a 
                href={`tel:${freelancer.contact}`}
                className="text-foreground hover:text-accent transition-colors"
              >
                {freelancer.contact}
              </a>
            </div>
            {freelancer.email && (
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a 
                  href={`mailto:${freelancer.email}`}
                  className="text-foreground hover:text-accent transition-colors"
                >
                  {freelancer.email}
                </a>
              </div>
            )}
          </div>
        </Card>

        {/* Rate & Experience */}
        {(freelancer.rate || freelancer.experience) && (
          <Card className="p-4">
            <div className="grid grid-cols-2 gap-4">
              {freelancer.rate && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Rate</p>
                  <p className="font-semibold text-foreground">{freelancer.rate}</p>
                </div>
              )}
              {freelancer.experience && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Experience</p>
                  <p className="font-semibold text-foreground">{freelancer.experience}</p>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Description */}
        {freelancer.description && (
          <Card className="p-4">
            <h3 className="font-semibold text-foreground mb-2">About</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {freelancer.description}
            </p>
          </Card>
        )}

        {/* Services */}
        {freelancer.services && freelancer.services.length > 0 && (
          <Card className="p-4">
            <h3 className="font-semibold text-foreground mb-3">Services Provided</h3>
            <div className="space-y-2">
              {freelancer.services.map((service, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-sm text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Action Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border safe-area-bottom">
        <Button 
          variant="gold" 
          className="w-full"
          onClick={() => {
            // Handle contact action
            if (freelancer.contact) {
              window.location.href = `tel:${freelancer.contact}`;
            }
          }}
        >
          <Phone className="w-4 h-4 mr-2" />
          Contact Now
        </Button>
      </div>
    </div>
  );
}

