import React from 'react';
import { Form, Input, Select } from 'antd';
import { useCategoryStore } from '../../../categories/store(Zustand)/useCategoryStore';
import PaymentMethodField from './PaymentMethodField';

export const CategoryDateRow: React.FC = () => {
  const categories = useCategoryStore((s) => s.categories);

  return (
    <div className="flex flex-col">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Form.Item
          name="categoryId"
          label={
            <div className="text-xs font-semibold text-font-secondary">
              Category
            </div>
          }
          rules={[{ required: true, message: 'Select a category' }]}
          className="!mb-3"
        >
          <Select
            placeholder="Select category"
            options={categories.map((c) => ({ label: c.name, value: c.id }))}
          />
        </Form.Item>

        <PaymentMethodField />
      </div>

      <Form.Item
        name="date"
        label={
          <div className="text-xs font-semibold text-font-secondary">Date</div>
        }
        rules={[{ required: true, message: 'Select a date' }]}
        className="!mb-3"
      >
        <Input
          type="date"
          className="!rounded-xl !bg-modal-input !border-border !text-font"
        />
      </Form.Item>
    </div>
  );
};

export default CategoryDateRow;
