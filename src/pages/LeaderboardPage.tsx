import { Link } from "react-router-dom";

export const LeaderboardPage = () => {
  return (
      <div className="flex-1 flex flex-col">
          <section className="relative px-gutter py-20 border-b border-outline-variant overflow-hidden">
              <div className="max-w-container-max mx-auto relative z-20">
                  <div className="flex flex-col items-start gap-4 mb-8">
                      <div className="flex items-center gap-3">
                          <span className="bg-primary-fixed/10 text-primary-fixed border border-primary-fixed/20 px-3 py-1 font-label-mono text-label-mono-sm rounded-full">PHASE_01: SELECTION</span>
                          <span className="text-outline text-label-mono-sm">SYSTEM STATUS: NOMINAL</span>
                      </div>
                      <h2 className="font-headline-lg text-headline-lg text-on-surface max-w-4xl leading-tight">
                          AUDITING THE <span className="text-primary-fixed italic underline">SIGNAL-TO-NOISE</span> RATIO OF GLOBAL MARKETS
                      </h2>
                      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                          We ingest social intelligence and technical triggers to verify influencer accountability. Start by selecting a verified provider or scan live signals.
                      </p>
                  </div>
                  <div className="flex items-center gap-6 mt-4">
                      <Link to="/signals" className="group bg-primary-fixed text-on-primary-fixed font-label-mono px-10 py-5 font-bold rounded hover:brightness-110 transition-all flex items-center gap-4 terminal-glow">
                          <span>PROCEED TO LIVE SIGNALS</span>
                          <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
                      </Link>
                      <div className="flex flex-col gap-1">
                          <p className="text-[10px] text-outline font-label-mono">CURRENTLY MONITORING</p>
                          <p className="text-label-mono text-primary-fixed">142 ANALYSTS / 1,204 LIVE POSITIONS</p>
                      </div>
                  </div>
              </div>
          </section>

          <section className="px-gutter py-12">
              <div className="grid grid-cols-12 gap-gutter">
                  <div className="col-span-12 lg:col-span-8 glass-panel rounded-xl overflow-hidden flex flex-col h-[400px]">
                      <div className="p-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-high/30">
                          <div className="flex items-center gap-2">
                              <span className="material-symbols-outlined text-primary-fixed" style={{fontVariationSettings: "'FILL' 1"}}>sensors</span>
                              <h3 className="font-label-mono text-label-mono text-on-surface">LIVE_FEED_AUDIT_LOGS</h3>
                          </div>
                          <span className="text-label-mono-sm text-primary-fixed-dim animate-pulse">REC</span>
                      </div>
                      <div className="flex-1 terminal-scroll overflow-y-auto font-label-mono text-label-mono-sm p-4 space-y-3">
                          {[
                              { time: '14:02:11', type: '[AUDIT]', msg: 'Influencer @AlphaTrader: Signal ETH/USDT Entry: $2,450 — Status: TARGET_HIT (+4.2%)', color: 'text-signal-success' },
                              { time: '13:58:45', type: '[ALERT]', msg: 'Influencer @MoonCall: Signal SOL/USDT Entry: $108.2 — Status: STOPLOSS_HIT (-3.1%)', color: 'text-signal-danger' },
                              { time: '13:45:02', type: '[TRACK]', msg: 'Influencer @CryptoWhiz: Signal BTC/USDT Entry: $64,200 — Status: OPEN (PROCESSED)', color: 'text-signal-warning' },
                          ].map((log, i) => (
                              <div key={i} className="flex gap-4 p-3 border border-outline-variant/30 bg-surface-container-lowest/50 rounded group hover:border-primary-fixed/30 transition-colors">
                                  <span className="text-on-surface-variant opacity-40">{log.time}</span>
                                  <span className="text-primary-fixed">{log.type}</span>
                                  <span className="text-on-surface">{log.msg}</span>
                              </div>
                          ))}
                      </div>
                  </div>
                  <div className="col-span-12 lg:col-span-4 flex flex-col gap-gutter">
                      <div className="glass-panel p-6 rounded-xl border-l-4 border-l-primary-fixed">
                          <h4 className="font-label-mono text-label-mono-sm text-on-surface-variant mb-4 flex items-center gap-2">
                              <span className="material-symbols-outlined text-primary-fixed text-sm">hub</span> PLATFORM_HEALTH
                          </h4>
                          <div className="space-y-6">
                              <div>
                                  <div className="flex justify-between text-label-mono-sm mb-2"><span>ACTIVE_CONNECTIONS</span><span className="text-primary-fixed">1,204</span></div>
                                  <div className="w-full bg-surface-container-highest h-1 rounded-full overflow-hidden"><div className="bg-primary-fixed h-full w-[84%]"></div></div>
                              </div>
                              <div className="flex justify-between items-end">
                                  <div className="space-y-1"><span className="font-label-mono-sm text-on-surface-variant block">API_LATENCY</span><span className="font-headline-sm text-headline-sm text-on-surface">4.02ms</span></div>
                                  <div className="space-y-1 text-right"><span className="font-label-mono-sm text-on-surface-variant block">UPTIME</span><span className="font-headline-sm text-headline-sm text-on-surface">99.9%</span></div>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </section>
      </div>
  );
};
