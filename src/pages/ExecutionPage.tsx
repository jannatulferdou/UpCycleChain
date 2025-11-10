import { Users, CheckCircle2, Megaphone, BarChart3, Wallet, ArrowRight, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export function ExecutionPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="text-center">
            <Badge className="mb-4 bg-[#216E5A]/10 text-[#216E5A] hover:bg-[#216E5A]/20">
              Pilot Execution
            </Badge>
            <h1 className="mb-6">5-Phase Execution Pipeline</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              From user recruitment to payment integration — a systematic approach to validating the UpCycleChain model in real-world conditions
            </p>
          </div>
        </div>
      </section>

      {/* Pipeline Overview */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          {/* Visual Flow - Desktop */}
          <div className="mb-12 hidden lg:block">
            <div className="relative">
              <div className="absolute left-0 right-0 top-24 h-1 bg-gradient-to-r from-[#216E5A] via-[#7A5C3E] via-[#F29F05] to-[#1B9E77]"></div>
              <div className="relative grid grid-cols-5 gap-4">
                {[
                  { icon: Users, color: '#216E5A', label: 'Recruit' },
                  { icon: CheckCircle2, color: '#7A5C3E', label: 'Validate' },
                  { icon: Megaphone, color: '#F29F05', label: 'Market' },
                  { icon: BarChart3, color: '#1B9E77', label: 'Metrics' },
                  { icon: Wallet, color: '#216E5A', label: 'Integrate' },
                ].map((item, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div 
                      className="z-10 flex h-20 w-20 items-center justify-center rounded-full border-4 border-white shadow-lg"
                      style={{ backgroundColor: item.color }}
                    >
                      <item.icon className="text-white" size={32} />
                    </div>
                    <p className="mt-4 text-center">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Execution Cards */}
          <div className="space-y-6">
            {/* Phase 1: Recruit Users */}
            <Card className="rounded-2xl border-none bg-white shadow-sm">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#216E5A]/10">
                    <Users className="text-[#216E5A]" size={36} />
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Badge className="bg-[#216E5A] hover:bg-[#216E5A]/90">Phase 1</Badge>
                      <h3>Recruit Users</h3>
                    </div>
                    <p className="mb-6 text-[#6B7280]">
                      Target 10–20 artisans and 5–10 early-adopter buyers through strategic partnerships and community outreach
                    </p>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Artisan Recruitment</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Partner with NGOs and cooperatives</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Host info sessions in Dhaka-Gazipur</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Offer training workshops</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Buyer Outreach</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Target conscious fashion brands</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Social media campaigns (#UpCycleChain)</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-1.5 rounded-full bg-[#216E5A]"></div>
                            <span>Pop-up market events</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-lg border border-[#216E5A]/20 bg-gradient-to-r from-[#216E5A]/5 to-[#216E5A]/10 p-4">
                      <div className="flex items-center justify-between">
                        <span><strong>Target Metrics</strong></span>
                        <div className="flex gap-4">
                          <span className="text-[#216E5A]">15 Artisans</span>
                          <span className="text-[#6B7280]">|</span>
                          <span className="text-[#216E5A]">8 Buyers</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Phase 2: Run Validation */}
            <Card className="rounded-2xl border-none bg-white shadow-sm">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#7A5C3E]/10">
                    <CheckCircle2 className="text-[#7A5C3E]" size={36} />
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Badge className="bg-[#7A5C3E] hover:bg-[#7A5C3E]/90">Phase 2</Badge>
                      <h3>Run Validation</h3>
                    </div>
                    <p className="mb-6 text-[#6B7280]">
                      Conduct pre-sales events and feedback collection sessions to validate product-market fit before full launch
                    </p>

                    <div className="grid gap-4 md:grid-cols-3">
                      <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Pre-Sales Events</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <p>• Weekend pop-up markets</p>
                          <p>• Online preview sales</p>
                          <p>• Brand partnership previews</p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Feedback Collection</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <p>• Artisan interviews</p>
                          <p>• Buyer surveys</p>
                          <p>• Design preference polls</p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Quality Control</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <p>• Photo documentation</p>
                          <p>• Standardized QC checklist</p>
                          <p>• Iterative improvements</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                      <p className="text-[#1B9E77]">
                        ✓ Goal: 80% positive feedback on product quality and pricing
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Phase 3: Marketing Materials */}
            <Card className="rounded-2xl border-none bg-white shadow-sm">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#F29F05]/10">
                    <Megaphone className="text-[#F29F05]" size={36} />
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Badge className="bg-[#F29F05] hover:bg-[#F29F05]/90">Phase 3</Badge>
                      <h3>Marketing Materials</h3>
                    </div>
                    <p className="mb-6 text-[#6B7280]">
                      Develop comprehensive marketing assets to communicate the UpCycleChain value proposition across multiple channels
                    </p>

                    <div className="space-y-4">
                      <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                        <p><strong>33-Word Elevator Pitch</strong></p>
                        <div className="mt-3 rounded-lg bg-white p-4 italic text-[#6B7280]">
                          "UpCycleChain turns Bangladesh's textile waste into dignified income. Artisans use AI design recommendations, get instant mobile money payouts, and sell through our marketplace — preserving tradition while earning 25% more."
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Print Materials</strong></p>
                          <div className="mt-3 space-y-2 text-[#6B7280]">
                            <p>• Tri-fold brochures (EN + bn)</p>
                            <p>• Product hang tags with QR</p>
                            <p>• Artisan story cards</p>
                            <p>• Impact one-pagers</p>
                          </div>
                        </div>

                        <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Digital Assets</strong></p>
                          <div className="mt-3 space-y-2 text-[#6B7280]">
                            <p>• Social media templates</p>
                            <p>• Email campaign series</p>
                            <p>• Video testimonials</p>
                            <p>• Interactive web demos</p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Campaign Channels</strong></p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <Badge variant="outline" className="border-[#F29F05]/30">Facebook</Badge>
                          <Badge variant="outline" className="border-[#F29F05]/30">Instagram</Badge>
                          <Badge variant="outline" className="border-[#F29F05]/30">WhatsApp Groups</Badge>
                          <Badge variant="outline" className="border-[#F29F05]/30">Local Radio</Badge>
                          <Badge variant="outline" className="border-[#F29F05]/30">NGO Newsletters</Badge>
                          <Badge variant="outline" className="border-[#F29F05]/30">Market Stalls</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Phase 4: Collect Metrics */}
            <Card className="rounded-2xl border-none bg-white shadow-sm">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#1B9E77]/10">
                    <BarChart3 className="text-[#1B9E77]" size={36} />
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Badge className="bg-[#1B9E77] hover:bg-[#1B9E77]/90">Phase 4</Badge>
                      <h3>Collect Metrics</h3>
                    </div>
                    <p className="mb-6 text-[#6B7280]">
                      Track key performance indicators throughout the pilot to measure impact and inform scaling decisions
                    </p>

                    <div className="grid gap-4 lg:grid-cols-2">
                      <div className="space-y-4">
                        <div className="rounded-lg border border-[#1B9E77]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Primary Metrics</strong></p>
                          <div className="mt-3 space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-[#6B7280]">Sell-through Rate</span>
                              <Badge variant="outline">Target: 60%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[#6B7280]">Avg Sale Price</span>
                              <Badge variant="outline">Target: +20%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[#6B7280]">Time to List</span>
                              <Badge variant="outline">Target: −30%</Badge>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[#6B7280]">Artisan Income</span>
                              <Badge variant="outline">Target: +25%</Badge>
                            </div>
                          </div>
                        </div>

                        <div className="rounded-lg border border-[#1B9E77]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Secondary Metrics</strong></p>
                          <div className="mt-3 space-y-2 text-[#6B7280]">
                            <p>• Repeat customer rate</p>
                            <p>• App engagement frequency</p>
                            <p>• QR scan rate (buyer side)</p>
                            <p>• Design suggestion acceptance</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="rounded-lg border border-[#1B9E77]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Qualitative Data</strong></p>
                          <div className="mt-3 space-y-2 text-[#6B7280]">
                            <p>• Artisan satisfaction interviews</p>
                            <p>• Buyer NPS scores</p>
                            <p>• Design quality assessments</p>
                            <p>• Community feedback sessions</p>
                          </div>
                        </div>

                        <div className="rounded-lg border border-[#1B9E77]/20 bg-[#FAFAF9] p-4">
                          <p><strong>Data Collection Tools</strong></p>
                          <div className="mt-3 space-y-2 text-[#6B7280]">
                            <p>• In-app analytics dashboard</p>
                            <p>• Google Forms surveys</p>
                            <p>• Weekly check-in calls</p>
                            <p>• Transaction database exports</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 rounded-lg border border-[#1B9E77]/20 bg-gradient-to-r from-[#1B9E77]/5 to-[#1B9E77]/10 p-4">
                      <div className="flex items-center justify-between">
                        <span><strong>Target: 300 Transactions</strong></span>
                        <span className="text-[#1B9E77]">Over 10-week pilot period</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Phase 5: Integrate Payments */}
            <Card className="rounded-2xl border-none bg-white shadow-sm">
              <div className="p-8 lg:p-12">
                <div className="grid gap-8 lg:grid-cols-[auto_1fr]">
                  <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-2xl bg-[#216E5A]/10">
                    <Wallet className="text-[#216E5A]" size={36} />
                  </div>
                  <div>
                    <div className="mb-4 flex items-center gap-3">
                      <Badge className="bg-[#216E5A] hover:bg-[#216E5A]/90">Phase 5</Badge>
                      <h3>Integrate Payments</h3>
                    </div>
                    <p className="mb-6 text-[#6B7280]">
                      Implement bKash/Nagad instant payouts with bi-weekly retraining loop to close the feedback cycle
                    </p>

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Payment Flow</strong></p>
                        <div className="mt-3 space-y-3">
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#216E5A]/10">
                              <span className="text-[#216E5A]">1</span>
                            </div>
                            <span className="text-[#6B7280]">Item passes QC</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#216E5A]/10">
                              <span className="text-[#216E5A]">2</span>
                            </div>
                            <span className="text-[#6B7280]">Auto-trigger payout</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#216E5A]/10">
                              <span className="text-[#216E5A]">3</span>
                            </div>
                            <span className="text-[#6B7280]">Instant bKash/Nagad transfer</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#216E5A]/10">
                              <span className="text-[#216E5A]">4</span>
                            </div>
                            <span className="text-[#6B7280]">SMS confirmation sent</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Retraining Stub</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <p>• Collect sell-through data</p>
                          <p>• Aggregate marketplace signals</p>
                          <p>• Retrain AI model (bi-weekly)</p>
                          <p>• Deploy updated recommendations</p>
                          <p>• Validate with A/B test</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-4">
                      <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                        <p><strong>Security & Compliance</strong></p>
                        <div className="mt-3 space-y-2 text-[#6B7280]">
                          <p>✓ AES-256 encryption for all transactions</p>
                          <p>✓ Secure ledger with immutable audit trail</p>
                          <p>✓ Compliance with Bangladesh mobile money regulations</p>
                          <p>✓ Multi-factor authentication for payouts &gt; ৳5,000</p>
                        </div>
                      </div>

                      <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                        <p className="text-[#1B9E77]">
                          ✓ Goal: 100% of artisans receive payout within 24 hours of QC approval
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Execution Timeline</h2>
            <p className="text-[#6B7280]">
              Estimated 10-week pilot execution from recruitment to full integration
            </p>
          </div>

          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm lg:p-12">
            <div className="space-y-4">
              {[
                { weeks: 'Weeks 1-2', phase: 'Phase 1: Recruit Users', deliverable: '15 artisans + 8 buyers onboarded' },
                { weeks: 'Weeks 3-4', phase: 'Phase 2: Run Validation', deliverable: 'Pre-sales events + feedback collected' },
                { weeks: 'Weeks 5-6', phase: 'Phase 3: Marketing Materials', deliverable: 'Complete asset library + campaign launch' },
                { weeks: 'Weeks 7-9', phase: 'Phase 4: Collect Metrics', deliverable: '300 transactions tracked + analyzed' },
                { weeks: 'Week 10', phase: 'Phase 5: Integrate Payments', deliverable: 'Full bKash/Nagad integration + retraining loop' },
              ].map((item, index) => (
                <div key={index} className="flex flex-col gap-4 rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4 md:flex-row md:items-center">
                  <div className="flex-shrink-0">
                    <Badge className="bg-[#216E5A] hover:bg-[#216E5A]/90">{item.weeks}</Badge>
                  </div>
                  <div className="flex-1">
                    <p><strong>{item.phase}</strong></p>
                    <p className="mt-1 text-[#6B7280]">{item.deliverable}</p>
                  </div>
                  <Target className="hidden flex-shrink-0 text-[#1B9E77] md:block" size={24} />
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-white">Ready to Start Pilot Execution?</h2>
          <p className="mb-8 text-white/90">
            Join us in validating the UpCycleChain model and creating dignified income opportunities for Bangladesh's artisan community
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button className="bg-white text-[#216E5A] hover:bg-white/90" size="lg">
              Become a Pilot Partner <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="outline" className="border-white bg-transparent text-white hover:bg-white/10" size="lg">
              Download Execution Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
