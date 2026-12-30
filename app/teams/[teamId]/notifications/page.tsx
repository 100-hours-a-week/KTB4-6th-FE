import { NotificationsPage } from '@/views/notifications';

export const unstable_dynamicStaleTime = 30;

interface NotificationsProps {
  params: Promise<{ teamId: string }>;
}

export default async function Notifications({ params }: NotificationsProps) {
  const { teamId } = await params;

  return <NotificationsPage teamId={Number(teamId)} />;
}
