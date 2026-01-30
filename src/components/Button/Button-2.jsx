import { Button as AntButton } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Button.css';

const Button = forwardRef(({
  children,
  type,
  size,
  disabled,
  loading,
  icon,
  block,
  danger,
  ghost,
  shape,
  htmlType,
  onClick,
  className,
  ...rest
}, ref) => {
  const baseClass = 'ui-btn';
  const typeClass = type ? `ui-btn-${type}` : '';
  const sizeClass = size ? `ui-btn-${size}` : '';
  const dangerClass = danger ? 'ui-btn-danger' : '';
  const ghostClass = ghost ? 'ui-btn-ghost' : '';
  const disabledClass = disabled ? 'ui-btn-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    typeClass,
    sizeClass,
    dangerClass,
    ghostClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntButton
      ref={ref}
      type={type}
      size={size}
      disabled={disabled}
      loading={loading}
      icon={icon}
      block={block}
      danger={danger}
      ghost={ghost}
      shape={shape}
      htmlType={htmlType}
      onClick={onClick}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntButton>
  );
});

Button.displayName = 'Button';

Button.propTypes = {
  children: PropTypes.node,
  type: PropTypes.oneOf(['primary', 'default', 'dashed', 'text', 'link']),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  icon: PropTypes.node,
  block: PropTypes.bool,
  danger: PropTypes.bool,
  ghost: PropTypes.bool,
  shape: PropTypes.oneOf(['default', 'circle', 'round']),
  htmlType: PropTypes.oneOf(['button', 'submit', 'reset']),
  onClick: PropTypes.func,
  className: PropTypes.string
};

Button.defaultProps = {
  type: 'default',
  size: 'middle',
  disabled: false,
  loading: false,
  icon: null,
  block: false,
  danger: false,
  ghost: false,
  shape: 'default',
  htmlType: 'button',
  onClick: () => {},
  className: ''
};

export default Button;
