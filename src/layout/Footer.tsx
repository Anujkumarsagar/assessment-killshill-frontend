export const Footer = () => {
  return (
      <footer className="flex justify-between items-center px-gutter ml-64 bg-terminal-black border-t border-outline-variant py-4 z-40">
          <div className="flex items-center gap-6 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
              <span className="opacity-80">Latency: <span className="text-primary-fixed">4ms</span></span>
              <span className="opacity-80">Network: <span className="text-primary-fixed">Mainnet</span></span>
          </div>
          <div className="text-on-surface-variant font-label-mono-sm text-label-mono-sm opacity-50">
              © 2024 QUANT_CORE TERMINAL. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6 font-label-mono-sm text-label-mono-sm text-on-surface-variant">
              <a className="opacity-80 hover:text-secondary-fixed transition-all" href="#">Documentation</a>
              <a className="opacity-80 hover:text-secondary-fixed transition-all" href="#">Support</a>
          </div>
      </footer>
  );
};
