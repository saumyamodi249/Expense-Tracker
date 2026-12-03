import React from 'react';
import { DatePicker, Input } from 'antd';
import dayjs from 'dayjs';
import type { Dayjs } from 'dayjs';
import { FiMail, FiUser } from 'react-icons/fi';
import type { AccountProps } from '../../../../types/profiletypes';
import { formatNameCase } from '../../utils/profileCalculations';

const PersonalInformationForm: React.FC<AccountProps> = ({
  values,
  onChange,
}) => {
  const handleDob = (date: Dayjs | null) => {
    onChange('dateOfBirth', date ? date.format('YYYY-MM-DD') : '');
    if (date) onChange('age', String(dayjs().diff(date, 'year')));
  };

  return (
    <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:gap-4">
      <div>
        <div className="mb-1 lg:mb-1.5 block text-xs lg:text-sm font-semibold text-font/60">
          First name
        </div>
        <Input
          size="large"
          prefix={<FiUser />}
          value={values.firstName}
          onChange={(e) =>
            onChange('firstName', formatNameCase(e.target.value))
          }
        />
      </div>
      <div>
        <div className="mb-1 lg:mb-1.5 block text-xs lg:text-sm font-semibold text-font/60">
          Last name
        </div>
        <Input
          size="large"
          prefix={<FiUser />}
          value={values.lastName}
          onChange={(e) =>
            onChange('lastName', formatNameCase(e.target.value))
          }
        />
      </div>
      <div className="col-span-2">
        <div className="mb-1 lg:mb-1.5 block text-xs lg:text-sm font-semibold text-font/60">
          Email
        </div>
        <Input
          size="large"
          type="email"
          prefix={<FiMail />}
          value={values.email}
          onChange={(e) => onChange('email', e.target.value)}
        />
      </div>
      <div>
        <div className="mb-1 lg:mb-1.5 block text-xs lg:text-sm font-semibold text-font/60">
          Age
        </div>
        <Input
          size="large"
          inputMode="numeric"
          placeholder="e.g. 21"
          maxLength={3}
          value={values.age}
          onChange={(e) =>
            onChange('age', e.target.value.replace(/\D/g, ''))
          }
        />
      </div>
      <div>
        <div className="mb-1 lg:mb-1.5 block text-xs lg:text-sm font-semibold text-font/60">
          Date of birth
        </div>
        <DatePicker
          size="large"
          className="w-full"
          placeholder="Select date of birth"
          value={values.dateOfBirth ? dayjs(values.dateOfBirth) : null}
          disabledDate={(d) => d.isAfter(dayjs())}
          onChange={handleDob}
        />
      </div>
    </div>
  );
};

export default PersonalInformationForm;
