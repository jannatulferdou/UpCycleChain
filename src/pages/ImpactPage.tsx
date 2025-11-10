import { Download, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Button } from '../components/ui/button';
import { KPICard } from '../components/KPICard';
import { Card } from '../components/ui/card';
import { ChartAnimation } from '../components/animations/ChartAnimation';
import { ImpactAnimation } from '../components/animations/ImpactAnimation';
import { kpiData, chartData } from '../data/mockData';

export function ImpactPage() {
  const COLORS = ['#216E5A', '#7A5C3E', '#F29F05', '#1B9E77'];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="border-b bg-white dark:bg-background relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <motion.div
            className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#1B9E77]/10 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="mb-4">Impact Dashboard</h1>
              <p className="text-[#6B7280]">
                Pilot results from 60 artisans over 10 weeks (RCT: 30 Treatment, 30 Control)
              </p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="mt-6"
              >
                <Button variant="outline" className="border-[#216E5A] text-[#216E5A]">
                  <Download className="mr-2" size={16} />
                  Export Report
                </Button>
              </motion.div>
            </motion.div>

            {/* Animation */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <ChartAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {kpiData.map((kpi, index) => (
              <motion.div
                key={kpi.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <KPICard {...kpi} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="pb-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Sale Price Trend */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="mb-1">Sale Price: Treatment vs Control</h3>
                    <p className="text-[#6B7280]">Average BDT per product over 8 weeks</p>
                  </div>
                  <TrendingUp className="text-[#1B9E77]" size={24} />
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData.salePriceTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="week" label={{ value: 'Week', position: 'insideBottom', offset: -5 }} />
                    <YAxis label={{ value: 'BDT', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="treatment" stroke="#216E5A" strokeWidth={2} name="Treatment" />
                    <Line type="monotone" dataKey="control" stroke="#6B7280" strokeWidth={2} name="Control" strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            {/* Sell-through by Category */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="rounded-2xl border-none bg-white dark:bg-card p-6 shadow-sm">
                <div className="mb-6">
                  <h3 className="mb-1">Sell-through Rate by Category</h3>
                  <p className="text-[#6B7280]">Percentage of products sold within 30 days</p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData.sellThrough}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                    <XAxis dataKey="category" />
                    <YAxis label={{ value: '%', angle: -90, position: 'insideLeft' }} />
                    <Tooltip />
                    <Bar dataKey="rate" fill="#216E5A" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            {/* Category Mix */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <div className="mb-6">
                  <h3 className="mb-1">Product Category Distribution</h3>
                  <p className="text-[#6B7280]">Breakdown of 300 SKUs by category</p>
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={chartData.categoryMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {chartData.categoryMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            {/* Key Insights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <h3 className="mb-4">Key Insights</h3>
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#1B9E77]"></div>
                      <span>H1 Confirmed</span>
                    </div>
                    <p className="text-[#6B7280]">
                      Treatment group achieved 20.1% higher average sale price (৳850 vs ৳708)
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#1B9E77]"></div>
                      <span>H2 Confirmed</span>
                    </div>
                    <p className="text-[#6B7280]">
                      Time-to-list reduced by 30.8% (18 hrs vs 26 hrs baseline)
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#F29F05]/20 bg-[#F29F05]/5 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#F29F05]"></div>
                      <span>Accessories Lead</span>
                    </div>
                    <p className="text-[#6B7280]">
                      Highest sell-through rate at 92%, driven by AI design matching
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#216E5A]/20 bg-[#216E5A]/5 p-4">
                    <div className="mb-1 flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                      <span>Income Impact</span>
                    </div>
                    <p className="text-[#6B7280]">
                      Artisans in treatment group earned ৳12,450 per cycle (+25%)
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Transactions Table Preview */}
      <section className="pb-12">
        <div className="container mx-auto max-w-7xl px-4">
          <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="mb-1">Transaction Log</h3>
                <p className="text-[#6B7280]">Sample of 300 transactions (sortable & exportable)</p>
              </div>
              <Button variant="outline" className="border-[#216E5A] text-[#216E5A]">
                <Download className="mr-2" size={16} />
                Export CSV
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3">SKU</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Sale Price (BDT)</th>
                    <th className="pb-3">Time-to-List (hrs)</th>
                    <th className="pb-3">Group</th>
                    <th className="pb-3">Status</th>
                  </tr>
                </thead>
                <tbody className="text-[#6B7280]">
                  {[
                    { sku: 'UC-2024-001', category: 'Bags', price: 850, time: 16, group: 'Treatment', status: 'Sold' },
                    { sku: 'UC-2024-002', category: 'Home', price: 720, time: 18, group: 'Treatment', status: 'Sold' },
                    { sku: 'UC-2024-003', category: 'Accessories', price: 1580, time: 15, group: 'Treatment', status: 'Sold' },
                    { sku: 'UC-2024-004', category: 'Apparel', price: 690, time: 28, group: 'Control', status: 'Sold' },
                    { sku: 'UC-2024-005', category: 'Bags', price: 710, time: 24, group: 'Control', status: 'Listed' }
                  ].map((row) => (
                    <tr key={row.sku} className="border-b">
                      <td className="py-3">{row.sku}</td>
                      <td className="py-3">{row.category}</td>
                      <td className="py-3">৳{row.price}</td>
                      <td className="py-3">{row.time}</td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2 py-1 ${
                            row.group === 'Treatment'
                              ? 'bg-[#216E5A]/10 text-[#216E5A]'
                              : 'bg-[#6B7280]/10 text-[#6B7280]'
                          }`}
                        >
                          {row.group}
                        </span>
                      </td>
                      <td className="py-3">
                        <span
                          className={`rounded-full px-2 py-1 ${
                            row.status === 'Sold'
                              ? 'bg-[#1B9E77]/10 text-[#1B9E77]'
                              : 'bg-[#F29F05]/10 text-[#F29F05]'
                          }`}
                        >
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </section>

      {/* Methodology Notes */}
      <section className="bg-[#FAFAF9] py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <h3 className="mb-4">Methodology Highlights</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <h4 className="mb-2 text-[#216E5A]">Study Design</h4>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>• Randomized Controlled Trial (RCT)</li>
                  <li>• 60 artisans: 30 treatment, 30 control</li>
                  <li>• 10-week intervention period</li>
                  <li>• 300 total transactions tracked</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-[#216E5A]">Limitations</h4>
                <ul className="space-y-2 text-[#6B7280]">
                  <li>• Small sample size (pilot phase)</li>
                  <li>• Single geographic region (Dhaka-Gazipur)</li>
                  <li>• Limited to cotton & denim fabrics</li>
                  <li>• Hawthorne effect possible</li>
                </ul>
              </div>
            </div>
            <Button variant="outline" className="mt-6 border-[#216E5A] text-[#216E5A]">
              Read Full Methodology (PDF)
            </Button>
          </Card>
        </div>
      </section>
    </div>
  );
}