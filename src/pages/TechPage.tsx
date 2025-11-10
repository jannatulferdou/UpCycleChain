import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Camera, Upload, Sparkles, TrendingUp, DollarSign, Package,
  Users, ShoppingBag, QrCode, Smartphone, Bot, Zap, 
  Database, RefreshCw, Shield, CheckCircle, ArrowRight,
  Eye, Cpu, Cloud, MessageSquare, Bell, Wallet, BarChart3,
  ChevronDown, ChevronUp, Info, Layers
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AnimatedCard } from '../components/AnimatedCard';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Separator } from '../components/ui/separator';
import { AIBrainAnimation } from '../components/animations/AIBrainAnimation';
import { BlockchainAnimation } from '../components/animations/BlockchainAnimation';

export function TechPage() {
  const [expandedService, setExpandedService] = useState<number | null>(null);

  const services = [
    {
      icon: Camera,
      title: 'AI Quality Assessment',
      subtitle: 'Instant fabric analysis',
      color: '#216E5A',
      description: 'Upload or capture jhut photos to get AI-powered quality scores, fabric identification, and condition analysis in under 3 seconds.',
      features: [
        'Fabric type detection (cotton, polyester, silk, blend)',
        'Color and pattern recognition',
        'Quality grading (A to F)',
        'Texture and weight estimation',
        'Defect detection'
      ],
      userTypes: ['Artisans', 'Collectors', 'Buyers']
    },
    {
      icon: DollarSign,
      title: 'Smart Pricing Engine',
      subtitle: 'Market-driven valuations',
      color: '#F29F05',
      description: 'Get real-time pricing recommendations based on fabric quality, current market demand, and historical sell-through data.',
      features: [
        'Cost price calculation per kg',
        'Suggested selling price',
        'Expected profit margins',
        'Competitive price analysis',
        'Seasonal pricing adjustments'
      ],
      userTypes: ['Artisans', 'Collectors']
    },
    {
      icon: Sparkles,
      title: 'Design Recommendations',
      subtitle: 'AI-powered creative suggestions',
      color: '#7A5C3E',
      description: 'Receive culturally-tailored design ideas, pattern suggestions, and product recommendations based on fabric characteristics.',
      features: [
        '3-5 design mockups per fabric',
        'Traditional motif matching (kantha, block print)',
        'Product type suggestions (bags, cushions, runners)',
        'Expected sell-through rates',
        'Color palette recommendations'
      ],
      userTypes: ['Artisans']
    },
    {
      icon: Package,
      title: 'QR Traceability',
      subtitle: 'End-to-end tracking',
      color: '#1B9E77',
      description: 'Generate unique QR codes for every item, enabling full supply chain transparency from collection to customer.',
      features: [
        'Unique QR per item/batch',
        'Provenance tracking',
        'Artisan profile linking',
        'Quality verification stamps',
        'Blockchain-ready architecture'
      ],
      userTypes: ['Artisans', 'Buyers', 'Collectors']
    },
    {
      icon: ShoppingBag,
      title: 'Digital Marketplace',
      subtitle: 'Connect artisans to buyers',
      color: '#216E5A',
      description: 'List upcycled products, browse inventory, and complete transactions through a seamless digital marketplace.',
      features: [
        'Product listing with photos',
        'Search and filter by category',
        'Real-time inventory updates',
        'Buyer-artisan messaging',
        'Review and rating system'
      ],
      userTypes: ['Artisans', 'Buyers']
    },
    {
      icon: Wallet,
      title: 'Instant Payouts',
      subtitle: 'Mobile money integration',
      color: '#F29F05',
      description: 'Receive payments instantly through bKash and other mobile money platforms with automated payout processing.',
      features: [
        'bKash/Nagad integration',
        'Same-day payout processing',
        'Transaction history',
        'Automated invoice generation',
        'Multi-currency support'
      ],
      userTypes: ['Artisans']
    },
    {
      icon: BarChart3,
      title: 'Impact Dashboard',
      subtitle: 'Track your contribution',
      color: '#7A5C3E',
      description: 'Monitor your environmental impact, earnings, and contribution to the circular economy with real-time analytics.',
      features: [
        'CO₂ emissions saved tracking',
        'Water conservation metrics',
        'Earnings breakdown',
        'Sales performance analytics',
        'Community impact scores'
      ],
      userTypes: ['Artisans', 'Buyers', 'Collectors']
    },
    {
      icon: MessageSquare,
      title: 'AI Chatbot Assistant',
      subtitle: 'Bangla & English support',
      color: '#1B9E77',
      description: 'Get instant help through conversational AI with voice support in both Bangla and English.',
      features: [
        'Voice and text chat',
        'Bangla language support',
        'Pricing guidance',
        'Design tips and tutorials',
        'Troubleshooting help'
      ],
      userTypes: ['Artisans', 'Buyers']
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      subtitle: 'Stay updated',
      color: '#F29F05',
      description: 'Receive timely alerts about orders, price changes, new buyers, and market trends via SMS and in-app notifications.',
      features: [
        'Order status updates',
        'Price alert notifications',
        'New buyer inquiries',
        'Market trend updates',
        'SMS fallback for offline users'
      ],
      userTypes: ['Artisans', 'Buyers']
    }
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-[#216E5A]/5 via-[#7A5C3E]/5 to-[#F29F05]/5 relative overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-96 h-96 bg-[#216E5A]/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 20, repeat: Infinity }}
        />
        
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24 relative z-10">
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <Badge className="mb-4 bg-[#F29F05]/10 text-[#F29F05] hover:bg-[#F29F05]/20">
                <Layers className="mr-2" size={14} />
                Platform Services & AI Architecture
              </Badge>
            </motion.div>
            <h1 className="mb-6">আমরা কি কি সেবা দিবো</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280] mb-2">
              Our Services & How AI Agent Works
            </p>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              A comprehensive ecosystem powered by edge AI to transform textile waste into dignified income through smart technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Platform Services */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Platform Services</h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              9 core services designed for artisans, collectors, and buyers
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isExpanded = expandedService === index;
              
              return (
                <AnimatedCard key={index} delay={index * 0.05}>
                  <Card className="rounded-2xl border-none bg-white shadow-sm overflow-hidden h-full">
                    <div className="p-6">
                      <motion.div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl mb-4"
                        style={{ backgroundColor: `${service.color}15` }}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon style={{ color: service.color }} size={28} />
                      </motion.div>
                      
                      <h3 className="mb-2">{service.title}</h3>
                      <p className="text-[#6B7280] mb-4">{service.subtitle}</p>
                      
                      <p className="text-[#6B7280] mb-4">{service.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {service.userTypes.map((type, i) => (
                          <Badge 
                            key={i} 
                            variant="outline" 
                            className="text-xs"
                            style={{ 
                              borderColor: `${service.color}30`,
                              color: service.color 
                            }}
                          >
                            {type}
                          </Badge>
                        ))}
                      </div>

                      <motion.button
                        onClick={() => setExpandedService(isExpanded ? null : index)}
                        className="w-full flex items-center justify-between p-3 rounded-lg bg-[#FAFAF9] hover:bg-[#F5F5F4] transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span className="text-[#6B7280]">
                          {isExpanded ? 'Hide' : 'Show'} Features
                        </span>
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </motion.button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-4 space-y-2">
                              {service.features.map((feature, i) => (
                                <motion.div
                                  key={i}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ delay: i * 0.1 }}
                                  className="flex items-start gap-2"
                                >
                                  <CheckCircle 
                                    className="flex-shrink-0 mt-0.5" 
                                    size={16}
                                    style={{ color: service.color }}
                                  />
                                  <span className="text-sm text-[#6B7280]">{feature}</span>
                                </motion.div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* How AI Agent Works */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid lg:grid-cols-2 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="mb-4">AI Agent কিভাবে কাজ করে</h2>
              <p className="text-[#6B7280] mb-2">
                How the AI Agent Works
              </p>
              <p className="text-[#6B7280]">
                Step-by-step breakdown of the AI-powered analysis workflow
              </p>
            </motion.div>

            {/* AI Brain Animation */}
            <motion.div
              className="flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <AIBrainAnimation />
            </motion.div>
          </div>

          <Tabs defaultValue="workflow" className="w-full">
            <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 mb-12">
              <TabsTrigger value="workflow">Workflow</TabsTrigger>
              <TabsTrigger value="architecture">Architecture</TabsTrigger>
              <TabsTrigger value="processing">Processing</TabsTrigger>
            </TabsList>

            <TabsContent value="workflow" className="space-y-8">
              {/* Step-by-step workflow */}
              <div className="grid gap-6 lg:grid-cols-2">
                {[
                  {
                    step: 1,
                    icon: Camera,
                    title: 'Capture or Upload Photo',
                    description: 'Artisan uses smartphone camera or uploads existing photo of jhut fabric',
                    details: [
                      'Open camera from mobile app',
                      'Capture fabric photo in good lighting',
                      'Or upload from gallery',
                      'Image compressed to 512x512px'
                    ],
                    color: '#216E5A',
                    time: '< 1 second'
                  },
                  {
                    step: 2,
                    icon: Cpu,
                    title: 'On-Device AI Processing',
                    description: 'TensorFlow Lite model analyzes the image directly on the phone',
                    details: [
                      'MobileNetV2 extracts visual features',
                      'Custom classification head predicts fabric type',
                      'Color histogram analysis',
                      'Texture pattern recognition',
                      'All processing happens offline'
                    ],
                    color: '#F29F05',
                    time: '2-3 seconds'
                  },
                  {
                    step: 3,
                    icon: Eye,
                    title: 'Quality Assessment',
                    description: 'AI evaluates fabric condition and assigns quality grade',
                    details: [
                      'Checks for stains, tears, damage',
                      'Analyzes color vibrancy',
                      'Evaluates texture smoothness',
                      'Assigns grade A to F',
                      'Calculates overall score 0-100'
                    ],
                    color: '#7A5C3E',
                    time: '1 second'
                  },
                  {
                    step: 4,
                    icon: DollarSign,
                    title: 'Pricing Calculation',
                    description: 'Smart pricing engine determines fair market value',
                    details: [
                      'Looks up fabric type market rates',
                      'Adjusts for quality score',
                      'Considers current demand trends',
                      'Suggests cost and selling price',
                      'Calculates expected profit'
                    ],
                    color: '#1B9E77',
                    time: '< 1 second'
                  },
                  {
                    step: 5,
                    icon: Sparkles,
                    title: 'Design Recommendations',
                    description: 'AI suggests culturally-relevant products and patterns',
                    details: [
                      'Matches fabric to traditional motifs',
                      'Recommends product types (bags, cushions)',
                      'Shows design mockups',
                      'Predicts sell-through rate',
                      'Suggests color combinations'
                    ],
                    color: '#216E5A',
                    time: '2 seconds'
                  },
                  {
                    step: 6,
                    icon: CheckCircle,
                    title: 'Results Delivered',
                    description: 'Complete analysis shown to artisan with actionable insights',
                    details: [
                      'Quality grade and score',
                      'Pricing breakdown',
                      'Profit estimation',
                      'Design suggestions',
                      'Option to save or list on marketplace'
                    ],
                    color: '#F29F05',
                    time: 'Instant'
                  }
                ].map((step, index) => {
                  const StepIcon = step.icon;
                  return (
                    <AnimatedCard key={index} delay={index * 0.1}>
                      <Card className="rounded-2xl border-none bg-white p-6 shadow-sm h-full">
                        <div className="flex items-start gap-4 mb-4">
                          <div 
                            className="flex h-12 w-12 items-center justify-center rounded-full flex-shrink-0"
                            style={{ backgroundColor: `${step.color}20` }}
                          >
                            <span style={{ color: step.color }} className="font-bold">
                              {step.step}
                            </span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="mb-1">{step.title}</h3>
                              <Badge 
                                variant="outline" 
                                style={{ 
                                  borderColor: `${step.color}30`,
                                  color: step.color 
                                }}
                              >
                                {step.time}
                              </Badge>
                            </div>
                            <p className="text-[#6B7280] mb-4">{step.description}</p>
                          </div>
                        </div>

                        <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-4"
                          style={{ backgroundColor: `${step.color}15` }}
                        >
                          <StepIcon style={{ color: step.color }} size={20} />
                        </div>

                        <ul className="space-y-2">
                          {step.details.map((detail, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-[#6B7280]">
                              <div 
                                className="h-1.5 w-1.5 rounded-full flex-shrink-0 mt-1.5"
                                style={{ backgroundColor: step.color }}
                              />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </Card>
                    </AnimatedCard>
                  );
                })}
              </div>

              {/* Total Time */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <Card className="rounded-2xl border-none bg-gradient-to-br from-[#1B9E77] to-[#165445] p-8 text-white shadow-sm text-center">
                  <Zap className="mx-auto mb-4" size={48} />
                  <h3 className="text-white mb-2">Total Processing Time</h3>
                  <div className="text-5xl font-bold mb-2">~7 seconds</div>
                  <p className="text-white/80 max-w-2xl mx-auto">
                    From photo capture to complete analysis with quality grade, pricing, and design recommendations — all processed on-device
                  </p>
                </Card>
              </motion.div>
            </TabsContent>

            <TabsContent value="architecture" className="space-y-8">
              {/* System Architecture */}
              <AnimatedCard delay={0.1}>
                <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                  <h3 className="mb-6 text-center">3-Layer AI Architecture</h3>
                  
                  <div className="grid gap-6 lg:grid-cols-3">
                    {/* Layer 1: Edge AI */}
                    <div className="space-y-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#216E5A]/10 mx-auto">
                        <Smartphone className="text-[#216E5A]" size={32} />
                      </div>
                      <h4 className="text-center">Edge Layer (Device)</h4>
                      <div className="space-y-2">
                        {[
                          'TensorFlow Lite Runtime',
                          'MobileNetV2 Model',
                          'Image Preprocessing',
                          'Local SQLite Cache',
                          'Offline-first Logic'
                        ].map((item, i) => (
                          <div key={i} className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-3 text-center">
                            <p className="text-sm text-[#6B7280]">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Layer 2: Cloud Sync */}
                    <div className="space-y-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F29F05]/10 mx-auto">
                        <Cloud className="text-[#F29F05]" size={32} />
                      </div>
                      <h4 className="text-center">Sync Layer (Cloud)</h4>
                      <div className="space-y-2">
                        {[
                          'REST API Backend',
                          'PostgreSQL Database',
                          'Market Price Feed',
                          'Design Library',
                          'Analytics Engine'
                        ].map((item, i) => (
                          <div key={i} className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-3 text-center">
                            <p className="text-sm text-[#6B7280]">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Layer 3: Learning Loop */}
                    <div className="space-y-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1B9E77]/10 mx-auto">
                        <RefreshCw className="text-[#1B9E77]" size={32} />
                      </div>
                      <h4 className="text-center">Learning Layer (Training)</h4>
                      <div className="space-y-2">
                        {[
                          'Model Retraining Pipeline',
                          'Marketplace Feedback',
                          'A/B Testing',
                          'OTA Model Updates',
                          'Version Control'
                        ].map((item, i) => (
                          <div key={i} className="rounded-lg border border-[#1B9E77]/20 bg-[#FAFAF9] p-3 text-center">
                            <p className="text-sm text-[#6B7280]">{item}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </AnimatedCard>

              {/* Technical Stack */}
              <div className="grid gap-6 md:grid-cols-2">
                <AnimatedCard delay={0.2}>
                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <h3 className="mb-6">Mobile App Stack</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'Framework', value: 'Flutter 3.x' },
                        { label: 'AI Engine', value: 'TensorFlow Lite 2.13' },
                        { label: 'Model', value: 'MobileNetV2 + Custom Head' },
                        { label: 'Model Size', value: '95 MB (.tflite)' },
                        { label: 'Database', value: 'SQLite (Offline Cache)' },
                        { label: 'Min Android', value: '8.0 (API 26)' },
                        { label: 'Min RAM', value: '2 GB' },
                        { label: 'Storage', value: '< 150 MB total' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#FAFAF9]">
                          <span className="text-[#6B7280]">{item.label}</span>
                          <span className="font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </AnimatedCard>

                <AnimatedCard delay={0.3}>
                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <h3 className="mb-6">Backend Stack</h3>
                    <div className="space-y-4">
                      {[
                        { label: 'API', value: 'Node.js + Express' },
                        { label: 'Database', value: 'PostgreSQL' },
                        { label: 'File Storage', value: 'AWS S3' },
                        { label: 'Payment', value: 'bKash API' },
                        { label: 'Authentication', value: 'JWT + OAuth2' },
                        { label: 'Hosting', value: 'AWS EC2/Lambda' },
                        { label: 'SMS Gateway', value: 'Twilio/BulkSMS' },
                        { label: 'Analytics', value: 'Mixpanel' }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#FAFAF9]">
                          <span className="text-[#6B7280]">{item.label}</span>
                          <span className="font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </Card>
                </AnimatedCard>
              </div>
            </TabsContent>

            <TabsContent value="processing" className="space-y-8">
              {/* AI Model Details */}
              <AnimatedCard delay={0.1}>
                <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                  <h3 className="mb-6">AI Model Architecture</h3>
                  
                  <div className="space-y-6">
                    {/* Model Pipeline */}
                    <div>
                      <h4 className="mb-4">Processing Pipeline</h4>
                      <div className="space-y-3">
                        {[
                          {
                            title: '1. Image Preprocessing',
                            desc: 'Resize to 224x224, normalize pixel values, apply data augmentation',
                            tech: 'OpenCV, TensorFlow preprocessing layers'
                          },
                          {
                            title: '2. Feature Extraction',
                            desc: 'MobileNetV2 (pre-trained on ImageNet) extracts 1280-dim feature vector',
                            tech: 'Transfer learning with frozen base layers'
                          },
                          {
                            title: '3. Classification',
                            desc: 'Custom dense layers predict fabric type, color, texture, quality',
                            tech: 'Multi-output classification heads'
                          },
                          {
                            title: '4. Post-processing',
                            desc: 'Apply confidence thresholds, map to human-readable labels',
                            tech: 'Softmax activation, argmax selection'
                          }
                        ].map((step, i) => (
                          <div key={i} className="rounded-xl border-l-4 border-[#216E5A] bg-[#FAFAF9] p-4">
                            <p className="font-medium mb-1">{step.title}</p>
                            <p className="text-[#6B7280] mb-2">{step.desc}</p>
                            <Badge variant="outline" className="text-xs border-[#216E5A]/30 text-[#216E5A]">
                              {step.tech}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Model Performance */}
                    <div>
                      <h4 className="mb-4">Performance Metrics</h4>
                      <div className="grid gap-4 md:grid-cols-3">
                        {[
                          { metric: 'Accuracy', value: '87%', desc: 'Top-1 on validation set' },
                          { metric: 'Inference Time', value: '< 500ms', desc: 'On Snapdragon 665' },
                          { metric: 'Model Size', value: '95 MB', desc: 'Quantized .tflite format' }
                        ].map((item, i) => (
                          <div key={i} className="rounded-xl bg-gradient-to-br from-[#FAFAF9] to-white p-6 border">
                            <p className="text-[#6B7280] mb-2">{item.metric}</p>
                            <p className="text-3xl font-bold text-[#216E5A] mb-1">{item.value}</p>
                            <p className="text-sm text-[#6B7280]">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Training Data */}
                    <div>
                      <h4 className="mb-4">Training Dataset</h4>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                          <p className="font-medium mb-3">Initial Dataset</p>
                          <ul className="space-y-2 text-sm text-[#6B7280]">
                            <li>• 5,234 jhut fabric images</li>
                            <li>• 12 fabric types (cotton, silk, polyester, blend, etc.)</li>
                            <li>• 20+ color categories</li>
                            <li>• 5 quality grades (A to F)</li>
                            <li>• Captured in real factory conditions</li>
                          </ul>
                        </div>
                        <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                          <p className="font-medium mb-3">Continuous Learning</p>
                          <ul className="space-y-2 text-sm text-[#6B7280]">
                            <li>• Retrained every 2 weeks</li>
                            <li>• Incorporates marketplace feedback</li>
                            <li>• A/B tested before deployment</li>
                            <li>• Version controlled (currently v1.2)</li>
                            <li>• OTA updates to mobile app</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </AnimatedCard>

              {/* Offline Capability */}
              <AnimatedCard delay={0.2}>
                <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A] to-[#165445] p-8 text-white shadow-sm">
                  <div className="flex items-start gap-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 flex-shrink-0">
                      <Smartphone className="text-white" size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white mb-4">Offline-First Architecture</h3>
                      <p className="text-white/90 mb-6">
                        Designed for rural Bangladesh with intermittent connectivity. All core AI features work 100% offline.
                      </p>
                      <div className="grid gap-3 md:grid-cols-2">
                        {[
                          'AI analysis runs on-device',
                          'Local SQLite for data storage',
                          'Queue system for pending syncs',
                          'SMS fallback for critical alerts',
                          'Automatic sync when online',
                          'Compressed data transfer'
                        ].map((feature, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <CheckCircle className="text-[#F29F05] flex-shrink-0" size={18} />
                            <span className="text-white/90 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </AnimatedCard>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* User Journey Examples */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Real-World User Journeys</h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              How different users interact with the platform
            </p>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                user: 'Artisan (Rina)',
                icon: Users,
                color: '#216E5A',
                journey: [
                  'Opens app, captures jhut photo',
                  'Gets quality grade A, ৳420/kg price',
                  'Sees kantha cushion design suggestion',
                  'Lists product on marketplace',
                  'Receives bKash payment same day'
                ]
              },
              {
                user: 'Collector (Karim)',
                icon: Package,
                color: '#F29F05',
                journey: [
                  'Collects jhut from factories',
                  'Bulk analyzes 50 items via camera',
                  'Sorts by quality grade',
                  'Distributes to artisans',
                  'Tracks via QR dashboard'
                ]
              },
              {
                user: 'Buyer (Sarah)',
                icon: ShoppingBag,
                color: '#7A5C3E',
                journey: [
                  'Browses marketplace catalog',
                  'Scans QR to verify authenticity',
                  'Messages artisan directly',
                  'Places order, tracks delivery',
                  'Sees environmental impact saved'
                ]
              }
            ].map((example, index) => {
              const UserIcon = example.icon;
              return (
                <AnimatedCard key={index} delay={index * 0.15}>
                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm h-full">
                    <div 
                      className="flex h-14 w-14 items-center justify-center rounded-2xl mb-4"
                      style={{ backgroundColor: `${example.color}15` }}
                    >
                      <UserIcon style={{ color: example.color }} size={28} />
                    </div>
                    <h3 className="mb-4">{example.user}</h3>
                    <div className="space-y-3">
                      {example.journey.map((step, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div 
                            className="flex h-6 w-6 items-center justify-center rounded-full flex-shrink-0 mt-0.5"
                            style={{ backgroundColor: `${example.color}20` }}
                          >
                            <span style={{ color: example.color }} className="text-xs font-bold">
                              {i + 1}
                            </span>
                          </div>
                          <p className="text-[#6B7280] text-sm flex-1">{step}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#F29F05] to-[#E08900] py-16 lg:py-24 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(33, 110, 90, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(33, 110, 90, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(33, 110, 90, 0.2) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        <div className="container mx-auto max-w-7xl px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Bot className="mx-auto mb-6 text-white" size={48} />
            <h2 className="mb-4 text-white">Experience the Platform</h2>
            <p className="mb-8 text-white/90 max-w-2xl mx-auto">
              Try the AI Agent, explore services, and see how technology can transform textile waste into opportunity
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white text-[#F29F05] hover:bg-white/90">
                  Try AI Agent
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  Download Technical Brief
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}