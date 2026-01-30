import { Radio as AntRadio } from 'antd';
import PropTypes from 'prop-types';
import './Radio.css';

const Radio = ({
  checked,
  defaultChecked,
  disabled,
  value,
  onChange,
  autoFocus,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-radio';
  const disabledClass = disabled ? 'ui-radio-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntRadio
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      value={value}
      onChange={onChange}
      autoFocus={autoFocus}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntRadio>
  );
};

const RadioGroup = ({
  value,
  defaultValue,
  options,
  disabled,
  size,
  buttonStyle,
  optionType,
  onChange,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-radio-group';
  const disabledClass = disabled ? 'ui-radio-group-disabled' : '';
  const sizeClass = size ? `ui-radio-group-${size}` : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntRadio.Group
      value={value}
      defaultValue={defaultValue}
      options={options}
      disabled={disabled}
      size={size}
      buttonStyle={buttonStyle}
      optionType={optionType}
      onChange={onChange}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntRadio.Group>
  );
};

const RadioButton = ({
  value,
  disabled,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-radio-button';
  const disabledClass = disabled ? 'ui-radio-button-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntRadio.Button
      value={value}
      disabled={disabled}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntRadio.Button>
  );
};

Radio.Group = RadioGroup;
Radio.Button = RadioButton;

Radio.propTypes = {
  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,
  disabled: PropTypes.bool,
  value: PropTypes.any,
  onChange: PropTypes.func,
  autoFocus: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

Radio.defaultProps = {
  disabled: false,
  autoFocus: false,
  className: ''
};

RadioGroup.propTypes = {
  value: PropTypes.any,
  defaultValue: PropTypes.any,
  options: PropTypes.array,
  disabled: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  buttonStyle: PropTypes.oneOf(['outline', 'solid']),
  optionType: PropTypes.oneOf(['default', 'button']),
  onChange: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node
};

RadioGroup.defaultProps = {
  disabled: false,
  size: 'middle',
  buttonStyle: 'outline',
  optionType: 'default',
  className: ''
};

RadioButton.propTypes = {
  value: PropTypes.any,
  disabled: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

RadioButton.defaultProps = {
  disabled: false,
  className: ''
};

export default Radio;
