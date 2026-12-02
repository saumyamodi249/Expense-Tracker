import React from 'react';
import type { AccountProps } from '../../../../types/profiletypes';
import PersonalInformationForm from './PersonalInformationForm';
import PersonalInformationHeader from './PersonalInformationHeader';

const Personalinformation: React.FC<AccountProps> = ({ values, onChange }) => (
  <div className="rounded-2xl border border-border bg-modal-bg p-6">
    <PersonalInformationHeader />
    <PersonalInformationForm values={values} onChange={onChange} />
  </div>
);

export default Personalinformation;
