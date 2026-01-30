import { Form as AntForm } from 'antd';
import PropTypes from 'prop-types';
import './Form.css';

const Form = ({
  form,
  name,
  layout,
  labelCol,
  wrapperCol,
  initialValues,
  onFinish,
  onFinishFailed,
  onValuesChange,
  autoComplete,
  colon,
  disabled,
  size,
  scrollToFirstError,
  preserve,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-form';
  const layoutClass = layout ? `ui-form-${layout}` : '';
  const disabledClass = disabled ? 'ui-form-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    layoutClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntForm
      form={form}
      name={name}
      layout={layout}
      labelCol={labelCol}
      wrapperCol={wrapperCol}
      initialValues={initialValues}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      onValuesChange={onValuesChange}
      autoComplete={autoComplete}
      colon={colon}
      disabled={disabled}
      size={size}
      scrollToFirstError={scrollToFirstError}
      preserve={preserve}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntForm>
  );
};

const FormItem = ({
  name,
  label,
  rules,
  valuePropName,
  dependencies,
  hasFeedback,
  help,
  validateStatus,
  extra,
  tooltip,
  required,
  colon,
  labelCol,
  wrapperCol,
  hidden,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-form-item';
  const hiddenClass = hidden ? 'ui-form-item-hidden' : '';
  
  const combinedClassName = [
    baseClass,
    hiddenClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntForm.Item
      name={name}
      label={label}
      rules={rules}
      valuePropName={valuePropName}
      dependencies={dependencies}
      hasFeedback={hasFeedback}
      help={help}
      validateStatus={validateStatus}
      extra={extra}
      tooltip={tooltip}
      required={required}
      colon={colon}
      labelCol={labelCol}
      wrapperCol={wrapperCol}
      hidden={hidden}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntForm.Item>
  );
};

Form.Item = FormItem;
Form.List = AntForm.List;
Form.ErrorList = AntForm.ErrorList;
Form.Provider = AntForm.Provider;
Form.useForm = AntForm.useForm;
Form.useFormInstance = AntForm.useFormInstance;
Form.useWatch = AntForm.useWatch;

Form.propTypes = {
  form: PropTypes.object,
  name: PropTypes.string,
  layout: PropTypes.oneOf(['horizontal', 'vertical', 'inline']),
  labelCol: PropTypes.object,
  wrapperCol: PropTypes.object,
  initialValues: PropTypes.object,
  onFinish: PropTypes.func,
  onFinishFailed: PropTypes.func,
  onValuesChange: PropTypes.func,
  autoComplete: PropTypes.string,
  colon: PropTypes.bool,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  scrollToFirstError: PropTypes.bool,
  preserve: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

Form.defaultProps = {
  layout: 'horizontal',
  autoComplete: 'off',
  colon: true,
  disabled: false,
  size: 'middle',
  scrollToFirstError: false,
  preserve: true,
  className: ''
};

FormItem.propTypes = {
  name: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.array]),
  label: PropTypes.node,
  rules: PropTypes.array,
  valuePropName: PropTypes.string,
  dependencies: PropTypes.array,
  hasFeedback: PropTypes.bool,
  help: PropTypes.node,
  validateStatus: PropTypes.oneOf(['success', 'warning', 'error', 'validating', '']),
  extra: PropTypes.node,
  tooltip: PropTypes.node,
  required: PropTypes.bool,
  colon: PropTypes.bool,
  labelCol: PropTypes.object,
  wrapperCol: PropTypes.object,
  hidden: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

FormItem.defaultProps = {
  valuePropName: 'value',
  hasFeedback: false,
  required: false,
  hidden: false,
  className: ''
};

export default Form;
