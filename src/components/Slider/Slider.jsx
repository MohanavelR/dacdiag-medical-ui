import { Slider as AntSlider } from 'antd';
import PropTypes from 'prop-types';
import './Slider.css';

const Slider = ({
  value,
  defaultValue,
  min,
  max,
  step,
  marks,
  dots,
  included,
  range,
  vertical,
  reverse,
  disabled,
  tooltip,
  tipFormatter,
  onChange,
  onAfterChange,
  className,
  ...rest
}) => {
  const baseClass = 'ui-slider';
  const verticalClass = vertical ? 'ui-slider-vertical' : '';
  const disabledClass = disabled ? 'ui-slider-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    verticalClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntSlider
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      step={step}
      marks={marks}
      dots={dots}
      included={included}
      range={range}
      vertical={vertical}
      reverse={reverse}
      disabled={disabled}
      tooltip={tooltip}
      onChange={onChange}
      onChangeComplete={onAfterChange}
      className={combinedClassName}
      {...rest}
    />
  );
};

Slider.propTypes = {
  value: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
  defaultValue: PropTypes.oneOfType([PropTypes.number, PropTypes.array]),
  min: PropTypes.number,
  max: PropTypes.number,
  step: PropTypes.number,
  marks: PropTypes.object,
  dots: PropTypes.bool,
  included: PropTypes.bool,
  range: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  vertical: PropTypes.bool,
  reverse: PropTypes.bool,
  disabled: PropTypes.bool,
  tooltip: PropTypes.object,
  tipFormatter: PropTypes.func,
  onChange: PropTypes.func,
  onAfterChange: PropTypes.func,
  className: PropTypes.string
};

Slider.defaultProps = {
  min: 0,
  max: 100,
  step: 1,
  dots: false,
  included: true,
  range: false,
  vertical: false,
  reverse: false,
  disabled: false,
  className: ''
};

export default Slider;
