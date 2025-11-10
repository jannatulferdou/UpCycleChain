# UpCycleChain Theme & Typography Guide

## 🎨 Theme System

### Light Mode & Dark Mode
The website now supports both light and dark modes with seamless transitions.

**Toggle Theme:**
- Click the sun/moon icon in the navigation bar
- Theme preference is saved in localStorage
- Respects system preference by default

**Color Mappings:**

#### Light Mode
- Background: `#FAFAF9` (Warm Off-White)
- Text: `#1B1B1B` (Near Black)
- Primary: `#216E5A` (Forest Green)
- Secondary: `#7A5C3E` (Clay Brown)
- Accent: `#F29F05` (Marigold)

#### Dark Mode
- Background: `#0F1419` (Dark Charcoal)
- Text: `#F5F5F5` (Off-White)
- Primary: `#2ECC71` (Bright Green)
- Secondary: `#B8956A` (Light Clay)
- Accent: `#FFB84D` (Light Marigold)

---

## 📝 Typography System

### Font Families

#### 1. **Inter** (Body Text)
```css
--font-sans: 'Inter', system-ui, -apple-system, sans-serif;
```
- Used for: Body text, paragraphs, labels, inputs
- Weights: 400 (Regular), 500 (Medium), 600 (Semi-Bold), 700 (Bold)
- Perfect for readability and accessibility

#### 2. **Space Grotesk** (Display Headlines)
```css
--font-display: 'Space Grotesk', 'Inter', sans-serif;
```
- Used for: H1, H2 headings
- Weights: 500, 600, 700
- Modern, geometric, tech-forward feel

#### 3. **Noto Sans Bengali** (Bengali Text)
```css
--font-bengali: 'Noto Sans Bengali', 'Inter', sans-serif;
```
- Used for: Bengali/Bangla text
- Weights: 400, 500, 600, 700
- Native language support

---

## 🔤 Typography Hierarchy

### Headings

**H1 - Main Page Titles**
- Font: Space Grotesk
- Size: `var(--text-2xl)` (~36-48px)
- Weight: **700 (Bold)**
- Line Height: 1.3
- Letter Spacing: -0.02em
- Example: "Turning textile waste into dignified income"

**H2 - Section Headers**
- Font: Space Grotesk
- Size: `var(--text-xl)` (~28-36px)
- Weight: **700 (Bold)**
- Line Height: 1.4
- Letter Spacing: -0.01em
- Example: "How It Works"

**H3 - Sub-sections**
- Font: Inter
- Size: `var(--text-lg)` (~20-24px)
- Weight: **600 (Semi-Bold)**
- Line Height: 1.4
- Example: "Design Recommender"

**H4 - Card Titles**
- Font: Inter
- Size: `var(--text-base)` (16px)
- Weight: **600 (Semi-Bold)**
- Line Height: 1.5
- Example: "Quality Assessment"

### Body Text

**Paragraph**
- Font: Inter
- Size: `var(--text-base)` (16px)
- Weight: 400 (Regular)
- Line Height: 1.7 (improved readability)
- Example: Regular content text

**Strong/Bold Text**
- Font: Inter
- Weight: **600 (Semi-Bold)**
- Use for: Emphasis, important information
- Example: **Total Payments**, **Cost Price**

**Labels**
- Font: Inter
- Size: `var(--text-base)` (16px)
- Weight: **500 (Medium)**
- Line Height: 1.5
- Example: Form labels, UI labels

**Buttons**
- Font: Inter
- Size: `var(--text-base)` (16px)
- Weight: **600 (Semi-Bold)**
- Line Height: 1.5
- Example: "Join the Pilot", "Try AI Agent"

---

## 💡 Usage Guidelines

### When to Use Bold Text

✅ **Use Bold (600-700) for:**
- All headings (H1-H4)
- Button text
- Navigation items (when active)
- Important metrics/numbers
- Key terms on first mention
- Call-to-action text
- Table headers
- Card titles
- Emphasis in descriptions (e.g., "**Cost Price**: ৳280/kg")

❌ **Don't Bold:**
- Regular paragraph text
- Long descriptions
- Secondary information
- Helper text
- Placeholder text

### Bengali Text Example
```tsx
<p className="bengali-text">
  কালেক্টর পেমেন্ট সিস্টেম
</p>

// Or with lang attribute
<p lang="bn">
  আমরা কি কি সেবা দিবো
</p>
```

### Dark Mode Classes

#### Background Colors
```tsx
// Light & Dark background
<div className="bg-white dark:bg-card">

// Gradient backgrounds
<div className="bg-[#FAFAF9] dark:bg-[#1A1F26]">
```

#### Text Colors
```tsx
// Primary text
<p className="text-[#1B1B1B] dark:text-[#F5F5F5]">

// Secondary text
<p className="text-[#6B7280] dark:text-[#9CA3AF]">

// Brand colors (auto-adjust in dark mode)
<span className="text-[#216E5A] dark:text-[#2ECC71]">
```

#### Borders
```tsx
<div className="border border-[#E5E7EB] dark:border-[#2A2F36]">
```

---

## 🎯 Component Examples

### Hero Section with Proper Typography
```tsx
<section className="bg-gradient-to-br from-[#216E5A]/5 to-[#F29F05]/5 dark:from-[#2ECC71]/5 dark:to-[#FFB84D]/5">
  <div className="container mx-auto max-w-7xl px-4 py-24">
    {/* Badge with Bengali */}
    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full 
                     bg-white/80 dark:bg-card/80 backdrop-blur-sm 
                     border border-[#216E5A]/20 dark:border-[#2ECC71]/20">
      <Sparkles className="text-[#F29F05] dark:text-[#FFB84D]" size={16} />
      <span className="text-[#216E5A] dark:text-[#2ECC71] font-semibold">
        AI-Powered Circular Economy
      </span>
    </span>

    {/* H1 - Automatically bold (700) */}
    <h1 className="mb-6">
      Turning textile waste into dignified income
    </h1>
    
    {/* Bengali subtitle */}
    <h2 className="mb-4 bengali-text">
      আমরা কি কি সেবা দিবো
    </h2>
    
    {/* Paragraph with emphasis */}
    <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-8">
      AI design recommender, QR traceability, instant payouts—built for 
      Bangladesh's <strong>jhut economy</strong>.
    </p>

    {/* Button - Automatically semi-bold (600) */}
    <Button className="bg-[#216E5A] hover:bg-[#165445] 
                       dark:bg-[#2ECC71] dark:hover:bg-[#27AE60]">
      Join the Pilot
    </Button>
  </div>
</section>
```

### Stats Card with Bold Numbers
```tsx
<Card className="p-6 bg-white dark:bg-card">
  {/* Label - Medium weight (500) */}
  <p className="text-[#6B7280] dark:text-[#9CA3AF] mb-2">
    Total Payments
  </p>
  
  {/* Number - Bold for emphasis */}
  <div className="flex items-baseline gap-1">
    <span className="text-3xl font-bold text-[#216E5A] dark:text-[#2ECC71]">
      ৳69,320
    </span>
    <span className="text-sm text-[#6B7280] dark:text-[#9CA3AF]">
      paid out
    </span>
  </div>
</Card>
```

### Quality Grade Badge
```tsx
<Badge className="font-bold border-2" 
       style={{ 
         backgroundColor: '#216E5A20',
         color: '#216E5A',
         borderColor: '#216E5A'
       }}>
  Grade A
</Badge>
```

---

## 🚀 Implementation Checklist

- [x] Google Fonts imported (Inter, Space Grotesk, Noto Sans Bengali)
- [x] Font variables defined in CSS
- [x] Dark mode colors configured
- [x] Typography hierarchy established
- [x] Bold weights set for headings (600-700)
- [x] Line heights optimized for readability
- [x] Theme toggle component created
- [x] Navigation updated with theme toggle
- [x] Dark mode classes added throughout
- [x] Smooth theme transitions
- [x] Bengali text support

---

## 📱 Responsive Typography

The typography automatically scales for different screen sizes through Tailwind's responsive text utilities. The base font size is 16px (1rem), and all typography scales proportionally.

**Mobile (< 768px):**
- H1: ~32-36px
- H2: ~24-28px
- Body: 16px

**Desktop (> 1024px):**
- H1: ~40-48px
- H2: ~32-36px
- Body: 16px

---

## 🎨 Accessibility

- **WCAG AA Compliance**: All text has sufficient contrast ratios in both light and dark modes
- **Font Weights**: Bold text (600-700) improves scannability
- **Line Height**: 1.5-1.7 for body text ensures readability
- **System Font Stack**: Fallbacks ensure text always renders properly
- **Theme Preference**: Respects user's system preference

---

## 🔧 Customization

To customize fonts, edit `/styles/globals.css`:

```css
:root {
  --font-sans: 'YourFont', system-ui, sans-serif;
  --font-display: 'YourDisplayFont', sans-serif;
  --font-bengali: 'YourBengaliFont', sans-serif;
}
```

Then import your fonts at the top of the file:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont...');
```
