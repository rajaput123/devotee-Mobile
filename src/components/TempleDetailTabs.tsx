import { useState } from 'react';
import { Temple, Seva } from '@/types/temple';
import { mockSevas } from '@/data/mockData';
import { 
  ArrowLeft, Star, MapPin, Clock, Phone, Navigation, 
  Heart, Share2, ChevronRight, Image as ImageIcon,
  Building2, Calendar, Sparkles, Users, ParkingCircle,
  Utensils, ShowerHead, Accessibility, History, BookOpen, MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SevaCard } from './SevaCard';
import { TempleExperiences } from './TempleExperiences';
import { TempleGallery } from './TempleGallery';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

import temple1 from '@/assets/temple-1.jpg';
import temple2 from '@/assets/temple-2.jpg';
import temple3 from '@/assets/temple-3.jpg';
import temple4 from '@/assets/temple-4.jpg';
import temple5 from '@/assets/temple-5.jpg';
import temple6 from '@/assets/temple-6.jpg';

const templeImages: Record<string, string> = {
  '1': temple1,
  '2': temple2,
  '3': temple3,
  '4': temple4,
  '5': temple5,
  '6': temple6,
};

// Mock temple histories
const templeHistories: Record<string, { history: string; founded: string; renovations: string[] }> = {
  '1': {
    history: 'Sri Venkateswara Temple, also known as Tirumala Temple, is an ancient temple dedicated to Lord Venkateswara. According to legend, Lord Vishnu appeared here in his manifestation as Venkateswara during the Kali Yuga. The temple is one of the eight Svayam Vyakta Kshetras, meaning the deity here is self-manifested. The temple has been mentioned in Sangam literature dating back to 300 BCE. The Pallava rulers were among the first to build the temple structure, and later the Chola dynasty significantly expanded it.',
    founded: '300 BCE (according to historical records)',
    renovations: [
      '966 CE - Major renovation by Pallava rulers',
      '1517 CE - Sri Krishnadevaraya of Vijayanagara Empire gilded the vimana',
      '1958 CE - TTD undertook major restoration work',
      '2022 CE - Modern amenities and queue management systems added'
    ]
  },
  '2': {
    history: 'Meenakshi Amman Temple is a historic Hindu temple located on the southern bank of the Vaigai River. The temple forms the heart and lifeline of the 2,500-year-old city of Madurai. The original temple was built by Kulasekara Pandya, but the majority of the current structure was constructed between 1623 and 1655 CE. The temple is dedicated to Goddess Meenakshi (a form of Parvati) and her consort, Sundareshwarar (a form of Shiva).',
    founded: '6th century CE',
    renovations: [
      '1310 CE - Rebuilt after Malik Kafur\'s invasion',
      '1623-1655 CE - Major reconstruction by Thirumalai Nayak',
      '1995 CE - Comprehensive restoration by ASI',
      '2019 CE - Renovation of temple towers'
    ]
  },
  '3': {
    history: 'Somnath Temple is one of the twelve Jyotirlingas of Lord Shiva. It is believed that the moon god Soma built the temple in gold, which was later rebuilt by Ravana in silver, then by Krishna in wood, and finally in stone by the Solanki Rajputs. The temple has been destroyed and rebuilt numerous times throughout history, making it a symbol of resilience and faith.',
    founded: 'Unknown (mentioned in Rigveda)',
    renovations: [
      '649 CE - Rebuilt by Maitraka rulers',
      '1026 CE - Rebuilt after Mahmud of Ghazni\'s invasion',
      '1951 CE - Present structure built under Sardar Patel\'s guidance',
      '2020 CE - Coastal beautification and promenade added'
    ]
  },
  '4': {
    history: 'Siddhivinayak Temple was originally built by Laxman Vithu and Deubai Patil in 1801 CE. The temple houses a unique idol of Lord Ganesha where the trunk is tilted to the right side, which is a rare representation. According to legend, the temple was built after a childless woman dreamed that she would bear children if she built a Ganesha temple.',
    founded: '1801 CE',
    renovations: [
      '1952 CE - First major renovation',
      '1990 CE - Temple expanded and modernized',
      '2008 CE - New dome gilded with gold',
      '2023 CE - Digital queue management implemented'
    ]
  },
  '5': {
    history: 'Kashi Vishwanath Temple is one of the most famous Hindu temples dedicated to Lord Shiva. It is located in Varanasi, one of the holiest cities in Hinduism. The temple has been mentioned in the Puranas and has been a central part of Hindu worship since ancient times. The current structure was built in 1780 by Ahilya Bai Holkar of Indore.',
    founded: 'Ancient (exact date unknown)',
    renovations: [
      '1780 CE - Current structure built by Ahilya Bai Holkar',
      '1835 CE - Gold plating of dome by Maharaja Ranjit Singh',
      '2021 CE - Kashi Vishwanath Corridor inaugurated',
      '2022 CE - Modern facilities and pilgrim amenities added'
    ]
  },
  '6': {
    history: 'The Golden Temple, also known as Sri Harmandir Sahib, is the holiest Gurdwara and the most important pilgrimage site of Sikhism. The temple was designed by the fifth Sikh Guru, Guru Arjan Dev, in 1588. The temple is built on a 67-foot square platform in the center of the Amrit Sarovar (Pool of Nectar). The upper floors are covered with approximately 750 kg of pure gold.',
    founded: '1604 CE',
    renovations: [
      '1762 CE - Rebuilt after Afghan invasion',
      '1830 CE - Gold plating by Maharaja Ranjit Singh',
      '1984 CE - Restoration after Operation Blue Star',
      '2018 CE - Conservation work on gold plating'
    ]
  }
};

interface TempleDetailTabsProps {
  temple: Temple;
  onBack: () => void;
  onBookSeva: (seva: Seva) => void;
}

export function TempleDetailTabs({ temple, onBack, onBookSeva }: TempleDetailTabsProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('about');
  const templeSevas = mockSevas.filter(s => s.templeId === temple.id);
  const imageUrl = templeImages[temple.id] || temple1;
  const templeHistory = templeHistories[temple.id] || templeHistories['1'];

  const handleCall = () => {
    window.location.href = 'tel:+911234567890';
    toast({
      title: "Calling Temple",
      description: "Connecting you to the temple helpline...",
    });
  };

  const handleDirections = () => {
    const address = encodeURIComponent(`${temple.name}, ${temple.city}, ${temple.state}`);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: temple.name,
          text: `Check out ${temple.name} in ${temple.city}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast({
          title: "Link Copied",
          description: "Temple link copied to clipboard",
        });
      }
    } catch (err) {
      console.log('Share failed:', err);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from Favorites" : "Added to Favorites",
      description: isLiked ? `${temple.name} removed from your favorites` : `${temple.name} added to your favorites`,
    });
  };

  const facilities = [
    { icon: ParkingCircle, label: 'Parking', available: true },
    { icon: Utensils, label: 'Prasadam', available: true },
    { icon: ShowerHead, label: 'Restrooms', available: true },
    { icon: Accessibility, label: 'Accessible', available: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-72">
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 safe-area-top">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onBack}
            className="bg-card/80 backdrop-blur-sm rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleShare}
              className="bg-card/80 backdrop-blur-sm rounded-full"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleLike}
              className="bg-card/80 backdrop-blur-sm rounded-full"
            >
              <Heart className={cn(
                "w-5 h-5 transition-colors",
                isLiked && "fill-saffron text-saffron"
              )} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-12 relative">
        <div className="bg-background rounded-t-3xl">
          {/* Temple Info Header */}
          <div className="px-4 pt-6 pb-4">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="font-serif text-2xl font-bold text-foreground mb-1">{temple.name}</h1>
                <p className="text-muted-foreground">{temple.deity}</p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 bg-accent/10 rounded-full">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-semibold text-accent">{temple.rating}</span>
              </div>
            </div>

            {/* Quick Info */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{temple.city}, {temple.state}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{temple.reviewCount.toLocaleString()}+ visits</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleCall}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Temple
              </Button>
              <Button 
                variant="gold" 
                className="flex-1"
                onClick={handleDirections}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Directions
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start px-4 h-12 bg-transparent border-b border-border rounded-none overflow-x-auto">
              <TabsTrigger 
                value="about" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <Building2 className="w-4 h-4 mr-1.5" />
                About
              </TabsTrigger>
              <TabsTrigger 
                value="history"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <History className="w-4 h-4 mr-1.5" />
                History
              </TabsTrigger>
              <TabsTrigger 
                value="sevas"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <Sparkles className="w-4 h-4 mr-1.5" />
                Sevas
              </TabsTrigger>
              <TabsTrigger 
                value="experiences"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <MessageSquare className="w-4 h-4 mr-1.5" />
                Experiences
              </TabsTrigger>
              <TabsTrigger 
                value="gallery"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <ImageIcon className="w-4 h-4 mr-1.5" />
                Gallery
              </TabsTrigger>
            </TabsList>

            {/* About Tab - Without History */}
            <TabsContent value="about" className="px-4 py-4 space-y-6 mt-0">
              {/* Description */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">About Temple</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{temple.description}</p>
              </div>

              {/* Timings */}
              <div className="p-4 bg-secondary/50 rounded-xl">
                <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  Temple Timings
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Morning</p>
                    <p className="text-sm font-medium text-foreground">{temple.timings.morning}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Evening</p>
                    <p className="text-sm font-medium text-foreground">{temple.timings.evening}</p>
                  </div>
                </div>
              </div>

              {/* Deity Information */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Deity Information</h3>
                <div className="p-4 bg-card rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{temple.deity}</p>
                      <p className="text-xs text-muted-foreground">Principal Deity</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Etiquettes */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Etiquettes</h3>
                <div className="p-4 bg-card rounded-xl border border-border">
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Traditional attire preferred (dhoti, saree)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Modest clothing covering shoulders and knees
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Footwear to be removed before entry
                    </li>
                  </ul>
                </div>
              </div>

              {/* Facilities */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Facilities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {facilities.map((facility) => (
                    <div 
                      key={facility.label}
                      className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <facility.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{facility.label}</p>
                        <p className="text-xs text-muted-foreground">Available</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address with Map */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Temple Address</h3>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  {/* Map Placeholder */}
                  <div className="h-40 bg-secondary relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-accent" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/80" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-foreground mb-2">
                      {temple.location}, {temple.city}, {temple.state}
                    </p>
                    {temple.distance && (
                      <p className="text-sm text-muted-foreground mb-3">
                        <Navigation className="w-4 h-4 inline mr-1" />
                        {temple.distance} from your location
                      </p>
                    )}
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleDirections}
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* History Tab - NEW */}
            <TabsContent value="history" className="px-4 py-4 space-y-6 mt-0">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-accent" />
                  <h3 className="font-serif text-lg font-semibold text-foreground">Temple History</h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {templeHistory.history}
                </p>
              </div>

              {/* Founded */}
              <div className="p-4 bg-accent/5 rounded-xl border border-accent/20">
                <p className="text-xs text-muted-foreground mb-1">Founded</p>
                <p className="font-medium text-foreground">{templeHistory.founded}</p>
              </div>

              {/* Renovations Timeline */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-4">Historical Timeline</h3>
                <div className="relative pl-6 space-y-4">
                  {/* Timeline line */}
                  <div className="absolute left-2 top-2 bottom-2 w-0.5 bg-border" />
                  
                  {templeHistory.renovations.map((renovation, index) => (
                    <div key={index} className="relative">
                      {/* Timeline dot */}
                      <div className="absolute -left-[1.125rem] top-1.5 w-3 h-3 rounded-full bg-accent border-2 border-background" />
                      <div className="p-3 bg-card rounded-lg border border-border">
                        <p className="text-sm text-foreground">{renovation}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Significance */}
              <div className="p-4 bg-card rounded-xl border border-border">
                <h4 className="font-medium text-foreground mb-2">Religious Significance</h4>
                <p className="text-sm text-muted-foreground">
                  This temple holds immense spiritual importance for devotees across India. 
                  It is believed that worshipping here brings peace, prosperity, and fulfillment of wishes.
                </p>
              </div>
            </TabsContent>

            {/* Sevas Tab */}
            <TabsContent value="sevas" className="px-4 py-4 mt-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-semibold text-foreground">Available Sevas</h2>
                <span className="text-sm text-muted-foreground">{templeSevas.length} sevas</span>
              </div>
              
              <div className="space-y-4">
                {templeSevas.length > 0 ? (
                  templeSevas.map((seva) => (
                    <SevaCard 
                      key={seva.id} 
                      seva={seva}
                      onBook={() => onBookSeva(seva)}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
                    <p>No sevas available at this time</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Experiences Tab */}
            <TabsContent value="experiences" className="mt-0">
              <TempleExperiences templeId={temple.id} templeName={temple.name} />
            </TabsContent>

            {/* Gallery Tab */}
            <TabsContent value="gallery" className="mt-0">
              <TempleGallery templeId={temple.id} templeName={temple.name} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
