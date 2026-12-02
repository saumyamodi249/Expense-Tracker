import React from 'react';
import { useIdentification } from '../hooks/Identification';
import Verification from './Verification';

const Identification: React.FC = () => {
  const { name, email } = useIdentification();

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-2">
        <div className="text-xl font-extrabold text-font">{name}</div>
        <Verification />
      </div>
      <div className="truncate text-sm text-font/60">{email}</div>
    </div>
  );
};

export default Identification;
