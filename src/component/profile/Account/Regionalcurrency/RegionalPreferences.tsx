import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import CurrencyTimezoneSelect from './CurrencyTimezoneSelect';
import RegionalPreferencesHeader from './RegionalPreferencesHeader';

const RegionalPreferencesCard: React.FC<AccountProps> = ({
  values,
  onChange,
}) => (
  <div className="compact-profile-card min-w-0 rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-5 lg:p-6">
    <RegionalPreferencesHeader />
    <CurrencyTimezoneSelect values={values} onChange={onChange} />
  </div>
);

export default RegionalPreferencesCard;
