import { Scissors, Smartphone, Wallet, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';

export function BuildPage() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="mb-6">Build: Core Technology Roadmap</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              Our build strategy focuses on low-compute AI, offline usability, and transparent financial flows. These three workstreams form the technological spine of UpCycleChain.
            </p>
          </div>
        </div>
      </section>

      {/* 3 Core Workstreams */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Workstream 1: Build Core Tech */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#216E5A]/10">
                <Scissors className="text-[#216E5A]" size={32} />
              </div>
              <h3 className="mb-4">1. Build Core Tech</h3>
              <p className="mb-6 text-[#6B7280]">
                TensorFlow Lite model for fabric classification & design recommendation
              </p>
              
              <div className="space-y-4">
                <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Objective</strong></p>
                  <p className="mt-1 text-[#6B7280]">
                    Classify fabric type, color, and texture via phone camera
                  </p>
                </div>
                
                <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Output</strong></p>
                  <p className="mt-1 text-[#6B7280]">
                    Culturally-tailored design suggestions (kantha, block print, patchwork)
                  </p>
                </div>

                <div className="rounded-lg border border-[#216E5A]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Flow</strong></p>
                  <div className="mt-2 space-y-2 text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                      <span>Phone camera captures fabric</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                      <span>On-device inference (&lt;500ms)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#216E5A]"></div>
                      <span>3 design suggestions displayed</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                  <p className="text-[#1B9E77]">
                    ✓ &lt;100 MB footprint, 2 GB RAM deployable
                  </p>
                </div>
              </div>
            </Card>

            {/* Workstream 2: App Development */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#7A5C3E]/10">
                <Smartphone className="text-[#7A5C3E]" size={32} />
              </div>
              <h3 className="mb-4">2. App Development</h3>
              <p className="mb-6 text-[#6B7280]">
                Flutter lite app or WhatsApp bot with offline-first architecture
              </p>
              
              <div className="space-y-4">
                <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Features</strong></p>
                  <div className="mt-2 space-y-2 text-[#6B7280]">
                    <p>• Offline mode with local SQLite cache</p>
                    <p>• QR tagging & provenance tracking</p>
                    <p>• Valuation engine (BDT/kg calculation)</p>
                    <p>• Photo documentation for QC</p>
                  </div>
                </div>
                
                <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                  <p><strong>UI Mock</strong></p>
                  <div className="mt-2 space-y-2 text-[#6B7280]">
                    <p>1. Fabric photo capture screen</p>
                    <p>2. AI design recommendations</p>
                    <p>3. Valuation badge (৳/kg)</p>
                    <p>4. QR generation & print</p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#7A5C3E]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Data Sync</strong></p>
                  <p className="mt-1 text-[#6B7280]">
                    Cloud sync when online; SMS fallback for critical transactions
                  </p>
                </div>

                <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                  <p className="text-[#1B9E77]">
                    ✓ Works on Android 8.0+ with 2GB RAM
                  </p>
                </div>
              </div>
            </Card>

            {/* Workstream 3: Payment Integration */}
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F29F05]/10">
                <Wallet className="text-[#F29F05]" size={32} />
              </div>
              <h3 className="mb-4">3. Integrate Payments</h3>
              <p className="mb-6 text-[#6B7280]">
                bKash/Nagad instant payouts with bi-weekly retraining loop
              </p>
              
              <div className="space-y-4">
                <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Payment Flow</strong></p>
                  <div className="mt-2 space-y-2 text-[#6B7280]">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#F29F05]"></div>
                      <span>QC passed → auto-trigger payout</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#F29F05]"></div>
                      <span>bKash/Nagad instant transfer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-[#F29F05]"></div>
                      <span>SMS confirmation to artisan</span>
                    </div>
                  </div>
                </div>
                
                <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Retraining Loop</strong></p>
                  <div className="mt-2 space-y-2 text-[#6B7280]">
                    <p>1. Collect sell-through data</p>
                    <p>2. Retrain model (bi-weekly)</p>
                    <p>3. Deploy via OTA update</p>
                    <p>4. Validate with A/B test</p>
                  </div>
                </div>

                <div className="rounded-lg border border-[#F29F05]/20 bg-[#FAFAF9] p-4">
                  <p><strong>Security</strong></p>
                  <p className="mt-1 text-[#6B7280]">
                    AES-256 encryption, secure ledger for all transactions
                  </p>
                </div>

                <div className="rounded-lg border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-4">
                  <p className="text-[#1B9E77]">
                    ✓ Offline-first + secure ledger
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Visual Process Flow */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">End-to-End Workflow</h2>
            <p className="text-[#6B7280]">
              From fabric collection to marketplace listing in &lt;18 hours
            </p>
          </div>

          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm lg:p-12">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {/* Step 1 */}
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#216E5A] text-white">
                  1
                </div>
                <h4 className="mb-2">Collection</h4>
                <p className="text-[#6B7280]">
                  Artisan receives jhut, scans fabric with phone camera
                </p>
                {/* Connector */}
                <div className="absolute -right-3 top-6 hidden h-0.5 w-6 bg-[#216E5A]/30 lg:block"></div>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#7A5C3E] text-white">
                  2
                </div>
                <h4 className="mb-2">AI Design</h4>
                <p className="text-[#6B7280]">
                  TFLite classifies fabric, suggests 3 design options
                </p>
                {/* Connector */}
                <div className="absolute -right-3 top-6 hidden h-0.5 w-6 bg-[#7A5C3E]/30 lg:block"></div>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F29F05] text-white">
                  3
                </div>
                <h4 className="mb-2">Production</h4>
                <p className="text-[#6B7280]">
                  Artisan produces item, photographs for QC
                </p>
                {/* Connector */}
                <div className="absolute -right-3 top-6 hidden h-0.5 w-6 bg-[#F29F05]/30 lg:block"></div>
              </div>

              {/* Step 4 */}
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#1B9E77] text-white">
                  4
                </div>
                <h4 className="mb-2">Payout & List</h4>
                <p className="text-[#6B7280]">
                  QC passed → bKash payout → marketplace listing
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Development Timeline */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Development Timeline</h2>
            <p className="text-[#6B7280]">
              Estimated 12-week build cycle from MVP to pilot launch
            </p>
          </div>

          <div className="space-y-4">
            {[
              { phase: 'Weeks 1-3', title: 'Model Training', tasks: 'Collect 5k fabric samples, train TFLite model, validate accuracy' },
              { phase: 'Weeks 4-6', title: 'App Development', tasks: 'Build Flutter app, integrate TFLite, offline mode, QR system' },
              { phase: 'Weeks 7-9', title: 'Payment Integration', tasks: 'bKash API, valuation engine, retraining loop, security audit' },
              { phase: 'Weeks 10-12', title: 'Testing & Launch', tasks: 'Beta test with 10 artisans, bug fixes, pilot launch' }
            ].map((item, index) => (
              <Card key={index} className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center">
                  <div className="flex-shrink-0">
                    <div className="rounded-lg bg-[#216E5A]/10 px-4 py-2">
                      <span className="text-[#216E5A]">{item.phase}</span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="mb-1">{item.title}</h4>
                    <p className="text-[#6B7280]">{item.tasks}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-white">View Full Tech Architecture</h2>
          <p className="mb-8 text-white/90">
            Get the complete technical specification document with API schemas, data models, and deployment guides.
          </p>
          <Button className="bg-white text-[#216E5A] hover:bg-white/90" size="lg">
            Download Tech Spec (PDF) <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </section>
    </div>
  );
}
