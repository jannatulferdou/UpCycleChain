import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Wallet, DollarSign, Package, CheckCircle, Clock, AlertCircle,
  TrendingUp, Download, Filter, Search, Calendar, User,
  Smartphone, Send, Eye, ArrowRight, Info, BadgeCheck, RefreshCw
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { AnimatedCard } from '../components/AnimatedCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { Input } from '../components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import { Separator } from '../components/ui/separator';
import { Progress } from '../components/ui/progress';

interface PaymentRecord {
  id: string;
  collectorName: string;
  collectorPhone: string;
  qualityGrade: 'A' | 'B' | 'C' | 'D' | 'F';
  weightKg: number;
  pricePerKg: number;
  totalAmount: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  date: string;
  bkashNumber: string;
}

const qualityPricing = {
  'A': 420,
  'B': 350,
  'C': 280,
  'D': 210,
  'F': 140
};

const qualityColors = {
  'A': '#1B9E77',
  'B': '#216E5A',
  'C': '#F29F05',
  'D': '#E08900',
  'F': '#DC2626'
};

const statusColors = {
  'pending': '#F59E0B',
  'processing': '#3B82F6',
  'completed': '#1B9E77',
  'failed': '#DC2626'
};

export function PaymentPage() {
  const [selectedQuality, setSelectedQuality] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock payment records
  const paymentRecords: PaymentRecord[] = [
    {
      id: 'PAY001',
      collectorName: 'Karim Rahman',
      collectorPhone: '01712345678',
      qualityGrade: 'A',
      weightKg: 45,
      pricePerKg: 420,
      totalAmount: 18900,
      status: 'completed',
      date: '2025-11-05',
      bkashNumber: '01712345678'
    },
    {
      id: 'PAY002',
      collectorName: 'Fatima Akter',
      collectorPhone: '01823456789',
      qualityGrade: 'B',
      weightKg: 32,
      pricePerKg: 350,
      totalAmount: 11200,
      status: 'processing',
      date: '2025-11-05',
      bkashNumber: '01823456789'
    },
    {
      id: 'PAY003',
      collectorName: 'Abdul Hakim',
      collectorPhone: '01934567890',
      qualityGrade: 'A',
      weightKg: 28,
      pricePerKg: 420,
      totalAmount: 11760,
      status: 'completed',
      date: '2025-11-04',
      bkashNumber: '01934567890'
    },
    {
      id: 'PAY004',
      collectorName: 'Rina Begum',
      collectorPhone: '01645678901',
      qualityGrade: 'C',
      weightKg: 52,
      pricePerKg: 280,
      totalAmount: 14560,
      status: 'pending',
      date: '2025-11-04',
      bkashNumber: '01645678901'
    },
    {
      id: 'PAY005',
      collectorName: 'Shahid Mia',
      collectorPhone: '01756789012',
      qualityGrade: 'B',
      weightKg: 38,
      pricePerKg: 350,
      totalAmount: 13300,
      status: 'completed',
      date: '2025-11-03',
      bkashNumber: '01756789012'
    },
    {
      id: 'PAY006',
      collectorName: 'Nasrin Sultana',
      collectorPhone: '01867890123',
      qualityGrade: 'D',
      weightKg: 60,
      pricePerKg: 210,
      totalAmount: 12600,
      status: 'completed',
      date: '2025-11-03',
      bkashNumber: '01867890123'
    }
  ];

  const filteredRecords = paymentRecords.filter(record => {
    const matchesQuality = selectedQuality === 'all' || record.qualityGrade === selectedQuality;
    const matchesSearch = 
      record.collectorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      record.collectorPhone.includes(searchQuery);
    return matchesQuality && matchesSearch;
  });

  // Calculate statistics
  const totalPayments = paymentRecords.filter(r => r.status === 'completed').length;
  const totalAmount = paymentRecords
    .filter(r => r.status === 'completed')
    .reduce((sum, r) => sum + r.totalAmount, 0);
  const pendingPayments = paymentRecords.filter(r => r.status === 'pending').length;
  const avgPayment = totalPayments > 0 ? totalAmount / totalPayments : 0;

  // Quality distribution
  const qualityDistribution = paymentRecords.reduce((acc, record) => {
    acc[record.qualityGrade] = (acc[record.qualityGrade] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-gradient-to-br from-[#216E5A]/5 via-[#F29F05]/5 to-[#7A5C3E]/5 dark:from-[#2ECC71]/5 dark:via-[#FFB84D]/5 dark:to-[#B8956A]/5 relative overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-[#F29F05]/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 50, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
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
                <Wallet className="mr-2" size={14} />
                Payment Management System
              </Badge>
            </motion.div>
            <h1 className="mb-6">Jhut Collector Payment Dashboard</h1>
            <h2 className="mx-auto max-w-3xl mb-2 bengali-text">
              কালেক্টর পেমেন্ট সিস্টেম
            </h2>
            <p className="mx-auto max-w-3xl text-[#6B7280] dark:text-[#9CA3AF]">
              Collectors receive <strong>instant bKash payments</strong> based on the <strong>quality grade</strong> of jhut they collect and deliver
            </p>
          </motion.div>
        </div>
      </section>

      {/* Statistics Overview */}
      <section className="py-8 lg:py-12 bg-white dark:bg-background">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CheckCircle,
                label: 'Total Payments',
                value: totalPayments.toString(),
                color: '#1B9E77',
                suffix: ' transactions',
                delay: 0
              },
              {
                icon: DollarSign,
                label: 'Total Amount Paid',
                value: `৳${totalAmount.toLocaleString()}`,
                color: '#216E5A',
                suffix: '',
                delay: 0.1
              },
              {
                icon: Clock,
                label: 'Pending Payments',
                value: pendingPayments.toString(),
                color: '#F29F05',
                suffix: ' pending',
                delay: 0.2
              },
              {
                icon: TrendingUp,
                label: 'Avg Payment',
                value: `৳${Math.round(avgPayment).toLocaleString()}`,
                color: '#7A5C3E',
                suffix: '',
                delay: 0.3
              }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <AnimatedCard key={index} delay={stat.delay}>
                  <Card className="rounded-2xl border-none bg-gradient-to-br from-white to-[#FAFAF9] p-6 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div 
                        className="flex h-12 w-12 items-center justify-center rounded-xl"
                        style={{ backgroundColor: `${stat.color}15` }}
                      >
                        <Icon style={{ color: stat.color }} size={24} />
                      </div>
                    </div>
                    <p className="text-[#6B7280] mb-2">{stat.label}</p>
                    <motion.div
                      className="flex items-baseline gap-1"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: stat.delay + 0.3 }}
                    >
                      <span className="text-3xl font-bold" style={{ color: stat.color }}>
                        <AnimatedCounter value={stat.value} />
                      </span>
                      {stat.suffix && (
                        <span className="text-sm text-[#6B7280]">{stat.suffix}</span>
                      )}
                    </motion.div>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quality-Based Pricing Table */}
      <section className="py-8 lg:py-12 bg-[#FAFAF9]">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Quality-Based Pricing Structure</h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              Payment rates per kg based on AI-assessed jhut quality grades
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {Object.entries(qualityPricing).map(([grade, price], index) => (
              <AnimatedCard key={grade} delay={index * 0.1}>
                <Card 
                  className="rounded-2xl border-2 p-6 text-center cursor-pointer transition-all hover:shadow-lg"
                  style={{ 
                    borderColor: `${qualityColors[grade as keyof typeof qualityColors]}50`,
                    backgroundColor: selectedQuality === grade ? `${qualityColors[grade as keyof typeof qualityColors]}10` : 'white'
                  }}
                  onClick={() => setSelectedQuality(selectedQuality === grade ? 'all' : grade)}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full mx-auto mb-4"
                    style={{ backgroundColor: `${qualityColors[grade as keyof typeof qualityColors]}20` }}
                  >
                    <span 
                      className="text-2xl font-bold"
                      style={{ color: qualityColors[grade as keyof typeof qualityColors] }}
                    >
                      {grade}
                    </span>
                  </motion.div>
                  <h3 className="mb-2">Grade {grade}</h3>
                  <div className="mb-3">
                    <span 
                      className="text-3xl font-bold"
                      style={{ color: qualityColors[grade as keyof typeof qualityColors] }}
                    >
                      ৳{price}
                    </span>
                    <span className="text-[#6B7280]">/kg</span>
                  </div>
                  <Badge 
                    variant="outline"
                    style={{ 
                      borderColor: `${qualityColors[grade as keyof typeof qualityColors]}50`,
                      color: qualityColors[grade as keyof typeof qualityColors]
                    }}
                  >
                    {qualityDistribution[grade] || 0} collections
                  </Badge>
                </Card>
              </AnimatedCard>
            ))}
          </div>

          {/* Pricing Info */}
          <AnimatedCard delay={0.5}>
            <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A] to-[#165445] p-6 text-white shadow-sm mt-6">
              <div className="flex items-start gap-4">
                <Info className="flex-shrink-0 mt-1" size={24} />
                <div>
                  <h4 className="text-white mb-2">Quality Grade Criteria</h4>
                  <div className="grid gap-2 md:grid-cols-2 lg:grid-cols-5 text-sm text-white/90">
                    <div><strong>A:</strong> Excellent condition, vibrant colors</div>
                    <div><strong>B:</strong> Good condition, minor wear</div>
                    <div><strong>C:</strong> Average condition, visible use</div>
                    <div><strong>D:</strong> Fair condition, significant wear</div>
                    <div><strong>F:</strong> Poor condition, heavy damage</div>
                  </div>
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </div>
      </section>

      {/* Payment Records */}
      <section className="py-8 lg:py-12 bg-white">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h2 className="mb-2">Payment Records</h2>
              <p className="text-[#6B7280]">Transaction history and payment status</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="gap-2">
                <Download size={16} />
                Export CSV
              </Button>
              <Button className="gap-2 bg-[#216E5A] hover:bg-[#165445]">
                <Send size={16} />
                Process Pending
              </Button>
            </div>
          </div>

          {/* Filters */}
          <AnimatedCard delay={0.1}>
            <Card className="rounded-2xl border-none bg-[#FAFAF9] p-6 shadow-sm mb-6">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" size={18} />
                  <Input
                    placeholder="Search by name, ID, or phone..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Select value={selectedQuality} onValueChange={setSelectedQuality}>
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by quality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Grades</SelectItem>
                    <SelectItem value="A">Grade A</SelectItem>
                    <SelectItem value="B">Grade B</SelectItem>
                    <SelectItem value="C">Grade C</SelectItem>
                    <SelectItem value="D">Grade D</SelectItem>
                    <SelectItem value="F">Grade F</SelectItem>
                  </SelectContent>
                </Select>
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>
          </AnimatedCard>

          {/* Payment Table */}
          <AnimatedCard delay={0.2}>
            <Card className="rounded-2xl border-none bg-white shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#FAFAF9]">
                      <TableHead>Payment ID</TableHead>
                      <TableHead>Collector</TableHead>
                      <TableHead>Quality</TableHead>
                      <TableHead className="text-right">Weight (kg)</TableHead>
                      <TableHead className="text-right">Rate/kg</TableHead>
                      <TableHead className="text-right">Total Amount</TableHead>
                      <TableHead>bKash Number</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRecords.map((record, index) => (
                      <motion.tr
                        key={record.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b hover:bg-[#FAFAF9] transition-colors"
                      >
                        <TableCell className="font-medium">{record.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div 
                              className="flex h-8 w-8 items-center justify-center rounded-full"
                              style={{ backgroundColor: `${qualityColors[record.qualityGrade]}20` }}
                            >
                              <User size={14} style={{ color: qualityColors[record.qualityGrade] }} />
                            </div>
                            <div>
                              <p className="font-medium">{record.collectorName}</p>
                              <p className="text-sm text-[#6B7280]">{record.collectorPhone}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            className="font-bold"
                            style={{ 
                              backgroundColor: `${qualityColors[record.qualityGrade]}20`,
                              color: qualityColors[record.qualityGrade],
                              borderColor: qualityColors[record.qualityGrade]
                            }}
                          >
                            Grade {record.qualityGrade}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">{record.weightKg} kg</TableCell>
                        <TableCell className="text-right">৳{record.pricePerKg}</TableCell>
                        <TableCell className="text-right">
                          <span className="font-bold text-[#216E5A]">
                            ৳{record.totalAmount.toLocaleString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Smartphone size={14} className="text-[#6B7280]" />
                            <span>{record.bkashNumber}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant="outline"
                            style={{ 
                              borderColor: `${statusColors[record.status]}50`,
                              color: statusColors[record.status],
                              backgroundColor: `${statusColors[record.status]}10`
                            }}
                          >
                            {record.status === 'completed' && <CheckCircle size={12} className="mr-1" />}
                            {record.status === 'pending' && <Clock size={12} className="mr-1" />}
                            {record.status === 'processing' && <RefreshCw size={12} className="mr-1" />}
                            {record.status === 'failed' && <AlertCircle size={12} className="mr-1" />}
                            {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-[#6B7280]">{record.date}</TableCell>
                        <TableCell className="text-right">
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className="text-[#216E5A] hover:text-[#165445] hover:bg-[#216E5A]/10"
                            >
                              <Eye size={16} />
                            </Button>
                          </motion.div>
                        </TableCell>
                      </motion.tr>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </AnimatedCard>

          {/* Empty State */}
          {filteredRecords.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <Package className="mx-auto mb-4 text-[#6B7280]" size={48} />
              <h3 className="mb-2">No payment records found</h3>
              <p className="text-[#6B7280]">Try adjusting your filters or search query</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* How Payment Works */}
      <section className="py-8 lg:py-12 bg-[#FAFAF9]">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">How Payment System Works</h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              Automated quality-based payment processing for jhut collectors
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: 1,
                icon: Package,
                title: 'Collect Jhut',
                desc: 'Collector brings jhut to collection point and weighs the material',
                color: '#216E5A'
              },
              {
                step: 2,
                icon: BadgeCheck,
                title: 'AI Quality Check',
                desc: 'AI Agent analyzes fabric quality and assigns grade (A-F)',
                color: '#F29F05'
              },
              {
                step: 3,
                icon: DollarSign,
                title: 'Auto Calculate',
                desc: 'System automatically calculates payment based on weight × rate per grade',
                color: '#7A5C3E'
              },
              {
                step: 4,
                icon: Smartphone,
                title: 'Instant bKash',
                desc: 'Payment sent instantly to collector\'s bKash number',
                color: '#1B9E77'
              }
            ].map((step, index) => {
              const Icon = step.icon;
              return (
                <AnimatedCard key={index} delay={index * 0.15}>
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
                      <div 
                        className="flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0"
                        style={{ backgroundColor: `${step.color}15` }}
                      >
                        <Icon style={{ color: step.color }} size={20} />
                      </div>
                    </div>
                    <h4 className="mb-2">{step.title}</h4>
                    <p className="text-[#6B7280] text-sm">{step.desc}</p>
                  </Card>
                </AnimatedCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24 relative overflow-hidden">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(242, 159, 5, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(242, 159, 5, 0.2) 0%, transparent 50%)',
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
            <Wallet className="mx-auto mb-6 text-white" size={48} />
            <h2 className="mb-4 text-white">Join as a Jhut Collector</h2>
            <p className="mb-8 text-white/90 max-w-2xl mx-auto">
              Register as a collector and start earning instant payments for quality jhut collection
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white text-[#216E5A] hover:bg-white/90">
                  Register as Collector
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                  View Payment Guidelines
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
