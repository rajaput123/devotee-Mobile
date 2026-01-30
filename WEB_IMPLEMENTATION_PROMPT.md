# Seva Connect Karma - Web Implementation Detailed Prompt

## Overview
This document provides a comprehensive description of the Seva Connect Karma web application implementation, including design system, features, components, and technical specifications.

---

## 1. DESIGN SYSTEM

### 1.1 Color Palette

#### Primary Colors (Temple-Inspired Devotional Palette)
- **Background**: `hsl(35 30% 97%)` - Warm cream/beige background
- **Foreground**: `hsl(20 30% 15%)` - Deep brown text
- **Primary**: `hsl(16 35% 30%)` - Deep temple brown
- **Primary Foreground**: `hsl(35 30% 97%)` - Light cream text on primary

#### Secondary Colors
- **Secondary**: `hsl(35 25% 90%)` - Soft cream beige
- **Secondary Foreground**: `hsl(20 30% 20%)` - Dark brown text
- **Muted**: `hsl(35 20% 92%)` - Muted surfaces
- **Muted Foreground**: `hsl(20 15% 45%)` - Muted text

#### Accent Colors
- **Accent (Temple Gold)**: `hsl(38 60% 50%)` - Temple gold accent
- **Accent Foreground**: `hsl(20 30% 10%)` - Dark text on gold
- **Saffron**: `hsl(25 90% 55%)` - Sacred saffron for special elements
- **Saffron Foreground**: `hsl(0 0% 100%)` - White text on saffron
- **Terracotta**: `hsl(15 50% 45%)` - Warm terracotta
- **Terracotta Foreground**: `hsl(35 30% 97%)` - Light text on terracotta
- **Maroon**: `hsl(350 50% 30%)` - Deep maroon for emphasis
- **Maroon Foreground**: `hsl(35 30% 97%)` - Light text on maroon

#### UI Elements
- **Card**: `hsl(35 25% 95%)` - Card background
- **Border**: `hsl(35 20% 85%)` - Border color
- **Input**: `hsl(35 20% 88%)` - Input background
- **Ring**: `hsl(38 60% 50%)` - Focus ring (gold)
- **Destructive**: `hsl(0 84.2% 60.2%)` - Error/destructive actions

#### Gradients
- **Temple Gradient**: `linear-gradient(135deg, hsl(16 35% 30%), hsl(350 50% 30%))` - Brown to maroon
- **Gold Gradient**: `linear-gradient(135deg, hsl(38 60% 55%), hsl(30 70% 45%))` - Gold tones
- **Saffron Gradient**: `linear-gradient(135deg, hsl(25 90% 55%), hsl(15 80% 50%))` - Saffron tones
- **Sacred Gradient**: `linear-gradient(180deg, hsl(35 30% 97%) 0%, hsl(35 25% 92%) 100%)` - Vertical cream gradient

#### Shadows
- **Soft Shadow**: `0 2px 8px hsl(20 30% 15% / 0.08)` - Subtle elevation
- **Card Shadow**: `0 4px 16px hsl(20 30% 15% / 0.1)` - Card elevation
- **Elevated Shadow**: `0 8px 32px hsl(20 30% 15% / 0.15)` - High elevation
- **Gold Shadow**: `0 4px 20px hsl(38 60% 50% / 0.3)` - Gold glow effect

### 1.2 Typography

#### Font Families
- **Primary (Sans-serif)**: `'Poppins'` - Used for body text, UI elements
  - Weights: 300 (Light), 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)
  - Google Fonts import: `https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700`
  
- **Serif (Headings)**: `'Noto Serif'` - Used for headings, devotional text
  - Weights: 400 (Regular), 600 (Semi-bold), 400 italic
  - Google Fonts import: `https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;1,400`

#### Typography Hierarchy
- **H1, H2, H3, H4, H5, H6**: Use `font-serif` (Noto Serif)
- **Body Text**: Use `font-sans` (Poppins)
- **Base Font Size**: 16px (1rem)
- **Line Height**: Default (1.5)
- **Text Balance**: Applied using `text-balance` utility for better text wrapping

### 1.3 Spacing & Layout

#### Border Radius
- **Base Radius**: `0.75rem` (12px) - `--radius`
- **Large**: `var(--radius)` (12px)
- **Medium**: `calc(var(--radius) - 2px)` (10px)
- **Small**: `calc(var(--radius) - 4px)` (8px)
- **Card Radius**: `rounded-xl` (0.75rem) or `rounded-2xl` (1rem)

#### Container
- **Max Width**: 1400px (2xl breakpoint)
- **Padding**: 1rem (16px)
- **Center**: Centered with `mx-auto`

#### Safe Areas (Mobile)
- **Top Safe Area**: `env(safe-area-inset-top)`
- **Bottom Safe Area**: `env(safe-area-inset-bottom)`

### 1.4 Animations & Transitions

#### Keyframe Animations
- **Float**: 3s ease-in-out infinite - Vertical floating motion
- **Glow**: 2s ease-in-out infinite alternate - Pulsing glow effect
- **Shimmer**: 2s linear infinite - Shimmer sweep effect
- **Fade In**: 0.3s ease-out - Fade in with slight upward motion
- **Scale In**: 0.2s ease-out - Scale from 0.95 to 1
- **Slide Up**: 0.3s ease-out - Slide up from bottom

#### Transitions
- **Default Duration**: 200-300ms
- **Hover Effects**: Scale, shadow, color transitions
- **Button Active**: `scale-[0.98]` on click

---

## 2. COMPONENT LIBRARY

### 2.1 UI Components (Radix UI + Shadcn)

All components use Radix UI primitives with custom styling:

#### Core Components
- **Button**: Multiple variants (default, destructive, outline, secondary, ghost, link, sacred, gold, saffron, terracotta)
- **Input**: Text input with border and focus states
- **Textarea**: Multi-line text input
- **Card**: Container with shadow and border
- **Sheet**: Bottom/top/side drawer component
- **Dialog**: Modal dialog
- **Tabs**: Tab navigation component
- **Accordion**: Collapsible content sections
- **Avatar**: User profile image/initials
- **Badge**: Status/label badges
- **Checkbox**: Checkbox input
- **Select**: Dropdown select
- **Calendar**: Date picker
- **Toast**: Notification toasts (Sonner)
- **Tooltip**: Hover tooltips
- **Popover**: Popover menus
- **Dropdown Menu**: Context menus
- **Scroll Area**: Custom scrollable areas
- **Separator**: Divider lines
- **Skeleton**: Loading placeholders
- **Slider**: Range slider
- **Switch**: Toggle switch
- **Table**: Data tables
- **Tabs**: Tab navigation
- **Progress**: Progress bars

### 2.2 Custom Components

#### Navigation
- **Header**: Top navigation bar with logo and actions
- **BottomNav**: Fixed bottom navigation with 5 tabs (Home, Explore, Stories, Bookings, Profile)
- **NavLink**: Navigation link component

#### Temple Components
- **TempleCard**: Displays temple information (3 variants: default, compact, featured)
- **TempleDetail**: Detailed temple view
- **TempleDetailTabs**: Tabbed temple detail view (Overview, Sevas, Experiences, Gallery)
- **TempleGallery**: Image gallery for temples
- **TempleExperiences**: Social posts tagged with temple
- **TempleReviews**: Reviews/ratings (deprecated, replaced by Experiences)
- **SevaCard**: Service/booking card

#### Freelancer Components
- **FreelancerCard**: Displays freelancer information (2 variants: default, compact)
- **FreelancerProfile**: Detailed freelancer profile page

#### Social Components
- **SocialFeed**: Social media feed
- **SocialFeedEnhanced**: Enhanced social feed with stories
- **CreatePostScreen**: Create new post
- **CreatePostEnhanced**: Enhanced post creation with tagging
- **StoryCarousel**: Instagram-style story carousel
- **CommentsSheet**: Comments modal/sheet
- **ReportPostSheet**: Report post functionality

#### Booking Components
- **BookingFlow**: Multi-step booking process
- **BookingsScreen**: List of user bookings
- **SevaCard**: Service card for booking

#### Profile Components
- **ProfileScreen**: User profile page
- **FamilyTreeVisual**: Family tree visualization
- **FamilyTreeScreen**: Family tree management
- **AddFamilyMemberSheet**: Add family member form

#### Group Components
- **GroupPlannerScreen**: Plan group pilgrimages
- **GroupsScreen**: Manage groups

#### Event Components
- **EventPlanningScreen**: Plan events with participants, requirements, suppliers

#### Contribution Components
- **ContributeTempleSheet**: Multi-step form to add new temple

#### Utility Components
- **SearchBar**: Search input component
- **CategoryChips**: Category filter chips
- **SplashScreen**: App splash screen
- **AuthScreen**: Authentication screen
- **RewardsScreen**: Rewards/credits screen
- **ExploreScreen**: Temple exploration/search screen

---

## 3. FEATURES & FUNCTIONALITY

### 3.1 Home Screen Features
- **Hero Section**: Temple image with gradient overlay and inspirational text
- **Search Bar**: Search temples, services, locations
- **Category Filters**: Filter by seva types (Archana, Abhishekam, Homam, Darshan, Special)
- **Popular Temples**: Horizontal scrollable list of featured temples
- **Nearby Temples**: List of nearby temples
- **Quick Actions**: Quick access buttons for common actions
  - Contribute Temple
  - Plan My Events
  - Group Planner
  - My Groups
- **Featured Freelancers**: Horizontal scrollable list of featured freelancers
- **Devotional Quote**: Inspirational quote section with lotus divider

### 3.2 Temple Features
- **Temple Detail View**: Comprehensive temple information
  - Overview tab: Description, timings, location, facilities, etiquettes
  - Sevas tab: Available services with booking
  - Experiences tab: Social posts tagged with temple
  - Gallery tab: Image gallery
- **Temple Booking**: Multi-step booking flow
  - Select seva
  - Choose date and time
  - Add family members
  - Enter gotra, rashi, nakshatra
  - Review and confirm
  - Generate QR code

### 3.3 Freelancer Features
- **Freelancer List**: Browse available freelancers
- **Freelancer Profile**: Detailed profile with:
  - Contact information
  - Services offered
  - Ratings and reviews
  - Experience
  - Location

### 3.4 Social Features
- **Social Feed**: Instagram-style feed with:
  - Stories carousel at top
  - Posts with images, captions, tags
  - Like (Bless), Comment, Share interactions
  - Temple tagging
- **Create Post**: Create new posts with:
  - Image upload
  - Caption
  - Temple tagging
  - Location
- **Comments**: View and add comments on posts
- **Report Post**: Report inappropriate content

### 3.5 Event Planning Features
- **Plan My Events**: Multi-step event planning
  - Step 1: Event Details (occasion, date, location)
  - Step 2: Participants (select from contacts, send invites)
  - Step 3: Requirements (flowers, food, decoration, photography, priest, music, other)
  - Step 4: Review and submit
- **Contact Integration**: Access phone contacts for participant selection
- **Supplier Management**: 
  - Search existing freelancers
  - Add known suppliers manually
  - Invite suppliers (for manually added only)
- **Credits System**: Earn credits for planning events

### 3.6 Contribution Features
- **Contribute Temple**: Multi-step form (4 steps)
  - Step 1: Basic Details (name, deity, location, city, state)
  - Step 2: Timings & Contact (morning/evening timings, contact number)
  - Step 3: Description & History
  - Step 4: Facilities & Gallery
    - Facilities selection
    - Freelancers (add multiple with name, service, contact, email, rate)
    - Etiquettes (with "Others" option and text input)
    - Image gallery

### 3.7 Profile Features
- **User Profile**: View and edit profile
- **Family Tree**: Visualize and manage family tree
- **Add Family Members**: Add family members with gotra, rashi, nakshatra
- **Bookings**: View booking history
- **Rewards**: View earned credits and rewards

### 3.8 Group Features
- **Group Planner**: Plan group pilgrimages
- **Groups Management**: Create and manage groups
- **Group Invitations**: Invite family and friends

### 3.9 Booking Features
- **Booking History**: View all past and upcoming bookings
- **Booking Details**: View booking information, QR codes
- **Booking Status**: Track booking status (confirmed, pending, completed, cancelled)

---

## 4. TECHNICAL STACK

### 4.1 Core Technologies
- **React**: 18.3.1
- **TypeScript**: 5.8.3
- **Vite**: 5.4.19 (Build tool)
- **React Router**: 6.30.1 (Routing)

### 4.2 UI Libraries
- **Radix UI**: Complete component primitives
- **Shadcn UI**: Component library built on Radix
- **Tailwind CSS**: 3.4.17 (Styling)
- **Framer Motion**: 12.29.2 (Animations)
- **Lucide React**: 0.462.0 (Icons)

### 4.3 State Management
- **React Hooks**: useState, useEffect, useContext
- **TanStack Query**: 5.83.0 (Server state management)

### 4.4 Forms
- **React Hook Form**: 7.61.1
- **Zod**: 3.25.76 (Schema validation)
- **@hookform/resolvers**: 3.10.0

### 4.5 Utilities
- **date-fns**: 3.6.0 (Date manipulation)
- **clsx**: 2.1.1 (Conditional classes)
- **tailwind-merge**: 2.6.0 (Merge Tailwind classes)
- **class-variance-authority**: 0.7.1 (Component variants)

### 4.6 Additional Libraries
- **Sonner**: 1.7.4 (Toast notifications)
- **react-day-picker**: 8.10.1 (Date picker)
- **embla-carousel-react**: 8.6.0 (Carousel)
- **recharts**: 2.15.4 (Charts)
- **next-themes**: 0.3.0 (Theme management)

---

## 5. LAYOUT STRUCTURE

### 5.1 App Structure
```
App
├── SplashScreen (initial)
├── AuthScreen (if not authenticated)
└── Main App
    ├── Header (on home tab only)
    ├── Main Content Area
    │   ├── HomeScreen
    │   ├── ExploreScreen
    │   ├── SocialFeedEnhanced
    │   ├── BookingsScreen
    │   ├── RewardsScreen
    │   └── ProfileScreen
    └── BottomNav (fixed bottom navigation)
```

### 5.2 Screen Navigation
- **Tab-based Navigation**: 5 main tabs (Home, Explore, Stories, Bookings, Profile)
- **Full-screen Flows**: Temple detail, Booking flow, Create post, etc.
- **Sheet Modals**: Contribute temple, Add family member, Comments, etc.

### 5.3 Responsive Design
- **Mobile-first**: Designed primarily for mobile devices
- **Max Width**: Content constrained to max-width for larger screens
- **Safe Areas**: Respects device safe areas (notches, home indicators)

---

## 6. COMPONENT PATTERNS

### 6.1 Card Components
- **Temple Card**: 
  - Featured variant: Large image with gradient overlay, rating, name, location
  - Compact variant: Horizontal layout with thumbnail
  - Default variant: Standard card layout
- **Freelancer Card**:
  - Default: Large card with avatar, name, service, rating, description
  - Compact: Smaller card with essential info
- **Seva Card**: Service card with name, price, duration, availability

### 6.2 Button Variants
- **default**: Primary brown background
- **destructive**: Red for delete/remove actions
- **outline**: Transparent with border
- **secondary**: Light background
- **ghost**: Transparent, hover effect only
- **link**: Text link style
- **sacred**: Gradient brown to maroon
- **gold**: Gold gradient (primary CTA)
- **saffron**: Saffron background
- **terracotta**: Terracotta background

### 6.3 Animation Patterns
- **Page Transitions**: Fade in with slide (Framer Motion)
- **Card Hover**: Scale up, shadow increase, border color change
- **Button Active**: Scale down slightly on click
- **Loading States**: Skeleton loaders
- **Toast Notifications**: Slide up from bottom

### 6.4 Form Patterns
- **Multi-step Forms**: Progress indicator, step validation
- **Inline Validation**: Error messages below inputs
- **Required Fields**: Marked with asterisk
- **Form Sheets**: Bottom sheet for forms on mobile

---

## 7. DATA STRUCTURES

### 7.1 Temple Type
```typescript
interface Temple {
  id: string;
  name: string;
  deity: string;
  location: string;
  city: string;
  state: string;
  image: string;
  rating: number;
  reviewCount: number;
  timings: { morning: string; evening: string };
  description: string;
  isPopular?: boolean;
  distance?: string;
  freelancers?: Freelancer[];
  etiquettes?: string[];
  etiquetteOther?: string;
}
```

### 7.2 Freelancer Type
```typescript
interface Freelancer {
  id: string;
  name: string;
  service: string;
  contact: string;
  email?: string;
  rate?: string;
  avatar?: string;
  description?: string;
  services: string[];
  rating?: number;
  reviewCount?: number;
  location?: string;
  experience?: string;
}
```

### 7.3 Event Type
```typescript
interface Event {
  id: string;
  occasion: string;
  date: string;
  location: string;
  templeId?: string;
  templeName?: string;
  participants: EventParticipant[];
  requirements: EventRequirement[];
  status: 'draft' | 'invited' | 'confirmed' | 'completed' | 'cancelled';
  creditsEarned?: number;
  createdAt: string;
  userId: string;
}
```

---

## 8. STYLING PATTERNS

### 8.1 Color Usage
- **Primary Actions**: Use `gold` variant buttons
- **Secondary Actions**: Use `outline` or `ghost` variants
- **Destructive**: Use `destructive` variant
- **Accents**: Use `accent` color for highlights, icons, active states
- **Saffron**: Use for "Popular" badges, special highlights
- **Backgrounds**: Use `background` for main background, `card` for cards

### 8.2 Spacing
- **Section Spacing**: `mb-6` or `mb-8` between major sections
- **Card Padding**: `p-4` or `p-5` for cards
- **Input Padding**: `px-4 py-2` for inputs
- **Button Padding**: Varied by size (sm, default, lg, xl)

### 8.3 Shadows
- **Cards**: Use `shadow-card` for default elevation
- **Hover**: Use `shadow-elevated` on hover
- **Buttons**: Use `shadow-soft` for subtle elevation
- **Gold Elements**: Use `shadow-gold` for gold buttons/accents

### 8.4 Borders
- **Default**: `border border-border`
- **Hover**: `hover:border-accent/30`
- **Active**: `border-accent`
- **Dashed**: `border-dashed` for upload areas

---

## 9. INTERACTION PATTERNS

### 9.1 Navigation
- **Bottom Navigation**: Fixed at bottom, 5 tabs with icons and labels
- **Active State**: Gold color, scale up, background highlight
- **Back Navigation**: Header back button or swipe gesture

### 9.2 Scrolling
- **Horizontal Scroll**: Used for temple cards, freelancer cards, stories
- **Vertical Scroll**: Main content area
- **Scroll Indicators**: Custom scrollbar styling
- **Infinite Scroll**: For feeds (if implemented)

### 9.3 Gestures
- **Tap**: Primary interaction
- **Swipe**: For carousels, stories
- **Long Press**: For context menus (if implemented)

### 9.4 Feedback
- **Loading**: Skeleton loaders, spinners
- **Success**: Toast notifications with checkmark
- **Error**: Toast notifications with error icon
- **Hover**: Visual feedback on interactive elements

---

## 10. ACCESSIBILITY

### 10.1 Keyboard Navigation
- **Focus States**: Visible focus rings
- **Tab Order**: Logical tab order
- **Keyboard Shortcuts**: Standard shortcuts where applicable

### 10.2 Screen Readers
- **ARIA Labels**: Proper labels on interactive elements
- **Alt Text**: Images have descriptive alt text
- **Semantic HTML**: Proper use of semantic elements

### 10.3 Color Contrast
- **Text Contrast**: Meets WCAG AA standards
- **Interactive Elements**: Clear visual distinction

---

## 11. PERFORMANCE OPTIMIZATIONS

### 11.1 Code Splitting
- **Route-based**: Lazy loading for routes
- **Component-based**: Code splitting for heavy components

### 11.2 Image Optimization
- **Lazy Loading**: Images load on scroll
- **Responsive Images**: Appropriate sizes for devices
- **Placeholders**: Placeholder images while loading

### 11.3 Animation Performance
- **GPU Acceleration**: Transform and opacity animations
- **Reduced Motion**: Respects prefers-reduced-motion
- **Optimized Animations**: Efficient keyframe animations

---

## 12. IMPLEMENTATION NOTES

### 12.1 File Structure
```
src/
├── components/        # React components
│   ├── ui/          # Shadcn UI components
│   └── [feature]/   # Feature-specific components
├── pages/           # Page components
├── types/           # TypeScript types
├── data/            # Mock data
├── hooks/           # Custom hooks
├── lib/             # Utilities
└── assets/          # Images, fonts
```

### 12.2 Naming Conventions
- **Components**: PascalCase (e.g., `TempleCard.tsx`)
- **Files**: PascalCase for components, camelCase for utilities
- **Variables**: camelCase
- **Constants**: UPPER_SNAKE_CASE or camelCase

### 12.3 Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Configured for React
- **Prettier**: Code formatting (if configured)
- **Imports**: Absolute imports using `@/` alias

---

## 13. KEY FEATURES SUMMARY

1. **Temple Discovery**: Browse, search, filter temples
2. **Seva Booking**: Multi-step booking with family members
3. **Freelancer Directory**: Browse and contact service providers
4. **Social Feed**: Share experiences, view temple-tagged posts
5. **Event Planning**: Plan events with participants and suppliers
6. **Temple Contribution**: Add new temples with detailed information
7. **Group Planning**: Plan group pilgrimages
8. **Family Tree**: Manage family members for bookings
9. **Rewards System**: Earn credits for activities
10. **Profile Management**: User profile and settings

---

## 14. FUTURE ENHANCEMENTS (Noted in Code)

- Dark mode support (CSS variables defined)
- Additional animation variants
- Enhanced accessibility features
- Performance optimizations
- Additional social features

---

This document serves as a complete reference for recreating or maintaining the Seva Connect Karma web application with the exact same look, feel, and functionality.

