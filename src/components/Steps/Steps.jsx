import { Steps as AntSteps } from 'antd';
import PropTypes from 'prop-types';
import './Steps.css';

const Steps = ({
  items,
  current,
  direction,
  initial,
  labelPlacement,
  percent,
  progressDot,
  responsive,
  size,
  status,
  type,
  onChange,
  className,
  ...rest
}) => {
  const baseClass = 'ui-steps';
  const directionClass = direction ? `ui-steps-${direction}` : '';
  const sizeClass = size ? `ui-steps-${size}` : '';
  const typeClass = type ? `ui-steps-${type}` : '';
  
  const combinedClassName = [
    baseClass,
    directionClass,
    sizeClass,
    typeClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntSteps
      items={items}
      current={current}
      direction={direction}
      initial={initial}
      labelPlacement={labelPlacement}
      percent={percent}
      progressDot={progressDot}
      responsive={responsive}
      size={size}
      status={status}
      type={type}
      onChange={onChange}
      className={combinedClassName}
      {...rest}
    />
  );
};

Steps.Step = AntSteps.Step;

Steps.propTypes = {
  items: PropTypes.array,
  current: PropTypes.number,
  direction: PropTypes.oneOf(['horizontal', 'vertical']),
  initial: PropTypes.number,
  labelPlacement: PropTypes.oneOf(['horizontal', 'vertical']),
  percent: PropTypes.number,
  progressDot: PropTypes.oneOfType([PropTypes.bool, PropTypes.func]),
  responsive: PropTypes.bool,
  size: PropTypes.oneOf(['default', 'small']),
  status: PropTypes.oneOf(['wait', 'process', 'finish', 'error']),
  type: PropTypes.oneOf(['default', 'navigation', 'inline']),
  onChange: PropTypes.func,
  className: PropTypes.string
};

Steps.defaultProps = {
  current: 0,
  direction: 'horizontal',
  initial: 0,
  labelPlacement: 'horizontal',
  responsive: true,
  size: 'default',
  type: 'default',
  className: ''
};

export default Steps;
