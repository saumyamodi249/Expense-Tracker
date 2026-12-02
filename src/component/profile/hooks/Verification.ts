import useProfileStore from '../../../store(Zustand)/useProfileStore';
import { calcProfileCompleteness } from '../utils/profileCalculations';

export function useVerification() {
  const account = useProfileStore((s) => s.account);

  const isVerified =
    calcProfileCompleteness({
      firstName: account.firstName || '',
      lastName: account.lastName || '',
      email: account.email || '',
      age: account.age != null ? String(account.age) : '',
      dateOfBirth: account.dateOfBirth || '',
    }).percent === 100;

  return { isVerified };
}
