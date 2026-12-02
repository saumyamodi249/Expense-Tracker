import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import CurrencyTimezoneSelect from './CurrencyTimezoneSelect';
import RegionalPreferencesHeader from './RegionalPreferencesHeader';

const RegionalPreferencesCard: React.FC<AccountProps> = ({
  values,
  onChange,
}) => (
  <div className="rounded-2xl border border-border bg-modal-bg p-6">
    <RegionalPreferencesHeader />
    <CurrencyTimezoneSelect values={values} onChange={onChange} />
  </div>
);

export default RegionalPreferencesCard;
