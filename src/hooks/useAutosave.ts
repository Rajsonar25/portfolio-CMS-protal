'use client';

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/lib/store';
import { savePortfolioAction } from '@/lib/actions/portfolio';

export function useAutosave() {
  const portfolioData = usePortfolioStore((state) => state.portfolioData);
  const isDirty = usePortfolioStore((state) => state.isDirty);
  const setSavingStatus = usePortfolioStore((state) => state.setSavingStatus);
  const clearDirtyFlag = usePortfolioStore((state) => state.clearDirtyFlag);
  
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!portfolioData || !isDirty) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setSavingStatus(true);

    timeoutRef.current = setTimeout(async () => {
      try {
        const result = await savePortfolioAction(portfolioData);
        if (result.success) {
          clearDirtyFlag();
        } else {
          console.error('Autosave failed:', result.error);
        }
      } catch (error) {
        console.error('Autosave error:', error);
      } finally {
        setSavingStatus(false);
      }
    }, 500);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [portfolioData, isDirty, setSavingStatus, clearDirtyFlag]);
}
