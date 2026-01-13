# Project Outline - Molecular Perfumery Atelier

## File Structure

```
/mnt/okcomputer/output/
├── index.html              # Main Atelier page with interactive lab
├── lab.html               # Laboratory notes and molecular database
├── archives.html          # Saved fragrance creations and formulas
├── main.js               # Core JavaScript functionality
├── resources/            # Media assets and generated content
│   ├── hero-lab.jpg      # Laboratory hero image
│   ├── molecular-bg.jpg  # Molecular structure background
│   ├── flask-3d.jpg      # 3D flask reference image
│   ├── ingredient-*.jpg  # Individual ingredient images (15+ unique)
│   └── formula-*.jpg     # Formula result images
├── interaction.md        # Interaction design documentation
├── design.md            # Visual design specifications
└── outline.md           # This project outline
```

## Page Organization

### 1. index.html - Interactive Atelier
**Purpose**: Main laboratory interface for fragrance creation
**Layout Structure**:
- Navigation bar with glassmorphism design
- Minimalist header with animated molecular background
- Three-panel interactive workspace:
  - **Left Panel (30%)**: Molecular structure selector with thermodynamic charts
  - **Center Panel (40%)**: 3D flask animation with drop effects
  - **Right Panel (30%)**: Fragrance discovery quiz system
- Progress tracking and W.I.P indicators
- Formula display and maturation timer

**Key Interactive Components**:
- Molecular structure visualizer with 15+ ingredients (Patchouli C15H24, Limonene C10H16, Vanillin C8H8O3, etc.)
- 3D flask with physics-based drop animations and color mixing
- Three-question discovery quiz with flip-card animations
- Real-time formula generation and progress tracking

### 2. lab.html - The Laboratory
**Purpose**: Scientific documentation and molecular database
**Content Sections**:
- Hero section with laboratory equipment imagery
- Molecular database with 20+ fragrance compounds
- Chemical formula reference with interactive 3D models
- Extraction methods and synthesis techniques
- Laboratory notes with handwritten-style annotations
- Temperature and volatility charts for each ingredient

**Interactive Elements**:
- Searchable molecular database
- 3D molecular model viewer
- Comparison tool for ingredient properties
- Laboratory timer for maturation processes

### 3. archives.html - Fragrance Archives
**Purpose**: Personal collection of created fragrances
**Features**:
- Gallery of saved fragrance creations
- Formula cards with glassmorphism design
- Maturation progress for each creation
- Export functionality for formulas
- Personal notes and modifications
- Achievement system for discoveries

**Visual Elements**:
- Grid layout with animated cards
- Progress indicators for maturation
- Formula visualization with molecular structures
- Timeline of creation history

## Technical Implementation

### Core Libraries Integration
- **React Components**: Modular component architecture
- **Tailwind CSS**: Utility-first styling with custom glassmorphism classes
- **Framer Motion**: Smooth animations for molecular interactions
- **Anime.js**: Precise molecular bond animations
- **p5.js**: Interactive thermodynamic visualizations
- **PIXI.js**: Advanced glass effects and molecular glows
- **ECharts.js**: Scientific data visualization
- **Matter.js**: Physics simulation for liquid animations

### State Management
- **Ingredient Selection**: Track selected molecular compounds
- **Quiz Progress**: Manage discovery quiz state and results
- **Formula Generation**: Combine quiz results with ingredient selections
- **Maturation Tracking**: Simulate aging process with timers
- **Navigation**: Handle page transitions and state persistence

### Responsive Design Strategy
- **Mobile-First**: Optimized for touch interactions
- **Tablet Adaptation**: Adjusted panel layouts for medium screens
- **Desktop Enhancement**: Full three-panel experience
- **High-Resolution Support**: 4K optimized graphics and text

### Performance Optimization
- **Lazy Loading**: Load molecular models and images on demand
- **Hardware Acceleration**: CSS transforms for smooth animations
- **Efficient Rendering**: Optimized animation loops
- **Progressive Enhancement**: Core functionality without JavaScript

## Content Requirements

### Molecular Ingredients (15+ unique compounds)
1. **Patchouli** (C15H24) - Earthy, woody base note
2. **Limonene** (C10H16) - Fresh citrus top note
3. **Vanillin** (C8H8O3) - Sweet, warm base note
4. **Coumarin** (C9H6O2) - Sweet, hay-like heart note
5. **Linalool** (C10H18O) - Floral, lavender heart note
6. **Geraniol** (C10H18O) - Rose, floral heart note
7. **Menthol** (C10H20O) - Cool, minty top note
8. **Eugenol** (C10H12O2) - Clove, spicy heart note
9. **Benzaldehyde** (C7H6O) - Almond, cherry top note
10. **Iso E Super** (C16H28O) - Woody, amber base note
11. **Ambroxan** (C16H28O) - Amber, mineral base note
12. **Galaxolide** (C18H26O) - Clean, musky base note
13. **Hedione** (C13H22O3) - Jasmine, floral heart note
14. **Bergamotene** (C15H24) - Citrus, bergamot top note
15. **Vetiverol** (C15H24O) - Earthy, woody base note

### Quiz Question System
- **Question 1**: Vibe preference (Dawn vs Dusk)
- **Question 2**: Intensity preference (Subtle vs Power)
- **Question 3**: Element preference (Floral vs Mineral)
- **Results Algorithm**: 8 unique fragrance profiles based on combinations

### Visual Assets Needed
- Laboratory hero image with beakers and molecular models
- 3D flask reference for animation
- Individual ingredient molecular structure images
- Background textures for glass and liquid effects
- Formula result visualization images

## User Experience Flow

### First-Time Visitor Journey
1. **Landing**: Impressive molecular animation introduction
2. **Discovery**: Guided tour of the three-panel interface
3. **Interaction**: Select first molecular ingredient
4. **Animation**: Watch drop animation in 3D flask
5. **Quiz**: Complete fragrance discovery questionnaire
6. **Results**: Receive personalized formula recommendation
7. **Creation**: Build custom fragrance with guided assistance
8. **Maturation**: Learn about aging process and timing
9. **Archives**: Save creation to personal collection

### Returning User Experience
1. **Quick Access**: Resume previous creations
2. **Formula Refinement**: Modify existing compositions
3. **New Discoveries**: Explore additional molecular combinations
4. **Progress Tracking**: Check maturation status
5. **Advanced Features**: Access laboratory database

This comprehensive structure ensures a sophisticated, educational, and engaging experience that bridges scientific precision with luxury artistry in molecular perfumery.