import { CheckCircle, QrCode, Camera, DollarSign, Package, BarChart3, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { testimonials } from '../data/mockData';

interface ForStakeholdersPageProps {
  onNavigate: (page: string) => void;
}

export function ForStakeholdersPage({ onNavigate }: ForStakeholdersPageProps) {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="mb-6">Built for Artisans & Brands</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              Whether you're creating upcycled products or sourcing traceable fashion, UpCycleChain empowers you with AI, transparency, and fair economics.
            </p>
          </div>
        </div>
      </section>

      {/* Tabs for Artisans vs Brands */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <Tabs defaultValue="artisans" className="w-full">
            <TabsList className="mx-auto grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="artisans">For Artisans</TabsTrigger>
              <TabsTrigger value="brands">For Brands</TabsTrigger>
            </TabsList>

            {/* For Artisans Tab */}
            <TabsContent value="artisans" className="mt-12 space-y-16">
              {/* Hero Section */}
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="mb-6">Earn More from Your Craft</h2>
                  <p className="mb-6 text-[#6B7280]">
                    AI design suggestions, instant bKash payouts, and direct access to buyers—all from your smartphone.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>+25% average income</strong></p>
                        <p className="text-[#6B7280]">Higher prices + faster turnover</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>Instant mobile money payouts</strong></p>
                        <p className="text-[#6B7280]">No more waiting weeks for payment</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>AI design guidance</strong></p>
                        <p className="text-[#6B7280]">Create what buyers actually want</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="mt-8 bg-[#216E5A] hover:bg-[#165445]"
                    size="lg"
                  >
                    Apply to Join the Pilot
                  </Button>
                </div>
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1613559599645-f218887d426e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                    alt="Artisan working"
                    className="rounded-2xl shadow-lg"
                  />
                </div>
              </div>

              {/* How It Works for Artisans */}
              <div>
                <div className="mb-12 text-center">
                  <h2 className="mb-4">How It Works</h2>
                  <p className="text-[#6B7280]">
                    7 simple steps from fabric to payout
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: QrCode, step: '1', title: 'Join & Get QR', desc: 'Register in pilot, receive QR printer' },
                    { icon: Camera, step: '2', title: 'Scan Fabric', desc: 'Capture jhut with phone camera' },
                    { icon: Package, step: '3', title: 'Choose Design', desc: 'AI suggests 3 product options' },
                    { icon: CheckCircle, step: '4', title: 'Produce Item', desc: 'Create using traditional techniques' },
                    { icon: Camera, step: '5', title: 'Photo for QC', desc: 'Document finished product' },
                    { icon: DollarSign, step: '6', title: 'Get Paid', desc: 'Instant bKash after QC pass' },
                    { icon: TrendingUp, step: '7', title: 'Product Listed', desc: 'Automatically added to marketplace' }
                  ].slice(0, 7).map((item, index) => (
                    <Card key={index} className="rounded-2xl border-none bg-white p-6 shadow-sm">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#216E5A]/10">
                        <item.icon className="text-[#216E5A]" size={24} />
                      </div>
                      <div className="mb-2 text-[#216E5A]">Step {item.step}</div>
                      <h4 className="mb-2">{item.title}</h4>
                      <p className="text-[#6B7280]">{item.desc}</p>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="mx-auto max-w-3xl">
                <Card className="rounded-2xl border-none bg-gradient-to-br from-[#216E5A]/5 to-[#7A5C3E]/5 p-8 shadow-sm">
                  <div className="mb-6 flex items-center gap-4">
                    <ImageWithFallback
                      src={testimonials[0].avatar}
                      alt={testimonials[0].name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div>
                      <p>{testimonials[0].name}</p>
                      <p className="text-[#6B7280]">{testimonials[0].role}</p>
                    </div>
                  </div>
                  <p className="text-[#6B7280] italic">
                    "{testimonials[0].text}"
                  </p>
                </Card>
              </div>

              {/* Requirements */}
              <div>
                <div className="mb-12 text-center">
                  <h2 className="mb-4">What You Need</h2>
                  <p className="text-[#6B7280]">
                    Simple requirements to join
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                    <h4 className="mb-3">📱 Smartphone</h4>
                    <p className="text-[#6B7280]">
                      Android 8.0+ with 2GB RAM. Most phones from 2018+ work.
                    </p>
                  </Card>
                  <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                    <h4 className="mb-3">🧵 Basic Skills</h4>
                    <p className="text-[#6B7280]">
                      Sewing, embroidery, kantha, or other textile craft experience.
                    </p>
                  </Card>
                  <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                    <h4 className="mb-3">💳 bKash Account</h4>
                    <p className="text-[#6B7280]">
                      For instant payouts. We'll help you set one up if needed.
                    </p>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* For Brands Tab */}
            <TabsContent value="brands" className="mt-12 space-y-16">
              {/* Hero Section */}
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <h2 className="mb-6">Traceable Upcycled Fashion</h2>
                  <p className="mb-6 text-[#6B7280]">
                    Source ethically-verified products with full QR traceability—from waste to wardrobe.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Shield className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>Full QR provenance</strong></p>
                        <p className="text-[#6B7280]">Track every product from collection to creation</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>Consistent quality control</strong></p>
                        <p className="text-[#6B7280]">7-point QC checklist on every item</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <BarChart3 className="mt-1 flex-shrink-0 text-[#1B9E77]" size={24} />
                      <div>
                        <p><strong>Vendor dashboard</strong></p>
                        <p className="text-[#6B7280]">Real-time inventory and artisan performance</p>
                      </div>
                    </div>
                  </div>
                  <Button
                    onClick={() => onNavigate('contact')}
                    className="mt-8 bg-[#7A5C3E] hover:bg-[#6B4D32]"
                    size="lg"
                  >
                    Book a Sourcing Call
                  </Button>
                </div>
                <div className="relative">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1588195415442-3ea1e61e1322?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                    alt="Upcycled products"
                    className="rounded-2xl shadow-lg"
                  />
                </div>
              </div>

              {/* Why Partner */}
              <div>
                <div className="mb-12 text-center">
                  <h2 className="mb-4">Why Partner with UpCycleChain</h2>
                  <p className="text-[#6B7280]">
                    Built for brands that value sustainability and transparency
                  </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#216E5A]/10">
                      <QrCode className="text-[#216E5A]" size={28} />
                    </div>
                    <h4 className="mb-3">QR Traceability</h4>
                    <p className="text-[#6B7280]">
                      Every product has a unique QR code linking to its provenance chain—collection point, artisan, QC verification.
                    </p>
                  </Card>

                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                      <CheckCircle className="text-[#7A5C3E]" size={28} />
                    </div>
                    <h4 className="mb-3">Consistent QC</h4>
                    <p className="text-[#6B7280]">
                      All items pass a 7-point quality checklist covering stitching, sizing, cleanliness, and design accuracy.
                    </p>
                  </Card>

                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#F29F05]/10">
                      <Package className="text-[#F29F05]" size={28} />
                    </div>
                    <h4 className="mb-3">SKU Matching</h4>
                    <p className="text-[#6B7280]">
                      AI-powered design recommendations ensure products match current market trends and buyer preferences.
                    </p>
                  </Card>

                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#1B9E77]/10">
                      <BarChart3 className="text-[#1B9E77]" size={28} />
                    </div>
                    <h4 className="mb-3">Vendor Dashboard</h4>
                    <p className="text-[#6B7280]">
                      Real-time visibility into inventory levels, production status, and artisan performance metrics.
                    </p>
                  </Card>

                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#216E5A]/10">
                      <Shield className="text-[#216E5A]" size={28} />
                    </div>
                    <h4 className="mb-3">Ethical Verification</h4>
                    <p className="text-[#6B7280]">
                      All artisans receive fair pricing and instant payouts. No exploitative middlemen.
                    </p>
                  </Card>

                  <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                      <TrendingUp className="text-[#7A5C3E]" size={28} />
                    </div>
                    <h4 className="mb-3">Impact Storytelling</h4>
                    <p className="text-[#6B7280]">
                      Each product comes with its waste-to-wardrobe story—perfect for sustainability marketing.
                    </p>
                  </Card>
                </div>
              </div>

              {/* Partner Logos */}
              <div>
                <div className="mb-12 text-center">
                  <h2 className="mb-4">Current Partners</h2>
                  <p className="text-[#6B7280]">
                    Trusted by leading sustainable fashion brands
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-8">
                  {['Amour Bengal', 'Dhaka Design Co', 'Local Boutiques', 'Artisan Collective'].map((name) => (
                    <div key={name} className="flex h-24 w-40 items-center justify-center rounded-xl border border-[#6B7280]/20 bg-white">
                      <span className="text-[#6B7280]">{name.split(' ').map(w => w[0]).join('')}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="mx-auto max-w-3xl">
                <Card className="rounded-2xl border-none bg-gradient-to-br from-[#7A5C3E]/5 to-[#F29F05]/5 p-8 shadow-sm">
                  <div className="mb-6 flex items-center gap-4">
                    <ImageWithFallback
                      src={testimonials[2].avatar}
                      alt={testimonials[2].name}
                      className="h-16 w-16 rounded-full object-cover"
                    />
                    <div>
                      <p>{testimonials[2].name}</p>
                      <p className="text-[#6B7280]">{testimonials[2].role}</p>
                    </div>
                  </div>
                  <p className="text-[#6B7280] italic">
                    "{testimonials[2].text}"
                  </p>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-white">Ready to Get Started?</h2>
          <p className="mb-8 text-white/90">
            Join the pilot program as an artisan or sourcing partner. Limited spots available.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => onNavigate('contact')}
              className="bg-white text-[#216E5A] hover:bg-white/90"
              size="lg"
            >
              Apply Now <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={() => onNavigate('pilot')}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              size="lg"
            >
              View Pilot Details
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
