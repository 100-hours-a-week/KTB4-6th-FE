'use client';

import { DashboardHeader } from './DashboardHeader';
import { DashboardPeriodTabs } from './DashboardPeriodTabs';
import { DashboardLoadingState } from './DashboardStates';

const noop = () => {};

export const DashboardPageSkeleton = () => (
  <div className="flex min-h-0 flex-1 flex-col bg-cool-50">
    <DashboardHeader isMenuDisabled onMenuClick={noop} />
    <DashboardPeriodTabs value="daily" onChange={noop} />
    <div className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-[22px] pt-[18px] pb-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <DashboardLoadingState />
    </div>
  </div>
);
