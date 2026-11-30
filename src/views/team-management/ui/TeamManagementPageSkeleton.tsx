'use client';

import { TeamManagementContentSkeleton } from './TeamManagementContentSkeleton';
import { TeamManagementHeader } from './TeamManagementHeader';

const noop = () => {};

export const TeamManagementPageSkeleton = () => (
  <div className="flex min-h-0 flex-1 flex-col bg-cool-50">
    <TeamManagementHeader isMenuDisabled onMenuClick={noop} />
    <div className="flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <TeamManagementContentSkeleton />
    </div>
  </div>
);
