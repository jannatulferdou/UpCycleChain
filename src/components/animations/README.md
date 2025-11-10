# UpCycleChain Cartoon Animations

A collection of thematic cartoon animations designed specifically for the UpCycleChain platform, visualizing the circular textile economy, artisan empowerment, and sustainable practices.

## Available Animations

### 1. CircularFlowAnimation
Visualizes the complete circular economy cycle: Waste → Process → Product → Income.

**Features:**
- Rotating central recycling icon
- Four nodes representing each stage
- Animated particles flowing along the circular path
- Responsive sizing options

**Props:**
- `size`: `'sm' | 'md' | 'lg'` (default: `'md'`)
- `className`: Optional string

**Usage:**
```tsx
import { CircularFlowAnimation } from './components/animations/CircularFlowAnimation';

<CircularFlowAnimation size="lg" />
```

---

### 2. WasteToProductAnimation
Shows the transformation journey from textile waste to premium artisan products.

**Features:**
- Three-stage process visualization
- Animated arrows showing flow
- Processing sparkles and particles
- Impact statistics display
- SVG-based cartoon illustrations

**Props:**
- `size`: number (width in pixels, default: 300)
- `className`: Optional string

**Usage:**
```tsx
import { WasteToProductAnimation } from './components/animations/WasteToProductAnimation';

<WasteToProductAnimation size={800} />
```

---

### 3. QRScanAnimation
Animated QR code scanning with blockchain verification.

**Features:**
- Scanning line animation
- Corner brackets
- Success checkmark
- Radiating data particles
- Verification badge

**Props:**
- `size`: number (default: 150)
- `className`: Optional string
- `showLabel`: boolean (default: true)

**Usage:**
```tsx
import { QRScanAnimation } from './components/animations/QRScanAnimation';

<QRScanAnimation size={250} showLabel={true} />
```

---

### 4. MoneyFlowAnimation
Visualizes instant mobile money payments to artisans.

**Features:**
- Platform to phone flow
- Animated coin particles
- Amount counter with Bengali Taka symbol (৳)
- Progress indicator
- Success celebration particles

**Props:**
- `size`: number (default: 200)
- `className`: Optional string

**Usage:**
```tsx
import { MoneyFlowAnimation } from './components/animations/MoneyFlowAnimation';

<MoneyFlowAnimation size={250} />
```

---

### 5. ArtisanAnimation
Cartoon illustration of an artisan crafting products.

**Features:**
- Animated sewing motion
- Needle and thread movement
- Craftsmanship sparkles
- Money/income visualization
- Bangladesh flag colors

**Props:**
- `size`: number (default: 200)
- `className`: Optional string

**Usage:**
```tsx
import { ArtisanAnimation } from './components/animations/ArtisanAnimation';

<ArtisanAnimation size={300} />
```

---

### 6. FabricWaveAnimation
Animated fabric strips creating a wave effect for section dividers.

**Features:**
- Five layered fabric strips
- Waving motion animation
- Textile texture pattern
- Floating thread particles
- Customizable colors

**Props:**
- `colors`: string[] (optional, defaults to brand colors)
- `height`: number (default: 200)
- `className`: Optional string

**Usage:**
```tsx
import { FabricWaveAnimation } from './components/animations/FabricWaveAnimation';

<FabricWaveAnimation height={150} />
```

---

### 7. FloatingBadge
Animated floating badge with icon and text.

**Features:**
- Smooth float animation
- Icon support via Lucide React
- Custom positioning
- Hover effects
- Backdrop blur

**Props:**
- `icon`: LucideIcon (required)
- `text`: string (required)
- `color`: string (optional)
- `delay`: number (optional)
- `position`: { x: number, y: number } (optional)

**Usage:**
```tsx
import { FloatingBadge } from './components/animations/FloatingBadge';
import { Sparkles } from 'lucide-react';

<FloatingBadge 
  icon={Sparkles} 
  text="AI-Powered" 
  position={{ x: 20, y: 10 }} 
  delay={0.5}
/>
```

---

## Theme Support

All animations automatically adapt to dark mode! They detect the current theme and adjust colors accordingly:

**Light Mode Colors:**
- Forest Green: `#216E5A`
- Clay Brown: `#7A5C3E`
- Marigold: `#F29F05`

**Dark Mode Colors:**
- Bright Green: `#2ECC71`
- Tan: `#B8956A`
- Golden Yellow: `#FFB84D`

---

## Implementation Example

Here's a complete example showing how to use multiple animations together:

```tsx
import { CircularFlowAnimation } from './components/animations/CircularFlowAnimation';
import { WasteToProductAnimation } from './components/animations/WasteToProductAnimation';
import { QRScanAnimation } from './components/animations/QRScanAnimation';
import { motion } from 'motion/react';

export function ImpactSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto">
        <h2 className="mb-12 text-center">How It Works</h2>
        
        {/* Circular Flow */}
        <div className="mb-16 flex justify-center">
          <CircularFlowAnimation size="lg" />
        </div>

        {/* Process Flow */}
        <div className="mb-16">
          <WasteToProductAnimation size={800} />
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex justify-center">
            <QRScanAnimation size={250} showLabel={true} />
          </div>
          <div className="flex justify-center">
            <MoneyFlowAnimation size={250} />
          </div>
        </div>
      </div>
    </section>
  );
}
```

---

## Animation Philosophy

These animations follow the UpCycleChain design principles:

1. **Sustainable Aesthetics**: Earthy colors and organic movements
2. **Cultural Relevance**: Bangladesh flag colors, Bengali currency symbol
3. **Educational**: Clear visualization of complex processes
4. **Accessible**: High contrast, smooth animations, no flashing
5. **Performance**: Optimized with Motion (Framer Motion) for smooth 60fps

---

## Browser Support

All animations are built with Motion (motion/react) and support:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Performance Tips

1. **Lazy Load**: Use animations within viewport detection for better performance
2. **Reduce Motion**: Respect user preferences for reduced motion
3. **Size Control**: Use appropriate sizes - larger animations are more performant than scaling
4. **Conditional Rendering**: Only render visible animations

```tsx
import { motion } from 'motion/react';

<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }} // Animate only once
>
  <CircularFlowAnimation size="md" />
</motion.div>
```

---

## Customization

All animations accept `className` props for additional styling:

```tsx
<CircularFlowAnimation 
  size="lg" 
  className="my-8 mx-auto" 
/>
```

---

## Future Enhancements

Planned additions:
- Interactive controls (play/pause)
- Accessibility improvements (ARIA labels, reduced motion variants)
- More size presets
- Animation speed controls
- Sound effects (optional)

---

## License

These animations are part of the UpCycleChain project and follow the project's license terms.
