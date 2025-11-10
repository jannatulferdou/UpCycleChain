import { Linkedin, Twitter, Github, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Mail, href: 'mailto:mdemonchawdhury72@gmail.com', label: 'Email' }
  ];

  const productLinks = [
    { label: 'How It Works', page: 'how-it-works' },
    { label: 'Marketplace', page: 'marketplace' },
    { label: 'For Artisans & Brands', page: 'for-stakeholders' },
    { label: 'Technology', page: 'tech' },
    { label: 'Build Roadmap', page: 'build' }
  ];

  const companyLinks = [
    { label: 'Team', page: 'team' },
    { label: 'Pilot Program', page: 'pilot' },
    { label: 'Impact Dashboard', page: 'impact' },
    { label: 'Contact', page: 'contact' }
  ];

  const resourceLinks = [
    { label: 'Design System', page: 'design-system' },
    { label: 'Privacy Policy', page: '#' },
    { label: 'Terms of Service', page: '#' },
    { label: 'Data Protection', page: '#' }
  ];

  return (
    <footer className="border-t bg-white dark:bg-card relative overflow-hidden">
      {/* Subtle animated background */}
      <motion.div
        className="absolute top-0 right-0 w-64 h-64 bg-[#216E5A]/3 dark:bg-[#2ECC71]/5 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3]
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      <div className="container mx-auto max-w-7xl px-4 py-12 relative z-10">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-4 flex items-center gap-2">
              <motion.div 
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#216E5A]"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-white">UC</span>
              </motion.div>
              <span>UpCycleChain</span>
            </div>
            <p className="text-[#6B7280]">
              Turning Bangladesh's textile waste into dignified income through AI-powered design and traceability.
            </p>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6B7280] hover:text-[#216E5A]"
                    aria-label={social.label}
                    whileHover={{ 
                      scale: 1.2,
                      y: -3
                    }}
                    whileTap={{ scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Product */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-4">Product</h4>
            <ul className="space-y-2 text-[#6B7280]">
              {productLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.button 
                    onClick={() => onNavigate(link.page)} 
                    className="hover:text-[#216E5A] transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-4">Company</h4>
            <ul className="space-y-2 text-[#6B7280]">
              {companyLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.button 
                    onClick={() => onNavigate(link.page)} 
                    className="hover:text-[#216E5A] transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="mb-4">Resources</h4>
            <ul className="space-y-2 text-[#6B7280]">
              {resourceLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <motion.button 
                    onClick={() => link.page !== '#' && onNavigate(link.page)} 
                    className="hover:text-[#216E5A] transition-colors"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {link.label}
                  </motion.button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 border-t pt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-[#6B7280]">
              © 2024 UpCycleChain. All rights reserved.
            </p>
            <motion.div 
              className="flex items-center gap-2"
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(242, 159, 5, 0)',
                  '0 0 0 8px rgba(242, 159, 5, 0.1)',
                  '0 0 0 0 rgba(242, 159, 5, 0)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="text-[#216E5A] font-medium">Made with ❤️ in Bangladesh</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
