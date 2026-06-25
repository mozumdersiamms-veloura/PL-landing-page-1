export function Footer() {
  return (
    <footer className="bg-background border-t border-outline-variant/10 full-width mt-auto relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 max-w-container-max mx-auto gap-8">
        <div className="flex items-center gap-2">
          <span className="font-headline-lg text-headline-lg text-on-surface font-bold">PL</span>
        </div>
        <div className="text-on-surface-variant/50 font-body-md text-sm text-center md:text-left">
          © {new Date().getFullYear()} Paintleads. All rights reserved. Artisan Ledger System.
        </div>
        <div className="flex gap-8">
          <a className="text-on-surface-variant/60 font-label-sm text-xs uppercase tracking-widest hover:text-primary transition-colors duration-300" href="#">Contact</a>
          <a className="text-on-surface-variant/60 font-label-sm text-xs uppercase tracking-widest hover:text-primary transition-colors duration-300" href="#">Privacy</a>
          <a className="text-on-surface-variant/60 font-label-sm text-xs uppercase tracking-widest hover:text-primary transition-colors duration-300" href="#">Terms</a>
        </div>
      </div>
    </footer>
  );
}
