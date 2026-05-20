export const Topbar = ({ title = "QUANT_CORE" }: { title?: string }) => {
  return (
      <header className="fixed top-0 right-0 left-64 flex justify-between items-center px-gutter h-16 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant">
          <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                  <span className="text-on-surface-variant font-label-mono text-label-mono">TERMINAL</span>
                  <span className="text-on-surface-variant opacity-40 material-symbols-outlined text-[16px]">chevron_right</span>
                  <span className="text-primary-fixed font-label-mono text-label-mono font-bold border-b-2 border-primary-fixed pb-1 uppercase">{title}</span>
              </div>
              <div className="relative w-64">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-outline-variant text-[18px]">search</span>
                  <input className="w-full bg-surface-container-low border border-outline-variant rounded px-10 py-1.5 text-label-mono text-on-surface focus:border-primary-fixed focus:ring-0 transition-all placeholder:opacity-30" placeholder="SEARCH ASSETS..." type="text"/>
              </div>
          </div>
          <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 font-label-mono text-label-mono-sm">
                  <span className="w-2 h-2 rounded-full bg-signal-success animate-pulse"></span>
                  <span className="text-on-surface-variant">NODE: HK-04</span>
              </div>
              <div className="flex gap-4">
                  <button className="text-on-surface-variant hover:text-primary-fixed transition-transform duration-200 scale-98">
                      <span className="material-symbols-outlined">notifications</span>
                  </button>
                  <button className="text-on-surface-variant hover:text-primary-fixed transition-transform duration-200 scale-98">
                      <span className="material-symbols-outlined">settings</span>
                  </button>
              </div>
          </div>
      </header>
  );
};
