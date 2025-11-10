import { Calendar, Target, DollarSign, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { timelineData, budgetData, hypotheses, risks } from '../data/mockData';

interface PilotPageProps {
  onNavigate: (page: string) => void;
}

export function PilotPage({ onNavigate }: PilotPageProps) {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="mb-6">Pilot Program & Methodology</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              10-week Randomized Controlled Trial with 60 artisans in Dhaka-Gazipur. Designed to measure economic impact, workflow efficiency, and AI accuracy.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            <div className="rounded-xl border border-[#216E5A]/20 bg-[#216E5A]/5 p-6 text-center">
              <p className="mb-2 text-[#216E5A]">10 weeks</p>
              <p className="text-[#6B7280]">Intervention Period</p>
            </div>
            <div className="rounded-xl border border-[#7A5C3E]/20 bg-[#7A5C3E]/5 p-6 text-center">
              <p className="mb-2 text-[#7A5C3E]">60 artisans</p>
              <p className="text-[#6B7280]">30 Treatment / 30 Control</p>
            </div>
            <div className="rounded-xl border border-[#F29F05]/20 bg-[#F29F05]/5 p-6 text-center">
              <p className="mb-2 text-[#F29F05]">300 SKUs</p>
              <p className="text-[#6B7280]">Target Production</p>
            </div>
            <div className="rounded-xl border border-[#1B9E77]/20 bg-[#1B9E77]/5 p-6 text-center">
              <p className="mb-2 text-[#1B9E77]">Amour Bengal</p>
              <p className="text-[#6B7280]">Lead Partner</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">10-Week Timeline</h2>
            <p className="text-[#6B7280]">
              Phased approach from preparation to final reporting
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 h-full w-0.5 bg-[#216E5A]/20 md:left-1/2"></div>

            <div className="space-y-8">
              {timelineData.map((item, index) => (
                <div key={index} className="relative flex flex-col gap-8 md:flex-row">
                  {/* Timeline Dot */}
                  <div className="absolute left-8 -ml-2 flex h-4 w-4 items-center justify-center md:left-1/2">
                    <div className="h-3 w-3 rounded-full border-2 border-white bg-[#216E5A]"></div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 pl-20 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:order-2 md:pl-12'}`}>
                    <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                      <div className="mb-2 text-[#216E5A]">{item.week}</div>
                      <h4 className="mb-2">{item.phase}</h4>
                      <p className="text-[#6B7280]">{item.activities}</p>
                    </Card>
                  </div>

                  <div className="hidden flex-1 md:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hypotheses */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Research Hypotheses</h2>
            <p className="text-[#6B7280]">
              Four primary hypotheses tested through RCT methodology
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {hypotheses.map((h) => (
              <Card key={h.id} className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#216E5A]/10">
                    <span className="text-[#216E5A]">{h.id}</span>
                  </div>
                  <h3>{h.title}</h3>
                </div>
                <p className="text-[#6B7280]">{h.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Budget */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Pilot Budget</h2>
            <p className="text-[#6B7280]">
              Total: ৳355,000 (~$2,840 USD)
            </p>
          </div>

          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <div className="space-y-4">
              {budgetData.map((item, index) => (
                <div key={index} className="flex items-center justify-between border-b pb-4 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#216E5A]/10">
                      <DollarSign className="text-[#216E5A]" size={20} />
                    </div>
                    <span>{item.category}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-[#216E5A]">৳{item.amount.toLocaleString()}</p>
                    <p className="text-[#6B7280]">${item.usd}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center justify-between border-t-2 pt-4">
                <span>Total</span>
                <div className="text-right">
                  <p className="text-[#216E5A]">৳355,000</p>
                  <p className="text-[#6B7280]">~$2,840 USD</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Risk & Mitigation */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Risks & Mitigation</h2>
            <p className="text-[#6B7280]">
              Proactive risk management for pilot success
            </p>
          </div>

          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {risks.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="text-[#F29F05]" size={20} />
                      <span>{item.risk}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="rounded-lg border-l-4 border-[#1B9E77] bg-[#1B9E77]/5 p-4">
                      <p className="text-[#6B7280]">
                        <strong>Mitigation:</strong> {item.mitigation}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </section>

      {/* Methodology */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#216E5A]/10">
                <Target className="text-[#216E5A]" size={28} />
              </div>
              <h3 className="mb-4">RCT Design</h3>
              <ul className="space-y-3 text-[#6B7280]">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#216E5A]"></div>
                  <span>Random assignment to treatment (AI + QR + bKash) or control (standard workflow)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#216E5A]"></div>
                  <span>Baseline survey captures demographics, current income, time-to-list</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#216E5A]"></div>
                  <span>Weekly check-ins track production volume, quality, and sell-through</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#216E5A]"></div>
                  <span>Endline survey + qualitative interviews measure impact and satisfaction</span>
                </li>
              </ul>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                <Calendar className="text-[#7A5C3E]" size={28} />
              </div>
              <h3 className="mb-4">Data Collection</h3>
              <ul className="space-y-3 text-[#6B7280]">
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#7A5C3E]"></div>
                  <span>Automated logging via app: classification time, design choice, QC pass rate</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#7A5C3E]"></div>
                  <span>Marketplace data: sale price, time-to-list, sell-through rate</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#7A5C3E]"></div>
                  <span>bKash transaction logs: payout amount, frequency, artisan ID</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#7A5C3E]"></div>
                  <span>Bi-weekly feedback sessions with artisans and buyers</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <h2 className="mb-6 text-white">Become a Pilot Partner</h2>
          <p className="mb-8 text-white/90">
            We're looking for artisans, buyers, and impact investors to join the pilot. Limited spots available.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-white text-[#216E5A] hover:bg-white/90" size="lg">
              Apply as Artisan
            </Button>
            <Button className="bg-white text-[#216E5A] hover:bg-white/90" size="lg">
              Partner as Buyer
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              size="lg"
            >
              Contact Team <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
