'use client';

import { useParams } from 'next/navigation';
import { NotificationsHeader } from './NotificationsHeader';
import { NotificationsSkeleton } from './NotificationsSkeleton';

const noop = () => {};

export const NotificationsPageSkeleton = () => {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <div className="flex min-h-0 flex-1 flex-col bg-white">
      <NotificationsHeader teamId={Number(teamId)} isReadAllDisabled onReadAllClick={noop} />
      <div className="flex min-h-0 flex-1 flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <NotificationsSkeleton />
      </div>
    </div>
  );
};
