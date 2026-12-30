import { CreditManagementPage } from '@/views/credit-management';

export const unstable_dynamicStaleTime = 30;

interface CreditManageProps {
  params: Promise<{ teamId: string }>;
}

export default async function CreditManage({ params }: CreditManageProps) {
  const { teamId } = await params;

  return <CreditManagementPage teamId={Number(teamId)} />;
}
