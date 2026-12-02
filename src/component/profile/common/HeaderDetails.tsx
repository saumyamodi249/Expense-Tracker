import { useNavigate, useParams } from 'react-router-dom';
import type { ProfileTab } from '../../../types/profiletypes';

export const tabTitles: Record<ProfileTab, { title: string; subtitle: string }> = {
  account: {
    title: 'Account',
    subtitle: 'Manage your profile details and security settings.',
  },
  appearance: {
    title: 'Appearance',
    subtitle: 'Customize how your expense tracker looks and feels.',
  },
  notifications: {
    title: 'Notifications',
    subtitle: 'Configure how and when you receive activity alerts.',
  },
};

export const HeaderDetails = () => {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();

  const activeTab: ProfileTab =
    tab === 'appearance' || tab === 'notifications' ? tab : 'account';
  const currentInfo = tabTitles[activeTab] || tabTitles.account;

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {/* Breadcrumb: Home › Profile › [activeTab] */}
      <div className="flex items-center gap-1.5 text-xs text-font-tertiary">
        <div
          onClick={() => navigate('/dashboard')}
          className="cursor-pointer hover:text-font transition-colors"
        >
          Home
        </div>
        <div>›</div>
        <div
          onClick={() => navigate('/profile/account')}
          className="cursor-pointer hover:text-font transition-colors"
        >
          Profile
        </div>
        <div>›</div>
        <div className="text-font font-medium capitalize">{activeTab}</div>
      </div>

      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-font m-0 tracking-tight">
          {currentInfo.title}
        </h1>
        <div className="text-sm text-font-secondary mt-1.5">
          {currentInfo.subtitle}
        </div>
      </div>
    </div>
  );
};

export default HeaderDetails;
