import { Checkbox as AntCheckbox } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Checkbox.css';

const Checkbox = forwardRef(({
  checked,
  defaultChecked,
  disabled,
  indeterminate,
  onChange,
  autoFocus,
  className,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-checkbox';
  const disabledClass = disabled ? 'ui-checkbox-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntCheckbox
      ref={ref}
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      indeterminate={indeterminate}
      onChange={onChange}
      autoFocus={autoFocus}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntCheckbox>
  );
});

Checkbox.displayName = 'Checkbox';

const CheckboxGroup = forwardRef(({
  value,
  defaultValue,
  options,
  disabled,
  onChange,
  className,
  ...rest
}, ref) => {
  const baseClass = 'ui-checkbox-group';
  const disabledClass = disabled ? 'ui-checkbox-group-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntCheckbox.Group
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      options={options}
      disabled={disabled}
      onChange={onChange}
      className={combinedClassName}
      {...rest}
    />
  );
});

CheckboxGroup.displayName = 'CheckboxGroup';

Checkbox.Group = CheckboxGroup;

Checkbox.propTypes = {
  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,
  disabled: PropTypes.bool,
  indeterminate: PropTypes.bool,
  onChange: PropTypes.func,
  autoFocus: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

Checkbox.defaultProps = {
  disabled: false,
  indeterminate: false,
  autoFocus: false,
  className: ''
};

CheckboxGroup.propTypes = {
  value: PropTypes.array,
  defaultValue: PropTypes.array,
  options: PropTypes.array,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  className: PropTypes.string
};

CheckboxGroup.defaultProps = {
  disabled: false,
  className: ''
};

export default Checkbox;
