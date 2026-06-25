import { useState, useEffect } from 'react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 px-margin-mobile md:px-margin-desktop ${scrolled ? 'py-4 bg-[#131411] border-b border-[#B8924A]/10' : 'py-6 bg-transparent'} max-w-container-max mx-auto left-0 right-0`}>
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-2">
          <span className="font-headline-lg text-headline-lg font-bold text-[#F5F2ED]">PL</span>
        </div>
        <div>
          <a className="bg-[#EBC073] text-[#131411] font-bold font-label-sm text-sm md:text-base uppercase px-6 py-2.5 md:px-8 md:py-3 rounded-full hover:bg-[#EBC073]/90 hover:scale-105 active:scale-95 transition-all duration-300 tracking-widest inline-block" href="#apply">Apply Now</a>
        </div>
      </div>
    </nav>
  );
}
