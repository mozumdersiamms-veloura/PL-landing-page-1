import { motion } from 'motion/react';
import { Check, X, ClipboardList, Calendar } from 'lucide-react';

function ComparisonMatrix() {
  return (
    <section className="bg-background py-section-padding relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-container-max mx-auto px-margin-mobile md:px-8 relative z-10"
      >
        <div className="text-center mb-16">
          <span className="text-[#B8924A] font-label-sm text-label-sm uppercase tracking-widest block mb-4 font-bold">THE REAL COMPARISON</span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-[#F5F2ED] mb-6 leading-tight">Three Ways to Get This Done</h2>
          <p className="mx-auto max-w-[440px] text-[#9FB0A2] font-body-md">Only one hands you qualified jobs without turning you into a project manager.</p>
        </div>

        {/* Desktop Matrix */}
        <div className="hidden md:block max-w-5xl mx-auto">
          <div className="grid grid-cols-[1.25fr_1fr_1fr_1fr] text-sm items-end">
            <div className="p-4"></div>
            <div className="p-4 text-center">
              <div className="text-[#9FB0A2] font-medium text-base">Freelancers</div>
              <div className="text-[#6F7F73] text-xs mt-1">DIY route</div>
            </div>
            <div className="p-4 text-center">
              <div className="text-[#9FB0A2] font-medium text-base">Agency</div>
              <div className="text-[#6F7F73] text-xs mt-1">Costly route</div>
            </div>
            <div className="p-4 text-center bg-deep-forest border-x border-t border-[#B8924A]/40 rounded-t-xl">
              <div className="text-[#EBC073] font-semibold text-base">Paintleads</div>
              <div className="text-[#B8924A] text-xs mt-1">Done for you</div>
            </div>

            {/* Row: Setup cost */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Setup cost</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">€1,600–3,000</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">€2,000–5,000</div>
            <div className="p-4 text-center text-[#EBC073] font-semibold bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5">€1,000</div>

            {/* Row: Monthly cost */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Monthly cost</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">€500–800</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">€1,500–3,000</div>
            <div className="p-4 text-center text-[#EBC073] font-semibold bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5">€297</div>

            {/* Row: People you deal with */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">People you deal with</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">3–4 separate</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">Account mgr</div>
            <div className="p-4 text-center text-[#EBC073] font-semibold bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5">One team</div>

            {/* Row: Who manages it */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Who manages it</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">You do</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">They do</div>
            <div className="p-4 text-center text-[#EBC073] font-semibold bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5">We do</div>

            {/* Row: Built for painters */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Built for painters</div>
            <div className="p-4 text-center border-t border-white/5 flex justify-center text-[#5F6F63]"><X className="w-5 h-5" /></div>
            <div className="p-4 text-center text-[#5F6F63] border-t border-white/5">generic</div>
            <div className="p-4 text-center bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5 flex justify-center text-[#EBC073]"><Check className="w-5 h-5" /></div>

            {/* Row: Knows the trade */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Knows the trade</div>
            <div className="p-4 text-center border-t border-white/5 flex justify-center text-[#5F6F63]"><X className="w-5 h-5" /></div>
            <div className="p-4 text-center border-t border-white/5 flex justify-center text-[#5F6F63]"><X className="w-5 h-5" /></div>
            <div className="p-4 text-center bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5 flex justify-center text-[#EBC073]"><Check className="w-5 h-5" /></div>

            {/* Row: Lock-in contract */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Lock-in contract</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">—</div>
            <div className="p-4 text-center text-[#C7CFC8] border-t border-white/5">3–6 months</div>
            <div className="p-4 text-center text-[#EBC073] font-semibold bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5">Month to month</div>

            {/* Row: Only painter in your area */}
            <div className="p-4 text-[#9FB0A2] border-t border-white/5">Only painter in your area</div>
            <div className="p-4 text-center border-t border-white/5 flex justify-center text-[#5F6F63]"><X className="w-5 h-5" /></div>
            <div className="p-4 text-center border-t border-white/5 flex justify-center text-[#5F6F63]"><X className="w-5 h-5" /></div>
            <div className="p-4 text-center bg-deep-forest border-x border-[#B8924A]/40 border-t border-white/5 flex justify-center text-[#EBC073]"><Check className="w-5 h-5" /></div>

            {/* Total Row */}
            <div className="p-5 text-[#F5F2ED] font-semibold text-lg border-t border-[#B8924A]/30">Total</div>
            <div className="p-5 text-center text-[#C7CFC8] border-t border-[#B8924A]/30">
              <div className="font-semibold text-base">€1,600–3,000</div>
              <div className="text-xs text-[#6F7F73] mt-1">+ €500–800/mo</div>
            </div>
            <div className="p-5 text-center text-[#C7CFC8] border-t border-[#B8924A]/30">
              <div className="font-semibold text-base">€2,000–5,000</div>
              <div className="text-xs text-[#6F7F73] mt-1">+ €1,500–3,000/mo</div>
            </div>
            <div className="p-5 text-center text-[#EBC073] bg-deep-forest border-x border-[#B8924A]/40 border-t border-t-[#B8924A]/50 border-b rounded-b-xl">
              <div className="font-bold text-xl">€1,000</div>
              <div className="text-xs text-[#B8924A] font-medium mt-1">+ €297/mo</div>
            </div>
          </div>
        </div>

        {/* Mobile Matrix (Cards) */}
        <div className="md:hidden flex flex-col gap-6 max-w-md mx-auto">
          {/* Freelancers Card */}
          <div className="bg-surface-container-low/50 border border-white/5 rounded-xl p-6">
            <div className="text-center mb-6 border-b border-white/5 pb-4">
              <h3 className="text-xl text-[#F5F2ED] font-semibold">Freelancers</h3>
              <div className="text-[#6F7F73] text-sm mt-1">DIY route</div>
            </div>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Setup cost</span><span className="text-[#C7CFC8]">€1,600–3,000</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Monthly cost</span><span className="text-[#C7CFC8]">€500–800</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">People you deal with</span><span className="text-[#C7CFC8]">3–4 separate</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Who manages it</span><span className="text-[#C7CFC8]">You do</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Built for painters</span><X className="w-4 h-4 text-[#5F6F63]" /></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Knows the trade</span><X className="w-4 h-4 text-[#5F6F63]" /></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Lock-in contract</span><span className="text-[#C7CFC8]">—</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Only painter in your area</span><X className="w-4 h-4 text-[#5F6F63]" /></div>
              <div className="mt-4 pt-4 border-t border-[#B8924A]/30 flex justify-between items-center">
                <span className="text-[#F5F2ED] font-semibold">Total</span>
                <div className="text-right">
                  <div className="text-[#C7CFC8] font-semibold">€1,600–3,000</div>
                  <div className="text-[#6F7F73] text-xs">+ €500–800/mo</div>
                </div>
              </div>
            </div>
          </div>

          {/* Agency Card */}
          <div className="bg-surface-container-low/50 border border-white/5 rounded-xl p-6">
            <div className="text-center mb-6 border-b border-white/5 pb-4">
              <h3 className="text-xl text-[#F5F2ED] font-semibold">Agency</h3>
              <div className="text-[#6F7F73] text-sm mt-1">Costly route</div>
            </div>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Setup cost</span><span className="text-[#C7CFC8]">€2,000–5,000</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Monthly cost</span><span className="text-[#C7CFC8]">€1,500–3,000</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">People you deal with</span><span className="text-[#C7CFC8]">Account mgr</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Who manages it</span><span className="text-[#C7CFC8]">They do</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Built for painters</span><span className="text-[#5F6F63]">generic</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Knows the trade</span><X className="w-4 h-4 text-[#5F6F63]" /></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Lock-in contract</span><span className="text-[#C7CFC8]">3–6 months</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Only painter in your area</span><X className="w-4 h-4 text-[#5F6F63]" /></div>
              <div className="mt-4 pt-4 border-t border-[#B8924A]/30 flex justify-between items-center">
                <span className="text-[#F5F2ED] font-semibold">Total</span>
                <div className="text-right">
                  <div className="text-[#C7CFC8] font-semibold">€2,000–5,000</div>
                  <div className="text-[#6F7F73] text-xs">+ €1,500–3,000/mo</div>
                </div>
              </div>
            </div>
          </div>

          {/* Paintleads Card */}
          <div className="bg-deep-forest border border-[#B8924A]/40 rounded-xl p-6 shadow-[0_4px_30px_-4px_rgba(184,146,74,0.15)] relative overflow-hidden">
            <div className="text-center mb-6 border-b border-[#B8924A]/20 pb-4">
              <h3 className="text-2xl text-[#EBC073] font-semibold">Paintleads</h3>
              <div className="text-[#B8924A] text-sm mt-1">Done for you</div>
            </div>
            <div className="flex flex-col gap-4 text-sm">
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Setup cost</span><span className="text-[#EBC073] font-semibold">€1,000</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Monthly cost</span><span className="text-[#EBC073] font-semibold">€297</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">People you deal with</span><span className="text-[#EBC073] font-semibold">One team</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Who manages it</span><span className="text-[#EBC073] font-semibold">We do</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Built for painters</span><Check className="w-5 h-5 text-[#EBC073]" /></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Knows the trade</span><Check className="w-5 h-5 text-[#EBC073]" /></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Lock-in contract</span><span className="text-[#EBC073] font-semibold">Month to month</span></div>
              <div className="flex justify-between items-center"><span className="text-[#9FB0A2]">Only painter in your area</span><Check className="w-5 h-5 text-[#EBC073]" /></div>
              <div className="mt-4 pt-4 border-t border-[#B8924A]/50 flex justify-between items-center">
                <span className="text-[#F5F2ED] font-semibold text-lg">Total</span>
                <div className="text-right">
                  <div className="text-[#EBC073] font-bold text-xl">€1,000</div>
                  <div className="text-[#B8924A] text-xs font-medium">+ €297/mo</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Callouts */}
        <div className="max-w-4xl mx-auto mt-12 md:mt-16 flex flex-col gap-4">
          <div className="bg-deep-forest border border-[#B8924A]/25 rounded-xl p-6 text-center">
            <div className="text-[#EBC073] text-lg font-semibold mb-2">And you only pay €200 to start.</div>
            <div className="text-[#C7CFC8] text-sm md:text-base">The remaining €800 isn't due until your system is built and live — with no monthly fee for your first month.</div>
          </div>
          
          <div className="bg-deep-forest border-l-4 border-[#B8924A] rounded-r-xl rounded-l-sm p-6 text-left">
            <div className="text-[#EBC073] text-lg font-semibold mb-2">Wondering how we're cheaper than one freelancer?</div>
            <div className="text-[#C7CFC8] text-sm md:text-base">Because we do this one thing, for painters, over and over. You're not paying someone to figure it out on your job — the system already works.</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function HowStartingWorks() {
  return (
    <section className="bg-deep-forest py-section-padding relative">
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto px-margin-mobile md:px-8 relative z-10"
      >
        <div className="text-center mb-16">
          <span className="text-[#B8924A] font-label-sm text-label-sm uppercase tracking-widest block mb-4 font-bold">HOW STARTING WORKS</span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-[#F5F2ED] mb-6 leading-tight">You Risk Almost Nothing to Begin</h2>
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-background border border-[#B8924A]/15 rounded-xl p-6 md:p-8 flex items-center gap-6 md:gap-8">
            <div className="font-display-lg text-[#EBC073] text-5xl md:text-6xl leading-none flex-shrink-0 min-w-[40px] md:min-w-[50px]">1</div>
            <div>
              <h3 className="text-[#F5F2ED] font-semibold text-lg md:text-xl mb-1">Pay €200 to get started</h3>
              <p className="text-[#9FB0A2] text-sm md:text-base">That's all it takes to begin. No monthly fee yet.</p>
            </div>
          </div>

          <div className="bg-background border border-[#B8924A]/15 rounded-xl p-6 md:p-8 flex items-center gap-6 md:gap-8">
            <div className="font-display-lg text-[#EBC073] text-5xl md:text-6xl leading-none flex-shrink-0 min-w-[40px] md:min-w-[50px]">2</div>
            <div>
              <h3 className="text-[#F5F2ED] font-semibold text-lg md:text-xl mb-1">We build your entire system</h3>
              <p className="text-[#9FB0A2] text-sm md:text-base">Ads, landing page, qualification, automation — all done for you.</p>
            </div>
          </div>

          <div className="bg-background border border-[#B8924A]/35 rounded-xl p-6 md:p-8 flex items-center gap-6 md:gap-8 shadow-[0_4px_30px_-4px_rgba(184,146,74,0.1)]">
            <div className="font-display-lg text-[#EBC073] text-5xl md:text-6xl leading-none flex-shrink-0 min-w-[40px] md:min-w-[50px]">3</div>
            <div>
              <h3 className="text-[#F5F2ED] font-semibold text-lg md:text-xl mb-1">Pay the rest only when it's built and live</h3>
              <p className="text-[#9FB0A2] text-sm md:text-base">The remaining €800 isn't due until your system is up and running. Not before.</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 max-w-xl mx-auto">
          <div className="flex items-center gap-3 text-[#C7CFC8] text-sm md:text-base">
            <Check className="w-6 h-6 text-[#EBC073] flex-shrink-0" /> No monthly fee for your first month
          </div>
          <div className="flex items-center gap-3 text-[#C7CFC8] text-sm md:text-base">
            <Check className="w-6 h-6 text-[#EBC073] flex-shrink-0" /> No long-term contract — month to month, always
          </div>
          <div className="flex items-center gap-3 text-[#C7CFC8] text-sm md:text-base">
            <Check className="w-6 h-6 text-[#EBC073] flex-shrink-0" /> You pay Meta directly for ads — no markup, no hidden fees
          </div>
        </div>

        <div className="mt-16 text-center pt-8 border-t border-[#B8924A]/20">
          <h3 className="font-display-lg text-[#F5F2ED] text-xl md:text-2xl leading-relaxed mb-2">We only get paid in full when it's built and live.</h3>
          <p className="text-[#B8924A] font-medium text-sm md:text-base">That's how sure we are.</p>
        </div>
      </motion.div>
    </section>
  );
}

export function Pricing() {
  return (
    <>
      <ComparisonMatrix />
      <HowStartingWorks />
    </>
  );
}
