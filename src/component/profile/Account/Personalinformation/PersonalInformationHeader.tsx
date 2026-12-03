import React from 'react';

const PersonalInformationHeader: React.FC = () => (
  <div>
    <div className="text-base sm:text-lg lg:text-xl font-bold text-font">Personal information</div>
    <div className="mb-3 lg:mb-5 text-[11px] lg:text-xs text-font/60">
      Your name and contact details.
    </div>
  </div>
);

export default PersonalInformationHeader;
