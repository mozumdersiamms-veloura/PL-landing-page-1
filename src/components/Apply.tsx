import { motion } from 'motion/react';
import { Clock, Handshake } from 'lucide-react';

export function Apply() {
  return (
    <section className="bg-deep-forest py-section-padding relative" id="apply">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-margin-mobile md:px-8 text-center relative z-10"
      >
        <span className="text-primary font-label-sm text-label-sm uppercase tracking-widest block mb-4 font-bold">APPLY NOW</span>
        <h2 className="font-display-lg text-headline-lg-mobile md:text-5xl text-on-surface mb-6 leading-tight">Apply to Work With Paintleads</h2>
        <p className="font-body-md text-body-lg text-on-surface-variant mb-12 mx-auto max-w-[600px]">We only work with one painting business per service area. Fill in the form below and we'll be in touch within 24 hours.</p>
        
        <div className="bg-background/50 backdrop-blur-sm p-2 rounded-xl gilded-glow-strong">
          <div className="bg-background p-8 md:p-12 border border-primary/10 rounded-lg flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMTg0LCAxNDYsIDc0LCAwLjEpIi8+PC9zdmc+')] opacity-20"></div>
            <span className="text-primary font-label-sm uppercase tracking-widest relative z-10 bg-deep-forest px-4 py-2 rounded border border-primary/20">[TALLY FORM EMBED — INSERT HERE]</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3 text-label-sm text-on-surface-variant uppercase tracking-widest text-xs">
          <Clock className="text-primary w-4 h-4" /> 24-hour response
          <span className="text-primary mx-2">·</span>
          <Handshake className="text-primary w-4 h-4" /> No obligation
        </div>
      </motion.div>
    </section>
  );
}
