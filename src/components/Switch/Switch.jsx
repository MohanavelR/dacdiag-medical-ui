import { Switch as AntSwitch } from 'antd';
import PropTypes from 'prop-types';
import './Switch.css';

const Switch = ({
  checked,
  defaultChecked,
  disabled,
  loading,
  size,
  checkedChildren,
  unCheckedChildren,
  onChange,
  onClick,
  autoFocus,
  className,
  ...rest
}) => {
  const baseClass = 'ui-switch';
  const sizeClass = size ? `ui-switch-${size}` : '';
  const disabledClass = disabled ? 'ui-switch-disabled' : '';
  const loadingClass = loading ? 'ui-switch-loading' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    disabledClass,
    loadingClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntSwitch
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      loading={loading}
      size={size}
      checkedChildren={checkedChildren}
      unCheckedChildren={unCheckedChildren}
      onChange={onChange}
      onClick={onClick}
      autoFocus={autoFocus}
      className={combinedClassName}
      {...rest}
    />
  );
};

Switch.propTypes = {
  checked: PropTypes.bool,
  defaultChecked: PropTypes.bool,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  size: PropTypes.oneOf(['default', 'small']),
  checkedChildren: PropTypes.node,
  unCheckedChildren: PropTypes.node,
  onChange: PropTypes.func,
  onClick: PropTypes.func,
  autoFocus: PropTypes.bool,
  className: PropTypes.string
};

Switch.defaultProps = {
  disabled: false,
  loading: false,
  size: 'default',
  autoFocus: false,
  className: ''
};

export default Switch;
