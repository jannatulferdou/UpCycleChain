import { ArrowRight, Smartphone, QrCode, Zap, Target, Repeat, TrendingUp, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Button } from '../components/ui/button';
import { KPICard } from '../components/KPICard';
import { TestimonialCard } from '../components/TestimonialCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { AnimatedCard } from '../components/AnimatedCard';
import { FloatingElement } from '../components/FloatingElement';
import { CircularFlowAnimation } from '../components/animations/CircularFlowAnimation';
import { WasteToProductAnimation } from '../components/animations/WasteToProductAnimation';
import { QRScanAnimation } from '../components/animations/QRScanAnimation';
import { MoneyFlowAnimation } from '../components/animations/MoneyFlowAnimation';
import { FabricWaveAnimation } from '../components/animations/FabricWaveAnimation';
import { ArtisanAnimation } from '../components/animations/ArtisanAnimation';
import { HeroAnimation } from '../components/animations/HeroAnimation';
import { kpiData, testimonials, partners } from '../data/mockData';
import { useRef } from 'react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.5]);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative bg-gradient-to-br from-[#216E5A]/5 via-[#7A5C3E]/5 to-[#F29F05]/5 dark:from-[#2ECC71]/5 dark:via-[#B8956A]/5 dark:to-[#FFB84D]/5 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#216E5A]/10 blur-3xl"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <motion.div
            className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#F29F05]/10 blur-3xl"
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.5, 0.3, 0.5],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <motion.div 
          className="container mx-auto max-w-7xl px-4 py-16 lg:py-24"
          style={{ y: heroY, opacity: heroOpacity }}
        >
          <div className="grid items-center gap-12 lg:grid-cols-2">
            {/* Left: Content */}
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-white/80 dark:bg-card/80 backdrop-blur-sm border border-[#216E5A]/20 dark:border-[#2ECC71]/20"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <Sparkles className="text-[#F29F05]" size={16} />
                  <span className="text-[#216E5A]">AI-Powered Circular Economy</span>
                </motion.div>

                <h1 className="mb-6">
                  Turning textile waste into dignified income
                </h1>
                <motion.p 
                  className="mb-8 text-[#6B7280]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  AI design recommender, QR traceability, instant payouts—built for Bangladesh's jhut economy.
                </motion.p>
              </motion.div>

              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => onNavigate('pilot')}
                    className="bg-[#216E5A] hover:bg-[#165445] relative overflow-hidden group"
                    size="lg"
                  >
                    <span className="relative z-10 flex items-center">
                      Join the Pilot 
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <ArrowRight className="ml-2" size={20} />
                      </motion.div>
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-[#165445] to-[#216E5A]"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "0%" }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    onClick={() => onNavigate('marketplace')}
                    variant="outline"
                    className="border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white"
                    size="lg"
                  >
                    Explore Marketplace
                  </Button>
                </motion.div>
              </motion.div>

              {/* KPI Strip with Animated Counters */}
              <motion.div 
                className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {[
                  { value: '+20%', label: 'Sale Price', color: '#216E5A', delay: 0 },
                  { value: '+25%', label: 'Income', color: '#216E5A', delay: 0.1 },
                  { value: '−30%', label: 'Time-to-List', color: '#F29F05', delay: 0.2 },
                  { value: '300+', label: 'SKUs', color: '#216E5A', delay: 0.3 }
                ].map((kpi, index) => (
                  <AnimatedCard 
                    key={index} 
                    delay={kpi.delay}
                    className="rounded-xl bg-white dark:bg-card p-4 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <p style={{ color: kpi.color }}>
                      <AnimatedCounter value={kpi.value} />
                    </p>
                    <p className="mt-1 text-[#6B7280]">{kpi.label}</p>
                  </AnimatedCard>
                ))}
              </motion.div>
            </div>

            {/* Right: Phone Mockup */}
            <FloatingElement delay={0.5}>
              <motion.div 
                className="relative"
                initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <motion.div 
                  className="relative rounded-3xl bg-gradient-to-br from-[#216E5A] to-[#165445] p-8 shadow-2xl"
                  whileHover={{ 
                    rotateY: 5, 
                    rotateX: 5,
                    transition: { duration: 0.3 }
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent opacity-50" />
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1753802864961-d0c2fc2e3d98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600"
                    alt="Mobile app mockup"
                    className="rounded-2xl relative z-10"
                  />
                </motion.div>
                
                {/* Floating Icons */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-white dark:bg-card rounded-2xl p-3 shadow-lg"
                  animate={{ 
                    y: [-5, 5, -5],
                    rotate: [0, 5, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <QrCode className="text-[#216E5A]" size={24} />
                </motion.div>
                
                <motion.div
                  className="absolute -bottom-4 -left-4 bg-white dark:bg-card rounded-2xl p-3 shadow-lg"
                  animate={{ 
                    y: [5, -5, 5],
                    rotate: [0, -5, 0]
                  }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Zap className="text-[#F29F05]" size={24} />
                </motion.div>
              </motion.div>
            </FloatingElement>
          </div>
        </motion.div>
      </section>

      {/* Transformation Journey Visualization */}
      <section className="py-16 lg:py-24 bg-white dark:bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">The Complete Journey</h2>
            <p className="text-[#6B7280]">
              From factory waste to artisan marketplace—every step creates value
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <HeroAnimation />
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">How It Works: 3-Layer System</h2>
            <p className="text-[#6B7280]">
              From field collection to marketplace—powered by edge AI and QR traceability
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                icon: QrCode,
                color: '#216E5A',
                title: 'Field Layer',
                items: ['QR tagging at collection', 'AI fabric classification', 'Instant mobile money payout'],
                delay: 0
              },
              {
                icon: Smartphone,
                color: '#7A5C3E',
                title: 'Design & Production',
                items: ['AI motif recommender', 'QC checklist workflow', 'Photo documentation'],
                delay: 0.15
              },
              {
                icon: TrendingUp,
                color: '#F29F05',
                title: 'Marketplace',
                items: ['Valuation engine', 'Curated listings', 'Retraining feedback loop'],
                delay: 0.3
              }
            ].map((layer, index) => {
              const Icon = layer.icon;
              return (
                <AnimatedCard 
                  key={index} 
                  delay={layer.delay}
                  className="rounded-2xl border border-transparent bg-white dark:bg-card p-8 shadow-sm relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 border-2 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ borderColor: layer.color }}
                  />
                  <motion.div 
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${layer.color}15` }}
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.1
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon style={{ color: layer.color }} size={28} />
                  </motion.div>
                  <h3 className="mb-3">{layer.title}</h3>
                  <ul className="space-y-2">
                    {layer.items.map((item, i) => (
                      <motion.li 
                        key={i}
                        className="text-[#6B7280] flex items-start"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: layer.delay + (i * 0.1) }}
                      >
                        <span className="mr-2">•</span>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                  </ul>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why It Wins */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#216E5A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#F29F05]/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto max-w-7xl px-4 relative z-10">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Why It Wins</h2>
            <p className="text-[#6B7280]">
              Built for low-resource contexts with proven impact mechanisms
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Zap, color: '#216E5A', title: 'Edge-first AI', desc: 'TensorFlow Lite runs on 2GB phones, offline-capable', delay: 0 },
              { icon: QrCode, color: '#7A5C3E', title: 'Full Traceability', desc: 'QR codes track every product from waste to wardrobe', delay: 0.1 },
              { icon: Target, color: '#F29F05', title: 'Economic Valuation', desc: 'Real-time pricing engine based on fabric quality', delay: 0.2 },
              { icon: Repeat, color: '#1B9E77', title: 'Feedback Loop', desc: 'Bi-weekly model retraining from sell-through data', delay: 0.3 }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <AnimatedCard 
                  key={index} 
                  delay={feature.delay}
                  className="rounded-2xl bg-white dark:bg-card p-6 shadow-sm group"
                >
                  <motion.div 
                    className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg"
                    style={{ backgroundColor: `${feature.color}15` }}
                    whileHover={{ 
                      scale: 1.2,
                      rotate: [0, -10, 10, -10, 0]
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <Icon style={{ color: feature.color }} size={24} />
                  </motion.div>
                  <h4 className="mb-2">{feature.title}</h4>
                  <p className="text-[#6B7280]">{feature.desc}</p>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Circular Economy Visualization */}
      <section className="py-16 lg:py-24 bg-white dark:bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">The Circular Economy in Action</h2>
            <p className="text-[#6B7280]">
              See how textile waste transforms into value at every step
            </p>
          </motion.div>

          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex justify-center"
            >
              <CircularFlowAnimation size="lg" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="space-y-4">
                <h3>From Waste to Worth</h3>
                <p className="text-[#6B7280]">
                  Every piece of textile waste enters our closed-loop system where it's collected, 
                  processed through AI-powered design recommendations, transformed into artisan products, 
                  and generates direct income for local communities.
                </p>
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: 'Collection', icon: '📦', color: '#7A5C3E' },
                  { label: 'AI Processing', icon: '♻️', color: '#216E5A' },
                  { label: 'Artisan Craft', icon: '👕', color: '#F29F05' },
                  { label: 'Fair Income', icon: '💰', color: '#2ECC71' }
                ].map((step, i) => (
                  <AnimatedCard key={i} delay={0.4 + i * 0.1}>
                    <div className="flex items-center gap-3 p-4 rounded-xl border" style={{ borderColor: `${step.color}30` }}>
                      <span className="text-2xl">{step.icon}</span>
                      <span style={{ color: step.color }}>{step.label}</span>
                    </div>
                  </AnimatedCard>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Waste to Product Animation */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-[#FAFAF9] to-white dark:from-background dark:to-[#1A1F26]">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">The Transformation Journey</h2>
            <p className="text-[#6B7280]">
              Watch how AI and artisan craft turn jhut into premium products
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <WasteToProductAnimation size={800} />
          </motion.div>
        </div>
      </section>

      {/* Traceability & Payment Features */}
      <section className="py-16 lg:py-24 bg-white dark:bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-16 lg:gap-24">
            {/* QR Traceability */}
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1"
              >
                <div className="space-y-6">
                  <div>
                    <motion.div
                      className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-[#216E5A]/10 dark:bg-[#2ECC71]/10"
                      whileHover={{ scale: 1.05 }}
                    >
                      <QrCode className="text-[#216E5A] dark:text-[#2ECC71]" size={20} />
                      <span className="text-[#216E5A] dark:text-[#2ECC71] text-sm">Blockchain Verified</span>
                    </motion.div>
                    <h3 className="mb-4">Complete QR Traceability</h3>
                    <p className="text-[#6B7280]">
                      Every product is tagged with a unique QR code that tracks its journey from collection 
                      to marketplace. Buyers can verify authenticity and see the complete story behind each piece.
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      'Source verification at collection point',
                      'Real-time tracking through production',
                      'Artisan attribution & fair trade certification',
                      'Environmental impact metrics per item'
                    ].map((feature, i) => (
                      <motion.div
                        key={i}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                      >
                        <div className="w-6 h-6 rounded-full bg-[#216E5A]/20 dark:bg-[#2ECC71]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <motion.div 
                            className="w-2 h-2 rounded-full bg-[#216E5A] dark:bg-[#2ECC71]"
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                          />
                        </div>
                        <span className="text-[#6B7280]">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center order-1 lg:order-2"
              >
                <QRScanAnimation size={250} showLabel={true} />
              </motion.div>
            </div>

            {/* Instant Payments */}
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="flex justify-center"
              >
                <MoneyFlowAnimation size={250} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="space-y-6">
                  <div>
                    <motion.div
                      className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-[#F29F05]/10 dark:bg-[#FFB84D]/10"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Smartphone className="text-[#F29F05] dark:text-[#FFB84D]" size={20} />
                      <span className="text-[#F29F05] dark:text-[#FFB84D] text-sm">Instant Mobile Money</span>
                    </motion.div>
                    <h3 className="mb-4">Direct Artisan Payments</h3>
                    <p className="text-[#6B7280]">
                      No middlemen, no delays. Artisans receive instant mobile money payouts as soon as 
                      their products are verified and listed. 100% of earnings go directly to creators.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { value: '<60s', label: 'Payout Time', color: '#F29F05' },
                      { value: '0%', label: 'Platform Fee', color: '#2ECC71' },
                      { value: '+25%', label: 'Income Boost', color: '#216E5A' },
                      { value: '100%', label: 'Transparency', color: '#7A5C3E' }
                    ].map((stat, i) => (
                      <AnimatedCard key={i} delay={0.2 + i * 0.1}>
                        <div className="p-4 rounded-xl bg-white dark:bg-card border" style={{ borderColor: `${stat.color}30` }}>
                          <p className="mb-1" style={{ color: stat.color }}>{stat.value}</p>
                          <p className="text-xs text-[#6B7280]">{stat.label}</p>
                        </div>
                      </AnimatedCard>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Artisan Empowerment */}
            <div className="grid gap-8 lg:grid-cols-2 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1"
              >
                <div className="space-y-6">
                  <div>
                    <motion.div
                      className="inline-flex items-center gap-2 px-4 py-2 mb-4 rounded-full bg-[#7A5C3E]/10 dark:bg-[#B8956A]/10"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Sparkles className="text-[#7A5C3E] dark:text-[#B8956A]" size={20} />
                      <span className="text-[#7A5C3E] dark:text-[#B8956A] text-sm">Artisan First</span>
                    </motion.div>
                    <h3 className="mb-4">Empowering Local Artisans</h3>
                    <p className="text-[#6B7280]">
                      Our platform puts artisans at the center, providing tools, training, and fair 
                      compensation for their craft. Every product tells a story of skilled hands and sustainable practices.
                    </p>
                  </div>
                  
                  <div className="rounded-xl bg-gradient-to-br from-[#216E5A]/10 to-[#F29F05]/10 dark:from-[#2ECC71]/10 dark:to-[#FFB84D]/10 p-6">
                    <p className="text-sm text-[#6B7280] mb-4">
                      "This platform has transformed my small business. I earn 25% more and my work reaches customers who value handcrafted quality."
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#216E5A]/20 dark:bg-[#2ECC71]/20 flex items-center justify-center">
                        <span>👩‍🎨</span>
                      </div>
                      <div>
                        <p className="text-sm">Fatima Rahman</p>
                        <p className="text-xs text-[#6B7280]">Artisan, Dhaka</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center order-1 lg:order-2"
              >
                <ArtisanAnimation size={300} />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Fabric Wave Divider */}
      <FabricWaveAnimation height={150} />

      {/* Impact Preview */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h2 className="mb-4">Impact at a Glance</h2>
              <p className="text-[#6B7280]">
                Pilot results from 60 artisans over 10 weeks
              </p>
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={() => onNavigate('impact')}
                variant="outline"
                className="border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white"
              >
                Full Dashboard <ArrowRight className="ml-2" size={16} />
              </Button>
            </motion.div>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, index) => (
              <AnimatedCard key={kpi.id} delay={index * 0.1}>
                <KPICard {...kpi} />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Partners & Recognition</h2>
            <p className="text-[#6B7280]">
              Working with leading textile brands and social enterprises
            </p>
          </motion.div>

          <motion.div 
            className="mb-8 flex flex-wrap items-center justify-center gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                className="flex h-24 w-40 items-center justify-center rounded-xl border border-[#6B7280]/20 dark:border-[#9CA3AF]/20 bg-white dark:bg-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  borderColor: '#216E5A'
                }}
              >
                <span className="text-[#6B7280]">{partner.logo}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="rounded-xl border border-[#F29F05] bg-[#F29F05]/10 px-6 py-3"
              animate={{ 
                boxShadow: [
                  '0 0 0 0 rgba(242, 159, 5, 0)',
                  '0 0 0 10px rgba(242, 159, 5, 0.1)',
                  '0 0 0 0 rgba(242, 159, 5, 0)'
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
             
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">What People Say</h2>
            <p className="text-[#6B7280]">
              Hear from artisans and buyers using UpCycleChain
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <AnimatedCard key={testimonial.id} delay={index * 0.1}>
                <TestimonialCard {...testimonial} />
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.1) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        <div className="container mx-auto max-w-7xl px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-white">Become a Pilot Partner</h2>
            <p className="mb-8 text-white/90">
              Join us in transforming Bangladesh's textile waste economy. Limited spots available.
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => onNavigate('pilot')}
                size="lg"
                className="bg-white dark:bg-card text-[#216E5A] dark:text-[#2ECC71] hover:bg-white/90 dark:hover:bg-card/90"
              >
                Apply Now
              </Button>
            </motion.div>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => onNavigate('contact')}
                size="lg"
                variant="outline"
                className="border-white dark:border-[#9CA3AF] text-white dark:text-[#E5E7EB] hover:bg-white/10 dark:hover:bg-card/10"
              >
                Contact Team
              </Button>
            </motion.div>
          </motion.div>

          {/* Contact Cards */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {[
              { name: 'Md Emon Chowdhury', role: 'Team Lead & Researcher', email: 'mdemonchawdhury72@gmail.com', delay: 0 },
              { name: 'Jannatul Ferdous', role: 'Tech Lead', email: 'jannatul.ferdous@example.com', delay: 0.15 }
            ].map((contact, index) => (
              <AnimatedCard 
                key={index} 
                delay={contact.delay}
                className="rounded-2xl border border-white/20 dark:border-[#9CA3AF]/20 bg-white/10 dark:bg-card/30 p-6 text-left backdrop-blur"
              >
                <p className="text-white">{contact.name}</p>
                <p className="mt-1 text-white/80">{contact.role}</p>
                <motion.a
                  href={`mailto:${contact.email}`}
                  className="mt-3 inline-block text-white underline"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  {contact.email}
                </motion.a>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}