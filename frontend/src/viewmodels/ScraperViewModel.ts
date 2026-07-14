import { useState, useEffect, useCallback } from 'react';
import { Build, PriceAlert } from '../models/ScraperModels';

export const useScraperViewModel = () => {
  const [build, setBuild] = useState<Build | null>(null);
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [wsConnected, setWsConnected] = useState<boolean>(false);

  const fetchBuild = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://10.0.2.2:8080/api/v1/builds/build-am5-budget');
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const json: Build = await response.json();
      setBuild(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBuild();

    const ws = new WebSocket('ws://10.0.2.2:8080/ws');

    ws.onopen = () => {
      setWsConnected(true);
    };

    ws.onmessage = (e) => {
      try {
        const newAlert: PriceAlert = JSON.parse(e.data);
        setAlerts((prevAlerts) => [newAlert, ...prevAlerts]);
      } catch (err) {
        console.error("Failed to parse websocket message");
      }
    };

    ws.onerror = () => {
      setWsConnected(false);
    };

    ws.onclose = () => {
      setWsConnected(false);
    };

    return () => {
      ws.close();
    };
  }, [fetchBuild]);

  return {
    build,
    alerts,
    isLoading,
    error,
    wsConnected,
    refreshBuild: fetchBuild,
  };
};
