import React from 'react';
import { IoColorPaletteOutline } from 'react-icons/io5';

const AccentColorHeader: React.FC = () => (
  <div className="mb-5">
    <div className="flex items-center gap-2 mb-1">
      <IoColorPaletteOutline className="text-primary text-xl" />
      <div className="text-xl font-bold text-font tracking-tight">
        Accent color
      </div>
    </div>
    <div className="text-xs text-font-secondary">
      Choose your application's primary color or pick a custom hex.
    </div>
  </div>
);

export default AccentColorHeader;
