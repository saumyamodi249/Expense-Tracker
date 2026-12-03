import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import PersonalInformationForm from './PersonalInformationForm';
import PersonalInformationHeader from './PersonalInformationHeader';

const Personalinformation: React.FC<AccountProps> = ({ values, onChange }) => (
  <div className="compact-profile-card rounded-2xl border border-border bg-modal-bg p-3.5 sm:p-5 lg:p-6">
    <PersonalInformationHeader />
    <PersonalInformationForm values={values} onChange={onChange} />
  </div>
);

export default Personalinformation;
