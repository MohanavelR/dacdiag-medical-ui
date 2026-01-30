import { Select as AntSelect } from 'antd';
import PropTypes from 'prop-types';
import './Select.css';

const Select = ({
  value,
  defaultValue,
  onChange,
  onSelect,
  onDeselect,
  onSearch,
  onClear,
  onFocus,
  onBlur,
  options,
  placeholder,
  disabled,
  loading,
  allowClear,
  showSearch,
  mode,
  size,
  status,
  bordered,
  placement,
  maxTagCount,
  maxTagTextLength,
  filterOption,
  optionFilterProp,
  notFoundContent,
  dropdownRender,
  className,
  popupClassName,
  ...rest
}) => {
  const baseClass = 'ui-select';
  const sizeClass = size ? `ui-select-${size}` : '';
  const statusClass = status ? `ui-select-${status}` : '';
  const modeClass = mode ? `ui-select-${mode}` : '';
  const disabledClass = disabled ? 'ui-select-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    modeClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-select-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntSelect
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onSelect={onSelect}
      onDeselect={onDeselect}
      onSearch={onSearch}
      onClear={onClear}
      onFocus={onFocus}
      onBlur={onBlur}
      options={options}
      placeholder={placeholder}
      disabled={disabled}
      loading={loading}
      allowClear={allowClear}
      showSearch={showSearch}
      mode={mode}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      maxTagCount={maxTagCount}
      maxTagTextLength={maxTagTextLength}
      filterOption={filterOption}
      optionFilterProp={optionFilterProp}
      notFoundContent={notFoundContent}
      dropdownRender={dropdownRender}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
};

Select.Option = AntSelect.Option;
Select.OptGroup = AntSelect.OptGroup;

Select.propTypes = {
  value: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
    PropTypes.array
  ]),
  defaultValue: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
    PropTypes.array
  ]),
  onChange: PropTypes.func,
  onSelect: PropTypes.func,
  onDeselect: PropTypes.func,
  onSearch: PropTypes.func,
  onClear: PropTypes.func,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
  options: PropTypes.array,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  allowClear: PropTypes.bool,
  showSearch: PropTypes.bool,
  mode: PropTypes.oneOf(['multiple', 'tags']),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  maxTagCount: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf(['responsive'])]),
  maxTagTextLength: PropTypes.number,
  filterOption: PropTypes.oneOfType([PropTypes.bool, PropTypes.func]),
  optionFilterProp: PropTypes.string,
  notFoundContent: PropTypes.node,
  dropdownRender: PropTypes.func,
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

Select.defaultProps = {
  disabled: false,
  loading: false,
  allowClear: false,
  showSearch: false,
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  filterOption: true,
  optionFilterProp: 'label',
  className: '',
  popupClassName: ''
};

export default Select;
