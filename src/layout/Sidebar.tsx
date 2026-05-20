import { Link, useLocation } from "react-router-dom";

export const Sidebar = () => {
  const location = useLocation();
  
  const workflowSteps = [
      { path: "/", label: "01. Leaderboard", icon: "leaderboard", desc: "Top Performers" },
      { path: "/signals", label: "02. Live Signals", icon: "sensors", desc: "Current Market" },
      { path: "/create-signal", label: "03. Add Signal", icon: "add_circle", desc: "Contribute Data" },
      { path: "/audit", label: "04. Audit Log", icon: "verified_user", desc: "Verification" },
  ];

  const secondaryNav = [
      { path: "/analytics", label: "Analytics", icon: "analytics" },
      { path: "/methodology", label: "Methodology", icon: "menu_book" },
  ];

  return (
      <aside className="h-screen w-64 fixed left-0 top-0 flex flex-col bg-terminal-black border-r border-outline-variant z-50">
          <div className="p-6">
              <h1 className="font-headline-sm text-headline-sm font-bold text-primary-fixed tracking-tighter">QUANT_CORE</h1>
              <p className="font-label-mono-sm text-label-mono-sm text-primary-fixed-dim mt-1 opacity-70 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-signal-success animate-pulse"></span>
                  LIVE_SYSTEM_ACTIVE
              </p>
          </div>
          
          <div className="px-4 mb-4">
              <p className="text-[10px] font-label-mono text-outline uppercase tracking-widest px-4 mb-2">Workflow</p>
              <nav className="space-y-1">
                  {workflowSteps.map(item => (
                      <Link 
                          key={item.path}
                          to={item.path}
                          className={`flex flex-col gap-0.5 px-4 py-3 rounded-lg font-label-mono transition-all duration-150 ease-in-out border border-transparent ${
                              location.pathname === item.path 
                              ? "bg-primary-fixed/5 border-primary-fixed/20" 
                              : "hover:bg-surface-container-low"
                          }`}
                      >
                          <div className="flex items-center gap-3">
                              <span className={`material-symbols-outlined text-[20px] ${location.pathname === item.path ? "text-primary-fixed" : "text-on-surface-variant"}`}>{item.icon}</span>
                              <span className={`text-label-mono ${location.pathname === item.path ? "text-primary-fixed font-bold" : "text-on-surface"}`}>{item.label}</span>
                          </div>
                          <span className="text-[10px] text-outline ml-8 opacity-60 italic">{item.desc}</span>
                      </Link>
                  ))}
              </nav>
          </div>

          <div className="px-4 flex-1">
              <p className="text-[10px] font-label-mono text-outline uppercase tracking-widest px-4 mb-2">Internal</p>
              <nav className="space-y-1">
                  {secondaryNav.map(item => (
                      <Link 
                          key={item.path}
                          to={item.path}
                          className="flex items-center gap-3 px-4 py-2 rounded-lg font-label-mono text-label-mono text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                          <span className="material-symbols-outlined text-[18px] opacity-70">{item.icon}</span>
                          <span>{item.label}</span>
                      </Link>
                  ))}
              </nav>
          </div>
          <div className="p-4 border-t border-outline-variant">
              <div className="flex items-center gap-3 px-4 py-2">
                  <img alt="User" className="w-10 h-10 rounded-full border border-primary-fixed/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCnVNIt2w7lQ8xQa8coRaEz24maNaLNY79b2tsbfrHYimdE6JcsZj61sV5fxRl8LZqW219RJ_j_hTI_8KHvCtzycsouXQ2zxFosxugIWZ3JsClXdPpNvKeBGrtomIYEhrY4GVl8q33Kla-lpDc_KFN823RYB0dW3g3W9PldWSBg8qheSAZfDUIf954gO1TJ9RnsRhZXEIXzuO04IXHagzc_JWhwxPQFWXp_HJlFfZxaHtedO6fUHzafrGTg9Jyaw2au_WOhtiq5B9y"/>
                  <div>
                      <p className="font-label-mono text-label-mono text-on-surface">OPERATOR_01</p>
                      <p className="text-[10px] text-primary-fixed font-bold">LEVEL 4 ADMIN</p>
                  </div>
              </div>
          </div>
      </aside>
  );
};
