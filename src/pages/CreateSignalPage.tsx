import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSignals } from "../hooks/useSignals";
import { useBinance } from "../hooks/useBinance";
import { Breadcrumbs } from "../components/Breadcrumbs";

export const CreateSignalPage = () => {
  const navigate = useNavigate();
  const { createSignal } = useSignals();
  
  const [direction, setDirection] = useState<'BUY' | 'SELL'>('BUY');
  const [status, setStatus] = useState('SUBMIT');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [symbol, setSymbol] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [entryPrice, setEntryPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [targetPrice, setTargetPrice] = useState('');

  const livePrices = useBinance(symbol ? [symbol] : []);
  const currentPrice = symbol ? livePrices[symbol.replace('/', '').toUpperCase()] : undefined;

  const COMMON_PAIRS = [
    'BTCUSDT', 'ETHUSDT', 'SOLUSDT', 'BNBUSDT', 'ADAUSDT', 
    'XRPUSDT', 'DOGEUSDT', 'DOTUSDT', 'AVAXUSDT', 'LINKUSDT', 'MATICUSDT'
  ];

  const filteredPairs = COMMON_PAIRS.filter(p => p.toLowerCase().includes(symbol.toLowerCase()));

  const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!symbol || !entryPrice || !stopLoss || !targetPrice) {
          setErrorMsg('ALL_PARAMETERS_REQUIRED');
          return;
      }
      
      setStatus('INITIALIZING...');
      setErrorMsg('');
      
      try {
          await createSignal({
              symbol: symbol.toUpperCase(),
              direction,
              entry_price: parseFloat(entryPrice),
              stop_loss: parseFloat(stopLoss),
              target_price: parseFloat(targetPrice),
              entry_time: new Date().toISOString(),
              expiry_time: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // +24 hrs
              source: '@SystemOperator'
          });
          
          setStatus('SUCCESS');
          setTimeout(() => {
              navigate('/signals');
          }, 1000);
      } catch (err: any) {
          setStatus('SUBMIT');
          setErrorMsg(err.message || 'API_CONNECTION_FAILED');
      }
  };

  return (
      <div className="flex-1 p-gutter overflow-y-auto pb-24">
          <Breadcrumbs />
          <div className="flex items-center justify-between mb-8">
              <div>
                  <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 bg-primary-fixed"></span>
                      <span className="font-label-mono text-label-mono-sm text-primary-fixed tracking-widest uppercase">Engineering // Assignment_03.1</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">Create Trading Signal</h2>
              </div>
              <div className="text-right">
                  <p className="font-label-mono-sm text-label-mono-sm text-outline">TERMINAL LATENCY</p>
                  <p className="font-label-mono text-label-mono text-signal-success">4ms // MAINNET</p>
              </div>
          </div>

          <div className="max-w-[1000px] space-y-8">
              {errorMsg && (
                <div className="bg-signal-danger/10 border border-signal-danger text-signal-danger p-4 rounded font-label-mono text-sm">
                    [ERROR]: {errorMsg}
                </div>
              )}

              <form className="glass-panel rounded-xl overflow-hidden shadow-2xl" onSubmit={handleSubmit}>
              <div className="p-8 border-b border-outline-variant bg-surface-container-lowest/50">
                  <div className="flex items-center gap-3 mb-6">
                      <span className="px-2 py-1 bg-surface-container-high border border-outline-variant font-label-mono text-label-mono-sm text-outline">01</span>
                      <h3 className="font-headline-sm text-headline-sm text-primary-fixed">Signal Configuration</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-2">
                          <label className="font-label-mono text-label-mono-sm text-outline uppercase">Trading Pair</label>
                          <div className="relative">
                              <input 
                                  value={symbol}
                                  onChange={(e) => {
                                      setSymbol(e.target.value.toUpperCase());
                                      setShowSuggestions(true);
                                  }}
                                  onFocus={() => setShowSuggestions(true)}
                                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                  className="w-full bg-surface-container-low border border-outline-variant focus:border-primary-fixed focus:ring-1 focus:ring-primary-fixed rounded px-4 py-3 font-label-mono text-on-surface placeholder:text-outline-variant transition-all outline-none uppercase" 
                                  placeholder="e.g. BTCUSDT" 
                                  type="text"
                              />
                              {showSuggestions && filteredPairs.length > 0 && (
                                  <ul className="absolute left-0 right-0 top-full mt-1 bg-surface-container-high border border-outline-variant rounded z-50 max-h-48 overflow-y-auto terminal-scroll shadow-lg">
                                      {filteredPairs.map(pair => (
                                          <li 
                                              key={pair} 
                                              className="px-4 py-2 font-label-mono text-on-surface hover:bg-primary-fixed/20 hover:text-primary-fixed cursor-pointer transition-colors"
                                              onMouseDown={(e) => {
                                                  e.preventDefault(); // Prevents input onBlur from firing before click
                                                  setSymbol(pair);
                                                  setShowSuggestions(false);
                                              }}
                                          >
                                              {pair}
                                          </li>
                                      ))}
                                  </ul>
                              )}
                          </div>
                      </div>
                      <div className="space-y-2">
                          <label className="font-label-mono text-label-mono-sm text-outline uppercase">Direction</label>
                          <div className="flex gap-4">
                              <button 
                                  type="button" 
                                  onClick={() => setDirection('BUY')}
                                  className={`flex-1 py-3 px-4 font-label-mono border rounded transition-all flex items-center justify-center gap-2 ${direction === 'BUY' ? 'bg-signal-success/10 border-signal-success text-signal-success' : 'border-outline-variant hover:border-signal-success'}`}
                              >
                                  <span className="w-2 h-2 rounded-full bg-signal-success"></span> BUY
                              </button>
                              <button 
                                  type="button" 
                                  onClick={() => setDirection('SELL')}
                                  className={`flex-1 py-3 px-4 font-label-mono border rounded transition-all flex items-center justify-center gap-2 ${direction === 'SELL' ? 'bg-signal-danger/10 border-signal-danger text-signal-danger' : 'border-outline-variant hover:border-signal-danger'}`}
                              >
                                  <span className="w-2 h-2 rounded-full bg-signal-danger"></span> SELL
                              </button>
                          </div>
                      </div>
                  </div>
              </div>

              {symbol && (
                  <div className="p-8 border-b border-outline-variant bg-primary-fixed/5">
                      <div className="flex items-center justify-between mb-4">
                          <h4 className="font-label-mono text-label-mono-sm text-outline uppercase flex items-center gap-2">
                              <span className="material-symbols-outlined text-[16px] text-primary-fixed">sensors</span> 
                              Live Market Data: {symbol.toUpperCase()}
                          </h4>
                          <span className="text-[10px] text-primary-fixed animate-pulse tracking-widest font-bold">STREAMING_LIVE</span>
                      </div>
                      <div className="flex items-center gap-6">
                          <div>
                              <p className="font-headline-md text-headline-md text-on-surface">
                                  {currentPrice ? `$${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })}` : 'FETCHING...'}
                              </p>
                          </div>
                          {currentPrice && (
                              <button 
                                  type="button"
                                  onClick={() => setEntryPrice(currentPrice.toString())}
                                  className="px-4 py-2 bg-primary-fixed/10 border border-primary-fixed/30 text-primary-fixed rounded font-label-mono text-[10px] uppercase hover:bg-primary-fixed hover:text-on-primary-fixed transition-colors font-bold tracking-wider"
                              >
                                  Use as Entry Price
                              </button>
                          )}
                      </div>
                  </div>
              )}

              <div className="p-8 border-b border-outline-variant">
                  <div className="flex items-center gap-3 mb-6">
                      <span className="px-2 py-1 bg-surface-container-high border border-outline-variant font-label-mono text-label-mono-sm text-outline">02</span>
                      <h3 className="font-headline-sm text-headline-sm text-primary-fixed">Technical Parameters</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                          <label className="font-label-mono text-label-mono-sm text-outline uppercase">Entry Price</label>
                          <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant font-label-mono text-label-mono-sm">$</span>
                              <input value={entryPrice} onChange={e => setEntryPrice(e.target.value)} className="w-full bg-surface-container-low border border-outline-variant focus:border-primary-fixed focus:ring-1 focus:ring-primary-fixed rounded pl-8 pr-4 py-3 font-label-mono text-on-surface placeholder:text-outline-variant transition-all outline-none" placeholder="0.00" type="number" step="any" />
                          </div>
                      </div>
                      <div className="space-y-2">
                          <label className="font-label-mono text-label-mono-sm text-outline uppercase">Stop Loss</label>
                          <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant font-label-mono text-label-mono-sm">$</span>
                              <input value={stopLoss} onChange={e => setStopLoss(e.target.value)} className="w-full bg-surface-container-low border border-outline-variant focus:border-primary-fixed focus:ring-1 focus:ring-primary-fixed rounded pl-8 pr-4 py-3 font-label-mono text-on-surface placeholder:text-outline-variant transition-all outline-none" placeholder="0.00" type="number" step="any" />
                          </div>
                      </div>
                      <div className="space-y-2">
                          <label className="font-label-mono text-label-mono-sm text-outline uppercase">Target Price</label>
                          <div className="relative">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant font-label-mono text-label-mono-sm">$</span>
                              <input value={targetPrice} onChange={e => setTargetPrice(e.target.value)} className="w-full bg-surface-container-low border border-outline-variant focus:border-primary-fixed focus:ring-1 focus:ring-primary-fixed rounded pl-8 pr-4 py-3 font-label-mono text-on-surface placeholder:text-outline-variant transition-all outline-none" placeholder="0.00" type="number" step="any" />
                          </div>
                      </div>
                  </div>
              </div>

              <div className="p-8 bg-surface-container-highest/30 border-t border-outline-variant flex items-center justify-between">
                  <div className="flex items-center gap-4 text-outline-variant">
                      <span className="material-symbols-outlined">info</span>
                      <p className="font-label-mono-sm text-label-mono-sm max-w-xs">SYSTEM: All parameters will be validated against live order books.</p>
                  </div>
                  <button 
                      type="submit"
                      disabled={status === 'INITIALIZING...'}
                      className={`${status === 'SUCCESS' ? 'bg-signal-success' : 'bg-primary-fixed'} text-on-primary-fixed px-10 py-4 font-label-mono text-label-mono font-bold transition-all hover:shadow-[0_0_20px_rgba(0,255,170,0.3)] active:scale-95 disabled:opacity-50`}
                  >
                      {status === 'SUBMIT' ? 'SUBMIT_SIGNAL.EXE' : status}
                  </button>
              </div>
          </form>
          </div>
      </div>
  );
};
