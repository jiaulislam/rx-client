import React from 'react';
import { Form, Input, Select, DatePicker, Switch, InputNumber, Radio, Checkbox } from 'antd';
import { FormField as FormFieldType } from '@/types';

const { TextArea } = Input;
const { Option } = Select;

interface FormFieldProps {
  field: FormFieldType;
  value?: any;
  onChange?: (value: any) => void;
  disabled?: boolean;
}

export function FormField({ field, value, onChange, disabled = false }: FormFieldProps) {
  const { name, label, type, placeholder, required, options, validation } = field;

  const rules = [
    {
      required,
      message: `Please ${type === 'select' ? 'select' : 'enter'} ${label.toLowerCase()}`,
    },
    ...(validation
      ? [
          {
            ...(validation.min && { min: validation.min }),
            ...(validation.max && { max: validation.max }),
            ...(validation.pattern && { pattern: validation.pattern }),
            message: validation.message || `Invalid ${label.toLowerCase()}`,
          },
        ]
      : []),
  ];

  const renderField = () => {
    switch (type) {
      case 'email':
        return (
          <Input
            type="email"
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
          />
        );

      case 'password':
        return (
          <Input.Password
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
          />
        );

      case 'number':
        return (
          <InputNumber
            className="w-full"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            min={validation?.min}
            max={validation?.max}
          />
        );

      case 'textarea':
        return (
          <TextArea
            rows={4}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
          />
        );

      case 'select':
        return (
          <Select
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            allowClear
          >
            {options?.map((option) => (
              <Option key={option.value} value={option.value}>
                {option.label}
              </Option>
            ))}
          </Select>
        );

      case 'date':
        return (
          <DatePicker
            className="w-full"
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
          />
        );

      case 'checkbox':
        return (
          <Checkbox
            checked={value}
            onChange={(e) => onChange?.(e.target.checked)}
            disabled={disabled}
          >
            {placeholder}
          </Checkbox>
        );

      case 'radio':
        return (
          <Radio.Group
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
          >
            {options?.map((option) => (
              <Radio key={option.value} value={option.value}>
                {option.label}
              </Radio>
            ))}
          </Radio.Group>
        );

      default:
        return (
          <Input
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            disabled={disabled}
          />
        );
    }
  };

  return (
    <Form.Item
      name={name}
      label={label}
      rules={rules}
      className="mb-4"
    >
      {renderField()}
    </Form.Item>
  );
}