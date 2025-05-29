# MessageYou - Development Specification

## 🏗️ Tech Stack

### Core Framework
- **Next.js v15.3.2** - React framework with App Router
- **React v19** - Latest React with concurrent features
- **Tailwind CSS v4** - Utility-first CSS framework
- **JavaScript (ES2024)** - No TypeScript for MVP speed

### Animation & Effects
- **GSAP** - Professional animations and ScrollTrigger
- **Three.js** - 3D graphics and WebGL effects
- **Phaser 3** - 2D game engine for interactive demos
- **Framer Motion** - React animation library (backup)

### Demo Engine Architecture
- **2D Simulations**: Phaser 3 for interactive scenarios
- **3D Visualizations**: Three.js for immersive experiences
- **AI Simulation**: JSON-based mock responses
- **State Management**: localStorage + React Context

### Data Simulation
- **JSON files** - Mock API responses and entity data
- **localStorage** - Persistent user sessions and preferences
- **Cookies** - User tracking and demo state
- **IndexedDB** - Large file storage simulation

## 📱 Page Architecture

### HomePage (Priority 1)
**File**: `/src/app/page.js`

#### Sections (Each with unique effects):
1. **Hero Section** - Matrix effect background, typing animation
2. **Problem Statement** - Parallax scroll, 3D tilt cards
3. **Solution Overview** - Animated timeline, hover effects
4. **3-Step Process** - Interactive step progression
5. **MVP Features** - Carousel with mini demos
6. **Competitor Comparison** - Animated comparison table
7. **Testimonials** - Rotating testimonial cards
8. **Social Proof** - Counter animations, trust badges
9. **Value Proposition** - Split-screen animation
10. **Feature Highlights** - Grid with hover reveals
11. **Pricing Plans** - Equal height cards with animations
12. **Trust Elements** - Security badges, certifications
13. **Early Adopter CTA** - Multi-level engagement
14. **Footer** - Animated links and social icons

### DemoPage (Priority 2)
**File**: `/src/app/demo/page.js`

#### Demo Levels:
1. **Level 1**: Photo upload simulation
2. **Level 2**: AI entity recognition demo
3. **Level 3**: Public discussion thread
4. **Level 4**: Search functionality
5. **Level 5**: Reporting and tagging
6. **Level 6**: Community voting system
7. **Level 7**: Entity history timeline
8. **Level 8**: Advanced filtering
9. **Level 9**: Business response simulation
10. **Level 10**: Full ecosystem demo

### Additional Pages
- **Pitch Deck** (`/pitch`) - Investor presentation
- **Why Us** (`/why-us`) - Competitive advantages
- **Roadmap** (`/roadmap`) - Development timeline
- **Sign-up** (`/signup`) - Registration simulation

## 🎨 Design System

### Color Palette (Futuristic AI Theme)
```css
/* Primary Colors */
--primary-blue: #00D4FF
--primary-purple: #8B5CF6
--primary-green: #10B981

/* Dark Theme */
--bg-dark: #0A0A0F
--bg-card: #1A1A2E
--text-primary: #FFFFFF
--text-secondary: #A0A0B0

/* Accent Colors */
--accent-cyan: #22D3EE
--accent-pink: #F472B6
--accent-yellow: #FCD34D

/* Gradients */
--gradient-primary: linear-gradient(135deg, #00D4FF, #8B5CF6)
--gradient-secondary: linear-gradient(135deg, #10B981, #22D3EE)
```

### Typography
- **Headings**: Inter, Poppins (futuristic, clean)
- **Body**: System fonts for performance
- **Code**: JetBrains Mono for technical content
- **Accent**: Custom SVG logo + brand name

### Component Library
- **Buttons**: Hover animations, gradient backgrounds
- **Cards**: 3D tilt effects, glass morphism
- **Forms**: Floating labels, validation animations
- **Navigation**: Smooth transitions, active states
- **Modals**: Backdrop blur, slide animations

## 🎭 Animation Effects Pool

### Per-Section Random Assignment
Each section gets 1-3 effects from this pool:

#### Background Effects
- **Matrix Rain** - Falling code characters
- **Particle System** - Floating geometric shapes
- **Gradient Waves** - Animated color transitions
- **Neural Network** - Connected node animations

#### Scroll Effects
- **Parallax Layers** - Multi-depth scrolling
- **Reveal Animations** - Elements appear on scroll
- **Progress Indicators** - Scroll-based progress bars
- **Sticky Elements** - Fixed positioning transitions

#### Interaction Effects
- **3D Tilt** - Mouse-following card rotations
- **Hover Reveals** - Hidden content on hover
- **Click Ripples** - Material design ripple effects
- **Magnetic Buttons** - Mouse attraction effects

#### Text Effects
- **Typing Animation** - Character-by-character reveal
- **Text Morphing** - Word transformation animations
- **Highlight Sweep** - Animated text highlighting
- **Counter Animations** - Number counting up

#### 3D Elements
- **Floating Objects** - Suspended 3D models
- **Rotation Loops** - Continuous 3D rotations
- **Depth Layers** - Z-axis positioning effects
- **Camera Movements** - Automated camera paths

## 🔧 Component Structure

### Layout Components
```
/src/components/layout/
├── Header.js          # Navigation with animations
├── Footer.js          # Animated footer links
├── Navigation.js      # Mobile/desktop nav
└── Layout.js          # Main layout wrapper
```

### UI Components
```
/src/components/ui/
├── Button.js          # Animated buttons
├── Card.js            # 3D tilt cards
├── Modal.js           # Backdrop blur modals
├── Form.js            # Floating label forms
├── Carousel.js        # Feature carousel
└── Loader.js          # Loading animations
```

### Demo Components
```
/src/components/demo/
├── PhotoUpload.js     # File upload simulation
├── EntityMap.js       # AI mapping visualization
├── DiscussionThread.js # Comment system
├── SearchInterface.js  # Search functionality
├── VotingSystem.js    # Community voting
└── Timeline.js        # Entity history
```

### Effect Components
```
/src/components/effects/
├── MatrixRain.js      # Matrix background
├── ParticleSystem.js  # Floating particles
├── ThreeScene.js      # Three.js wrapper
├── PhaserGame.js      # Phaser 3 wrapper
└── ScrollTrigger.js   # GSAP scroll effects
```

## 📦 Package Dependencies

### Core Dependencies
```json
{
  "next": "15.3.2",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "tailwindcss": "^4"
}
```

### Animation Libraries
```json
{
  "gsap": "^3.12.2",
  "three": "^0.160.0",
  "phaser": "^3.70.0",
  "framer-motion": "^10.16.16"
}
```

### Utility Libraries
```json
{
  "clsx": "^2.0.0",
  "lucide-react": "^0.300.0",
  "react-intersection-observer": "^9.5.3"
}
```

## 🎯 Performance Optimization

### Code Splitting
- Dynamic imports for heavy components
- Route-based code splitting
- Component lazy loading

### Asset Optimization
- WebP images with fallbacks
- SVG icons for scalability
- Optimized 3D model loading

### Animation Performance
- GPU-accelerated transforms
- RequestAnimationFrame usage
- Intersection Observer for scroll effects
- Debounced resize handlers

## 🔄 Development Workflow

### Phase 1: Foundation (Days 1-2)
1. Set up component structure
2. Install and configure dependencies
3. Create design system and theme
4. Build layout components

### Phase 2: HomePage (Days 3-5)
1. Hero section with matrix effect
2. Problem/solution sections
3. Feature showcase carousel
4. Pricing plans with animations

### Phase 3: DemoPage (Days 6-8)
1. Photo upload simulation
2. AI entity mapping demo
3. Discussion thread interface
4. Search and filtering

### Phase 4: Polish (Days 9-10)
1. Responsive design testing
2. Animation performance optimization
3. Cross-browser compatibility
4. Final QA and bug fixes

## 🧪 Testing Strategy

### Manual Testing
- Visual regression testing
- Animation smoothness verification
- Responsive design validation
- Cross-browser compatibility

### Performance Testing
- Lighthouse audits
- Core Web Vitals monitoring
- Animation frame rate testing
- Memory usage profiling

### User Experience Testing
- Navigation flow validation
- Demo functionality verification
- Form interaction testing
- Mobile usability testing
