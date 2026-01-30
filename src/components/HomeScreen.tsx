// import { useState } from 'react';
// import { mockTemples, mockSevas } from '@/data/mockData';
// import { SearchBar } from '@/components/SearchBar';
// import { TempleCard } from '@/components/TempleCard';
// import { CategoryChips } from '@/components/CategoryChips';
// import { ChevronRight, Users, Flower2, Droplets, Flame, Eye, Sparkles, PlusCircle, UsersRound } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Temple, Seva } from '@/types/temple';

// import heroTemple from '@/assets/hero-temple.jpg';

// interface HomeScreenProps {
//   onSelectTemple: (temple: Temple) => void;
//   onOpenGroupPlanner?: () => void;
//   onOpenContribute?: () => void;
//   onOpenGroups?: () => void;
// }

// const quickActions = [
//   { icon: Flower2, label: 'Archana', color: 'text-pink-500' },
//   { icon: Droplets, label: 'Abhishekam', color: 'text-blue-500' },
//   { icon: Flame, label: 'Homam', color: 'text-orange-500' },
//   { icon: Eye, label: 'Darshan', color: 'text-purple-500' },
// ];

// export function HomeScreen({ onSelectTemple, onOpenGroupPlanner, onOpenContribute, onOpenGroups }: HomeScreenProps) {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const categories = ['All', 'Archana', 'Abhishekam', 'Homam', 'Darshan', 'Special'];
//   const popularTemples = mockTemples.filter(t => t.isPopular);
//   const nearbyTemples = mockTemples.slice(0, 4);

//   return (
//     <div className="pb-24">
//       {/* Hero Section */}
//       <div className="relative h-56 mb-6">
//         <img 
//           src={heroTemple} 
//           alt="Temple"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
//         <div className="absolute bottom-0 left-0 right-0 p-4">
//           <h2 className="font-serif text-2xl font-bold text-foreground mb-1">
//             Begin Your Sacred Journey
//           </h2>
//           <p className="text-muted-foreground text-sm">
//             Book sevas at temples across India
//           </p>
//         </div>
//       </div>

//       {/* Search */}
//       <div className="mb-6">
//         <SearchBar 
//           value={searchQuery}
//           onChange={setSearchQuery}
//         />
//       </div>

//       {/* Categories */}
//       <div className="mb-6">
//         <CategoryChips 
//           categories={categories}
//           selected={selectedCategory}
//           onChange={setSelectedCategory}
//         />
//       </div>

//       {/* Popular Temples */}
//       <div className="mb-8">
//         <div className="flex items-center justify-between px-4 mb-4">
//           <h2 className="font-serif text-xl font-semibold text-foreground">Popular Temples</h2>
//           <Button variant="ghost" size="sm" className="text-accent">
//             View All <ChevronRight className="w-4 h-4" />
//           </Button>
//         </div>
//         <div className="flex gap-4 px-4 overflow-x-auto pb-2 scrollbar-hide">
//           {popularTemples.map((temple) => (
//             <TempleCard 
//               key={temple.id} 
//               temple={temple} 
//               variant="featured"
//               onClick={() => onSelectTemple(temple)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Nearby Temples */}
//       <div className="px-4">
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="font-serif text-xl font-semibold text-foreground">Nearby Temples</h2>
//           <Button variant="ghost" size="sm" className="text-accent">
//             View All <ChevronRight className="w-4 h-4" />
//           </Button>
//         </div>
//         <div className="space-y-3">
//           {nearbyTemples.map((temple) => (
//             <TempleCard 
//               key={temple.id} 
//               temple={temple} 
//               variant="compact"
//               onClick={() => onSelectTemple(temple)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="mt-8 px-4">
//         <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
//         <div className="grid grid-cols-4 gap-3">
//           {quickActions.map((seva) => (
//             <button 
//               key={seva.label}
//               className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border hover:shadow-card transition-all"
//             >
//               <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
//                 <seva.icon className={`w-5 h-5 ${seva.color}`} />
//               </div>
//               <span className="text-xs font-medium text-foreground">{seva.label}</span>
//             </button>
//           ))}
//         </div>

//         {/* Contribution Button */}
//         {onOpenContribute && (
//           <button
//             onClick={onOpenContribute}
//             className="w-full mt-4 flex items-center gap-3 p-4 bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl border border-accent/20 hover:from-accent/20 hover:to-primary/20 transition-all"
//           >
//             <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
//               <PlusCircle className="w-6 h-6 text-accent" />
//             </div>
//             <div className="flex-1 text-left">
//               <p className="font-medium text-foreground">Add New Temple</p>
//               <p className="text-xs text-muted-foreground">Contribute temple information</p>
//             </div>
//             <ChevronRight className="w-5 h-5 text-accent" />
//           </button>
//         )}

//         {/* Groups Button */}
//         {onOpenGroups && (
//           <button
//             onClick={onOpenGroups}
//             className="w-full mt-3 flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border hover:bg-secondary transition-all"
//           >
//             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
//               <UsersRound className="w-6 h-6 text-primary" />
//             </div>
//             <div className="flex-1 text-left">
//               <p className="font-medium text-foreground">My Groups</p>
//               <p className="text-xs text-muted-foreground">Family, friends & custom groups</p>
//             </div>
//             <ChevronRight className="w-5 h-5 text-muted-foreground" />
//           </button>
//         )}

//         {/* Group Visit Planner Button */}
//         {onOpenGroupPlanner && (
//           <button
//             onClick={onOpenGroupPlanner}
//             className="w-full mt-3 flex items-center gap-3 p-4 bg-accent/10 rounded-xl border border-accent/20 hover:bg-accent/20 transition-all"
//           >
//             <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
//               <Users className="w-6 h-6 text-accent" />
//             </div>
//             <div className="flex-1 text-left">
//               <p className="font-medium text-foreground">Plan Group Pilgrimage</p>
//               <p className="text-xs text-muted-foreground">Invite family & friends to visit together</p>
//             </div>
//             <ChevronRight className="w-5 h-5 text-accent" />
//           </button>
//         )}
//       </div>

//       {/* Devotional Quote */}
//       <div className="mt-8 mx-4 p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-border">
//         <div className="lotus-divider text-accent">
//           <Sparkles className="w-5 h-5" />
//         </div>
//         <p className="text-center font-serif text-lg text-foreground italic">
//           "When you visit a temple, you are going to receive the blessings of the divine."
//         </p>
//         <p className="text-center text-sm text-muted-foreground mt-2">- Ancient Wisdom</p>
//       </div>
//     </div>
//   );
// }


// import { useState } from 'react';
// import { mockTemples } from '@/data/mockData';
// import { SearchBar } from '@/components/SearchBar';
// import { TempleCard } from '@/components/TempleCard';
// import { CategoryChips } from '@/components/CategoryChips';
// import {
//   ChevronRight,
//   Users,
//   Flower2,
//   Droplets,
//   Flame,
//   Eye,
//   Sparkles,
//   PlusCircle,
//   UsersRound,
// } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Temple } from '@/types/temple';

// import heroTemple from '@/assets/hero-temple.jpg';

// interface HomeScreenProps {
//   onSelectTemple: (temple: Temple) => void;
//   onOpenGroupPlanner?: () => void;
//   onOpenContribute?: () => void;
//   onOpenGroups?: () => void;
// }

// const quickActions = [
//   // { icon: Flower2, label: 'Archana', color: 'text-pink-500' },
//   // { icon: Droplets, label: 'Abhishekam', color: 'text-blue-500' },
//   // { icon: Flame, label: 'Homam', color: 'text-orange-500' },
//   // { icon: Eye, label: 'Darshan', color: 'text-purple-500' },
//   {
//     icon: PlusCircle,
//     label: 'Contribute',
//     color: 'text-accent',
//     action: 'contribute',
//   },
// ];

// export function HomeScreen({
//   onSelectTemple,
//   onOpenGroupPlanner,
//   onOpenContribute,
//   onOpenGroups,
// }: HomeScreenProps) {
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('All');

//   const categories = ['All', 'Archana', 'Abhishekam', 'Homam', 'Darshan', 'Special'];
//   const popularTemples = mockTemples.filter(t => t.isPopular);
//   const nearbyTemples = mockTemples.slice(0, 4);

//   return (
//     <div className="pb-24">
//       {/* Hero Section */}
//       <div className="relative h-56 mb-6">
//         <img
//           src={heroTemple}
//           alt="Temple"
//           className="w-full h-full object-cover"
//         />
//         <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
//         <div className="absolute bottom-0 left-0 right-0 p-4">
//           <h2 className="font-serif text-2xl font-bold text-foreground mb-1">
//             Begin Your Sacred Journey
//           </h2>
//           <p className="text-muted-foreground text-sm">
//             Book sevas at temples across India
//           </p>
//         </div>
//       </div>

//       {/* Search */}
//       <div className="mb-6 px-4">
//         <SearchBar value={searchQuery} onChange={setSearchQuery} />
//       </div>

//       {/* Categories */}
//       <div className="mb-6">
//         <CategoryChips
//           categories={categories}
//           selected={selectedCategory}
//           onChange={setSelectedCategory}
//         />
//       </div>

//       {/* Popular Temples */}
//       <div className="mb-8">
//         <div className="flex items-center justify-between px-4 mb-4">
//           <h2 className="font-serif text-xl font-semibold text-foreground">
//             Popular Temples
//           </h2>
//           <Button variant="ghost" size="sm" className="text-accent">
//             View All <ChevronRight className="w-4 h-4" />
//           </Button>
//         </div>

//         <div className="flex gap-4 px-4 overflow-x-auto pb-2 scrollbar-hide">
//           {popularTemples.map(temple => (
//             <TempleCard
//               key={temple.id}
//               temple={temple}
//               variant="featured"
//               onClick={() => onSelectTemple(temple)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Nearby Temples */}
//       <div className="px-4">
//         <div className="flex items-center justify-between mb-4">
//           <h2 className="font-serif text-xl font-semibold text-foreground">
//             Nearby Temples
//           </h2>
//           <Button variant="ghost" size="sm" className="text-accent">
//             View All <ChevronRight className="w-4 h-4" />
//           </Button>
//         </div>

//         <div className="space-y-3">
//           {nearbyTemples.map(temple => (
//             <TempleCard
//               key={temple.id}
//               temple={temple}
//               variant="compact"
//               onClick={() => onSelectTemple(temple)}
//             />
//           ))}
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="mt-8 px-4">
//         <h2 className="font-serif text-xl font-semibold text-foreground mb-4">
//           Quick Actions
//         </h2>

//         <div className="grid grid-cols-4 gap-3">
//           {quickActions.map(action => (
//             <button
//               key={action.label}
//               onClick={() => {
//                 if (action.action === 'contribute' && onOpenContribute) {
//                   onOpenContribute();
//                 }
//               }}
//               className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border hover:shadow-card transition-all"
//             >
//               <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
//                 <action.icon className={`w-5 h-5 ${action.color}`} />
//               </div>
//               <span className="text-xs font-medium text-foreground">
//                 {action.label}
//               </span>
//             </button>
//           ))}
//         </div>

//         {/* Groups Button */}
//         {onOpenGroups && (
//           <button
//             onClick={onOpenGroups}
//             className="w-full mt-4 flex items-center gap-3 p-4 bg-secondary/50 rounded-xl border border-border hover:bg-secondary transition-all"
//           >
//             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
//               <UsersRound className="w-6 h-6 text-primary" />
//             </div>
//             <div className="flex-1 text-left">
//               <p className="font-medium text-foreground">My Groups</p>
//               <p className="text-xs text-muted-foreground">
//                 Family, friends & custom groups
//               </p>
//             </div>
//             <ChevronRight className="w-5 h-5 text-muted-foreground" />
//           </button>
//         )}

//         {/* Group Visit Planner */}
//         {onOpenGroupPlanner && (
//           <button
//             onClick={onOpenGroupPlanner}
//             className="w-full mt-3 flex items-center gap-3 p-4 bg-accent/10 rounded-xl border border-accent/20 hover:bg-accent/20 transition-all"
//           >
//             <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
//               <Users className="w-6 h-6 text-accent" />
//             </div>
//             <div className="flex-1 text-left">
//               <p className="font-medium text-foreground">
//                 Plan Group Pilgrimage
//               </p>
//               <p className="text-xs text-muted-foreground">
//                 Invite family & friends to visit together
//               </p>
//             </div>
//             <ChevronRight className="w-5 h-5 text-accent" />
//           </button>
//         )}
//       </div>

//       {/* Devotional Quote */}
//       <div className="mt-8 mx-4 p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-border">
//         <div className="flex justify-center mb-3 text-accent">
//           <Sparkles className="w-5 h-5" />
//         </div>
//         <p className="text-center font-serif text-lg text-foreground italic">
//           "When you visit a temple, you are going to receive the blessings of the divine."
//         </p>
//         <p className="text-center text-sm text-muted-foreground mt-2">
//           – Ancient Wisdom
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState } from 'react';
import { mockTemples, mockFreelancers } from '@/data/mockData';
import { SearchBar } from '@/components/SearchBar';
import { TempleCard } from '@/components/TempleCard';
import { FreelancerCard } from '@/components/FreelancerCard';
import { CategoryChips } from '@/components/CategoryChips';
import {
  ChevronRight,
  Users,
  Flower2,
  Droplets,
  Flame,
  Eye,
  Sparkles,
  PlusCircle,
  UsersRound,
  Calendar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Temple, Freelancer } from '@/types/temple';

import heroTemple from '@/assets/hero-temple.jpg';

interface HomeScreenProps {
  onSelectTemple: (temple: Temple) => void;
  onSelectFreelancer?: (freelancer: Freelancer) => void;
  onOpenGroupPlanner?: () => void;
  onOpenContribute?: () => void;
  onOpenGroups?: () => void;
  onOpenEventPlanning?: () => void;
}

const quickActions = [
  // { icon: Flower2, label: 'Archana', color: 'text-pink-500' },
  // { icon: Droplets, label: 'Abhishekam', color: 'text-blue-500' },
  // { icon: Flame, label: 'Homam', color: 'text-orange-500' },
  // { icon: Eye, label: 'Darshan', color: 'text-purple-500' },

  {
    icon: PlusCircle,
    label: 'Contribute',
    color: 'text-accent',
    action: 'contribute',
  },
  {
    icon: Calendar,
    label: 'Plan Event',
    color: 'text-accent',
    action: 'plan-event',
  },
  {
    icon: UsersRound,
    label: 'My Groups',
    color: 'text-primary',
    action: 'groups',
  },
  {
    icon: Users,
    label: 'Plan Trip',
    color: 'text-accent',
    action: 'planner',
  },
];

export function HomeScreen({
  onSelectTemple,
  onSelectFreelancer,
  onOpenGroupPlanner,
  onOpenContribute,
  onOpenGroups,
  onOpenEventPlanning,
}: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Recent Searches', 'Favorites', 'Nearby Temples'];
  const popularTemples = mockTemples.filter(t => t.isPopular);
  const nearbyTemples = mockTemples.slice(0, 4);
  const featuredFreelancers = mockFreelancers.slice(0, 4);

  const handleQuickAction = (action?: string) => {
    switch (action) {
      case 'contribute':
        onOpenContribute?.();
        break;
      case 'plan-event':
        onOpenEventPlanning?.();
        break;
      case 'groups':
        onOpenGroups?.();
        break;
      case 'planner':
        onOpenGroupPlanner?.();
        break;
      default:
        break;
    }
  };

  return (
    <div className="pb-24">
      {/* Hero */}
      <div className="relative h-56 mb-6">
        <img src={heroTemple} alt="Temple" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 p-4">
          <h2 className="font-serif text-2xl font-bold">Begin Your Sacred Journey</h2>
          <p className="text-sm text-muted-foreground">
            Book sevas at temples across India
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6 px-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      {/* Categories */}
      <div className="mb-6">
        <CategoryChips
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
      </div>

      {/* Popular Temples */}
      <div className="mb-8">
        <div className="flex justify-between items-center px-4 mb-4">
          <h2 className="font-serif text-xl font-semibold">Popular Temples</h2>
          <Button variant="ghost" size="sm" className="text-accent">
            View All <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex gap-4 px-4 overflow-x-auto pb-2 scrollbar-hide">
          {popularTemples.map(temple => (
            <TempleCard
              key={temple.id}
              temple={temple}
              variant="featured"
              onClick={() => onSelectTemple(temple)}
            />
          ))}
        </div>
      </div>

      {/* Nearby Temples */}
      <div className="px-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-serif text-xl font-semibold">Nearby Temples</h2>
          <Button variant="ghost" size="sm" className="text-accent">
            View All <ChevronRight className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-3">
          {nearbyTemples.map(temple => (
            <TempleCard
              key={temple.id}
              temple={temple}
              variant="compact"
              onClick={() => onSelectTemple(temple)}
            />
          ))}
        </div>
      </div>

      {/* Freelancers Section */}
      {onSelectFreelancer && (
        <div className="mt-8 px-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-serif text-xl font-semibold">Featured Freelancers</h2>
            <Button variant="ghost" size="sm" className="text-accent">
              View All <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {featuredFreelancers.map(freelancer => (
              <FreelancerCard
                key={freelancer.id}
                freelancer={freelancer}
                variant="default"
                onClick={() => onSelectFreelancer(freelancer)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-8 px-4">
        <h2 className="font-serif text-xl font-semibold mb-4">Quick Actions</h2>

        <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
          {quickActions.map(item => (
            <button
              key={item.label}
              onClick={() => handleQuickAction(item.action)}
              className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border hover:shadow-card transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <item.icon className={`w-5 h-5 ${item.color}`} />
              </div>
              <span className="text-xs font-medium text-center">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div className="mt-8 mx-4 p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border">
        <div className="flex justify-center mb-3 text-accent">
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="text-center font-serif text-lg italic">
          "When you visit a temple, you are going to receive the blessings of the divine."
        </p>
        <p className="text-center text-sm text-muted-foreground mt-2">
          – Ancient Wisdom
        </p>
      </div>
    </div>
  );
}
