'use client';

import { useState, useTransition } from 'react';
import { useMeetingDeletedRedirect } from '@/features/home';
import { useMeetingExit } from '@/features/meeting-sse';
import { useAppToast } from '@/shared/ui';

interface UseMeetingDeleteParams {
  teamId: string;
  meetingId: string;
  canDelete: boolean;
}

export const useMeetingDelete = ({ teamId, meetingId, canDelete }: UseMeetingDeleteParams) => {
  const redirectAfterDelete = useMeetingDeletedRedirect(teamId);
  const { showToast } = useAppToast();
  const { remove } = useMeetingExit(meetingId);
  const [isDeleting, startDeleting] = useTransition();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleDelete = () => {
    if (!canDelete || isDeleting) return;

    startDeleting(async () => {
      try {
        await remove();
        redirectAfterDelete();
      } catch {
        showToast('회의 삭제에 실패했습니다', 'danger');
      }
    });
  };

  return { isDeleting, isDeleteDialogOpen, setIsDeleteDialogOpen, handleDelete };
};
