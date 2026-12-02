import { App } from 'antd';
import useProfileStore from '../../../store(Zustand)/useProfileStore';

export function useDeleteProfile() {
  const { message } = App.useApp();
  const avatarUrl = useProfileStore((s) => s.account.avatarUrl);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const removeModalOpen = useProfileStore((s) => s.removeModalOpen);
  const openRemoveModal = useProfileStore((s) => s.openRemoveModal);
  const closeRemoveModal = useProfileStore((s) => s.closeRemoveModal);

  const handleConfirmRemove = () => {
    updateAccount({ avatarUrl: null });
    closeRemoveModal();
    message.success('Profile picture removed');
  };

  return {
    avatarUrl,
    removeModalOpen,
    openRemoveModal,
    closeRemoveModal,
    handleConfirmRemove,
  };
}
