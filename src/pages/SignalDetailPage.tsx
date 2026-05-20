import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { signalAPI } from "../services/api";
import { useBinance } from "../hooks/useBinance";
import { Breadcrumbs } from "../components/Breadcrumbs";

export const SignalDetailPage = () => {
  const { id } = useParams();
  const [signal, setSignal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    
    const fetchSignal = async () => {
      try {
        const data = await signalAPI.getSignalById(id);
        setSignal(data.signal || data);
      } catch (err: any) {
        setError(err.message || 'Failed to load signal');
      } finally {
        setLoading(false);
      }
    };
    
    fetchSignal();
  }, [id]);

  // Hook into Binance for the specific symbol
  const symbolsToTrack = signal ? [signal.symbol] : [];
  const livePrices = useBinance(symbolsToTrack);
  const currentPrice = signal ? livePrices[signal.symbol.replace('/', '').toUpperCase()] : undefined;

  if (loading) {
      return <div className="p-gutter font-label-mono text-primary-fixed animate-pulse">LOADING_SIGNAL_DATA...</div>;
  }

  if (error || !signal) {
      return <div className="p-gutter font-label-mono text-signal-danger">ERROR: {error || 'SIGNAL_NOT_FOUND'}</div>;
  }

  const isBuy = signal.direction === 'BUY';
  const liveROI = currentPrice && signal.entry_price 
    ? ((currentPrice - signal.entry_price) / signal.entry_price) * 100 * (isBuy ? 1 : -1)
    : 0;

  const isProfitable = liveROI > 0;

  return (
      <div className="flex-1 p-gutter pb-24">
          <Breadcrumbs customTail={signal.symbol} />
          <section className="mt-8 mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                  <div className="flex items-center gap-4 mb-2">
                      <span className="px-2 py-0.5 bg-on-primary-fixed-variant/20 border border-on-primary-fixed-variant/30 text-primary-fixed font-label-mono-sm rounded text-[10px] tracking-widest uppercase">Signal v3.11</span>
                      <span className="h-1 w-1 bg-outline-variant rounded-full"></span>
                      <span className="text-on-surface-variant font-label-mono-sm">REF: {signal.id.substring(0, 8).toUpperCase()}</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-primary tracking-tight">{signal.symbol}</h2>
                  <div className="flex items-center gap-3 mt-2">
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full border font-label-mono-sm ${
                          signal.status === 'OPEN' ? 'text-signal-success bg-signal-success/10 border-signal-success/20' : 'text-outline-variant bg-surface-container-high border-outline-variant/20'
                      }`}>
                          <span className="material-symbols-outlined text-sm" style={{fontVariationSettings: "'FILL' 1"}}>circle</span> {signal.status}
                      </span>
                      <span className="text-on-surface-variant font-label-mono-sm">
                          CREATED: {new Date(signal.entry_time || signal.created_at || Date.now()).toLocaleString()}
                      </span>
                  </div>
              </div>
              <div className="flex gap-4">
                  <div className={`glass-card p-4 rounded-xl border-l-4 ${isProfitable ? 'border-l-primary-fixed' : (liveROI < 0 ? 'border-l-signal-danger' : 'border-l-outline-variant')}`}>
                      <p className="font-label-mono-sm text-on-surface-variant text-[10px] uppercase tracking-wider mb-1">Live ROI</p>
                      <div className="flex items-baseline gap-2">
                          <span className={`font-headline-md text-headline-md ${isProfitable ? 'text-primary-fixed' : (liveROI < 0 ? 'text-signal-danger' : 'text-on-surface-variant')}`}>
                              {currentPrice ? `${liveROI > 0 ? '+' : ''}${liveROI.toFixed(2)}%` : '---'}
                          </span>
                          {currentPrice && (
                            <span className={`material-symbols-outlined ${isProfitable ? 'text-primary-fixed' : 'text-signal-danger'}`}>
                                {isProfitable ? 'trending_up' : 'trending_down'}
                            </span>
                          )}
                      </div>
                  </div>
                  <div className="glass-card p-4 rounded-xl border-l-4 border-l-surface-bright">
                      <p className="font-label-mono-sm text-on-surface-variant text-[10px] uppercase tracking-wider mb-1">Live Price</p>
                      <div className="flex items-baseline gap-2">
                          <span className="font-headline-md text-headline-md text-on-surface">
                              ${currentPrice ? currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 }) : '---'}
                          </span>
                      </div>
                  </div>
              </div>
          </section>

          <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-8 glass-card rounded-xl p-6 relative overflow-hidden">
                  <h3 className="font-label-mono text-on-surface uppercase tracking-widest flex items-center gap-2 mb-8">
                      <span className="material-symbols-outlined text-primary-fixed">bar_chart</span> Technical Parameters
                  </h3>
                  <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="p-4 bg-surface-container-low rounded border border-outline-variant/30 text-center">
                          <p className="text-outline uppercase font-label-mono-sm mb-1">Direction</p>
                          <p className={`font-label-mono font-bold ${isBuy ? 'text-signal-success' : 'text-signal-danger'}`}>{signal.direction}</p>
                      </div>
                      <div className="p-4 bg-surface-container-low rounded border border-outline-variant/30 text-center">
                          <p className="text-outline uppercase font-label-mono-sm mb-1">Entry Price</p>
                          <p className="font-label-mono text-on-surface">${signal.entry_price?.toLocaleString()}</p>
                      </div>
                      <div className="p-4 bg-surface-container-low rounded border border-outline-variant/30 text-center">
                          <p className="text-outline uppercase font-label-mono-sm mb-1">Target Price</p>
                          <p className="font-label-mono text-on-surface">${signal.target_price?.toLocaleString()}</p>
                      </div>
                      <div className="col-start-2 p-4 bg-surface-container-low rounded border border-outline-variant/30 text-center">
                          <p className="text-outline uppercase font-label-mono-sm mb-1">Stop Loss</p>
                          <p className="font-label-mono text-signal-warning">${signal.stop_loss?.toLocaleString()}</p>
                      </div>
                  </div>
              </div>
              
              <div className="col-span-12 lg:col-span-4 glass-card rounded-xl p-6">
                  <h3 className="font-label-mono text-on-surface uppercase tracking-widest mb-6 flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary-fixed">timeline</span> Lifecycle Timeline
                  </h3>
                  <div className="space-y-6 relative ml-4">
                      <div className="absolute left-[7px] top-2 bottom-2 w-[1px] bg-outline-variant"></div>
                      
                      <div className="relative pl-8">
                          <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-primary-fixed border-4 border-surface-container-high z-10"></div>
                          <p className="font-label-mono text-sm text-primary-fixed uppercase">POSTED</p>
                          <p className="text-xs text-on-surface-variant">Signal generated at {new Date(signal.entry_time || signal.created_at).toLocaleTimeString()}</p>
                      </div>
                      
                      <div className="relative pl-8">
                          <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-4 border-surface-container-high z-10 ${currentPrice ? 'bg-primary-fixed' : 'bg-outline-variant'}`}></div>
                          <p className={`font-label-mono text-sm uppercase ${currentPrice ? 'text-primary-fixed' : 'text-outline-variant'}`}>TRACKING</p>
                          <p className="text-xs text-on-surface-variant">Live websocket feed active.</p>
                      </div>
                      
                      <div className="relative pl-8">
                          <div className={`absolute left-0 top-1 w-4 h-4 rounded-full border-4 border-surface-container-high z-10 ${
                              signal.status === 'TARGET_HIT' ? 'bg-signal-success' :
                              signal.status === 'STOPLOSS_HIT' ? 'bg-signal-danger' :
                              'bg-surface-container-lowest border-outline-variant/30'
                          }`}></div>
                          <p className={`font-label-mono text-sm uppercase ${
                              signal.status === 'TARGET_HIT' ? 'text-signal-success' :
                              signal.status === 'STOPLOSS_HIT' ? 'text-signal-danger' :
                              'text-outline-variant'
                          }`}>
                              {signal.status === 'OPEN' ? 'AWAITING_RESOLUTION' : signal.status}
                          </p>
                          <p className="text-xs text-on-surface-variant">Monitoring orderbook limits.</p>
                      </div>
                  </div>
              </div>
          </div>
      </div>
  );
};
