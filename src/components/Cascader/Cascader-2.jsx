import { Cascader as AntCascader } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Cascader.css';

const Cascader = forwardRef(({
  value,
  defaultValue,
  options,
  onChange,
  onSearch,
  displayRender,
  placeholder,
  disabled,
  loading,
  allowClear,
  showSearch,
  changeOnSelect,
  expandTrigger,
  size,
  status,
  bordered,
  placement,
  maxTagCount,
  multiple,
  notFoundContent,
  className,
  popupClassName,
  ...rest
}, ref) => {
  const baseClass = 'ui-cascader';
  const sizeClass = size ? `ui-cascader-${size}` : '';
  const statusClass = status ? `ui-cascader-${status}` : '';
  const disabledClass = disabled ? 'ui-cascader-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-cascader-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntCascader
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      options={options}
      onChange={onChange}
      onSearch={onSearch}
      displayRender={displayRender}
      placeholder={placeholder}
      disabled={disabled}
      loading={loading}
      allowClear={allowClear}
      showSearch={showSearch}
      changeOnSelect={changeOnSelect}
      expandTrigger={expandTrigger}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      maxTagCount={maxTagCount}
      multiple={multiple}
      notFoundContent={notFoundContent}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
});

Cascader.displayName = 'Cascader';

Cascader.SHOW_PARENT = AntCascader.SHOW_PARENT;
Cascader.SHOW_CHILD = AntCascader.SHOW_CHILD;

Cascader.propTypes = {
  value: PropTypes.array,
  defaultValue: PropTypes.array,
  options: PropTypes.array,
  onChange: PropTypes.func,
  onSearch: PropTypes.func,
  displayRender: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  allowClear: PropTypes.bool,
  showSearch: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  changeOnSelect: PropTypes.bool,
  expandTrigger: PropTypes.oneOf(['click', 'hover']),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  maxTagCount: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf(['responsive'])]),
  multiple: PropTypes.bool,
  notFoundContent: PropTypes.node,
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

Cascader.defaultProps = {
  disabled: false,
  loading: false,
  allowClear: true,
  showSearch: false,
  changeOnSelect: false,
  expandTrigger: 'click',
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  multiple: false,
  className: '',
  popupClassName: ''
};

export default Cascader;
