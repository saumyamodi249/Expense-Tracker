import React from 'react';
import { Button } from 'antd';
import { FiCheck } from 'react-icons/fi';
import { ACCENT_PALETTE } from '../../../../themeprovide/theme';
import type { AccentColorValueProps } from '../../../../types/profiletypes';

const AccentColorPalette: React.FC<AccentColorValueProps> = ({
  value = 'charcoal',
  onChange,
}) => (
  <div className="flex items-center gap-6 sm:gap-8 flex-wrap">
    {ACCENT_PALETTE.map(({ id, name }) => {
      const isSelected = value === id;
        return (
          <div key={id} className="flex flex-col items-center gap-2">
            <Button
              type="text"
              shape="circle"
              onClick={() => onChange(id)}
              className={`w-10 h-10 p-0 flex items-center justify-center transition-transform cursor-pointer border-0 swatch-${id} ${
                isSelected ? 'scale-110 shadow-md' : 'hover:scale-105'
              }`}
            >
              {isSelected && <FiCheck className="text-on-brand text-xl" />}
            </Button>
            <div className="text-xs text-font-secondary">{name}</div>
          </div>
        );
      })}
    </div>
);

export default AccentColorPalette;
