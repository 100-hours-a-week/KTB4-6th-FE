'use client';

import { MeetingListHeader } from './MeetingListHeader';
import { MeetingListSkeleton } from './MeetingListSkeleton';

const noop = () => {};

export const MeetingListPageSkeleton = () => (
  <div className="flex min-h-0 flex-1 flex-col bg-cool-50">
    <MeetingListHeader teamName="" isMenuDisabled onMenuClick={noop} />

    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <MeetingListSkeleton />
    </div>
  </div>
);
