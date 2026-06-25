import { motion } from 'motion/react';
import { BadgeCheck, CheckCircle2, XCircle, X } from 'lucide-react';

export function Criteria() {
  return (
    <section className="bg-background py-section-padding relative" id="criteria">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-container-max mx-auto px-margin-mobile md:px-8 relative z-10"
      >
        <div className="text-center mb-16">
          <span className="text-[#B8924A] font-label-sm text-label-sm uppercase tracking-widest block mb-4 font-bold">WHO THIS IS FOR</span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-[#F5F2ED] mb-6 leading-tight">This Isn't for Everyone</h2>
          <p className="font-body-md text-base md:text-[16px] text-[#9FB0A2] mx-auto max-w-[560px] leading-relaxed">
            We're not for everyone, and we don't want to be. We work with a small number of serious painters who do quality work and want to grow — and we only take one per area. If that's you, we should talk.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 max-w-4xl mx-auto">
          {/* Left/Top: Good Fit */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 bg-[#1B3024] p-8 md:p-10 rounded-xl border border-[rgba(184,146,74,0.5)] shadow-[0_0_30px_rgba(184,146,74,0.1)]"
          >
            <h3 className="font-title-md text-2xl text-[#F5F2ED] border-b border-[#B8924A]/20 pb-4 mb-6 flex items-center gap-3">
              <BadgeCheck className="text-[#EBC073] w-6 h-6" /> Good Fit
            </h3>
            <ul className="flex flex-col gap-5 font-body-md text-[#F5F2ED]">
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" />Painting businesses doing €2k+ projects</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" />Quality-focused craftsmanship</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" />Established business with capacity to take on more work</li>
              <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" />One client per service area — we don't work with your competitors</li>
            </ul>
          </motion.div>

          {/* Right/Bottom: Not a Fit */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2 bg-[#131411] border border-[rgba(255,255,255,0.08)] p-8 md:p-10 rounded-xl"
          >
            <h3 className="font-title-md text-2xl text-[#5F6F63] border-b border-[rgba(255,255,255,0.08)] pb-4 mb-6 flex items-center gap-3">
              <XCircle className="text-[#5F6F63] w-6 h-6" /> Not a Fit
            </h3>
            <ul className="flex flex-col gap-5 font-body-md text-[#5F6F63]">
              <li className="flex items-start gap-3"><X className="text-[#5F6F63] w-6 h-6 flex-shrink-0" />Cheapest-quote operations</li>
              <li className="flex items-start gap-3"><X className="text-[#5F6F63] w-6 h-6 flex-shrink-0" />Just starting out with no existing client base</li>
              <li className="flex items-start gap-3"><X className="text-[#5F6F63] w-6 h-6 flex-shrink-0" />Looking for overnight success</li>
            </ul>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <p className="font-body-md font-medium text-[17px] text-[#F5F2ED]">
            If that sounds like you, you're exactly who we built this for.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
