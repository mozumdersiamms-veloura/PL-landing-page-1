import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export function Process() {
  return (
    <section className="bg-deep-forest py-section-padding relative" id="process">
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background to-transparent pointer-events-none"></div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-[#B8924A] font-label-sm text-label-sm uppercase tracking-widest block mb-4 font-bold">THE SYSTEM, BUILT FOR YOU</span>
          <h2 className="font-display-lg text-headline-lg-mobile md:text-5xl text-[#F5F2ED] max-w-4xl mx-auto leading-tight">Here's Everything We Build For You</h2>
        </motion.div>

        <div className="flex flex-col gap-24 md:gap-32">
          {/* Step 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 md:gap-24"
          >
            <div className="w-full md:w-1/2 order-1 md:order-1">
              <div className="aspect-video bg-[#1B3024] rounded-xl overflow-hidden relative border border-[#B8924A]/25">
              </div>
              <div className="text-center mt-3 text-[13px] text-[#9FB0A2] italic">The actual ad we ran for Juicelino, a painter in Galway.</div>
            </div>
            <div className="w-full md:w-1/2 text-left order-2 md:order-2">
              <span className="text-[#EBC073]/70 font-display-lg text-7xl block mb-2 -ml-2">01</span>
              <h3 className="font-display-lg text-headline-lg text-[#F5F2ED] mb-6 -mt-8">We Build and Run the Ads</h3>
              <p className="font-body-md text-body-lg text-[#9FB0A2] mb-6">We write the ad creative, set up the targeting, and launch the campaign on Meta. You never log into Ads Manager.</p>
              <ul className="flex flex-col gap-4 font-body-md text-[#9FB0A2]">
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> Ad creative (video and copy)</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> Audience targeting for your area</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> Full campaign setup and launch</li>
              </ul>
            </div>
          </motion.div>

          {/* Step 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 md:gap-24"
          >
            <div className="w-full md:w-1/2 text-left order-2 md:order-1">
              <span className="text-[#EBC073]/70 font-display-lg text-7xl block mb-2 -ml-2">02</span>
              <h3 className="font-display-lg text-headline-lg text-[#F5F2ED] mb-6 -mt-8">We Build the System That Qualifies the Leads</h3>
              <p className="font-body-md text-body-lg text-[#9FB0A2] mb-6">Every enquiry goes through a landing page and qualification form we build for you. Bad fits get filtered out automatically before they ever reach you.</p>
              <ul className="flex flex-col gap-4 font-body-md text-[#9FB0A2]">
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> A branded landing page</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> A qualification form that filters out time-wasters</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> An automated system that responds, qualifies, and sorts every lead</li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 order-1 md:order-2">
              <div className="aspect-video bg-[#1B3024] rounded-xl overflow-hidden relative border border-[#B8924A]/25">
              </div>
              <div className="text-center mt-3 text-[13px] text-[#9FB0A2] italic">The landing page and qualification form we built for him.</div>
            </div>
          </motion.div>

          {/* Step 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center gap-12 md:gap-24"
          >
            <div className="w-full md:w-1/2 order-1 md:order-1">
              <div className="aspect-video bg-[#1B3024] rounded-xl overflow-hidden relative border border-[#B8924A]/25">
              </div>
              <div className="text-center mt-3 text-[13px] text-[#9FB0A2] italic">Real qualified opportunities from his automated system.</div>
            </div>
            <div className="w-full md:w-1/2 text-left order-2 md:order-2">
              <span className="text-[#EBC073]/70 font-display-lg text-7xl block mb-2 -ml-2">03</span>
              <h3 className="font-display-lg text-headline-lg text-[#F5F2ED] mb-6 -mt-8">Qualified Opportunities Land in Your Inbox</h3>
              <p className="font-body-md text-body-lg text-[#9FB0A2] mb-6">The right leads come through. You get notified. You show up and quote the job.</p>
              <ul className="flex flex-col gap-4 font-body-md text-[#9FB0A2]">
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> Leads that have already been pre-qualified</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> Automated follow-up so nothing falls through the cracks</li>
                <li className="flex items-start gap-3"><CheckCircle2 className="text-[#EBC073] w-6 h-6 flex-shrink-0" /> No time wasted on tyre-kickers</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 flex justify-center"
        >
          <a className="text-[#EBC073] font-label-sm text-label-sm uppercase border-2 border-[#EBC073]/30 px-10 py-4 rounded-full hover:bg-[#EBC073] hover:text-[#131411] transition-all duration-300 tracking-widest bg-[#EBC073]/5 font-bold hover:scale-105" href="#case-study">See everything we built — start to finish</a>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
    </section>
  );
}
