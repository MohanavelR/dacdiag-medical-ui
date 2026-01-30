import { DatePicker as AntDatePicker } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './DatePicker.css';

const DatePicker = forwardRef(({
  value,
  defaultValue,
  onChange,
  onOpenChange,
  onPanelChange,
  format,
  picker,
  placeholder,
  disabled,
  allowClear,
  showTime,
  showNow,
  showToday,
  disabledDate,
  size,
  status,
  bordered,
  placement,
  className,
  popupClassName,
  ...rest
}, ref) => {
  const baseClass = 'ui-datepicker';
  const sizeClass = size ? `ui-datepicker-${size}` : '';
  const statusClass = status ? `ui-datepicker-${status}` : '';
  const disabledClass = disabled ? 'ui-datepicker-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-datepicker-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntDatePicker
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onOpenChange={onOpenChange}
      onPanelChange={onPanelChange}
      format={format}
      picker={picker}
      placeholder={placeholder}
      disabled={disabled}
      allowClear={allowClear}
      showTime={showTime}
      showNow={showNow}
      showToday={showToday}
      disabledDate={disabledDate}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
});

DatePicker.displayName = 'DatePicker';

const RangePicker = forwardRef(({
  value,
  defaultValue,
  onChange,
  onOpenChange,
  onCalendarChange,
  format,
  picker,
  placeholder,
  disabled,
  allowClear,
  showTime,
  disabledDate,
  size,
  status,
  bordered,
  placement,
  separator,
  className,
  popupClassName,
  ...rest
}, ref) => {
  const baseClass = 'ui-rangepicker';
  const sizeClass = size ? `ui-rangepicker-${size}` : '';
  const statusClass = status ? `ui-rangepicker-${status}` : '';
  const disabledClass = disabled ? 'ui-rangepicker-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-rangepicker-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntDatePicker.RangePicker
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onOpenChange={onOpenChange}
      onCalendarChange={onCalendarChange}
      format={format}
      picker={picker}
      placeholder={placeholder}
      disabled={disabled}
      allowClear={allowClear}
      showTime={showTime}
      disabledDate={disabledDate}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      separator={separator}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
});

RangePicker.displayName = 'RangePicker';

DatePicker.RangePicker = RangePicker;
DatePicker.WeekPicker = AntDatePicker.WeekPicker;
DatePicker.MonthPicker = AntDatePicker.MonthPicker;
DatePicker.QuarterPicker = AntDatePicker.QuarterPicker;
DatePicker.YearPicker = AntDatePicker.YearPicker;

DatePicker.propTypes = {
  value: PropTypes.object,
  defaultValue: PropTypes.object,
  onChange: PropTypes.func,
  onOpenChange: PropTypes.func,
  onPanelChange: PropTypes.func,
  format: PropTypes.oneOfType([PropTypes.string, PropTypes.array, PropTypes.func]),
  picker: PropTypes.oneOf(['date', 'week', 'month', 'quarter', 'year']),
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  allowClear: PropTypes.bool,
  showTime: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  showNow: PropTypes.bool,
  showToday: PropTypes.bool,
  disabledDate: PropTypes.func,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

DatePicker.defaultProps = {
  picker: 'date',
  disabled: false,
  allowClear: true,
  showNow: true,
  showToday: true,
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  className: '',
  popupClassName: ''
};

RangePicker.propTypes = {
  value: PropTypes.array,
  defaultValue: PropTypes.array,
  onChange: PropTypes.func,
  onOpenChange: PropTypes.func,
  onCalendarChange: PropTypes.func,
  format: PropTypes.oneOfType([PropTypes.string, PropTypes.array, PropTypes.func]),
  picker: PropTypes.oneOf(['date', 'week', 'month', 'quarter', 'year']),
  placeholder: PropTypes.arrayOf(PropTypes.string),
  disabled: PropTypes.oneOfType([PropTypes.bool, PropTypes.array]),
  allowClear: PropTypes.bool,
  showTime: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  disabledDate: PropTypes.func,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  separator: PropTypes.node,
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

RangePicker.defaultProps = {
  picker: 'date',
  disabled: false,
  allowClear: true,
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  separator: '~',
  className: '',
  popupClassName: ''
};

export default DatePicker;
