import { useState, useEffect, useRef, useCallback } from 'react';

// Returns a dictionary mapping symbol (e.g. 'BTCUSDT') to its live price
export function useBinance(symbols: string[]) {
  const [prices, setPrices] = useState<Record<string, number>>({});
  const wsRef = useRef<WebSocket | null>(null);

  // Normalize symbols for Binance API (lowercase for stream names)
  const normalizedSymbols = symbols
    .map(s => s.replace('/', '').toLowerCase())
    .filter(Boolean);

  const subscribe = useCallback(() => {
    if (normalizedSymbols.length === 0) return;

    const streams = normalizedSymbols.map(s => `${s}@ticker`).join('/');
    const url = `wss://stream.binance.com:9443/ws/${streams}`;

    if (wsRef.current) {
      wsRef.current.close();
    }

    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.e === '24hrTicker') {
        const symbol = data.s.toUpperCase(); // e.g. BTCUSDT
        const price = parseFloat(data.c);
        
        setPrices(prev => {
          // Optimization to prevent unnecessary re-renders if price hasn't changed
          if (prev[symbol] === price) return prev;
          return { ...prev, [symbol]: price };
        });
      }
    };

    ws.onerror = (error) => {
      console.error('Binance WebSocket error:', error);
    };

    ws.onclose = () => {
      console.log('Binance WebSocket closed.');
    };
  }, [normalizedSymbols.join(',')]);

  useEffect(() => {
    subscribe();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [subscribe]);

  return prices;
}
