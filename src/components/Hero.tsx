import { Play, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { AnimatedCounter } from './AnimatedCounter';

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="relative overflow-hidden pt-32 pb-16 bg-[#1B3024]">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-8 flex flex-col items-center text-center relative z-10">
        
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col items-center w-full"
        >
          {/* 1. EYEBROW */}
          <motion.span variants={itemVariants} className="text-[#B8924A] font-label-sm text-xs md:text-sm uppercase block mb-6 font-bold" style={{ letterSpacing: '0.12em' }}>
            PROJECT ACQUISITION SYSTEM FOR IRISH PAINTERS
          </motion.span>
          
          {/* 2. HEADLINE */}
          <motion.h1 variants={itemVariants} className="font-display-lg text-4xl md:text-6xl lg:text-7xl max-w-5xl text-[#F5F2ED] mb-8 leading-tight md:leading-tight">
            We Build the System. You Take the Calls.
          </motion.h1>
          
          {/* 3. ONE PAIN LINE */}
          <motion.p variants={itemVariants} className="font-body-md text-lg md:text-xl text-[#9FB0A2] max-w-3xl mb-12">
            Wasting time and money on enquiries that never convert?
          </motion.p>
          
          {/* 4. RESULT */}
          <motion.div variants={itemVariants} className="w-full max-w-4xl mx-auto mb-10">
            <p className="font-body-md text-sm md:text-base text-[#9FB0A2] mb-6">
              Here's what we did for a painting business in Galway.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-0 border border-[#B8924A]/20 md:border-none rounded-xl md:rounded-none p-6 md:p-0 bg-[#131411]/20 md:bg-transparent">
              {/* Stat 1 */}
              <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
                <div className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-[#EBC073] mb-2 font-semibold">
                  <AnimatedCounter target={34000} prefix="€" suffix="+" duration={2000} />
                </div>
                <div className="font-label-sm text-[#9FB0A2] uppercase tracking-widest text-xs">in quoted opportunities</div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] md:w-[1px] md:h-16 bg-[#B8924A]/30"></div>

              {/* Stat 2 */}
              <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
                <div className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-[#EBC073] mb-2 font-semibold">
                  <AnimatedCounter target={600} prefix="€" duration={2000} />
                </div>
                <div className="font-label-sm text-[#9FB0A2] uppercase tracking-widest text-xs">in ad spend</div>
              </div>

              {/* Divider */}
              <div className="w-full h-[1px] md:w-[1px] md:h-16 bg-[#B8924A]/30"></div>

              {/* Stat 3 */}
              <div className="w-full md:w-1/3 flex flex-col items-center justify-center">
                <div className="font-display-lg text-4xl md:text-5xl lg:text-6xl text-[#EBC073] mb-2 font-semibold flex items-center gap-2">
                  <AnimatedCounter target={30} duration={2000} />
                  <span className="text-3xl md:text-4xl lg:text-5xl font-display-lg lowercase">days</span>
                </div>
                <div className="font-label-sm text-[#9FB0A2] uppercase tracking-widest text-xs">to results</div>
              </div>
            </div>
          </motion.div>
          
          {/* 5. VIDEO BLOCK */}
          <motion.div variants={itemVariants} className="w-full max-w-4xl aspect-video bg-[#1B3024] relative flex items-center justify-center overflow-hidden rounded-2xl group mx-auto border border-[#B8924A]/25 shadow-2xl">
            <div className="absolute top-4 right-4 bg-[#131411] px-3 py-1.5 rounded-full text-[#F5F2ED] font-label-sm text-xs z-20 flex items-center gap-1.5 border border-[#B8924A]/20 shadow-md">
              <Clock className="w-3.5 h-3.5 text-[#B8924A]" /> 3:24
            </div>
            
            {/* Darker overlay to make it look like a video placeholder */}
            <div className="absolute inset-0 bg-[#131411]/40 mix-blend-multiply z-0"></div>
            
            <div className="relative z-20 w-16 h-16 md:w-20 md:h-20 bg-[#EBC073] flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 rounded-full shadow-[0_4px_20px_rgba(235,192,115,0.4)]">
              <Play className="text-[#131411] w-8 h-8 md:w-10 md:h-10 ml-1" fill="currentColor" />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
