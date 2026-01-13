# Interactive Atelier - Niche Perfumery Experience

## Core Interactive Components

### 1. Interactive Thermodynamic Charts (Left Panel)
- **Molecular Structure Visualizer**: Interactive 3D molecular models that rotate and respond to mouse movement
- **Thermodynamic Chart**: Real-time temperature/pressure curves that animate when users hover over different fragrance notes
- **Molecular Formula Display**: Shows chemical formulas (C15H24 for Patchouli, C10H16 for Limonene) with animated bonds
- **Ingredient Selector**: Click on molecular structures to add them to the flask
- **Properties Panel**: Displays volatility, longevity, and intensity metrics with animated progress bars

### 2. The Flask - 3D Laboratory Beaker (Center)
- **3D Beaker Animation**: CSS-transformed container with realistic glass reflection effects
- **Drop Animation System**: When ingredients are selected, animated "drops" fall into the flask with physics-based motion
- **Color Glow Effects**: Each ingredient adds a unique colored glow (amber for ambergris, green for vetiver, blue for iris)
- **Liquid Level Indicator**: Shows the current "fill level" of the fragrance composition
- **Maturation Progress Bar**: Visual indicator showing the "aging" process of the fragrance
- **Bubble Effects**: Subtle animated bubbles rise from the bottom when ingredients are added

### 3. Fragrance Discovery Quiz (Right Panel)
- **Question Flow System**: 3-step discovery process with smooth transitions
  - Question 1: "When do you bloom?" [Dawn (Fresh, Citrus) vs Dusk (Warm, Sensual)]
  - Question 2: "How do you want to be remembered?" [Subtle (Intimate, Close) vs Power (Bold, Lasting)]
  - Question 3: "What element calls to you?" [Floral (Rose, Jasmine, Iris) vs Mineral (Amber, Musk, Vetiver)]
- **Interactive Answer Cards**: Flip-card animations for each option
- **Progress Indicator**: Shows quiz completion with molecular-inspired design
- **Results Algorithm**: Combines answers to suggest personalized fragrance profiles
- **Formula Generator**: Creates a unique "formula" based on quiz results (e.g., "Formula 7B: Dawn-Subtle-Floral")

### 4. W.I.P Concept Integration
- **Laboratory Notes**: Handwritten-style annotations that appear during interactions
- **Raw Formula Display**: Shows chemical compositions and molecular weights
- **Progress Tracking**: Visual indicators showing the "maturation" of the fragrance
- **Experimental Status**: Labels like "Compound in Progress", "Maturing", "Ready for Testing"
- **Time-based Elements**: Shows "days left to mature" with countdown timers

## Multi-turn Interaction Loops

### Fragrance Creation Workflow
1. User explores molecular structures in left panel
2. Clicks on ingredients to add them to the flask
3. Watches drop animations and color changes
4. Takes the discovery quiz to refine the profile
5. Receives personalized formula recommendation
6. Can modify ingredients based on quiz results
7. Saves creation to personal "Archives"

### Discovery Quiz Flow
1. User starts quiz from right panel
2. Answers Question 1 with animated card selection
3. Progress indicator updates with smooth animation
4. Question 2 appears with different card animations
5. Question 3 completes the profile
6. Results page shows recommended molecular combinations
7. User can restart quiz or proceed to create fragrance

### Laboratory Exploration
1. User navigates between Atelier, Lab, and Archives
2. Each page maintains the glassmorphism aesthetic
3. Smooth page transitions with molecule-inspired animations
4. Consistent interaction patterns across all sections
5. Progress and creations persist across sessions

## Technical Implementation Notes
- All interactions use Framer Motion for smooth, physics-based animations
- Mouse tracking for molecular rotation and thermodynamic chart responses
- CSS transforms and filters for 3D flask effects and glassmorphism
- State management for quiz progress, ingredient selection, and fragrance creation
- Responsive design ensuring mobile-first approach with touch-friendly interactions