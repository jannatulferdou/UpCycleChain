import { Mail, Linkedin, Github, MapPin, FileText, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { TeamCollaborationAnimation } from '../components/animations/TeamCollaborationAnimation';
import { TeamAnimation } from '../components/animations/TeamAnimation';
import { teamMembers, partners } from '../data/mockData';

interface TeamPageProps {
  onNavigate: (page: string) => void;
}

export function TeamPage({ onNavigate }: TeamPageProps) {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white dark:bg-background relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
          <motion.div
            className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#216E5A]/10 blur-3xl"
            animate={{
              scale: [1, 1.3, 1],
              x: [0, 50, 0],
              y: [0, 30, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="mb-6">Team & Partners</h1>
              <p className="max-w-3xl text-[#6B7280]">
                A dedicated team combining tech expertise, textile knowledge, and social impact experience—backed by leading partners in Bangladesh's circular economy.
              </p>
            </motion.div>

            {/* Team Animation */}
            <motion.div
              className="hidden lg:block"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <TeamCollaborationAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Collaboration Visualization */}
      <section className="py-16 bg-gradient-to-br from-[#F9FAFB] to-white dark:from-background dark:to-card">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Building Together</h2>
            <p className="text-[#6B7280]">
              Our multidisciplinary team collaborates seamlessly to create impact
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center"
          >
            <TeamAnimation />
          </motion.div>
        </div>
      </section>

      {/* Core Team */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <motion.div 
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-4">Core Team</h2>
            <p className="text-[#6B7280]">
              Building the future of circular textile economy
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <Card className="rounded-2xl border-none bg-white dark:bg-card p-8 shadow-sm h-full">
                  <div className="flex flex-col items-center text-center">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="mb-6 h-32 w-32 rounded-full object-cover"
                    />
                    <h3 className="mb-2">{member.name}</h3>
                    <p className="mb-4 text-[#6B7280]">{member.role}</p>
                    
                    <div className="mb-6 flex gap-3">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#216E5A]/10 text-[#216E5A] transition-colors hover:bg-[#216E5A] hover:text-white"
                        >
                          <Linkedin size={20} />
                        </a>
                      )}
                      {member.github && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#216E5A]/10 text-[#216E5A] transition-colors hover:bg-[#216E5A] hover:text-white"
                        >
                          <Github size={20} />
                        </a>
                      )}
                      <a
                        href={`mailto:${member.email}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#216E5A]/10 text-[#216E5A] transition-colors hover:bg-[#216E5A] hover:text-white"
                      >
                        <Mail size={20} />
                      </a>
                    </div>

                    <a
                      href={`mailto:${member.email}`}
                      className="text-[#6B7280] hover:text-[#216E5A]"
                    >
                      {member.email}
                    </a>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Partners & Collaborators</h2>
            <p className="text-[#6B7280]">
              Working with leading brands and social enterprises
            </p>
          </div>

          <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner) => (
              <Card key={partner.name} className="rounded-2xl border-none bg-white p-8 shadow-sm">
                <div className="flex h-24 items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#216E5A]/10">
                    <span className="text-[#216E5A]">{partner.logo}</span>
                  </div>
                </div>
                <p className="mt-4 text-center text-[#6B7280]">{partner.name}</p>
              </Card>
            ))}
          </div>

          <div className="flex flex-col items-center gap-6">
           
            
            <div className="rounded-2xl border border-[#216E5A]/20 bg-white p-8 text-center">
              <Users className="mx-auto mb-4 text-[#216E5A]" size={32} />
              <h3 className="mb-2">Volunteers & Contributors</h3>
              <p className="text-[#6B7280]">
                We're grateful for the support of 15+ volunteers from textile design, AI/ML, and social impact sectors
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advisors & Support */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Advisory & Support</h2>
            <p className="text-[#6B7280]">
              Guidance from experts in textile manufacturing, AI deployment, and social enterprise
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h4 className="mb-3">Textile Industry</h4>
              <p className="text-[#6B7280]">
                Advisors from Bangladesh's garment manufacturing sector providing insights on jhut supply chains and quality standards
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h4 className="mb-3">AI & Tech</h4>
              <p className="text-[#6B7280]">
                Machine learning experts helping optimize TensorFlow Lite models for edge deployment on low-end devices
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <h4 className="mb-3">Social Impact</h4>
              <p className="text-[#6B7280]">
                Practitioners from NGOs and social enterprises advising on artisan engagement and RCT methodology
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-gradient-to-br from-[#216E5A]/5 via-[#7A5C3E]/5 to-[#F29F05]/5 py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Our Mission & Values</h2>
            <p className="text-[#6B7280]">
              Grounded in sustainability, dignity, and technological innovation
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#216E5A]/10">
                <span className="text-[#216E5A]">🌱</span>
              </div>
              <h4 className="mb-2">Environmental Sustainability</h4>
              <p className="text-[#6B7280]">
                Reduce textile waste by valorizing jhut into marketable products
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                <span className="text-[#7A5C3E]">🤝</span>
              </div>
              <h4 className="mb-2">Artisan Dignity</h4>
              <p className="text-[#6B7280]">
                Fair pricing, instant payouts, and skill development for upcycling artisans
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F29F05]/10">
                <span className="text-[#F29F05]">🔬</span>
              </div>
              <h4 className="mb-2">Evidence-based Innovation</h4>
              <p className="text-[#6B7280]">
                RCT methodology ensures every feature is tested and validated
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1B9E77]/10">
                <span className="text-[#1B9E77]">📱</span>
              </div>
              <h4 className="mb-2">Accessibility First</h4>
              <p className="text-[#6B7280]">
                Built for low-end devices, offline-capable, culturally relevant
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#216E5A]/10">
                <span className="text-[#216E5A]">🔍</span>
              </div>
              <h4 className="mb-2">Transparency</h4>
              <p className="text-[#6B7280]">
                QR traceability and open methodology build trust with all stakeholders
              </p>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                <span className="text-[#7A5C3E]">🌍</span>
              </div>
              <h4 className="mb-2">Scalable Impact</h4>
              <p className="text-[#6B7280]">
                Designed to scale beyond Bangladesh to any textile-producing region
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-[#216E5A] to-[#165445] py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4 text-center">
          <div className="mb-4 flex justify-center">
            <FileText className="text-white" size={48} />
          </div>
          <h2 className="mb-6 text-white">Request Our 5-Minute Deck</h2>
          <p className="mb-8 text-white/90">
            Get a concise overview of UpCycleChain: problem, solution, pilot plan, team, and ask.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="bg-white text-[#216E5A] hover:bg-white/90" size="lg">
              Download Pitch Deck (PDF)
            </Button>
            <Button
              onClick={() => onNavigate('contact')}
              variant="outline"
              className="border-white text-white hover:bg-white/10"
              size="lg"
            >
              Schedule a Call
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}