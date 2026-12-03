import React from 'react';
import { IoColorPaletteOutline } from 'react-icons/io5';

const AccentColorHeader: React.FC = () => (
  <div className="mb-3 lg:mb-5">
    <div className="flex items-center gap-2 mb-0.5 lg:mb-1">
      <IoColorPaletteOutline className="text-primary text-lg lg:text-xl" />
      <div className="text-base sm:text-lg lg:text-xl font-bold text-font tracking-tight">
        Accent color
      </div>
    </div>
    <div className="text-[11px] lg:text-xs text-font-secondary">
      Choose your application's primary color or pick a custom hex.
    </div>
  </div>
);

export default AccentColorHeader;
