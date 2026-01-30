import { forwardRef } from 'react';
import { Dropdown as AntDropdown } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './Dropdown.css';

const Dropdown = forwardRef(({
  menu,
  trigger,
  placement,
  open,
  onOpenChange,
  disabled,
  arrow,
  overlayClassName,
  className,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-dropdown';
  const disabledClass = disabled ? 'ui-dropdown-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedOverlayClassName = [
    'ui-dropdown-overlay',
    overlayClassName
  ].filter(Boolean).join(' ');

  return (
    <AntDropdown
      menu={menu}
      trigger={trigger}
      placement={placement}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      arrow={arrow}
      overlayClassName={combinedOverlayClassName}
      {...rest}
    >
      <span className={combinedClassName} ref={ref}>
        {children}
      </span>
    </AntDropdown>
  );
});

Dropdown.displayName = 'Dropdown';

const DropdownButton = forwardRef(({
  menu,
  trigger,
  placement,
  open,
  onOpenChange,
  disabled,
  type,
  size,
  icon,
  onClick,
  className,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-dropdown-button';
  const disabledClass = disabled ? 'ui-dropdown-button-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntDropdown.Button
      ref={ref}
      menu={menu}
      trigger={trigger}
      placement={placement}
      open={open}
      onOpenChange={onOpenChange}
      disabled={disabled}
      type={type}
      size={size}
      icon={icon || <DownOutlined />}
      onClick={onClick}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntDropdown.Button>
  );
});

DropdownButton.displayName = 'DropdownButton';

Dropdown.Button = DropdownButton;

Dropdown.propTypes = {
  menu: PropTypes.object,
  trigger: PropTypes.arrayOf(PropTypes.oneOf(['click', 'hover', 'contextMenu'])),
  placement: PropTypes.oneOf([
    'bottom',
    'bottomLeft',
    'bottomRight',
    'top',
    'topLeft',
    'topRight'
  ]),
  open: PropTypes.bool,
  onOpenChange: PropTypes.func,
  disabled: PropTypes.bool,
  arrow: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  overlayClassName: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node
};

Dropdown.defaultProps = {
  trigger: ['click'],
  placement: 'bottomLeft',
  disabled: false,
  arrow: false,
  overlayClassName: '',
  className: ''
};

DropdownButton.propTypes = {
  menu: PropTypes.object,
  trigger: PropTypes.arrayOf(PropTypes.oneOf(['click', 'hover', 'contextMenu'])),
  placement: PropTypes.oneOf([
    'bottom',
    'bottomLeft',
    'bottomRight',
    'top',
    'topLeft',
    'topRight'
  ]),
  open: PropTypes.bool,
  onOpenChange: PropTypes.func,
  disabled: PropTypes.bool,
  type: PropTypes.oneOf(['primary', 'default', 'dashed', 'text', 'link']),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  icon: PropTypes.node,
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node
};

DropdownButton.defaultProps = {
  trigger: ['click'],
  placement: 'bottomLeft',
  disabled: false,
  type: 'default',
  size: 'middle',
  onClick: () => {},
  className: ''
};

export default Dropdown;
