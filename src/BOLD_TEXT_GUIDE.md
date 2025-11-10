# Bold Text Reference Guide

## ✅ Text That Should Be Bold

### 1. **All Headings**
```tsx
<h1>Main Page Title</h1>              // 700 weight (automatically)
<h2>Section Header</h2>                // 700 weight (automatically)
<h3>Subsection Title</h3>              // 600 weight (automatically)
<h4>Card/Component Title</h4>          // 600 weight (automatically)
```

### 2. **Metrics & Numbers**
```tsx
// Large statistics
<span className="text-3xl font-bold">৳69,320</span>

// Dashboard metrics  
<div className="font-bold text-2xl">87%</div>

// Counter values
<span className="font-bold">5,234 transactions</span>
```

### 3. **Labels & Field Names**
```tsx
// Form labels (automatically medium weight)
<label>Payment Amount</label>

// Data labels with values
<div>
  <span className="font-semibold">Cost Price:</span> ৳280/kg
</div>

// Table headers
<TableHead className="font-semibold">Collector Name</TableHead>
```

### 4. **Buttons & CTAs**
```tsx
// All button text (automatically semi-bold)
<Button>Join the Pilot</Button>
<Button>Try AI Agent</Button>
<Button>Register Now</Button>
```

### 5. **Navigation Items (Active)**
```tsx
// When navigation item is active
className={currentPage === item.id ? 'font-semibold' : 'font-normal'}
```

### 6. **Badge Text**
```tsx
<Badge className="font-bold">Grade A</Badge>
<Badge className="font-semibold">Premium</Badge>
<Badge className="font-bold">৳420/kg</Badge>
```

### 7. **Important Terms (First Mention)**
```tsx
<p>
  Our <strong>AI Agent</strong> analyzes jhut quality and provides 
  instant pricing recommendations based on <strong>market demand</strong>.
</p>
```

### 8. **Card Titles**
```tsx
<Card>
  <h3 className="font-semibold mb-2">AI Quality Assessment</h3>
  <p>Description text...</p>
</Card>
```

### 9. **Status Indicators**
```tsx
<Badge className="font-bold">
  ✓ Completed
</Badge>

<span className="font-semibold text-green-600">
  Active
</span>
```

### 10. **Prices & Amounts**
```tsx
// Pricing displays
<div>
  <span className="text-sm text-gray-600">Suggested Price</span>
  <span className="text-2xl font-bold text-green-600">৳420</span>
  <span className="text-sm">/kg</span>
</div>
```

---

## ❌ Text That Should NOT Be Bold

### 1. **Body Paragraphs**
```tsx
// Keep regular (400 weight)
<p className="text-gray-600">
  This is a longer description explaining how the platform works.
  It should remain at regular weight for easy reading.
</p>
```

### 2. **Helper Text**
```tsx
<p className="text-sm text-gray-500">
  * Optional field - this is helper text
</p>
```

### 3. **Long Descriptions**
```tsx
<div className="space-y-4">
  <h3 className="font-semibold">Design Recommendations</h3>
  <p className="text-gray-600">
    The AI analyzes your fabric and suggests culturally-tailored 
    designs based on traditional motifs and current market trends.
    Regular paragraph weight for readability.
  </p>
</div>
```

### 4. **Table Cell Content** (except headers)
```tsx
<TableRow>
  <TableCell>Karim Rahman</TableCell>        // Regular
  <TableCell>01712345678</TableCell>         // Regular
  <TableCell className="font-bold">৳18,900</TableCell>  // Bold for amounts
</TableRow>
```

### 5. **Placeholder Text**
```tsx
<Input placeholder="Enter your name" />  // Regular weight
```

### 6. **Timestamps & Dates**
```tsx
<span className="text-sm text-gray-500">
  2 hours ago
</span>
```

---

## 🎯 Font Weight Reference

| Weight | CSS Class | When to Use |
|--------|-----------|-------------|
| 400 | `font-normal` | Body text, paragraphs, descriptions |
| 500 | `font-medium` | Labels, subtle emphasis |
| 600 | `font-semibold` | H3, H4, buttons, important terms |
| 700 | `font-bold` | H1, H2, metrics, prices, badges |

---

## 📋 Quick Examples by Component Type

### Hero Section
```tsx
<section>
  {/* Badge - Semi-bold */}
  <Badge className="font-semibold">AI-Powered</Badge>
  
  {/* H1 - Bold (auto) */}
  <h1>Turning textile waste into dignified income</h1>
  
  {/* Paragraph - Regular */}
  <p className="text-gray-600">
    AI design recommender, QR traceability, instant payouts—built 
    for Bangladesh's jhut economy.
  </p>
  
  {/* Button - Semi-bold (auto) */}
  <Button>Get Started</Button>
</section>
```

### Stats Dashboard
```tsx
<Card>
  {/* Label - Medium */}
  <label className="text-gray-600">Total Revenue</label>
  
  {/* Number - Bold */}
  <div className="text-3xl font-bold text-green-600">
    ৳125,000
  </div>
  
  {/* Description - Regular */}
  <p className="text-sm text-gray-500">
    Last 30 days
  </p>
</Card>
```

### Payment Table
```tsx
<Table>
  <TableHeader>
    {/* Headers - Semi-bold */}
    <TableHead className="font-semibold">Collector</TableHead>
    <TableHead className="font-semibold">Amount</TableHead>
  </TableHeader>
  <TableBody>
    <TableRow>
      {/* Regular text */}
      <TableCell>Karim Rahman</TableCell>
      {/* Bold for money */}
      <TableCell className="font-bold">৳18,900</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Feature Cards
```tsx
<Card>
  {/* Icon container */}
  <div className="...">
    <Camera size={24} />
  </div>
  
  {/* Title - Semi-bold */}
  <h3 className="font-semibold mb-2">
    Capture or Upload Photo
  </h3>
  
  {/* Description - Regular */}
  <p className="text-gray-600">
    Take a photo with your camera or upload an existing image 
    of your jhut fabric for instant AI analysis.
  </p>
</Card>
```

### Quality Grades
```tsx
{/* Grade badge - Bold */}
<Badge className="font-bold text-lg px-4 py-2">
  Grade A
</Badge>

{/* Price - Bold */}
<div className="text-2xl font-bold text-green-600">
  ৳420
</div>
<span className="text-sm text-gray-600">/kg</span>

{/* Description - Regular */}
<p className="text-sm text-gray-600 mt-2">
  Excellent condition, vibrant colors
</p>
```

---

## 🌐 Bengali Text Bold Examples

```tsx
{/* Bengali heading - Bold */}
<h2 className="bengali-text font-bold">
  কালেক্টর পেমেন্ট সিস্টেম
</h2>

{/* Bengali label - Semi-bold */}
<label className="bengali-text font-semibold">
  মোট পেমেন্ট
</label>

{/* Bengali paragraph - Regular */}
<p lang="bn" className="text-gray-600">
  কালেক্টররা যে মানের ঝুট সংগ্রহ করবেন সেই মান অনুযায়ী 
  তাৎক্ষণিক bKash পেমেন্ট পাবেন
</p>

{/* Mixed English-Bengali */}
<div>
  <span className="font-semibold">পেমেন্ট:</span> ৳18,900
</div>
```

---

## 🎨 Dark Mode Bold Text

Bold text automatically inherits dark mode colors. No additional classes needed:

```tsx
{/* Light mode: dark text on light bg */}
{/* Dark mode: light text on dark bg */}
<h2 className="font-bold">
  Platform Services
</h2>

{/* With explicit dark mode color */}
<div className="font-bold text-[#216E5A] dark:text-[#2ECC71]">
  ৳69,320
</div>
```

---

## ✨ Pro Tips

1. **Hierarchy**: Use bold strategically to create visual hierarchy
2. **Scannability**: Bold headings and labels help users scan content quickly
3. **Emphasis**: Use `<strong>` for semantic emphasis within paragraphs
4. **Consistency**: Keep font weights consistent across similar components
5. **Accessibility**: Bold text improves readability for users with visual impairments
6. **Performance**: System fonts (Inter, Space Grotesk) are optimized for bold weights

---

## 🔍 Where to Apply Bold Text - Checklist

- [ ] All H1, H2, H3, H4 headings
- [ ] Button text
- [ ] Badge text
- [ ] Numeric metrics & statistics
- [ ] Price displays
- [ ] Active navigation items
- [ ] Card/section titles
- [ ] Table headers
- [ ] Form labels (medium weight)
- [ ] Important terms on first mention
- [ ] Status indicators
- [ ] Call-to-action text
- [ ] Quality grades
- [ ] Total/summary amounts

---

## 📝 Testing Bold Text

To verify proper bold usage:

1. **Scan Test**: Can you quickly scan the page and identify key sections?
2. **Hierarchy Test**: Is there a clear visual hierarchy from headings → subheadings → body?
3. **Emphasis Test**: Are important terms and values properly emphasized?
4. **Readability Test**: Is body text easy to read (not too bold)?
5. **Consistency Test**: Are similar elements styled consistently?

---

Remember: **Bold text is a design tool for emphasis and hierarchy. Use it intentionally, not everywhere!**
