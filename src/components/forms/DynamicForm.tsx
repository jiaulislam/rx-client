import React from 'react';
import { Form, FormProps } from 'antd';
import { FormField } from './FormField';
import { Button } from '@/components/ui';
import { FormField as FormFieldType } from '@/types';

interface DynamicFormProps extends Omit<FormProps, 'onFinish'> {
  fields: FormFieldType[];
  onSubmit: (values: any) => void;
  onCancel?: () => void;
  submitText?: string;
  cancelText?: string;
  loading?: boolean;
  showCancel?: boolean;
  initialValues?: Record<string, any>;
}

export function DynamicForm({
  fields,
  onSubmit,
  onCancel,
  submitText = 'Submit',
  cancelText = 'Cancel',
  loading = false,
  showCancel = true,
  initialValues,
  ...formProps
}: DynamicFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = (values: any) => {
    onSubmit(values);
  };

  const handleReset = () => {
    form.resetFields();
    onCancel?.();
  };

  return (
    <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      initialValues={initialValues}
      {...formProps}
    >
      {fields.map((field) => (
        <FormField key={field.name} field={field} />
      ))}

      <div className="flex justify-end space-x-3 mt-6">
        {showCancel && (
          <Button
            onClick={handleReset}
            disabled={loading}
          >
            {cancelText}
          </Button>
        )}
        <Button
          type="primary"
          htmlType="submit"
          loading={loading}
        >
          {submitText}
        </Button>
      </div>
    </Form>
  );
}