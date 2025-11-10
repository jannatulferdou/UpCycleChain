import { Mail, MessageSquare, Send } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card } from '../components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { faqData } from '../data/mockData';

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', reason: '', message: '' });
  };

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="border-b bg-white">
        <div className="container mx-auto max-w-7xl px-4 py-16 lg:py-24">
          <div className="text-center">
            <h1 className="mb-6">Get in Touch</h1>
            <p className="mx-auto max-w-3xl text-[#6B7280]">
              Have questions about the pilot, want to partner, or interested in our technology? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards & Form */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left: Contact Cards */}
            <div className="space-y-6">
              <div>
                <h2 className="mb-6">Contact the Team</h2>
                <p className="text-[#6B7280]">
                  Reach out directly to our team leads for specific inquiries.
                </p>
              </div>

              <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#216E5A]/10">
                  <Mail className="text-[#216E5A]" size={24} />
                </div>
                <h4 className="mb-2">Md Emon Chowdhury</h4>
                <p className="mb-4 text-[#6B7280]">Team Lead & Researcher</p>
                <div className="space-y-2">
                  <a
                    href="mailto:mdemonchawdhury72@gmail.com"
                    className="block text-[#216E5A] hover:underline"
                  >
                    mdemonchawdhury72@gmail.com
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#6B7280] hover:text-[#216E5A]"
                  >
                    LinkedIn Profile →
                  </a>
                </div>
              </Card>

              <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#7A5C3E]/10">
                  <MessageSquare className="text-[#7A5C3E]" size={24} />
                </div>
                <h4 className="mb-2">Jannatul Ferdous</h4>
                <p className="mb-4 text-[#6B7280]">Tech Lead</p>
                <div className="space-y-2">
                  <a
                    href="mailto:jannatul.ferdous@example.com"
                    className="block text-[#7A5C3E] hover:underline"
                  >
                    jannatul.ferdous@example.com
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#6B7280] hover:text-[#7A5C3E]"
                  >
                    LinkedIn Profile →
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[#6B7280] hover:text-[#7A5C3E]"
                  >
                    GitHub Profile →
                  </a>
                </div>
              </Card>

              <Card className="rounded-2xl border-none bg-[#216E5A]/5 p-6">
                <h4 className="mb-2">Location</h4>
                <p className="text-[#6B7280]">
                  Dhaka–Gazipur Region<br />
                  Bangladesh
                </p>
                <div className="mt-4 h-48 overflow-hidden rounded-xl bg-[#6B7280]/10">
                  <div className="flex h-full items-center justify-center text-[#6B7280]">
                    <span>Map Placeholder</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Right: Contact Form */}
            <div>
              <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
                <h3 className="mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Contact</Label>
                    <Select
                      value={formData.reason}
                      onValueChange={(value) => setFormData({ ...formData, reason: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select a reason" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="artisan">Join as Artisan</SelectItem>
                        <SelectItem value="buyer">Partner as Buyer</SelectItem>
                        <SelectItem value="investor">Investment Inquiry</SelectItem>
                        <SelectItem value="tech">Technical Collaboration</SelectItem>
                        <SelectItem value="media">Media/Press</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us more about your inquiry..."
                      rows={6}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-[#216E5A] hover:bg-[#165445]" size="lg">
                    <Send className="mr-2" size={20} />
                    Send Message
                  </Button>
                </form>

                <div className="mt-6 rounded-lg border border-[#6B7280]/20 bg-[#FAFAF9] p-4">
                  <p className="text-[#6B7280]">
                    <strong>Note:</strong> Figma Make is not meant for collecting PII or securing sensitive data. 
                    For sensitive inquiries, please reach out via email directly.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#FAFAF9] py-16 lg:py-24">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4">Frequently Asked Questions</h2>
            <p className="text-[#6B7280]">
              Quick answers to common questions about UpCycleChain
            </p>
          </div>

          <Card className="rounded-2xl border-none bg-white p-8 shadow-sm">
            <Accordion type="single" collapsible className="w-full">
              {faqData.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p className="text-[#6B7280]">{item.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
              <h4 className="mb-3">For Artisans</h4>
              <p className="mb-4 text-[#6B7280]">
                Learn how to join the pilot program and start earning more from upcycled products.
              </p>
              <Button variant="outline" className="w-full border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white">
                Apply to Join
              </Button>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
              <h4 className="mb-3">For Brands</h4>
              <p className="mb-4 text-[#6B7280]">
                Partner with us to source traceable, ethically-made upcycled fashion.
              </p>
              <Button variant="outline" className="w-full border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white">
                Book a Call
              </Button>
            </Card>

            <Card className="rounded-2xl border-none bg-white p-6 shadow-sm">
              <h4 className="mb-3">For Investors</h4>
              <p className="mb-4 text-[#6B7280]">
                Explore impact investment opportunities in Bangladesh's circular economy.
              </p>
              <Button variant="outline" className="w-full border-[#216E5A] text-[#216E5A] hover:bg-[#216E5A] hover:text-white">
                Request Deck
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Legal Links */}
      <section className="border-t bg-white py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap justify-center gap-6 text-[#6B7280]">
            <button className="hover:text-[#216E5A]">Privacy Policy</button>
            <span>•</span>
            <button className="hover:text-[#216E5A]">Terms of Service</button>
            <span>•</span>
            <button className="hover:text-[#216E5A]">Data Protection</button>
            <span>•</span>
            <button className="hover:text-[#216E5A]">Cookie Policy</button>
          </div>
        </div>
      </section>
    </div>
  );
}
