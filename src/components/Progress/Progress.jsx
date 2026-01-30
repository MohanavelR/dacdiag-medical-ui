import { Progress as AntProgress } from 'antd';
import PropTypes from 'prop-types';
import './Progress.css';

const Progress = ({
  type,
  percent,
  format,
  status,
  showInfo,
  strokeColor,
  strokeLinecap,
  strokeWidth,
  trailColor,
  width,
  size,
  steps,
  success,
  gapDegree,
  gapPosition,
  className,
  ...rest
}) => {
  const baseClass = 'ui-progress';
  const typeClass = type ? `ui-progress-${type}` : '';
  const statusClass = status ? `ui-progress-${status}` : '';
  
  const combinedClassName = [
    baseClass,
    typeClass,
    statusClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntProgress
      type={type}
      percent={percent}
      format={format}
      status={status}
      showInfo={showInfo}
      strokeColor={strokeColor}
      strokeLinecap={strokeLinecap}
      strokeWidth={strokeWidth}
      trailColor={trailColor}
      width={width}
      size={size}
      steps={steps}
      success={success}
      gapDegree={gapDegree}
      gapPosition={gapPosition}
      className={combinedClassName}
      {...rest}
    />
  );
};

Progress.propTypes = {
  type: PropTypes.oneOf(['line', 'circle', 'dashboard']),
  percent: PropTypes.number,
  format: PropTypes.func,
  status: PropTypes.oneOf(['success', 'exception', 'normal', 'active']),
  showInfo: PropTypes.bool,
  strokeColor: PropTypes.oneOfType([PropTypes.string, PropTypes.object]),
  strokeLinecap: PropTypes.oneOf(['round', 'butt', 'square']),
  strokeWidth: PropTypes.number,
  trailColor: PropTypes.string,
  width: PropTypes.number,
  size: PropTypes.oneOfType([PropTypes.oneOf(['default', 'small']), PropTypes.number, PropTypes.array]),
  steps: PropTypes.number,
  success: PropTypes.object,
  gapDegree: PropTypes.number,
  gapPosition: PropTypes.oneOf(['top', 'bottom', 'left', 'right']),
  className: PropTypes.string
};

Progress.defaultProps = {
  type: 'line',
  percent: 0,
  showInfo: true,
  strokeLinecap: 'round',
  size: 'default',
  className: ''
};

export default Progress;
