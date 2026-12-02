import useProfileStore from '../../../store(Zustand)/useProfileStore';

export function useIdentification() {
  const { firstName, lastName, email } = useProfileStore((s) => s.account);

  return {
    name: `${firstName} ${lastName}`.trim() || 'User',
    email: email || '',
  };
}
