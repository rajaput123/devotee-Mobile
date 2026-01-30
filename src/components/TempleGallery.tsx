import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

import temple1 from '@/assets/temple-1.jpg';
import temple2 from '@/assets/temple-2.jpg';
import temple3 from '@/assets/temple-3.jpg';
import temple4 from '@/assets/temple-4.jpg';
import temple5 from '@/assets/temple-5.jpg';
import temple6 from '@/assets/temple-6.jpg';

interface TempleGalleryProps {
  templeId: string;
  templeName: string;
}

interface GalleryImage {
  id: string;
  url: string;
  category: 'temple' | 'festival' | 'deity';
  caption: string;
}

export function TempleGallery({ templeId, templeName }: TempleGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'temple' | 'festival' | 'deity'>('all');

  const galleryImages: GalleryImage[] = [
    { id: '1', url: temple1, category: 'temple', caption: 'Temple Main Entrance' },
    { id: '2', url: temple2, category: 'deity', caption: 'Main Deity Shrine' },
    { id: '3', url: temple3, category: 'festival', caption: 'Diwali Celebrations' },
    { id: '4', url: temple4, category: 'temple', caption: 'Temple Architecture' },
    { id: '5', url: temple5, category: 'festival', caption: 'Navratri Festival' },
    { id: '6', url: temple6, category: 'deity', caption: 'Evening Aarti' },
  ];

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const currentIndex = selectedImage ? filteredImages.findIndex(img => img.id === selectedImage.id) : -1;

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1]);
    }
  };

  const categories = [
    { id: 'all', label: 'All Photos', icon: null },
    { id: 'temple', label: 'Temple', icon: Sparkles },
    { id: 'festival', label: 'Festivals', icon: Calendar },
    { id: 'deity', label: 'Deity', icon: Sparkles },
  ];

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id as 'all' | 'temple' | 'festival' | 'deity')}
            className={cn(
              "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all",
              activeCategory === category.id
                ? "bg-accent text-accent-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {category.icon && <category.icon className="w-4 h-4" />}
            {category.label}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-2 gap-2">
        {filteredImages.map((image, index) => (
          <motion.button
            key={image.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => setSelectedImage(image)}
            className={cn(
              "relative aspect-square rounded-xl overflow-hidden",
              index === 0 && "col-span-2 aspect-video"
            )}
          >
            <img 
              src={image.url} 
              alt={image.caption}
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <p className="absolute bottom-2 left-2 right-2 text-white text-sm font-medium truncate">
              {image.caption}
            </p>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-white/10 rounded-full backdrop-blur-sm"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation */}
            {currentIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                className="absolute left-4 z-10 p-2 bg-white/10 rounded-full backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </button>
            )}
            {currentIndex < filteredImages.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
                className="absolute right-4 z-10 p-2 bg-white/10 rounded-full backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </button>
            )}

            {/* Image */}
            <motion.img
              key={selectedImage.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="max-w-full max-h-[80vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            {/* Caption */}
            <div className="absolute bottom-6 left-0 right-0 text-center">
              <p className="text-white font-medium">{selectedImage.caption}</p>
              <p className="text-white/60 text-sm mt-1">
                {currentIndex + 1} of {filteredImages.length}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
