import { Link, useLocation } from "react-router-dom";

export const Breadcrumbs = ({ customTail }: { customTail?: string }) => {
  const location = useLocation();
  const path = location.pathname;

  const steps = [
    { path: "/", label: "01. Leaderboard", activePaths: ["/"] },
    { path: "/signals", label: "02. Live Signals", activePaths: ["/signals", "/create-signal", "/signal-detail"] },
  ];

  // Determine current active step
  if (path === "/" || path === "/leaderboard") {
    // Hide breadcrumbs on root as it's the beginning
    return null;
  }

  return (
    <div className="flex items-center gap-2 sm:gap-4 mb-8 font-label-mono-sm text-[10px] text-outline uppercase overflow-x-auto whitespace-nowrap hide-scrollbar">
      <Link to="/" className="hover:text-primary-fixed transition-colors flex items-center gap-2">
        <span className="material-symbols-outlined text-[14px]">home</span>
        01. Leaderboard
      </Link>
      
      <span className="material-symbols-outlined text-[12px] opacity-50">chevron_right</span>
      
      {path === "/signals" ? (
        <span className="text-primary-fixed font-bold underline underline-offset-4">02. Live Signals</span>
      ) : (
        <Link to="/signals" className="hover:text-primary-fixed transition-colors">
          02. Live Signals
        </Link>
      )}

      {path.includes('/create-signal') && (
        <>
          <span className="material-symbols-outlined text-[12px] opacity-50">chevron_right</span>
          <span className="text-primary-fixed font-bold underline underline-offset-4">03. Add Signal</span>
        </>
      )}

      {path.includes('/signal-detail') && (
        <>
          <span className="material-symbols-outlined text-[12px] opacity-50">chevron_right</span>
          <span className="text-primary-fixed font-bold underline underline-offset-4">
            03. Signal Details {customTail ? `[${customTail}]` : ''}
          </span>
        </>
      )}
    </div>
  );
};
