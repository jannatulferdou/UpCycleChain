// Mock data for UpCycleChain website

export const kpiData = [
  {
    id: 1,
    label: "Avg Sale Price",
    value: "৳850",
    change: "+20%",
    trend: "up",
    description: "Treatment group vs ৳708 control"
  },
  {
    id: 2,
    label: "Artisan Income",
    value: "৳12,450",
    change: "+25%",
    trend: "up",
    description: "Per artisan per cycle"
  },
  {
    id: 3,
    label: "Time-to-List",
    value: "18 hrs",
    change: "-30%",
    trend: "down",
    description: "Down from 26 hrs baseline"
  },
  {
    id: 4,
    label: "Valorisation/kg",
    value: "৳285",
    change: "+20%",
    trend: "up",
    description: "Up from ৳238/kg baseline"
  }
];

export const products = [
  {
    id: 1,
    title: "Upcycled Kantha Tote Bag",
    price: 1250,
    priceUsd: 10,
    fabric: "Cotton",
    color: "Indigo",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1588195415442-3ea1e61e1322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 85,
    description: "Hand-stitched kantha tote made from repurposed sari fabric with traditional running stitch.",
    artisan: "Rahima Begum",
    qrCode: "UC-2024-001-KTB"
  },
  {
    id: 2,
    title: "Patchwork Cushion Cover",
    price: 680,
    priceUsd: 5.5,
    fabric: "Mixed Cotton",
    color: "Multicolor",
    category: "Home",
    image: "https://images.unsplash.com/photo-1556983852-43bf21186b2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 92,
    description: "Vibrant patchwork cushion cover crafted from textile remnants.",
    artisan: "Fatima Khatun",
    qrCode: "UC-2024-002-PCC"
  },
  {
    id: 3,
    title: "Blockprint Table Runner",
    price: 950,
    priceUsd: 7.8,
    fabric: "Voile",
    color: "Terracotta",
    category: "Home",
    image: "https://images.unsplash.com/photo-1669267548251-87f819d9b876?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 78,
    description: "Hand-block printed table runner with traditional motifs.",
    artisan: "Nasima Akter",
    qrCode: "UC-2024-003-BTR"
  },
  {
    id: 4,
    title: "Recycled Denim Apron",
    price: 890,
    priceUsd: 7.2,
    fabric: "Denim",
    color: "Blue",
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1747122478382-118f5234d75d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 88,
    description: "Durable work apron made from factory denim offcuts.",
    artisan: "Kulsum Bibi",
    qrCode: "UC-2024-004-RDA"
  },
  {
    id: 5,
    title: "Jamdani Scarf Upcycle",
    price: 1580,
    priceUsd: 13,
    fabric: "Muslin",
    color: "Ivory",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1613559599645-f218887d426e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 95,
    description: "Luxury scarf crafted from jamdani remnants with hand-woven details.",
    artisan: "Jharna Das",
    qrCode: "UC-2024-005-JSU"
  },
  {
    id: 6,
    title: "Quilted Wall Hanging",
    price: 2100,
    priceUsd: 17,
    fabric: "Silk Blend",
    color: "Emerald",
    category: "Home",
    image: "https://images.unsplash.com/photo-1556983852-43bf21186b2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800",
    verified: true,
    sellThrough: 72,
    description: "Decorative wall art made from upcycled silk fabric scraps.",
    artisan: "Amina Sultana",
    qrCode: "UC-2024-006-QWH"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rahima Begum",
    role: "Artisan, Gazipur",
    text: "AI design suggestions helped me create products buyers actually want. My income increased by 30% in just 8 weeks.",
    avatar: "https://images.unsplash.com/photo-1613559599645-f218887d426e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    language: "bn"
  },
  {
    id: 2,
    name: "Fatima Khatun",
    role: "Artisan, Dhaka",
    text: "Getting paid instantly via bKash changed everything. No more waiting weeks for payment.",
    avatar: "https://images.unsplash.com/photo-1613559599645-f218887d426e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    language: "bn"
  },
  {
    id: 3,
    name: "Sarah Ahmed",
    role: "Buyer, Amour Bengal",
    text: "The QR traceability gives our customers confidence. We can verify every product's journey from waste to wardrobe.",
    avatar: "https://images.unsplash.com/photo-1613559599645-f218887d426e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200",
    language: "en"
  }
];

export const partners = [
  { name: "Amour Bengal", logo: "AB" },
  { name: "Dhaka Design Co", logo: "DD" },
  { name: "Local Boutiques Network", logo: "LB" },
  { name: "Textile Artisan Cooperative", logo: "TA" }
];

export const teamMembers = [
  {
    id: 1,
    name: "Md Emon Chowdhury",
    role: "Team Lead & Researcher",
    email: "mdemonchawdhury72@gmail.com",
    linkedin: "https://linkedin.com",
    github: null,
    image: "https://images.unsplash.com/photo-1753802864961-d0c2fc2e3d98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
  },
  {
    id: 2,
    name: "Jannatul Ferdous",
    role: "Tech Lead",
    email: "jannatul.ferdous@example.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    image: "https://images.unsplash.com/photo-1753802864961-d0c2fc2e3d98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400"
  }
];

export const timelineData = [
  { week: "0-1", phase: "Preparation", activities: "Recruit artisans, baseline survey, QR setup" },
  { week: "2-3", phase: "Training", activities: "App onboarding, AI design workflow, QC training" },
  { week: "4-7", phase: "Production", activities: "Field data collection, design iteration" },
  { week: "8-9", phase: "Data & Retraining", activities: "Model retraining, marketplace testing" },
  { week: "10", phase: "Reporting", activities: "Final analysis, impact report" }
];

export const budgetData = [
  { category: "Dev/ML", amount: 80000, usd: 640 },
  { category: "Training", amount: 50000, usd: 400 },
  { category: "Field Operations", amount: 60000, usd: 480 },
  { category: "Materials", amount: 45000, usd: 360 },
  { category: "Hardware (QR printers)", amount: 40000, usd: 320 },
  { category: "Marketing", amount: 30000, usd: 240 },
  { category: "Contingency", amount: 25000, usd: 200 },
  { category: "API/Cloud", amount: 25000, usd: 200 }
];

export const chartData = {
  salePriceTrend: [
    { week: 1, treatment: 650, control: 680 },
    { week: 2, treatment: 680, control: 690 },
    { week: 3, treatment: 720, control: 700 },
    { week: 4, treatment: 760, control: 705 },
    { week: 5, treatment: 795, control: 710 },
    { week: 6, treatment: 820, control: 708 },
    { week: 7, treatment: 840, control: 710 },
    { week: 8, treatment: 850, control: 708 }
  ],
  categoryMix: [
    { name: "Bags", value: 35 },
    { name: "Home", value: 30 },
    { name: "Apparel", value: 20 },
    { name: "Accessories", value: 15 }
  ],
  sellThrough: [
    { category: "Bags", rate: 88 },
    { category: "Home", rate: 82 },
    { category: "Apparel", rate: 78 },
    { category: "Accessories", rate: 92 }
  ]
};

export const faqData = [
  {
    question: "How do artisans receive payments?",
    answer: "Artisans receive instant payouts via bKash or Nagad mobile money as soon as their product passes QC and is listed. No waiting periods."
  },
  {
    question: "What QC standards are enforced?",
    answer: "Each product must pass a 7-point checklist covering stitching quality, design accuracy, cleanliness, and sizing before approval."
  },
  {
    question: "What devices are supported?",
    answer: "The AI model works on any Android phone with 2GB+ RAM running Android 8.0+. Works offline after initial download."
  },
  {
    question: "How is data privacy handled?",
    answer: "All artisan data is encrypted, anonymized for analytics, and stored on secure cloud infrastructure. No PII is shared with third parties."
  },
  {
    question: "What happens if a product doesn't sell?",
    answer: "Products remain listed for 90 days. If unsold, artisans can reclaim materials or opt for donation to community programs."
  },
  {
    question: "Can this scale beyond Bangladesh?",
    answer: "Yes. The system is designed to be culturally adaptable—design recommendations and workflows can be retrained for any regional textile tradition."
  }
];

export const hypotheses = [
  {
    id: "H1",
    title: "+20% Sale Price",
    description: "Treatment group products will command higher prices due to AI-optimized designs"
  },
  {
    id: "H2",
    title: "−30% Time-to-List",
    description: "Streamlined workflow reduces time from fabric intake to marketplace listing"
  },
  {
    id: "H3",
    title: "+25% Income",
    description: "Combined effect of higher prices and faster turnover increases artisan earnings"
  },
  {
    id: "H4",
    title: "+20% Valorisation/kg",
    description: "Better design matching increases economic value extracted per kg of textile waste"
  }
];

export const risks = [
  {
    risk: "Low buyer demand",
    mitigation: "Pre-pilot outreach to Amour Bengal and 5 boutiques; guaranteed purchase commitment for 50 SKUs"
  },
  {
    risk: "Artisan adoption friction",
    mitigation: "Hands-on training, WhatsApp support group, and peer mentor system"
  },
  {
    risk: "QC inconsistency",
    mitigation: "Visual checklist, photo documentation, and 2-tier review process"
  },
  {
    risk: "AI design mismatch",
    mitigation: "Weekly feedback loop and bi-weekly model retraining based on sell-through data"
  },
  {
    risk: "Internet connectivity",
    mitigation: "Offline-first app with SMS fallback for critical data sync"
  },
  {
    risk: "Logistics delays",
    mitigation: "Partner with local courier services; buffer inventory at collection points"
  }
];
