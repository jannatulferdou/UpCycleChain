import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  TrendingUp,
  TrendingDown,
  Package,
  Users,
  DollarSign,
  Recycle,
  QrCode,
  Smartphone,
  ShoppingBag,
  Camera,
  Download,
  Filter,
  Calendar,
  Bell,
  Activity,
  BarChart3,
  Settings,
  FileText,
  Upload,
  Eye,
  Edit,
  Trash2,
  LayoutDashboard,
  Bot,
  Target,
  Cpu,
  CreditCard,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  Network,
  Zap,
  Globe,
  Lock,
  UserCheck,
  LineChart,
  PieChart,
  Loader2,
  RefreshCw,
  CheckCircle,
  AlertCircle,
  Info,
  Wallet,
  ArrowRight,
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Avatar } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Input } from '../components/ui/input';
import { Switch } from '../components/ui/switch';
import { Separator } from '../components/ui/separator';
import { 
  LineChart as RechartsLine, 
  Line, 
  BarChart as RechartsBar, 
  Bar, 
  PieChart as RechartsPie, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  AreaChart, 
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import { DashboardAnimation } from '../components/animations/DashboardAnimation';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { 
  LiveMetricsAnimation,
  SalesFlowAnimation,
  ArtisanWorkAnimation,
  ProductCreationAnimation,
  PaymentFlowAnimation,
  SettingsGearAnimation,
  AIBrainAnimation,
  WasteToProductAnimation,
  BlockchainAnimation,
} from '../components/animations';

interface JhutAnalysisResult {
  quality: {
    score: number;
    grade: string;
    factors: { name: string; value: number }[];
  };
  pricing: {
    costPrice: number;
    suggestedPrice: number;
    profit: number;
    profitMargin: number;
    collectorPayout: number;
  };
  fabricDetails: {
    type: string;
    color: string;
    texture: string;
    weight: string;
  };
  recommendations: {
    title: string;
    demand: number;
    expectedSellThrough: number;
    estimatedRevenue: number;
  }[];
}

export function DashboardPage() {
  const [activeSection, setActiveSection] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [timeRange, setTimeRange] = useState('7d');
  
  // AI Agent states
  const [uploadedJhutImage, setUploadedJhutImage] = useState<string | null>(null);
  const [isAnalyzingJhut, setIsAnalyzingJhut] = useState(false);
  const [jhutAnalysisResult, setJhutAnalysisResult] = useState<JhutAnalysisResult | null>(null);
  const [showJhutCamera, setShowJhutCamera] = useState(false);
  const [jhutCameraError, setJhutCameraError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Navigation items
  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, color: '#216E5A' },
    { id: 'ai-agent', label: 'AI Agent', icon: Bot, color: '#F29F05' },
    { id: 'impact', label: 'Impact Dashboard', icon: Target, color: '#2ECC71' },
    { id: 'tech', label: 'Tech Architecture', icon: Cpu, color: '#7A5C3E' },
    { id: 'sales', label: 'Sales Analytics', icon: BarChart3, color: '#216E5A' },
    { id: 'artisans', label: 'Artisan Network', icon: Users, color: '#F29F05' },
    { id: 'products', label: 'Product Inventory', icon: Package, color: '#2ECC71' },
    { id: 'waste', label: 'Waste Tracking', icon: Recycle, color: '#7A5C3E' },
    { id: 'payments', label: 'Payment System', icon: CreditCard, color: '#216E5A' },
    { id: 'settings', label: 'Settings', icon: Settings, color: '#6B7280' },
  ];

  // Mock data
  const salesData = [
    { date: 'Mon', sales: 12500, orders: 45, growth: 12 },
    { date: 'Tue', sales: 15800, orders: 52, growth: 26 },
    { date: 'Wed', sales: 14200, orders: 48, growth: 14 },
    { date: 'Thu', sales: 18900, orders: 61, growth: 33 },
    { date: 'Fri', sales: 22100, orders: 73, growth: 17 },
    { date: 'Sat', sales: 25400, orders: 82, growth: 15 },
    { date: 'Sun', sales: 19800, orders: 65, growth: -22 },
  ];

  const categoryData = [
    { name: 'Bags', value: 35, color: '#216E5A', sales: 45800 },
    { name: 'Apparel', value: 28, color: '#F29F05', sales: 36700 },
    { name: 'Home', value: 22, color: '#7A5C3E', sales: 28800 },
    { name: 'Accessories', value: 15, color: '#2ECC71', sales: 19600 },
  ];

  const artisanPerformance = [
    { name: 'Fatima', products: 45, sales: 38500, rating: 4.9, trend: 'up', location: 'Dhaka', joined: '2023-01', growth: 23, avatar: 'F' },
    { name: 'Nasrin', products: 38, sales: 32100, rating: 4.8, trend: 'up', location: 'Chittagong', joined: '2023-02', growth: 18, avatar: 'N' },
    { name: 'Rehana', products: 42, sales: 35800, rating: 4.7, trend: 'up', location: 'Dhaka', joined: '2023-03', growth: 31, avatar: 'R' },
    { name: 'Amina', products: 35, sales: 28900, rating: 4.8, trend: 'down', location: 'Sylhet', joined: '2023-04', growth: -8, avatar: 'A' },
    { name: 'Ayesha', products: 40, sales: 34200, rating: 4.9, trend: 'up', location: 'Dhaka', joined: '2023-05', growth: 25, avatar: 'A' },
  ];

  const recentActivities = [
    { id: 1, type: 'sale', user: 'Fatima Rahman', action: 'sold a Jhut Tote Bag', amount: '৳850', time: '2 min ago', icon: ShoppingBag, color: '#2ECC71' },
    { id: 2, type: 'qr', user: 'Nasrin Akter', action: 'scanned QR for product UC-2024-347', time: '5 min ago', icon: QrCode, color: '#216E5A' },
    { id: 3, type: 'upload', user: 'Rehana Begum', action: 'uploaded 3 new products', time: '12 min ago', icon: Camera, color: '#F29F05' },
    { id: 4, type: 'payout', user: 'Amina Khatun', action: 'received bKash payout', amount: '৳2,450', time: '28 min ago', icon: Smartphone, color: '#E74C3C' },
    { id: 5, type: 'sale', user: 'Ayesha Siddiqua', action: 'sold Home Decor Set', amount: '৳1,200', time: '35 min ago', icon: ShoppingBag, color: '#2ECC71' },
  ];

  const wasteMetrics = [
    { month: 'Jan', collected: 320, diverted: 285, co2saved: 142 },
    { month: 'Feb', collected: 380, diverted: 342, co2saved: 171 },
    { month: 'Mar', collected: 420, diverted: 385, co2saved: 192 },
    { month: 'Apr', collected: 450, diverted: 410, co2saved: 205 },
    { month: 'May', collected: 510, diverted: 475, co2saved: 237 },
    { month: 'Jun', collected: 580, diverted: 545, co2saved: 272 },
  ];

  const productInventory = [
    { id: 'UC-001', name: 'Jhut Tote Bag', category: 'Bags', price: 850, stock: 12, artisan: 'Fatima', status: 'active', views: 234 },
    { id: 'UC-002', name: 'Recycled Cushion Cover', category: 'Home', price: 450, stock: 8, artisan: 'Nasrin', status: 'active', views: 189 },
    { id: 'UC-003', name: 'Upcycled Scarf', category: 'Apparel', price: 650, stock: 15, artisan: 'Rehana', status: 'active', views: 312 },
    { id: 'UC-004', name: 'Wall Hanging', category: 'Home', price: 1200, stock: 5, artisan: 'Amina', status: 'low stock', views: 156 },
    { id: 'UC-005', name: 'Laptop Sleeve', category: 'Accessories', price: 950, stock: 0, artisan: 'Ayesha', status: 'out of stock', views: 278 },
  ];

  const salesAnalytics = [
    { period: 'Week 1', revenue: 45200, orders: 142, avgOrder: 318, conversion: 12.3 },
    { period: 'Week 2', revenue: 52800, orders: 168, avgOrder: 314, conversion: 14.1 },
    { period: 'Week 3', revenue: 48900, orders: 155, avgOrder: 315, conversion: 13.2 },
    { period: 'Week 4', revenue: 61500, orders: 195, avgOrder: 315, conversion: 15.8 },
  ];

  const impactMetrics = [
    { label: 'Textile Waste Diverted', value: '2,847', unit: 'kg', icon: Recycle, color: '#2ECC71', trend: '+15.3%' },
    { label: 'CO₂ Emissions Saved', value: '1,234', unit: 'kg', icon: Target, color: '#216E5A', trend: '+12.7%' },
    { label: 'Artisan Income Generated', value: '৳128,500', unit: '', icon: DollarSign, color: '#F29F05', trend: '+23.4%' },
    { label: 'QR Scans (Traceability)', value: '3,456', unit: '', icon: QrCode, color: '#7A5C3E', trend: '+8.9%' },
  ];

  const aiMetrics = [
    { label: 'Design Recommendations', value: '847', trend: '+23%', icon: Sparkles, color: '#F29F05', accuracy: 94.8 },
    { label: 'Quality Checks', value: '1,234', trend: '+18%', icon: Eye, color: '#216E5A', accuracy: 91.2 },
    { label: 'Pattern Recognition', value: '567', trend: '+31%', icon: Network, color: '#2ECC71', accuracy: 96.5 },
    { label: 'AI Accuracy', value: '94.8%', trend: '+2.3%', icon: Target, color: '#7A5C3E', accuracy: 94.8 },
  ];

  const techStackData = [
    { 
      category: 'Frontend', 
      items: ['React', 'TypeScript', 'Tailwind'], 
      icon: Globe, 
      color: '#216E5A',
      status: 'Operational'
    },
    { 
      category: 'Backend', 
      items: ['Node.js', 'Express', 'MongoDB'], 
      icon: Cpu, 
      color: '#F29F05',
      status: 'Operational'
    },
    { 
      category: 'Blockchain', 
      items: ['Ethereum', 'Polygon', 'IPFS'], 
      icon: Lock, 
      color: '#2ECC71',
      status: 'Operational'
    },
    { 
      category: 'AI/ML', 
      items: ['TensorFlow', 'OpenCV', 'Scikit'], 
      icon: Bot, 
      color: '#7A5C3E',
      status: 'Training'
    },
  ];

  const paymentStats = [
    { method: 'bKash', transactions: 1847, amount: 89500, percentage: 45, color: '#E74C3C' },
    { method: 'Nagad', transactions: 1234, amount: 67800, percentage: 34, color: '#F29F05' },
    { method: 'Rocket', transactions: 892, amount: 41200, percentage: 21, color: '#216E5A' },
  ];

  // Jhut Analysis Functions
  const analyzeJhutImage = async (imageSrc: string) => {
    setIsAnalyzingJhut(true);
    setJhutAnalysisResult(null);
    
    // Simulate AI analysis with realistic delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock analysis results with collector payout
    const mockResult: JhutAnalysisResult = {
      quality: {
        score: 87,
        grade: 'A',
        factors: [
          { name: 'Fabric Condition', value: 92 },
          { name: 'Color Vibrancy', value: 85 },
          { name: 'Texture Quality', value: 89 },
          { name: 'Usability', value: 82 }
        ]
      },
      pricing: {
        costPrice: 320,
        suggestedPrice: 480,
        profit: 160,
        profitMargin: 33.3,
        collectorPayout: 95
      },
      fabricDetails: {
        type: 'Cotton Blend',
        color: 'Deep Emerald',
        texture: 'Medium Weight',
        weight: '200 GSM'
      },
      recommendations: [
        { title: 'Kantha Cushion Cover', demand: 94, expectedSellThrough: 90, estimatedRevenue: 1250 },
        { title: 'Block Print Tote Bag', demand: 82, expectedSellThrough: 78, estimatedRevenue: 950 },
        { title: 'Patchwork Table Runner', demand: 68, expectedSellThrough: 72, estimatedRevenue: 780 }
      ]
    };
    
    setJhutAnalysisResult(mockResult);
    setIsAnalyzingJhut(false);
  };

  const handleJhutFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageSrc = e.target?.result as string;
        setUploadedJhutImage(imageSrc);
        analyzeJhutImage(imageSrc);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleJhutCameraCapture = async () => {
    setJhutCameraError(null);
    
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setJhutCameraError('Camera access is not supported in this browser. Please use the upload option instead.');
      return;
    }

    setShowJhutCamera(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setJhutCameraError(null);
      }
    } catch (err: any) {
      console.error('Camera access error:', err);
      setShowJhutCamera(false);
      
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setJhutCameraError('Camera permission denied. Please allow camera access or use the upload option.');
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setJhutCameraError('No camera found. Please use the upload option.');
      } else {
        setJhutCameraError('Unable to access camera. Please use the upload option.');
      }
    }
  };

  const captureJhutPhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(videoRef.current, 0, 0);
        const imageSrc = canvas.toDataURL('image/jpeg');
        setUploadedJhutImage(imageSrc);
        analyzeJhutImage(imageSrc);
        
        // Stop camera stream
        const stream = videoRef.current.srcObject as MediaStream;
        stream?.getTracks().forEach(track => track.stop());
        setShowJhutCamera(false);
      }
    }
  };

  const resetJhutAnalysis = () => {
    setUploadedJhutImage(null);
    setJhutAnalysisResult(null);
    setIsAnalyzingJhut(false);
    setJhutCameraError(null);
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Hero Stats with Animation */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#216E5A]/10 via-[#F29F05]/5 to-[#2ECC71]/10" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2ECC71]/10 mb-4">
                      <Zap className="text-[#2ECC71]" size={16} />
                      <span className="text-sm text-[#2ECC71]">Live Dashboard</span>
                    </div>
                    <h2 className="mb-4">Platform Overview</h2>
                    <p className="text-[#6B7280] max-w-lg">
                      Real-time insights into your circular textile ecosystem. Track sales, impact, and artisan performance.
                    </p>
                  </div>
                  <div className="w-full lg:w-96">
                    <LiveMetricsAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* KPI Cards - Enhanced Design */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Total Revenue',
                  value: '৳128,500',
                  change: '+12.5%',
                  trend: 'up',
                  icon: DollarSign,
                  color: '#216E5A',
                  bgColor: 'bg-[#216E5A]/10',
                  textColor: 'text-[#216E5A]',
                  subtitle: 'This month',
                },
                {
                  title: 'Products Listed',
                  value: '347',
                  change: '+23 new',
                  trend: 'up',
                  icon: Package,
                  color: '#F29F05',
                  bgColor: 'bg-[#F29F05]/10',
                  textColor: 'text-[#F29F05]',
                  subtitle: 'Active items',
                },
                {
                  title: 'Active Artisans',
                  value: '52',
                  change: '+8 joined',
                  trend: 'up',
                  icon: Users,
                  color: '#2ECC71',
                  bgColor: 'bg-[#2ECC71]/10',
                  textColor: 'text-[#2ECC71]',
                  subtitle: 'Network growth',
                },
                {
                  title: 'Waste Diverted',
                  value: '2.8 Tons',
                  change: '+15.3%',
                  trend: 'up',
                  icon: Recycle,
                  color: '#7A5C3E',
                  bgColor: 'bg-[#7A5C3E]/10',
                  textColor: 'text-[#7A5C3E]',
                  subtitle: 'From landfill',
                },
              ].map((kpi, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-lg transition-all group cursor-pointer">
                    <div className="flex items-start justify-between mb-6">
                      <motion.div 
                        className={`p-4 rounded-2xl ${kpi.bgColor} group-hover:scale-110 transition-transform`}
                        whileHover={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 0.5 }}
                      >
                        <kpi.icon className={kpi.textColor} size={28} />
                      </motion.div>
                      <div className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-sm ${kpi.trend === 'up' ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : 'bg-[#E74C3C]/10 text-[#E74C3C]'}`}>
                        {kpi.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        <span className="text-xs">{kpi.change}</span>
                      </div>
                    </div>
                    <h4 className="text-[#6B7280] mb-2">{kpi.title}</h4>
                    <div className={`text-3xl mb-1 ${kpi.textColor}`}>
                      <AnimatedCounter value={kpi.value} />
                    </div>
                    <p className="text-xs text-[#6B7280]">{kpi.subtitle}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts Section - Enhanced Layout */}
            <div className="grid gap-6 lg:grid-cols-3">
              {/* Sales Performance - Larger */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-1">Sales Performance</h3>
                    <p className="text-[#6B7280]">Weekly revenue & order trends</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="text-xs">7D</Button>
                    <Button variant="outline" size="sm" className="text-xs">30D</Button>
                    <Button variant="outline" size="sm" className="text-xs">90D</Button>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <AreaChart data={salesData}>
                    <defs>
                      <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#216E5A" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#216E5A" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="ordersGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F29F05" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#F29F05" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Legend />
                    <Area type="monotone" dataKey="sales" stroke="#216E5A" strokeWidth={3} fill="url(#salesGradient)" name="Revenue (৳)" />
                    <Area type="monotone" dataKey="orders" stroke="#F29F05" strokeWidth={3} fill="url(#ordersGradient)" name="Orders" />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>

              {/* Category Distribution */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-1">Categories</h3>
                    <p className="text-[#6B7280]">Sales distribution</p>
                  </div>
                  <PieChart className="text-[#F29F05]" size={20} />
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsPie>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPie>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {categoryData.map((cat, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span>{cat.name}</span>
                      </div>
                      <span className="text-[#6B7280]">{cat.value}%</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Recent Activities - Enhanced */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="mb-1">Recent Activity</h3>
                  <p className="text-[#6B7280]">Live platform events</p>
                </div>
                <Button variant="outline" size="sm">
                  <Filter size={16} className="mr-2" />
                  Filter
                </Button>
              </div>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-[#F9FAFB] dark:bg-background hover:bg-[#F3F4F6] dark:hover:bg-muted transition-colors"
                  >
                    <div 
                      className="p-3 rounded-xl" 
                      style={{ backgroundColor: `${activity.color}20` }}
                    >
                      <activity.icon size={20} style={{ color: activity.color }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="truncate">{activity.user}</p>
                      <p className="text-sm text-[#6B7280] truncate">{activity.action}</p>
                    </div>
                    <div className="text-right">
                      {activity.amount && (
                        <p className="text-[#216E5A] mb-1">{activity.amount}</p>
                      )}
                      <p className="text-xs text-[#6B7280]">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'ai-agent':
        return (
          <div className="space-y-8">
            {/* AI Header with Animation */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#F29F05] via-[#F29F05]/90 to-[#E68A00]" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                        <Camera size={48} />
                      </div>
                      <div>
                        <h2 className="text-white mb-1">Jhut Quality Analyzer</h2>
                        <p className="text-white/90">AI-Powered Quality Assessment & Pricing</p>
                      </div>
                    </div>
                    <p className="text-white/80 max-w-xl">
                      Upload or capture jhut photos to get instant quality grades, pricing recommendations, collector payouts, and product suggestions
                    </p>
                  </div>
                  <div className="w-full lg:w-80">
                    <AIBrainAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Main Analyzer Interface */}
            <div className="grid gap-8 lg:grid-cols-5">
              {/* Left: Upload/Camera Interface */}
              <div className="lg:col-span-2">
                <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm sticky top-24">
                  <h3 className="mb-4 flex items-center gap-2">
                    <Camera className="text-[#F29F05]" size={24} />
                    Capture or Upload Jhut
                  </h3>
                  
                  {/* Camera View */}
                  <AnimatePresence>
                    {showJhutCamera && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="mb-4"
                      >
                        <div className="relative aspect-square rounded-xl overflow-hidden bg-black">
                          <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3">
                            <motion.button
                              onClick={captureJhutPhoto}
                              className="h-16 w-16 rounded-full bg-white flex items-center justify-center shadow-lg"
                              whileTap={{ scale: 0.9 }}
                            >
                              <div className="h-12 w-12 rounded-full border-4 border-[#F29F05]" />
                            </motion.button>
                            <motion.button
                              onClick={() => {
                                const stream = videoRef.current?.srcObject as MediaStream;
                                stream?.getTracks().forEach(track => track.stop());
                                setShowJhutCamera(false);
                              }}
                              className="h-16 w-16 rounded-full bg-red-500 flex items-center justify-center shadow-lg"
                              whileTap={{ scale: 0.9 }}
                            >
                              <X className="text-white" size={24} />
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Preview Image */}
                  {uploadedJhutImage && !showJhutCamera && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mb-4 relative"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden bg-[#FAFAF9]">
                        <img 
                          src={uploadedJhutImage} 
                          alt="Uploaded jhut" 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <motion.button
                        onClick={resetJhutAnalysis}
                        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-red-500 flex items-center justify-center shadow-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <X className="text-white" size={16} />
                      </motion.button>
                    </motion.div>
                  )}

                  {/* Upload Buttons */}
                  {!uploadedJhutImage && !showJhutCamera && (
                    <div className="space-y-3">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={handleJhutCameraCapture}
                          className="w-full bg-[#F29F05] hover:bg-[#E68A00] h-16"
                          size="lg"
                        >
                          <Camera className="mr-2" size={20} />
                          Open Camera
                        </Button>
                      </motion.div>

                      <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                          <Separator />
                        </div>
                        <div className="relative flex justify-center">
                          <span className="bg-white dark:bg-card px-2 text-[#6B7280]">or</span>
                        </div>
                      </div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          variant="outline"
                          className="w-full border-[#F29F05] text-[#F29F05] hover:bg-[#F29F05] hover:text-white h-16"
                          size="lg"
                        >
                          <Upload className="mr-2" size={20} />
                          Upload Photo
                        </Button>
                      </motion.div>
                      
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleJhutFileUpload}
                        className="hidden"
                      />
                    </div>
                  )}

                  {/* Camera Error Message */}
                  <AnimatePresence>
                    {jhutCameraError && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="mt-4 rounded-lg bg-red-50 border border-red-200 p-4"
                      >
                        <div className="flex items-start gap-3">
                          <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
                          <div className="flex-1">
                            <p className="text-red-800 text-sm">{jhutCameraError}</p>
                          </div>
                          <motion.button
                            onClick={() => setJhutCameraError(null)}
                            className="text-red-500 hover:text-red-700"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <X size={18} />
                          </motion.button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Instructions */}
                  <div className="mt-6 rounded-lg bg-[#F29F05]/10 p-4">
                    <p className="flex items-start gap-2 text-[#F29F05]">
                      <Info size={18} className="mt-0.5 flex-shrink-0" />
                      <span className="text-sm">
                        For best results, capture jhut in good lighting with the entire piece visible
                      </span>
                    </p>
                  </div>
                </Card>
              </div>

              {/* Right: Analysis Results */}
              <div className="lg:col-span-3">
                <AnimatePresence mode="wait">
                  {isAnalyzingJhut && (
                    <motion.div
                      key="analyzing"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                    >
                      <Card className="rounded-2xl border-none bg-white dark:bg-card p-12 shadow-sm text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#F29F05]/10"
                        >
                          <Loader2 className="text-[#F29F05]" size={40} />
                        </motion.div>
                        <h3 className="mb-2">Analyzing Jhut Quality...</h3>
                        <p className="text-[#6B7280] mb-6">
                          AI is examining quality, calculating prices, and generating recommendations
                        </p>
                        <div className="max-w-md mx-auto space-y-3">
                          {[
                            'Detecting fabric type and quality',
                            'Analyzing color and texture',
                            'Calculating market value & payout',
                            'Generating product recommendations'
                          ].map((step, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.3 }}
                              className="flex items-center gap-3 text-left"
                            >
                              <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ delay: index * 0.3, duration: 0.5 }}
                              >
                                <CheckCircle className="text-[#2ECC71]" size={20} />
                              </motion.div>
                              <span className="text-[#6B7280]">{step}</span>
                            </motion.div>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  )}

                  {!isAnalyzingJhut && !jhutAnalysisResult && !uploadedJhutImage && (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <Card className="rounded-2xl border-none bg-gradient-to-br from-[#FAFAF9] to-white dark:from-background dark:to-card p-12 shadow-sm text-center">
                        <motion.div
                          animate={{ 
                            y: [-10, 10, -10],
                            rotate: [0, 5, -5, 0]
                          }}
                          transition={{ duration: 6, repeat: Infinity }}
                          className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#F29F05]/10"
                        >
                          <Camera className="text-[#F29F05]" size={48} />
                        </motion.div>
                        <h3 className="mb-3">Ready to Analyze Jhut!</h3>
                        <p className="text-[#6B7280] max-w-md mx-auto">
                          Upload or capture a photo to get instant quality assessment, pricing, collector payout, and product recommendations
                        </p>
                      </Card>
                    </motion.div>
                  )}

                  {!isAnalyzingJhut && jhutAnalysisResult && (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {/* Quality Score */}
                      <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A] to-[#165445] p-8 text-white shadow-sm">
                        <div className="flex items-start justify-between mb-6">
                          <div>
                            <h3 className="text-white mb-2">Quality Assessment</h3>
                            <p className="text-white/80">AI-powered fabric analysis</p>
                          </div>
                          <Badge className="bg-white/20 text-white text-xl px-4 py-2 border-none">
                            Grade {jhutAnalysisResult.quality.grade}
                          </Badge>
                        </div>

                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white/90">Overall Score</span>
                            <motion.span 
                              className="text-3xl"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                            >
                              <AnimatedCounter value={`${jhutAnalysisResult.quality.score}%`} />
                            </motion.span>
                          </div>
                          <Progress 
                            value={jhutAnalysisResult.quality.score} 
                            className="h-3 bg-white/20"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {jhutAnalysisResult.quality.factors.map((factor, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 + (index * 0.1) }}
                              className="rounded-lg bg-white/10 p-3 backdrop-blur"
                            >
                              <p className="text-white/70 mb-1 text-sm">{factor.name}</p>
                              <div className="flex items-center gap-2">
                                <Progress 
                                  value={factor.value} 
                                  className="h-1.5 bg-white/20 flex-1"
                                />
                                <span className="text-white">{factor.value}%</span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </Card>

                      {/* Collector Payout - Highlighted */}
                      <Card className="rounded-2xl border-none bg-gradient-to-br from-[#2ECC71] to-[#27AE60] p-8 text-white shadow-sm">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                            <Wallet size={32} />
                          </div>
                          <div>
                            <h3 className="text-white mb-1">Jhut Collector Payout</h3>
                            <p className="text-white/80">Instant mobile money transfer</p>
                          </div>
                        </div>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3 }}
                          className="text-center py-6"
                        >
                          <p className="text-white/70 mb-2">Collector Will Receive</p>
                          <p className="text-6xl mb-4">
                            ৳<AnimatedCounter value={jhutAnalysisResult.pricing.collectorPayout.toString()} />
                          </p>
                          <p className="text-white/80">per kg of this jhut</p>
                        </motion.div>
                      </Card>

                      {/* Pricing Analysis */}
                      <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <DollarSign className="text-[#F29F05]" size={24} />
                          Pricing & Profit Analysis
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-6">
                          <div className="rounded-xl bg-[#FAFAF9] dark:bg-background p-4">
                            <p className="text-[#6B7280] mb-2 text-sm">Cost Price (per kg)</p>
                            <motion.p 
                              className="text-2xl text-[#7A5C3E]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.5 }}
                            >
                              ৳<AnimatedCounter value={jhutAnalysisResult.pricing.costPrice.toString()} />
                            </motion.p>
                          </div>

                          <div className="rounded-xl bg-[#216E5A]/5 dark:bg-[#216E5A]/10 p-4">
                            <p className="text-[#6B7280] mb-2 text-sm">Suggested Price (per kg)</p>
                            <motion.p 
                              className="text-2xl text-[#216E5A]"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ delay: 0.6 }}
                            >
                              ৳<AnimatedCounter value={jhutAnalysisResult.pricing.suggestedPrice.toString()} />
                            </motion.p>
                          </div>
                        </div>

                        <Separator className="my-6" />

                        <div className="grid grid-cols-2 gap-4">
                          <div className="rounded-xl bg-[#2ECC71]/5 p-4 border-2 border-[#2ECC71]/20">
                            <p className="text-[#6B7280] mb-2 flex items-center gap-2 text-sm">
                              <TrendingUp size={16} />
                              Expected Profit
                            </p>
                            <motion.p 
                              className="text-3xl text-[#2ECC71]"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.7 }}
                            >
                              ৳<AnimatedCounter value={jhutAnalysisResult.pricing.profit.toString()} />
                            </motion.p>
                          </div>

                          <div className="rounded-xl bg-[#F29F05]/5 p-4 border-2 border-[#F29F05]/20">
                            <p className="text-[#6B7280] mb-2 flex items-center gap-2 text-sm">
                              <Zap size={16} />
                              Profit Margin
                            </p>
                            <motion.p 
                              className="text-3xl text-[#F29F05]"
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.8 }}
                            >
                              <AnimatedCounter value={`${jhutAnalysisResult.pricing.profitMargin.toFixed(1)}%`} />
                            </motion.p>
                          </div>
                        </div>
                      </Card>

                      {/* Fabric Details */}
                      <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <Eye className="text-[#7A5C3E]" size={24} />
                          Fabric Details
                        </h3>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                          {Object.entries(jhutAnalysisResult.fabricDetails).map(([key, value], index) => (
                            <motion.div
                              key={key}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 + (index * 0.1) }}
                              className="rounded-lg bg-[#FAFAF9] dark:bg-background p-4"
                            >
                              <p className="text-[#6B7280] mb-1 capitalize text-sm">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </p>
                              <p>{value}</p>
                            </motion.div>
                          ))}
                        </div>
                      </Card>

                      {/* Product Recommendations */}
                      <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                        <h3 className="mb-6 flex items-center gap-2">
                          <Sparkles className="text-[#F29F05]" size={24} />
                          Recommended Products
                        </h3>

                        <div className="space-y-4">
                          {jhutAnalysisResult.recommendations.map((rec, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.4 + (index * 0.1) }}
                              whileHover={{ x: 5 }}
                              className="rounded-xl border border-[#216E5A]/20 bg-[#FAFAF9] dark:bg-background p-6 cursor-pointer group"
                            >
                              <div className="flex items-start justify-between mb-4">
                                <div>
                                  <h4 className="mb-1">{rec.title}</h4>
                                  <p className="text-[#6B7280] text-sm">
                                    Market demand: <span className="text-[#2ECC71] font-medium">{rec.demand}%</span>
                                  </p>
                                  <p className="text-[#6B7280] text-sm">
                                    Est. revenue: <span className="text-[#F29F05] font-medium">৳{rec.estimatedRevenue}</span>
                                  </p>
                                </div>
                                <Badge className="bg-[#F29F05]/10 text-[#F29F05] hover:bg-[#F29F05]/20 border-none">
                                  {rec.expectedSellThrough}% sell-through
                                </Badge>
                              </div>

                              <div className="mb-2">
                                <div className="flex items-center justify-between text-sm mb-1">
                                  <span className="text-[#6B7280]">Expected Success Rate</span>
                                  <span className="text-[#216E5A] font-medium">{rec.expectedSellThrough}%</span>
                                </div>
                                <Progress value={rec.expectedSellThrough} className="h-2" />
                              </div>

                              <div className="flex items-center justify-between mt-4 pt-4 border-t dark:border-border">
                                <span className="text-[#6B7280] text-sm">View Design Templates</span>
                                <ChevronRight className="text-[#216E5A] group-hover:translate-x-1 transition-transform" size={20} />
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </Card>

                      {/* Action Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button
                            onClick={resetJhutAnalysis}
                            size="lg"
                            className="w-full bg-[#F29F05] hover:bg-[#E68A00] h-14"
                          >
                            <RefreshCw className="mr-2" size={20} />
                            Analyze Another Jhut
                          </Button>
                        </motion.div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        );

      case 'impact':
        return (
          <div className="space-y-8">
            {/* Impact Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2ECC71] to-[#27AE60]" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                        <Target size={48} />
                      </div>
                      <div>
                        <h2 className="text-white mb-1">Impact Dashboard</h2>
                        <p className="text-white/80">Environmental & Social Impact Metrics</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur text-center">
                        <p className="text-white/70 text-sm mb-1">SDG Goals</p>
                        <p className="text-white text-xl">5/17</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur text-center">
                        <p className="text-white/70 text-sm mb-1">Carbon Credits</p>
                        <p className="text-white text-xl">847</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur text-center">
                        <p className="text-white/70 text-sm mb-1">Impact Score</p>
                        <p className="text-white text-xl">9.2/10</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <WasteToProductAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Impact Metrics Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {impactMetrics.map((metric, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-xl transition-all group">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div 
                        className="p-4 rounded-xl" 
                        style={{ backgroundColor: `${metric.color}20` }}
                        whileHover={{ scale: 1.1, rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 0.3 }}
                      >
                        <metric.icon size={28} style={{ color: metric.color }} />
                      </motion.div>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none">
                        {metric.trend}
                      </Badge>
                    </div>
                    <h4 className="text-[#6B7280] mb-2">{metric.label}</h4>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl" style={{ color: metric.color }}>{metric.value}</p>
                      {metric.unit && <span className="text-[#6B7280]">{metric.unit}</span>}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-1">Waste Collection & Diversion</h3>
                    <p className="text-[#6B7280]">Monthly tracking (kg)</p>
                  </div>
                  <Recycle className="text-[#7A5C3E]" size={20} />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBar data={wasteMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="collected" fill="#7A5C3E" radius={[8, 8, 0, 0]} name="Collected (kg)" />
                    <Bar dataKey="diverted" fill="#2ECC71" radius={[8, 8, 0, 0]} name="Diverted (kg)" />
                  </RechartsBar>
                </ResponsiveContainer>
              </Card>

              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-1">CO₂ Emissions Saved</h3>
                    <p className="text-[#6B7280]">Monthly impact (kg)</p>
                  </div>
                  <Target className="text-[#216E5A]" size={20} />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={wasteMetrics}>
                    <defs>
                      <linearGradient id="co2Gradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#216E5A" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#216E5A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Area type="monotone" dataKey="co2saved" stroke="#216E5A" strokeWidth={3} fill="url(#co2Gradient)" name="CO₂ Saved (kg)" />
                  </AreaChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Impact Stories */}
            <Card className="rounded-2xl border-none bg-gradient-to-br from-[#F9FAFB] to-white dark:from-card dark:to-background p-8 shadow-sm">
              <h3 className="mb-6">Impact Highlights</h3>
              <div className="grid gap-6 md:grid-cols-3">
                {[
                  {
                    icon: '🌍',
                    title: 'Environmental Impact',
                    value: '93.8%',
                    desc: 'Waste diversion rate from landfills',
                    color: '#2ECC71'
                  },
                  {
                    icon: '👥',
                    title: 'Social Impact',
                    value: '52',
                    desc: 'Artisans empowered with dignified income',
                    color: '#F29F05'
                  },
                  {
                    icon: '💡',
                    title: 'Innovation Impact',
                    value: '847',
                    desc: 'AI-powered design recommendations',
                    color: '#216E5A'
                  },
                ].map((highlight, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl bg-white dark:bg-card border-2 border-transparent hover:border-[#216E5A]/20 transition-all"
                  >
                    <div className="text-4xl mb-4">{highlight.icon}</div>
                    <p className="text-sm text-[#6B7280] mb-2">{highlight.title}</p>
                    <p className="text-3xl mb-2" style={{ color: highlight.color }}>{highlight.value}</p>
                    <p className="text-sm text-[#6B7280]">{highlight.desc}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'tech':
        return (
          <div className="space-y-8">
            {/* Tech Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7A5C3E] to-[#5D4530]" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                        <Cpu size={48} />
                      </div>
                      <div>
                        <h2 className="text-white mb-1">Tech Architecture</h2>
                        <p className="text-white/80">System Infrastructure & Technology Stack</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
                        <p className="text-white/70 text-sm mb-1">API Requests</p>
                        <p className="text-white text-xl">2.4M/day</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
                        <p className="text-white/70 text-sm mb-1">Uptime</p>
                        <p className="text-white text-xl">99.97%</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <BlockchainAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Tech Stack Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {techStackData.map((tech, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-xl transition-all group">
                    <motion.div 
                      className="p-4 rounded-xl mb-4 inline-block" 
                      style={{ backgroundColor: `${tech.color}20` }}
                      whileHover={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 0.3 }}
                    >
                      <tech.icon size={28} style={{ color: tech.color }} />
                    </motion.div>
                    <h4 className="mb-3">{tech.category}</h4>
                    <div className="space-y-2 mb-4">
                      {tech.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-[#6B7280]">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#216E5A]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${tech.status === 'Operational' ? 'bg-[#2ECC71]' : 'bg-[#F29F05]'} animate-pulse`} />
                      <span className="text-xs text-[#6B7280]">{tech.status}</span>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* System Architecture Flow */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
              <h3 className="mb-8">System Architecture Flow</h3>
              <div className="space-y-4">
                {[
                  { step: 1, title: 'Waste Collection', desc: 'Textile waste sourced from factories & collection centers', icon: Recycle, color: '#7A5C3E' },
                  { step: 2, title: 'AI Analysis', desc: 'Computer vision assesses quality, patterns & composition', icon: Bot, color: '#F29F05' },
                  { step: 3, title: 'Design Recommendation', desc: 'ML algorithms suggest optimal product designs', icon: Sparkles, color: '#216E5A' },
                  { step: 4, title: 'Artisan Production', desc: 'Skilled artisans create products using recommendations', icon: Users, color: '#2ECC71' },
                  { step: 5, title: 'QR Traceability', desc: 'Blockchain-backed product journey tracking', icon: QrCode, color: '#7A5C3E' },
                  { step: 6, title: 'Marketplace Sale', desc: 'Customer purchase triggers instant artisan payout', icon: ShoppingBag, color: '#F29F05' },
                ].map((flow, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-6 p-5 rounded-xl bg-gradient-to-r from-[#F9FAFB] to-white dark:from-background dark:to-card border border-[#E5E7EB] hover:border-[#216E5A]/20 transition-all group"
                  >
                    <motion.div 
                      className="flex-shrink-0 w-14 h-14 rounded-full text-white flex items-center justify-center text-xl shadow-lg" 
                      style={{ backgroundColor: flow.color }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      {flow.step}
                    </motion.div>
                    <div 
                      className="p-3 rounded-lg" 
                      style={{ backgroundColor: `${flow.color}20` }}
                    >
                      <flow.icon size={24} style={{ color: flow.color }} />
                    </div>
                    <div className="flex-1">
                      <h4 className="mb-1">{flow.title}</h4>
                      <p className="text-sm text-[#6B7280]">{flow.desc}</p>
                    </div>
                    {index < 5 && (
                      <ChevronRight className="text-[#6B7280] group-hover:text-[#216E5A] transition-colors" size={20} />
                    )}
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Performance Metrics */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A]/10 to-[#216E5A]/5 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Zap className="text-[#216E5A]" size={24} />
                  <h4>Response Time</h4>
                </div>
                <p className="text-4xl text-[#216E5A] mb-2">47ms</p>
                <p className="text-sm text-[#6B7280]">Average API response</p>
                <Progress value={95} className="mt-4 h-2" />
              </Card>

              <Card className="rounded-2xl border-none bg-gradient-to-br from-[#F29F05]/10 to-[#F29F05]/5 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="text-[#F29F05]" size={24} />
                  <h4>CDN Coverage</h4>
                </div>
                <p className="text-4xl text-[#F29F05] mb-2">147</p>
                <p className="text-sm text-[#6B7280]">Edge locations globally</p>
                <Progress value={88} className="mt-4 h-2" />
              </Card>

              <Card className="rounded-2xl border-none bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/5 p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Lock className="text-[#2ECC71]" size={24} />
                  <h4>Security Score</h4>
                </div>
                <p className="text-4xl text-[#2ECC71] mb-2">A+</p>
                <p className="text-sm text-[#6B7280]">SSL Labs rating</p>
                <Progress value={100} className="mt-4 h-2" />
              </Card>
            </div>
          </div>
        );

      case 'sales':
        return (
          <div className="space-y-8">
            {/* Sales Header with Animation */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#216E5A]/10 via-[#F29F05]/5 to-white dark:from-card dark:to-background" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#216E5A]/10 mb-4">
                      <Activity className="text-[#216E5A]" size={16} />
                      <span className="text-sm text-[#216E5A]">Real-time Analytics</span>
                    </div>
                    <h2 className="mb-2">Sales Analytics</h2>
                    <p className="text-[#6B7280] max-w-lg">
                      Comprehensive sales performance tracking and revenue insights
                    </p>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">Today</p>
                        <p className="text-2xl text-[#216E5A]">৳8,400</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">This Week</p>
                        <p className="text-2xl text-[#F29F05]">৳52,800</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">This Month</p>
                        <p className="text-2xl text-[#2ECC71]">৳208,400</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <SalesFlowAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Key Metrics */}
            <div className="grid gap-6 lg:grid-cols-4">
              {[
                { title: 'Total Revenue', value: '৳208,400', icon: DollarSign, color: '#216E5A', change: '+18.2%' },
                { title: 'Total Orders', value: '660', icon: ShoppingBag, color: '#F29F05', change: '+23.4%' },
                { title: 'Avg Order Value', value: '৳315', icon: Activity, color: '#2ECC71', change: '+5.1%' },
                { title: 'Conversion Rate', value: '14.2%', icon: TrendingUp, color: '#7A5C3E', change: '+2.8%' },
              ].map((metric, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl" style={{ backgroundColor: `${metric.color}20` }}>
                        <metric.icon size={24} style={{ color: metric.color }} />
                      </div>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none">
                        {metric.change}
                      </Badge>
                    </div>
                    <h4 className="text-[#6B7280] mb-2">{metric.title}</h4>
                    <p className="text-3xl" style={{ color: metric.color }}>{metric.value}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Sales Charts */}
            <div className="grid gap-6 lg:grid-cols-3">
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="mb-1">Weekly Performance</h3>
                    <p className="text-[#6B7280]">Revenue & orders by week</p>
                  </div>
                  <BarChart3 className="text-[#216E5A]" size={20} />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsBar data={salesAnalytics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="period" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="revenue" fill="#216E5A" radius={[8, 8, 0, 0]} name="Revenue (৳)" />
                    <Bar dataKey="orders" fill="#F29F05" radius={[8, 8, 0, 0]} name="Orders" />
                  </RechartsBar>
                </ResponsiveContainer>
              </Card>

              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <h3 className="mb-6">Top Products</h3>
                <div className="space-y-4">
                  {[
                    { name: 'Jhut Tote Bag', sales: 234, revenue: 198900, color: '#216E5A' },
                    { name: 'Recycled Scarf', sales: 189, revenue: 122850, color: '#F29F05' },
                    { name: 'Wall Hanging', sales: 156, revenue: 187200, color: '#2ECC71' },
                    { name: 'Laptop Sleeve', sales: 134, revenue: 127300, color: '#7A5C3E' },
                  ].map((product, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#F9FAFB] dark:bg-background">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm">{product.name}</h4>
                        <Badge variant="outline" className="text-xs">{product.sales} sold</Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-[#6B7280] mb-2">
                        <span>৳{product.revenue.toLocaleString()}</span>
                      </div>
                      <Progress value={(product.sales / 234) * 100} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Category Performance */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
              <h3 className="mb-6">Category Performance</h3>
              <div className="grid gap-6 md:grid-cols-4">
                {categoryData.map((cat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-2xl border-2 hover:shadow-lg transition-all"
                    style={{ borderColor: `${cat.color}30` }}
                  >
                    <div className="w-12 h-12 rounded-xl mb-4" style={{ backgroundColor: `${cat.color}20` }} />
                    <h4 className="mb-2">{cat.name}</h4>
                    <p className="text-3xl mb-1" style={{ color: cat.color }}>{cat.value}%</p>
                    <p className="text-sm text-[#6B7280] mb-4">৳{cat.sales.toLocaleString()}</p>
                    <Progress value={cat.value} className="h-2" />
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'artisans':
        return (
          <div className="space-y-8">
            {/* Artisan Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#F29F05]/10 via-[#7A5C3E]/5 to-white dark:from-card dark:to-background" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h2>Artisan Network</h2>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none">
                        52 Active
                      </Badge>
                    </div>
                    <p className="text-[#6B7280] max-w-lg mb-6">
                      Empowering skilled artisans across Bangladesh with dignified income opportunities
                    </p>
                    <div className="flex gap-4">
                      <Button className="bg-[#216E5A] hover:bg-[#165445]">
                        <Users className="mr-2" size={16} />
                        Add Artisan
                      </Button>
                      <Button variant="outline">
                        <Download className="mr-2" size={16} />
                        Export Data
                      </Button>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <ArtisanWorkAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Artisan Stats */}
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: 'Total Artisans', value: '52', icon: Users, color: '#F29F05' },
                { label: 'Avg Income/Month', value: '৳18,500', icon: DollarSign, color: '#216E5A' },
                { label: 'Total Products', value: '347', icon: Package, color: '#2ECC71' },
                { label: 'Avg Rating', value: '4.8⭐', icon: Target, color: '#7A5C3E' },
              ].map((stat, i) => (
                <Card key={i} className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}20` }}>
                      <stat.icon size={20} style={{ color: stat.color }} />
                    </div>
                  </div>
                  <h4 className="text-[#6B7280] mb-1">{stat.label}</h4>
                  <p className="text-2xl" style={{ color: stat.color }}>{stat.value}</p>
                </Card>
              ))}
            </div>

            {/* Artisan Directory */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3>Artisan Directory</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Filter size={16} className="mr-2" />
                    Filter
                  </Button>
                  <Button variant="outline" size="sm">
                    <Calendar size={16} className="mr-2" />
                    Sort
                  </Button>
                </div>
              </div>
              <div className="space-y-4">
                {artisanPerformance.map((artisan, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="rounded-xl border-2 border-transparent hover:border-[#216E5A]/20 p-6 transition-all hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-6">
                          {/* Avatar */}
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="relative"
                          >
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#216E5A] to-[#165445] flex items-center justify-center text-white text-2xl shadow-lg">
                              {artisan.avatar}
                            </div>
                            <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white dark:border-card ${artisan.trend === 'up' ? 'bg-[#2ECC71]' : 'bg-[#E74C3C]'} flex items-center justify-center`}>
                              {artisan.trend === 'up' ? (
                                <TrendingUp size={12} className="text-white" />
                              ) : (
                                <TrendingDown size={12} className="text-white" />
                              )}
                            </div>
                          </motion.div>

                          {/* Info */}
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <h3>{artisan.name}</h3>
                              <Badge variant="outline" className="text-xs">
                                ⭐ {artisan.rating}
                              </Badge>
                              <Badge className={`text-xs ${artisan.growth > 0 ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : 'bg-[#E74C3C]/10 text-[#E74C3C]'}`}>
                                {artisan.growth > 0 ? '+' : ''}{artisan.growth}%
                              </Badge>
                            </div>
                            <div className="grid grid-cols-4 gap-6 text-sm">
                              <div>
                                <p className="text-[#6B7280] mb-1">Location</p>
                                <p>📍 {artisan.location}</p>
                              </div>
                              <div>
                                <p className="text-[#6B7280] mb-1">Products</p>
                                <p className="text-[#F29F05]">📦 {artisan.products}</p>
                              </div>
                              <div>
                                <p className="text-[#6B7280] mb-1">Sales</p>
                                <p className="text-[#216E5A]">💰 ৳{artisan.sales.toLocaleString()}</p>
                              </div>
                              <div>
                                <p className="text-[#6B7280] mb-1">Joined</p>
                                <p>📅 {artisan.joined}</p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye size={16} />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit size={16} />
                          </Button>
                          <Button variant="outline" size="sm" className="text-[#216E5A] hover:text-[#165445]">
                            <UserCheck size={16} />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'products':
        return (
          <div className="space-y-8">
            {/* Products Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2ECC71]/10 via-[#216E5A]/5 to-white dark:from-card dark:to-background" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <h2>Product Inventory</h2>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none">
                        347 Items
                      </Badge>
                    </div>
                    <p className="text-[#6B7280] max-w-lg mb-6">
                      Manage your upcycled product catalog with real-time inventory tracking
                    </p>
                    <div className="flex gap-4">
                      <Button className="bg-[#216E5A] hover:bg-[#165445]">
                        <Upload className="mr-2" size={16} />
                        Add Product
                      </Button>
                      <Button variant="outline">
                        <Download className="mr-2" size={16} />
                        Export
                      </Button>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <ProductCreationAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Inventory Stats */}
            <div className="grid gap-6 md:grid-cols-4">
              {[
                { label: 'Total Products', value: '347', icon: Package, color: '#2ECC71', change: '+23' },
                { label: 'In Stock', value: '312', icon: Activity, color: '#216E5A', change: '+18' },
                { label: 'Low Stock', value: '28', icon: Bell, color: '#F29F05', change: '+5' },
                { label: 'Out of Stock', value: '7', icon: TrendingDown, color: '#E74C3C', change: '-3' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}20` }}>
                        <stat.icon size={24} style={{ color: stat.color }} />
                      </div>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none text-xs">
                        {stat.change}
                      </Badge>
                    </div>
                    <h4 className="text-[#6B7280] mb-2">{stat.label}</h4>
                    <p className="text-3xl" style={{ color: stat.color }}>{stat.value}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Product Table */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card shadow-sm overflow-hidden">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <h3>Product List</h3>
                  <div className="flex gap-2">
                    <Input placeholder="Search products..." className="w-64" />
                    <Button variant="outline" size="sm">
                      <Filter size={16} />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F9FAFB] dark:bg-background">
                    <tr>
                      <th className="text-left p-4 text-sm">Product ID</th>
                      <th className="text-left p-4 text-sm">Name</th>
                      <th className="text-left p-4 text-sm">Category</th>
                      <th className="text-left p-4 text-sm">Price</th>
                      <th className="text-left p-4 text-sm">Stock</th>
                      <th className="text-left p-4 text-sm">Artisan</th>
                      <th className="text-left p-4 text-sm">Views</th>
                      <th className="text-left p-4 text-sm">Status</th>
                      <th className="text-left p-4 text-sm">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productInventory.map((product, index) => (
                      <motion.tr
                        key={index}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b last:border-0 hover:bg-[#F9FAFB] dark:hover:bg-background transition-colors"
                      >
                        <td className="p-4">
                          <code className="px-2 py-1 rounded bg-[#F9FAFB] dark:bg-background text-xs">
                            {product.id}
                          </code>
                        </td>
                        <td className="p-4">{product.name}</td>
                        <td className="p-4">
                          <Badge variant="outline" className="text-xs">{product.category}</Badge>
                        </td>
                        <td className="p-4 text-[#216E5A]">৳{product.price}</td>
                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span>{product.stock}</span>
                            {product.stock < 10 && product.stock > 0 && (
                              <Bell size={14} className="text-[#F29F05]" />
                            )}
                          </div>
                        </td>
                        <td className="p-4">{product.artisan}</td>
                        <td className="p-4 text-[#6B7280]">
                          <div className="flex items-center gap-1">
                            <Eye size={14} />
                            <span className="text-xs">{product.views}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <Badge
                            className={`text-xs border-none
                              ${product.status === 'active' ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : ''}
                              ${product.status === 'low stock' ? 'bg-[#F29F05]/10 text-[#F29F05]' : ''}
                              ${product.status === 'out of stock' ? 'bg-[#E74C3C]/10 text-[#E74C3C]' : ''}
                            `}
                          >
                            {product.status}
                          </Badge>
                        </td>
                        <td className="p-4">
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye size={14} />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit size={14} />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-[#E74C3C]">
                              <Trash2 size={14} />
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        );

      case 'waste':
        return (
          <div className="space-y-8">
            {/* Waste Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7A5C3E]/10 via-[#2ECC71]/5 to-white dark:from-card dark:to-background" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#7A5C3E] to-[#5D4530]">
                        <Recycle className="text-white" size={32} />
                      </div>
                      <div>
                        <h2 className="mb-1">Waste Tracking</h2>
                        <p className="text-[#6B7280]">Real-time textile waste management</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">This Month</p>
                        <p className="text-2xl text-[#7A5C3E]">580 kg</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">Diversion Rate</p>
                        <p className="text-2xl text-[#2ECC71]">93.8%</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white dark:bg-card">
                        <p className="text-[#6B7280] text-sm mb-1">CO₂ Saved</p>
                        <p className="text-2xl text-[#216E5A]">272 kg</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <WasteToProductAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Waste Metrics */}
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'Total Collected', value: '2.8 Tons', color: '#7A5C3E', subtitle: 'This month', progress: 87 },
                { title: 'Diverted from Landfill', value: '2.6 Tons', color: '#2ECC71', subtitle: '93.8% rate', progress: 93.8 },
                { title: 'CO₂ Saved', value: '1.2 Tons', color: '#F29F05', subtitle: 'Environmental impact', progress: 78 },
              ].map((metric, i) => (
                <Card key={i} className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                  <h4 className="mb-4">{metric.title}</h4>
                  <p className="text-3xl mb-2" style={{ color: metric.color }}>{metric.value}</p>
                  <p className="text-sm text-[#6B7280] mb-4">{metric.subtitle}</p>
                  <Progress value={metric.progress} className="h-2" />
                </Card>
              ))}
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <h3 className="mb-6">Monthly Waste Collection</h3>
                <ResponsiveContainer width="100%" height={350}>
                  <RechartsBar data={wasteMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                    <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                    <YAxis stroke="#6B7280" fontSize={12} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'white', 
                        border: 'none', 
                        borderRadius: '12px', 
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="collected" fill="#7A5C3E" radius={[8, 8, 0, 0]} name="Collected (kg)" />
                    <Bar dataKey="diverted" fill="#2ECC71" radius={[8, 8, 0, 0]} name="Diverted (kg)" />
                  </RechartsBar>
                </ResponsiveContainer>
              </Card>

              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <h3 className="mb-6">Impact Metrics</h3>
                <div className="space-y-6">
                  {[
                    { label: 'Diversion Rate', value: 93.8, target: 95, color: '#2ECC71' },
                    { label: 'Monthly Goal', value: 87, target: 90, color: '#216E5A' },
                    { label: 'Recycling Quality', value: 96, target: 95, color: '#F29F05' },
                    { label: 'Processing Speed', value: 82, target: 85, color: '#7A5C3E' },
                  ].map((metric, i) => (
                    <div key={i}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-[#6B7280]">{metric.label}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{metric.value}%</span>
                          <span className="text-xs text-[#6B7280]">/ {metric.target}%</span>
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={metric.value} className="h-3" />
                        <div 
                          className="absolute top-0 h-3 w-0.5 bg-white"
                          style={{ left: `${metric.target}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 rounded-xl bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#6B7280] mb-1">Overall Performance</p>
                      <p className="text-3xl text-[#2ECC71]">89.7%</p>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-[#2ECC71]/20 flex items-center justify-center">
                      <Target className="text-[#2ECC71]" size={32} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        );

      case 'payments':
        return (
          <div className="space-y-8">
            {/* Payment Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#216E5A] to-[#165445]" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1 text-white">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-white/10 backdrop-blur">
                        <CreditCard size={48} />
                      </div>
                      <div>
                        <h2 className="text-white mb-1">Payment System</h2>
                        <p className="text-white/80">Instant Mobile Money Payouts</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
                        <p className="text-white/70 text-sm mb-1">Total Payouts</p>
                        <p className="text-white text-xl">৳4.2M</p>
                      </div>
                      <div className="p-4 rounded-xl bg-white/10 backdrop-blur">
                        <p className="text-white/70 text-sm mb-1">Avg Processing Time</p>
                        <p className="text-white text-xl">1.8 sec</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <PaymentFlowAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment Stats */}
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { title: 'Total Transactions', value: '3,973', icon: Activity, color: '#216E5A', change: '+234' },
                { title: 'Total Amount', value: '৳198,500', icon: DollarSign, color: '#F29F05', change: '+18.2%' },
                { title: 'Success Rate', value: '99.8%', icon: TrendingUp, color: '#2ECC71', change: '+0.3%' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm hover:shadow-lg transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 rounded-xl" style={{ backgroundColor: `${stat.color}20` }}>
                        <stat.icon size={24} style={{ color: stat.color }} />
                      </div>
                      <Badge className="bg-[#2ECC71]/10 text-[#2ECC71] border-none">
                        {stat.change}
                      </Badge>
                    </div>
                    <h4 className="text-[#6B7280] mb-2">{stat.title}</h4>
                    <p className="text-3xl" style={{ color: stat.color }}>{stat.value}</p>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Payment Methods */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
              <h3 className="mb-6">Payment Methods Distribution</h3>
              <div className="space-y-6">
                {paymentStats.map((method, i) => (
                  <div key={i} className="p-6 rounded-xl border-2 hover:shadow-md transition-all" style={{ borderColor: `${method.color}30` }}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${method.color}20` }}>
                          <Smartphone style={{ color: method.color }} size={24} />
                        </div>
                        <div>
                          <h4>{method.method}</h4>
                          <p className="text-sm text-[#6B7280]">{method.transactions.toLocaleString()} transactions</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl mb-1" style={{ color: method.color }}>৳{method.amount.toLocaleString()}</p>
                        <p className="text-sm text-[#6B7280]">{method.percentage}% share</p>
                      </div>
                    </div>
                    <Progress value={method.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Transactions */}
            <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3>Recent Transactions</h3>
                <Button variant="outline" size="sm">
                  <Filter size={16} className="mr-2" />
                  Filter
                </Button>
              </div>
              <div className="space-y-3">
                {[
                  { user: 'Fatima Rahman', amount: 2450, method: 'bKash', status: 'completed', time: '2 min ago', icon: ShoppingBag },
                  { user: 'Nasrin Akter', amount: 1850, method: 'Nagad', status: 'completed', time: '5 min ago', icon: ShoppingBag },
                  { user: 'Rehana Begum', amount: 3200, method: 'Rocket', status: 'processing', time: '8 min ago', icon: Smartphone },
                  { user: 'Amina Khatun', amount: 1650, method: 'bKash', status: 'completed', time: '12 min ago', icon: ShoppingBag },
                  { user: 'Ayesha Siddiqua', amount: 2900, method: 'Nagad', status: 'completed', time: '15 min ago', icon: ShoppingBag },
                ].map((tx, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-[#F9FAFB] dark:bg-background hover:bg-[#F3F4F6] dark:hover:bg-muted transition-colors">
                    <div className="p-3 rounded-lg bg-[#216E5A]/10">
                      <tx.icon className="text-[#216E5A]" size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <p>{tx.user}</p>
                        <Badge variant="outline" className="text-xs">{tx.method}</Badge>
                      </div>
                      <p className="text-sm text-[#6B7280]">{tx.time}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#216E5A] mb-1">৳{tx.amount.toLocaleString()}</p>
                      <Badge className={`text-xs border-none ${tx.status === 'completed' ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : 'bg-[#F29F05]/10 text-[#F29F05]'}`}>
                        {tx.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-8">
            {/* Settings Header */}
            <Card className="rounded-3xl border-none overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#6B7280]/10 to-white dark:from-card dark:to-background" />
              <div className="relative p-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-4 rounded-2xl bg-gradient-to-br from-[#216E5A] to-[#165445]">
                        <Settings className="text-white" size={32} />
                      </div>
                      <div>
                        <h2 className="mb-1">Settings</h2>
                        <p className="text-[#6B7280]">Platform configuration & preferences</p>
                      </div>
                    </div>
                  </div>
                  <div className="w-full lg:w-96">
                    <SettingsGearAnimation />
                  </div>
                </div>
              </div>
            </Card>

            {/* Settings Sections */}
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Profile Settings */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#216E5A]/10">
                    <Users className="text-[#216E5A]" size={24} />
                  </div>
                  <h3>Profile Settings</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-[#6B7280] mb-2 block">Organization Name</label>
                    <Input defaultValue="UpCycleChain Bangladesh" />
                  </div>
                  <div>
                    <label className="text-sm text-[#6B7280] mb-2 block">Email</label>
                    <Input defaultValue="admin@upcyclechain.com" type="email" />
                  </div>
                  <div>
                    <label className="text-sm text-[#6B7280] mb-2 block">Phone</label>
                    <Input defaultValue="+880 1234 567890" />
                  </div>
                  <Button className="w-full bg-[#216E5A] hover:bg-[#165445]">
                    Save Changes
                  </Button>
                </div>
              </Card>

              {/* Notification Settings */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#F29F05]/10">
                    <Bell className="text-[#F29F05]" size={24} />
                  </div>
                  <h3>Notifications</h3>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Email Notifications', desc: 'Receive email updates', enabled: true },
                    { label: 'SMS Notifications', desc: 'Receive SMS alerts', enabled: false },
                    { label: 'Push Notifications', desc: 'Browser push notifications', enabled: true },
                    { label: 'Sales Alerts', desc: 'Get notified of new sales', enabled: true },
                  ].map((setting, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <p>{setting.label}</p>
                        <p className="text-sm text-[#6B7280]">{setting.desc}</p>
                      </div>
                      <Switch defaultChecked={setting.enabled} />
                    </div>
                  ))}
                </div>
              </Card>

              {/* Security Settings */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#2ECC71]/10">
                    <Lock className="text-[#2ECC71]" size={24} />
                  </div>
                  <h3>Security</h3>
                </div>
                <div className="space-y-6">
                  {[
                    { label: 'Two-Factor Authentication', desc: 'Add extra security layer', enabled: true },
                    { label: 'Login Alerts', desc: 'Get notified of new logins', enabled: true },
                    { label: 'Session Management', desc: 'Manage active sessions', enabled: false },
                  ].map((setting, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div>
                        <p>{setting.label}</p>
                        <p className="text-sm text-[#6B7280]">{setting.desc}</p>
                      </div>
                      <Switch defaultChecked={setting.enabled} />
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    Change Password
                  </Button>
                </div>
              </Card>

              {/* Integration Settings */}
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-xl bg-[#7A5C3E]/10">
                    <Network className="text-[#7A5C3E]" size={24} />
                  </div>
                  <h3>Integrations</h3>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'bKash API', status: 'connected', color: '#E74C3C' },
                    { name: 'Nagad API', status: 'connected', color: '#F29F05' },
                    { name: 'Blockchain Network', status: 'connected', color: '#216E5A' },
                    { name: 'AI Model Service', status: 'active', color: '#2ECC71' },
                  ].map((integration, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-[#F9FAFB] dark:bg-background">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: `${integration.color}20` }} />
                        <div>
                          <p>{integration.name}</p>
                          <p className="text-xs text-[#6B7280]">{integration.status}</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        Configure
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#F9FAFB] to-[#F3F4F6] dark:from-background dark:to-card flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className={`fixed lg:sticky top-0 left-0 h-screen bg-white dark:bg-card border-r z-50 transition-all duration-300 shadow-xl ${
          sidebarOpen ? 'w-72' : 'w-0 lg:w-20'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b">
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="p-2 rounded-xl bg-gradient-to-br from-[#216E5A] to-[#165445] shadow-lg">
                <Recycle className="text-white" size={24} />
              </div>
              {sidebarOpen && (
                <div>
                  <h3 className="text-[#216E5A]">UpCycleChain</h3>
                  <p className="text-xs text-[#6B7280]">Admin Dashboard</p>
                </div>
              )}
            </motion.div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {navigationItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeSection === item.id
                      ? 'bg-gradient-to-r from-[#216E5A] to-[#165445] text-white shadow-lg'
                      : 'hover:bg-[#F9FAFB] dark:hover:bg-background text-[#6B7280] hover:text-[#216E5A]'
                  }`}
                  whileHover={{ scale: 1.02, x: 2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <item.icon size={20} />
                  {sidebarOpen && <span className="text-sm">{item.label}</span>}
                </motion.button>
              ))}
            </div>
          </nav>

          {/* Toggle Button */}
          <div className="p-4 border-t">
            <Button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              variant="outline"
              className="w-full hover:bg-[#216E5A] hover:text-white hover:border-[#216E5A] transition-all"
            >
              {sidebarOpen ? (
                <>
                  <X size={20} className="mr-2" />
                  <span>Collapse</span>
                </>
              ) : (
                <Menu size={20} />
              )}
            </Button>
          </div>
        </div>
      </motion.aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 lg:hidden z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {/* Header */}
        <div className="border-b bg-white dark:bg-card sticky top-0 z-10 shadow-sm">
          <div className="px-4 lg:px-8 py-6">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                >
                  <Menu size={20} />
                </Button>
                <div>
                  <h2 className="capitalize">{activeSection.replace('-', ' ')}</h2>
                  <p className="text-sm text-[#6B7280]">
                    {new Date().toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm">
                  <Calendar size={16} className="mr-2" />
                  {timeRange === '7d' ? 'Last 7 Days' : timeRange === '30d' ? 'Last 30 Days' : 'Last 90 Days'}
                </Button>
                <Button variant="outline" size="sm" className="relative">
                  <Bell size={16} />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#E74C3C] rounded-full text-xs text-white flex items-center justify-center">
                    5
                  </span>
                </Button>
                <Avatar className="h-10 w-10">
                  <div className="h-full w-full rounded-full bg-gradient-to-br from-[#216E5A] to-[#165445] flex items-center justify-center text-white">
                    A
                  </div>
                </Avatar>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-4 lg:p-8 overflow-y-auto"
          style={{ height: 'calc(100vh - 100px)' }}
        >
          {renderContent()}
        </motion.div>
      </div>
    </div>
  );
}

export default DashboardPage;
