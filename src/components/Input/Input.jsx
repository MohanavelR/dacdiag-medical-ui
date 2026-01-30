import { Input as AntInput } from 'antd';
import PropTypes from 'prop-types';
import './Input.css';

const Input = ({
  value,
  defaultValue,
  onChange,
  onPressEnter,
  onBlur,
  onFocus,
  placeholder,
  disabled,
  readOnly,
  maxLength,
  showCount,
  allowClear,
  prefix,
  suffix,
  addonBefore,
  addonAfter,
  size,
  status,
  bordered,
  className,
  ...rest
}) => {
  const baseClass = 'ui-input';
  const sizeClass = size ? `ui-input-${size}` : '';
  const statusClass = status ? `ui-input-${status}` : '';
  const disabledClass = disabled ? 'ui-input-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntInput
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onPressEnter={onPressEnter}
      onBlur={onBlur}
      onFocus={onFocus}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      maxLength={maxLength}
      showCount={showCount}
      allowClear={allowClear}
      prefix={prefix}
      suffix={suffix}
      addonBefore={addonBefore}
      addonAfter={addonAfter}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      className={combinedClassName}
      {...rest}
    />
  );
};

const TextArea = ({
  value,
  defaultValue,
  onChange,
  onPressEnter,
  placeholder,
  disabled,
  readOnly,
  maxLength,
  showCount,
  allowClear,
  autoSize,
  rows,
  size,
  status,
  className,
  ...rest
}) => {
  const baseClass = 'ui-textarea';
  const disabledClass = disabled ? 'ui-textarea-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntInput.TextArea
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onPressEnter={onPressEnter}
      placeholder={placeholder}
      disabled={disabled}
      readOnly={readOnly}
      maxLength={maxLength}
      showCount={showCount}
      allowClear={allowClear}
      autoSize={autoSize}
      rows={rows}
      size={size}
      status={status}
      className={combinedClassName}
      {...rest}
    />
  );
};

const Password = ({
  value,
  defaultValue,
  onChange,
  onPressEnter,
  placeholder,
  disabled,
  maxLength,
  size,
  status,
  visibilityToggle,
  className,
  ...rest
}) => {
  const baseClass = 'ui-input-password';
  const disabledClass = disabled ? 'ui-input-password-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntInput.Password
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onPressEnter={onPressEnter}
      placeholder={placeholder}
      disabled={disabled}
      maxLength={maxLength}
      size={size}
      status={status}
      visibilityToggle={visibilityToggle}
      className={combinedClassName}
      {...rest}
    />
  );
};

const Search = ({
  value,
  defaultValue,
  onChange,
  onSearch,
  placeholder,
  disabled,
  loading,
  enterButton,
  allowClear,
  size,
  className,
  ...rest
}) => {
  const baseClass = 'ui-input-search';
  const disabledClass = disabled ? 'ui-input-search-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntInput.Search
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onSearch={onSearch}
      placeholder={placeholder}
      disabled={disabled}
      loading={loading}
      enterButton={enterButton}
      allowClear={allowClear}
      size={size}
      className={combinedClassName}
      {...rest}
    />
  );
};

Input.TextArea = TextArea;
Input.Password = Password;
Input.Search = Search;
Input.Group = AntInput.Group;

Input.propTypes = {
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  onPressEnter: PropTypes.func,
  onBlur: PropTypes.func,
  onFocus: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  maxLength: PropTypes.number,
  showCount: PropTypes.bool,
  allowClear: PropTypes.bool,
  prefix: PropTypes.node,
  suffix: PropTypes.node,
  addonBefore: PropTypes.node,
  addonAfter: PropTypes.node,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  className: PropTypes.string
};

Input.defaultProps = {
  disabled: false,
  readOnly: false,
  showCount: false,
  allowClear: false,
  size: 'middle',
  bordered: true,
  className: ''
};

TextArea.propTypes = {
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  onPressEnter: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  readOnly: PropTypes.bool,
  maxLength: PropTypes.number,
  showCount: PropTypes.bool,
  allowClear: PropTypes.bool,
  autoSize: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  rows: PropTypes.number,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  className: PropTypes.string
};

TextArea.defaultProps = {
  disabled: false,
  readOnly: false,
  showCount: false,
  allowClear: false,
  rows: 4,
  size: 'middle',
  className: ''
};

Password.propTypes = {
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  onPressEnter: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  maxLength: PropTypes.number,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  visibilityToggle: PropTypes.bool,
  className: PropTypes.string
};

Password.defaultProps = {
  disabled: false,
  size: 'middle',
  visibilityToggle: true,
  className: ''
};

Search.propTypes = {
  value: PropTypes.string,
  defaultValue: PropTypes.string,
  onChange: PropTypes.func,
  onSearch: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  enterButton: PropTypes.oneOfType([PropTypes.bool, PropTypes.node]),
  allowClear: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  className: PropTypes.string
};

Search.defaultProps = {
  disabled: false,
  loading: false,
  enterButton: false,
  allowClear: false,
  size: 'middle',
  className: ''
};

export default Input;
