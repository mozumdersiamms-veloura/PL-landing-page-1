import { motion } from 'motion/react';
import { ClipboardList, Calendar } from 'lucide-react';

export function CtaBlock() {
  return (
    <section className="bg-background py-section-padding relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-margin-mobile md:px-8 text-center relative z-10"
      >
        <div className="mb-4 text-[#B8924A] font-label-sm text-label-sm uppercase tracking-widest font-bold">SEE IT FOR YOURSELF</div>
        <h2 className="font-display-lg text-4xl md:text-5xl text-[#F5F2ED] mb-6 leading-tight max-w-[460px] mx-auto">Let Me Show You Exactly What We Built</h2>
        
        <p className="max-w-[440px] mx-auto mb-10 text-[#9FB0A2] font-body-md text-base md:text-lg leading-relaxed">
          On a quick call I'll walk you through the ads, the system, and the full numbers behind the <span className="text-[#EBC073] font-semibold">€34,000 in quoted opportunities</span> we generated for a Galway painter from <span className="text-[#EBC073] font-semibold">€600 in ad spend</span>.
        </p>

        <div className="bg-[#1B3024] rounded-xl border border-[#B8924A]/25 p-6 md:p-8 max-w-[420px] mx-auto text-left mb-10 shadow-[0_4px_30px_-4px_rgba(184,146,74,0.05)]">
          <div className="text-[#F5F2ED] font-semibold text-lg mb-5 text-center">Two quick steps</div>
          <div className="flex items-start gap-4 mb-5">
            <ClipboardList className="w-6 h-6 text-[#EBC073] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-medium mb-1">Answer a few quick questions</div>
              <div className="text-[#9FB0A2] text-sm">Takes under a minute — so we make the call count.</div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <Calendar className="w-6 h-6 text-[#EBC073] flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-[#F5F2ED] font-medium mb-1">Pick a time that suits you</div>
              <div className="text-[#9FB0A2] text-sm">Book straight into the calendar. Done.</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <a href="#apply" className="inline-block bg-[#EBC073] hover:bg-[#EBC073]/90 active:scale-95 transition-all duration-200 text-[#131411] font-bold text-lg px-10 py-4 rounded-full shadow-[0_4px_20px_rgba(235,192,115,0.25)] tracking-wide">
            Apply & Book Your Call
          </a>
        </div>
        
        <div className="mt-5 text-[#6F7F73] text-sm font-medium tracking-wide">
          One painter per area · 24-hour response · No obligation
        </div>
      </motion.div>
    </section>
  );
}
