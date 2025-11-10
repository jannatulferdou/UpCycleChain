import { motion } from 'motion/react';
import { CircularFlowAnimation } from './CircularFlowAnimation';
import { WasteToProductAnimation } from './WasteToProductAnimation';
import { QRScanAnimation } from './QRScanAnimation';
import { MoneyFlowAnimation } from './MoneyFlowAnimation';
import { FabricWaveAnimation } from './FabricWaveAnimation';
import { ArtisanAnimation } from './ArtisanAnimation';

export function AnimationsShowcase() {
  return (
    <div className="w-full space-y-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h2 className="mb-4">UpCycleChain Cartoon Animations</h2>
        <p className="text-[#6B7280]">
          Interactive animations showcasing the circular textile economy
        </p>
      </motion.div>

      {/* Circular Flow Animation */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="mb-6 text-center">Circular Economy Flow</h3>
        <p className="text-center text-[#6B7280] mb-8">
          Visualizing the complete waste-to-income cycle
        </p>
        <div className="flex justify-center gap-8 flex-wrap">
          <div className="text-center">
            <p className="text-sm text-[#6B7280] mb-3">Small</p>
            <CircularFlowAnimation size="sm" />
          </div>
          <div className="text-center">
            <p className="text-sm text-[#6B7280] mb-3">Medium</p>
            <CircularFlowAnimation size="md" />
          </div>
          <div className="text-center">
            <p className="text-sm text-[#6B7280] mb-3">Large</p>
            <CircularFlowAnimation size="lg" />
          </div>
        </div>
      </motion.section>

      {/* Waste to Product */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <h3 className="mb-6 text-center">Waste Transformation Process</h3>
        <p className="text-center text-[#6B7280] mb-8">
          From textile waste to artisan products through AI processing
        </p>
        <div className="flex justify-center">
          <WasteToProductAnimation size={600} />
        </div>
      </motion.section>

      {/* QR Scanning */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <h3 className="mb-6 text-center">QR Code Traceability</h3>
        <p className="text-center text-[#6B7280] mb-8">
          Blockchain-verified product tracking from source to sale
        </p>
        <div className="flex justify-center gap-12 flex-wrap">
          <QRScanAnimation size={200} showLabel={true} />
          <QRScanAnimation size={150} showLabel={false} />
        </div>
      </motion.section>

      {/* Money Flow */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <h3 className="mb-6 text-center">Instant Mobile Money Payouts</h3>
        <p className="text-center text-[#6B7280] mb-8">
          Direct payments to artisans with no middlemen
        </p>
        <div className="flex justify-center gap-12 flex-wrap">
          <MoneyFlowAnimation size={250} />
          <MoneyFlowAnimation size={200} />
        </div>
      </motion.section>

      {/* Artisan Animation */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card p-8 shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h3 className="mb-6 text-center">Artisan Craftsmanship</h3>
        <p className="text-center text-[#6B7280] mb-8">
          Skilled hands creating premium products from recycled materials
        </p>
        <div className="flex justify-center gap-12 flex-wrap">
          <ArtisanAnimation size={250} />
          <ArtisanAnimation size={180} />
        </div>
      </motion.section>

      {/* Fabric Wave */}
      <motion.section
        className="rounded-2xl bg-white dark:bg-card overflow-hidden shadow-sm"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <div className="p-8 pb-0">
          <h3 className="mb-6 text-center">Fabric Wave Divider</h3>
          <p className="text-center text-[#6B7280] mb-8">
            Animated textile pattern for section transitions
          </p>
        </div>
        <FabricWaveAnimation height={200} />
      </motion.section>

      {/* Usage Examples */}
      <motion.section
        className="rounded-2xl bg-gradient-to-br from-[#216E5A]/10 to-[#F29F05]/10 dark:from-[#2ECC71]/10 dark:to-[#FFB84D]/10 p-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <h3 className="mb-6 text-center">Integration Guide</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl bg-white dark:bg-card p-6">
            <h4 className="mb-3 text-[#216E5A] dark:text-[#2ECC71]">Import Animations</h4>
            <pre className="text-xs overflow-x-auto p-4 rounded bg-[#FAFAF9] dark:bg-background">
{`import { CircularFlowAnimation } from 
  './components/animations/CircularFlowAnimation';
import { WasteToProductAnimation } from 
  './components/animations/WasteToProductAnimation';`}
            </pre>
          </div>

          <div className="rounded-xl bg-white dark:bg-card p-6">
            <h4 className="mb-3 text-[#216E5A] dark:text-[#2ECC71]">Use in Components</h4>
            <pre className="text-xs overflow-x-auto p-4 rounded bg-[#FAFAF9] dark:bg-background">
{`<CircularFlowAnimation size="lg" />
<QRScanAnimation size={250} showLabel={true} />
<FabricWaveAnimation height={150} />`}
            </pre>
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {[
            { name: 'CircularFlowAnimation', props: 'size: "sm" | "md" | "lg"' },
            { name: 'WasteToProductAnimation', props: 'size: number' },
            { name: 'QRScanAnimation', props: 'size, showLabel' },
            { name: 'MoneyFlowAnimation', props: 'size: number' },
            { name: 'ArtisanAnimation', props: 'size: number' },
            { name: 'FabricWaveAnimation', props: 'height, colors' }
          ].map((component, i) => (
            <div
              key={i}
              className="rounded-lg bg-white dark:bg-card p-4 border border-[#216E5A]/20 dark:border-[#2ECC71]/20"
            >
              <p className="text-sm mb-2">{component.name}</p>
              <p className="text-xs text-[#6B7280]">Props: {component.props}</p>
            </div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
