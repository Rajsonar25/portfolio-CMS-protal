'use client';

import { usePortfolioStore } from '@/lib/store';
import PortfolioRenderer from '../shared/PortfolioRenderer';

export default function PreviewPanel() {
  const portfolioData = usePortfolioStore((state) => state.portfolioData);

  if (!portfolioData) {
    return (
      <div className="h-full w-full flex items-center justify-center text-zinc-500 text-sm bg-black">
        Loading preview...
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-y-auto bg-black">
      <PortfolioRenderer data={portfolioData} />
    </div>
  );
}
