import { forwardRef, useMemo, useCallback } from 'react';
import { Dropdown as AntDropdown } from 'antd';
import { DownOutlined } from '@ant-design/icons';
import PropTypes from 'prop-types';
import './Dropdown.css';

const Dropdown = forwardRef(({
  menu,
  trigger = ['click'],
  placement = 'bottomLeft',
  open,
  onOpenChange,
  disabled = false,
  arrow = false,
  overlayClassName = '',
  className = '',
  children,
  getPopupContainer,
  destroyPopupOnHide = false,
  autoAdjustOverflow = true,
  mouseEnterDelay = 0.15,
  mouseLeaveDelay = 0.1,
  ...rest
}, ref) => {
  // Memoize className computation
  const combinedClassName = useMemo(() => {
    const baseClass = 'ui-dropdown';
    const disabledClass = disabled ? 'ui-dropdown-disabled' : '';
    
    return [baseClass, disabledClass, className]
      .filter(Boolean)
      .join(' ');
  }, [disabled, className]);

  const combinedOverlayClassName = useMemo(() => {
    return ['ui-dropdown-overlay', overlayClassName]
      .filter(Boolean)
      .join(' ');
  }, [overlayClassName]);

  // Memoize trigger array to prevent unnecessary re-renders
  const triggerArray = useMemo(() => 
    Array.isArray(trigger) ? trigger : [trigger], 
    [trigger]
  );

  // Handle open change with error boundary
  const handleOpenChange = useCallback((visible) => {
    if (onOpenChange && !disabled) {
      try {
        onOpenChange(visible);
      } catch (error) {
        console.error('Dropdown onOpenChange error:', error);
      }
    }
  }, [onOpenChange, disabled]);

  return (
    <AntDropdown
      menu={menu}
      trigger={triggerArray}
      placement={placement}
      open={open}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      arrow={arrow}
      overlayClassName={combinedOverlayClassName}
      getPopupContainer={getPopupContainer}
      destroyPopupOnHide={destroyPopupOnHide}
      autoAdjustOverflow={autoAdjustOverflow}
      mouseEnterDelay={mouseEnterDelay}
      mouseLeaveDelay={mouseLeaveDelay}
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
  trigger = ['click'],
  placement = 'bottomLeft',
  open,
  onOpenChange,
  disabled = false,
  type = 'default',
  size = 'middle',
  icon,
  onClick,
  className = '',
  children,
  loading = false,
  danger = false,
  getPopupContainer,
  destroyPopupOnHide = false,
  autoAdjustOverflow = true,
  buttonsRender,
  ...rest
}, ref) => {
  // Memoize className computation
  const combinedClassName = useMemo(() => {
    const baseClass = 'ui-dropdown-button';
    const disabledClass = disabled ? 'ui-dropdown-button-disabled' : '';
    const loadingClass = loading ? 'ui-dropdown-button-loading' : '';
    const dangerClass = danger ? 'ui-dropdown-button-danger' : '';
    
    return [baseClass, disabledClass, loadingClass, dangerClass, className]
      .filter(Boolean)
      .join(' ');
  }, [disabled, loading, danger, className]);

  // Memoize trigger array
  const triggerArray = useMemo(() => 
    Array.isArray(trigger) ? trigger : [trigger], 
    [trigger]
  );

  // Handle button click with error boundary
  const handleClick = useCallback((e) => {
    if (onClick && !disabled && !loading) {
      try {
        onClick(e);
      } catch (error) {
        console.error('DropdownButton onClick error:', error);
      }
    }
  }, [onClick, disabled, loading]);

  // Handle open change with error boundary
  const handleOpenChange = useCallback((visible) => {
    if (onOpenChange && !disabled) {
      try {
        onOpenChange(visible);
      } catch (error) {
        console.error('DropdownButton onOpenChange error:', error);
      }
    }
  }, [onOpenChange, disabled]);

  // Memoize icon
  const dropdownIcon = useMemo(() => 
    icon || <DownOutlined />, 
    [icon]
  );

  return (
    <AntDropdown.Button
      ref={ref}
      menu={menu}
      trigger={triggerArray}
      placement={placement}
      open={open}
      onOpenChange={handleOpenChange}
      disabled={disabled}
      type={type}
      size={size}
      icon={dropdownIcon}
      onClick={handleClick}
      className={combinedClassName}
      loading={loading}
      danger={danger}
      getPopupContainer={getPopupContainer}
      destroyPopupOnHide={destroyPopupOnHide}
      autoAdjustOverflow={autoAdjustOverflow}
      buttonsRender={buttonsRender}
      {...rest}
    >
      {children}
    </AntDropdown.Button>
  );
});

DropdownButton.displayName = 'DropdownButton';

// Attach Button component
Dropdown.Button = DropdownButton;

// PropTypes
Dropdown.propTypes = {
  menu: PropTypes.object,
  trigger: PropTypes.oneOfType([
    PropTypes.oneOf(['click', 'hover', 'contextMenu']),
    PropTypes.arrayOf(PropTypes.oneOf(['click', 'hover', 'contextMenu']))
  ]),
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
  arrow: PropTypes.oneOfType([
    PropTypes.bool, 
    PropTypes.shape({
      pointAtCenter: PropTypes.bool
    })
  ]),
  overlayClassName: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
  getPopupContainer: PropTypes.func,
  destroyPopupOnHide: PropTypes.bool,
  autoAdjustOverflow: PropTypes.bool,
  mouseEnterDelay: PropTypes.number,
  mouseLeaveDelay: PropTypes.number,
};

DropdownButton.propTypes = {
  menu: PropTypes.object.isRequired,
  trigger: PropTypes.oneOfType([
    PropTypes.oneOf(['click', 'hover', 'contextMenu']),
    PropTypes.arrayOf(PropTypes.oneOf(['click', 'hover', 'contextMenu']))
  ]),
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
  children: PropTypes.node.isRequired,
  loading: PropTypes.bool,
  danger: PropTypes.bool,
  getPopupContainer: PropTypes.func,
  destroyPopupOnHide: PropTypes.bool,
  autoAdjustOverflow: PropTypes.bool,
  buttonsRender: PropTypes.func,
};

export default Dropdown;
