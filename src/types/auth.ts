export type RouteOption = 'dashboard' | 'transactions' | 'categories' | 'profile' | 'signin' | 'signup';

export interface LogoutProps {
  className?: string;
  onLogoutSuccess?: () => void;
}
