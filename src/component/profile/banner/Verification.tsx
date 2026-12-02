import React from 'react';
import { LuBadgeCheck } from 'react-icons/lu';
import { useVerification } from '../hooks/Verification';

const Verification: React.FC = () => {
  const { isVerified } = useVerification();

  if (!isVerified) return null;

  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-xs font-semibold text-success">
      <LuBadgeCheck size={12} />
      <div>Verified</div>
    </div>
  );
};

export default Verification;
