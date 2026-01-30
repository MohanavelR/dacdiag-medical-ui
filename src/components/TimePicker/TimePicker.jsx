import { TimePicker as AntTimePicker } from 'antd';
import PropTypes from 'prop-types';
import './TimePicker.css';

const TimePicker = ({
  value,
  defaultValue,
  onChange,
  onOpenChange,
  format,
  use12Hours,
  hourStep,
  minuteStep,
  secondStep,
  showNow,
  placeholder,
  disabled,
  allowClear,
  size,
  status,
  bordered,
  placement,
  className,
  popupClassName,
  ...rest
}) => {
  const baseClass = 'ui-timepicker';
  const sizeClass = size ? `ui-timepicker-${size}` : '';
  const statusClass = status ? `ui-timepicker-${status}` : '';
  const disabledClass = disabled ? 'ui-timepicker-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-timepicker-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntTimePicker
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onOpenChange={onOpenChange}
      format={format}
      use12Hours={use12Hours}
      hourStep={hourStep}
      minuteStep={minuteStep}
      secondStep={secondStep}
      showNow={showNow}
      placeholder={placeholder}
      disabled={disabled}
      allowClear={allowClear}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
};

const TimeRangePicker = ({
  value,
  defaultValue,
  onChange,
  onOpenChange,
  format,
  use12Hours,
  placeholder,
  disabled,
  allowClear,
  size,
  status,
  bordered,
  order,
  className,
  popupClassName,
  ...rest
}) => {
  const baseClass = 'ui-timerangepicker';
  const sizeClass = size ? `ui-timerangepicker-${size}` : '';
  const disabledClass = disabled ? 'ui-timerangepicker-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTimePicker.RangePicker
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onOpenChange={onOpenChange}
      format={format}
      use12Hours={use12Hours}
      placeholder={placeholder}
      disabled={disabled}
      allowClear={allowClear}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      order={order}
      className={combinedClassName}
      popupClassName={popupClassName}
      {...rest}
    />
  );
};

TimePicker.RangePicker = TimeRangePicker;

TimePicker.propTypes = {
  value: PropTypes.object,
  defaultValue: PropTypes.object,
  onChange: PropTypes.func,
  onOpenChange: PropTypes.func,
  format: PropTypes.string,
  use12Hours: PropTypes.bool,
  hourStep: PropTypes.number,
  minuteStep: PropTypes.number,
  secondStep: PropTypes.number,
  showNow: PropTypes.bool,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  allowClear: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

TimePicker.defaultProps = {
  format: 'HH:mm:ss',
  use12Hours: false,
  hourStep: 1,
  minuteStep: 1,
  secondStep: 1,
  showNow: true,
  disabled: false,
  allowClear: true,
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  className: '',
  popupClassName: ''
};

TimeRangePicker.propTypes = {
  value: PropTypes.array,
  defaultValue: PropTypes.array,
  onChange: PropTypes.func,
  onOpenChange: PropTypes.func,
  format: PropTypes.string,
  use12Hours: PropTypes.bool,
  placeholder: PropTypes.arrayOf(PropTypes.string),
  disabled: PropTypes.oneOfType([PropTypes.bool, PropTypes.array]),
  allowClear: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  order: PropTypes.bool,
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

TimeRangePicker.defaultProps = {
  format: 'HH:mm:ss',
  use12Hours: false,
  disabled: false,
  allowClear: true,
  size: 'middle',
  bordered: true,
  order: true,
  className: '',
  popupClassName: ''
};

export default TimePicker;
