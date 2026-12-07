import useProfileStore from '../../../store(Zustand)/useProfileStore';

export function useIdentification() {
  const { firstName, lastName, username, email } = useProfileStore((s) => s.account);

  return {
    name:
      (username || '').trim() ||
      `${firstName || ''} ${lastName || ''}`.trim() ||
      'User',
    email: email || '',
  };
}
  