import { DashboardPage } from '@/views/dashboard';

export const unstable_dynamicStaleTime = 30;

interface DashboardProps {
  params: Promise<{ teamId: string }>;
}

export default async function Dashboard({ params }: DashboardProps) {
  const { teamId } = await params;

  return <DashboardPage teamId={Number(teamId)} />;
}
