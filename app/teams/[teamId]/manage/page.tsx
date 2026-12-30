import { TeamManagementPage } from '@/views/team-management';

export const unstable_dynamicStaleTime = 30;

interface TeamManageProps {
  params: Promise<{ teamId: string }>;
}

export default async function TeamManage({ params }: TeamManageProps) {
  const { teamId } = await params;

  return <TeamManagementPage teamId={Number(teamId)} />;
}
