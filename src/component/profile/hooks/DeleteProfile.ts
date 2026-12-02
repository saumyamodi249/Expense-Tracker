import { App } from 'antd';
import useBannerStore from '../store(Zustand)/useBannerStore';
import useProfileStore from '../store(Zustand)/useProfileStore';

export function useDeleteProfile() {
  const { message } = App.useApp();
  const avatarUrl = useProfileStore((s) => s.account.avatarUrl);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const removeModalOpen = useBannerStore((s) => s.removeModalOpen);
  const openRemoveModal = useBannerStore((s) => s.openRemoveModal);
  const closeRemoveModal = useBannerStore((s) => s.closeRemoveModal);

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
