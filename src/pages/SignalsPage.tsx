import { Link, useNavigate } from "react-router-dom";
import { useSignals } from "../hooks/useSignals";
import { useBinance } from "../hooks/useBinance";
import { Breadcrumbs } from "../components/Breadcrumbs";

export const SignalsPage = () => {
  const navigate = useNavigate();
  const { signals, loading, error } = useSignals();
  
  // Extract unique symbols from the active signals
  const symbols = Array.from(new Set(signals.map(s => s.symbol)));
  
  // Hook up to Binance WebSocket for those symbols
  const livePrices = useBinance(symbols);

  const formatPrice = (price: number | undefined) => {
    if (price === undefined) return '---';
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 });
  };

  const calculateLiveROI = (signal: any, currentPrice: number) => {
    if (!currentPrice || !signal.entry_price) return 0;
    const diff = currentPrice - signal.entry_price;
    const pct = (diff / signal.entry_price) * 100;
    return signal.direction === 'BUY' ? pct : -pct; // Invert ROI if it's a SHORT/SELL
  };

  const getDynamicStatus = (signal: any, currentPrice: number | undefined) => {
    if (signal.status !== 'OPEN') return signal.status; // already closed
    if (!currentPrice) return 'OPEN';

    if (signal.direction === 'BUY') {
      if (currentPrice >= signal.target_price) return 'TARGET_HIT';
      if (currentPrice <= signal.stop_loss) return 'STOPLOSS_HIT';
    } else {
      if (currentPrice <= signal.target_price) return 'TARGET_HIT';
      if (currentPrice >= signal.stop_loss) return 'STOPLOSS_HIT';
    }
    return 'OPEN';
  };

  // Calculate Aggregates
  const activeSignals = signals.filter(s => s.status === 'OPEN').length;
  const closedSignals = signals.filter(s => s.status !== 'OPEN');
  
  // Calculate Live Avg ROI for OPEN signals
  const openSignals = signals.filter(s => s.status === 'OPEN');
  let totalLiveROI = 0;
  let pricedActiveCount = 0;

  openSignals.forEach(signal => {
      const normalizedSymbol = signal.symbol.replace('/', '').toUpperCase();
      const currentPrice = livePrices[normalizedSymbol];
      if (currentPrice) {
          totalLiveROI += calculateLiveROI(signal, currentPrice);
          pricedActiveCount++;
      }
  });
  
  const avgROI = pricedActiveCount > 0 ? totalLiveROI / pricedActiveCount : 0;
  
  const totalAudits = closedSignals.length;
  const accuracy = totalAudits > 0 
    ? (closedSignals.filter(s => s.status === 'TARGET_HIT').length / totalAudits) * 100
    : 0;

  return (
      <div className="flex-1 p-gutter overflow-y-auto">
          <Breadcrumbs />

          <div className="flex justify-between items-end mb-8">
              <div>
                  <h2 className="font-headline-md text-headline-md text-on-surface uppercase tracking-tight italic border-l-4 border-primary-fixed pl-4">Market Radar</h2>
                  <div className="flex items-center gap-2 mt-2 font-label-mono text-label-mono-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[14px]">sync</span>
                      <span>{loading ? 'Initializing Stream...' : 'Live Stream Active'}</span>
                  </div>
              </div>
              <div className="flex gap-4">
                   <button 
                      className="border border-outline-variant text-on-surface px-4 py-3 font-label-mono text-label-mono hover:bg-surface-container-high transition-all flex items-center gap-2">
                      <span className="material-symbols-outlined">filter_list</span>
                      FILTER
                  </button>
                  <button 
                      onClick={() => navigate('/create-signal')}
                      className="bg-primary-fixed text-on-primary-fixed px-6 py-3 font-label-mono text-label-mono font-bold hover:brightness-110 transition-all flex items-center gap-2 terminal-glow">
                      <span className="material-symbols-outlined">add_circle</span>
                      LOG NEW SIGNAL
                  </button>
              </div>
          </div>

          {error && (
            <div className="bg-signal-danger/10 border border-signal-danger text-signal-danger p-4 mb-8 rounded font-label-mono">
              [SYSTEM_ERROR]: {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-8">
              <div className="glass-panel p-6 rounded-lg relative overflow-hidden">
                  <p className="font-label-mono text-label-mono-sm text-on-surface-variant uppercase mb-2">Active Signals</p>
                  <div className="flex items-baseline gap-2">
                      <span className="font-headline-sm text-headline-sm text-on-surface">{activeSignals}</span>
                  </div>
              </div>
              <div className="glass-panel p-6 rounded-lg relative overflow-hidden">
                  <p className="font-label-mono text-label-mono-sm text-on-surface-variant uppercase mb-2">Live Avg ROI</p>
                  <div className="flex items-baseline gap-2">
                      <span className={`font-headline-sm text-headline-sm ${avgROI >= 0 ? 'text-primary-fixed' : 'text-signal-danger'}`}>
                        {avgROI > 0 ? '+' : ''}{avgROI.toFixed(2)}%
                      </span>
                      <span className="text-on-surface-variant text-label-mono-sm opacity-50 animate-pulse">STREAMING</span>
                  </div>
              </div>
              <div className="glass-panel p-6 rounded-lg relative overflow-hidden">
                  <p className="font-label-mono text-label-mono-sm text-on-surface-variant uppercase mb-2">Total Audits</p>
                  <div className="flex items-baseline gap-2">
                      <span className="font-headline-sm text-headline-sm text-on-surface">{totalAudits}</span>
                      <span className="text-signal-success text-label-mono-sm">{accuracy.toFixed(1)}% ACCURACY</span>
                  </div>
              </div>
          </div>

          <div className="glass-panel rounded-lg overflow-hidden flex flex-col mb-12">
              <div className="bg-surface-container-high px-6 py-4 border-b border-outline-variant grid grid-cols-12 gap-4 font-label-mono text-label-mono-sm text-on-surface-variant uppercase">
                  <div className="col-span-2">Symbol</div>
                  <div className="col-span-2">KOL/Source</div>
                  <div className="col-span-1 text-center">Dir</div>
                  <div className="col-span-1 text-right">Entry</div>
                  <div className="col-span-1 text-right">Live</div>
                  <div className="col-span-2 text-center">ROI</div>
                  <div className="col-span-2 text-center">Status</div>
                  <div className="col-span-1 text-right">Target</div>
              </div>
              <div className="divide-y divide-outline-variant/30">
                  {signals.length === 0 && !loading && (
                      <div className="p-8 text-center text-on-surface-variant font-label-mono">NO SIGNALS IN DATABASE.</div>
                  )}
                  {signals.map(signal => {
                      // Remove '/' if present, uppercase
                      const normalizedSymbol = signal.symbol.replace('/', '').toUpperCase();
                      const currentPrice = livePrices[normalizedSymbol];
                      console.log("live price and current price ", livePrices, currentPrice)
                      
                      const isBuy = signal.direction === 'BUY';
                      const liveROI = calculateLiveROI(signal, currentPrice);
                      const isProfitable = liveROI > 0;
                      
                      const dynStatus = getDynamicStatus(signal, currentPrice);

                      return (
                          <div key={signal.id} onClick={() => navigate(`/signal-detail/${signal.id}`)} className="px-6 py-4 grid grid-cols-12 gap-4 items-center hover:bg-surface-container-low transition-colors cursor-pointer">
                              <div className="col-span-2 flex items-center gap-2">
                                  <span className={`w-2 h-2 rounded-full ${dynStatus === 'OPEN' ? 'bg-signal-success' : 'bg-outline-variant'}`}></span>
                                  <span className="font-label-mono text-on-surface font-bold">{signal.symbol}</span>
                              </div>
                              <div className="col-span-2 text-on-surface-variant text-body-sm">{signal.source || '@System'}</div>
                              <div className="col-span-1 text-center">
                                  <span className={`px-2 py-0.5 border text-[10px] font-bold ${
                                      isBuy ? 'bg-signal-success/10 text-signal-success border-signal-success/20' 
                                            : 'bg-signal-danger/10 text-signal-danger border-signal-danger/20'
                                  }`}>
                                      {signal.direction}
                                  </span>
                              </div>
                              <div className="col-span-1 text-right font-label-mono text-label-mono-sm">{formatPrice(signal.entry_price)}</div>
                              <div className={`col-span-1 text-right font-label-mono text-label-mono-sm ${currentPrice ? (isProfitable ? 'text-primary-fixed' : 'text-signal-danger') : 'text-on-surface-variant'}`}>
                                  {formatPrice(currentPrice)}
                              </div>
                              <div className="col-span-2 flex justify-center">
                                  <span className={`font-label-mono font-bold ${isProfitable ? 'text-signal-success' : (liveROI < 0 ? 'text-signal-danger' : 'text-on-surface-variant')}`}>
                                      {currentPrice ? `${liveROI > 0 ? '+' : ''}${liveROI.toFixed(2)}%` : '---'}
                                  </span>
                              </div>
                              <div className="col-span-2 flex justify-center">
                                  <span className={`px-3 py-1 text-[10px] font-bold tracking-widest uppercase border ${
                                      dynStatus === 'TARGET_HIT' ? 'bg-signal-success/10 text-signal-success border-signal-success/30' :
                                      dynStatus === 'STOPLOSS_HIT' ? 'bg-signal-danger/10 text-signal-danger border-signal-danger/30' :
                                      dynStatus === 'OPEN' ? 'bg-surface-container-highest text-on-surface-variant border-transparent' :
                                      'bg-outline-variant/10 text-outline-variant border-transparent'
                                  }`}>
                                      {dynStatus}
                                  </span>
                              </div>
                              <div className="col-span-1 text-right font-label-mono text-label-mono-sm text-on-surface-variant">{formatPrice(signal.target_price)}</div>
                          </div>
                      );
                  })}
              </div>
          </div>
      </div>
  );
};
