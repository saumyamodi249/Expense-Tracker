import React from 'react';
import { Card } from 'antd';
import type { AccentColorValueProps } from '../../../../types/profiletypes';
import AccentColorHeader from './AccentColorHeader';
import AccentColorPalette from './AccentColorPalette';
import CustomColorPicker from './CustomColorPicker';

const AccentColor: React.FC<AccentColorValueProps> = ({ value, onChange }) => (
  <Card className="compact-card rounded-2xl border border-border bg-modal-bg shadow-xs">
    <AccentColorHeader />
    <AccentColorPalette value={value} onChange={onChange} />
    <CustomColorPicker value={value} onChange={onChange} />
  </Card>
);

export default AccentColor;
