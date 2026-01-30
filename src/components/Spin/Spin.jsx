import { Spin as AntSpin } from 'antd';
import PropTypes from 'prop-types';
import './Spin.css';

const Spin = ({
  spinning,
  size,
  tip,
  delay,
  indicator,
  wrapperClassName,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-spin';
  const sizeClass = size ? `ui-spin-${size}` : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  const combinedWrapperClassName = [
    'ui-spin-wrapper',
    wrapperClassName
  ].filter(Boolean).join(' ');

  return (
    <AntSpin
      spinning={spinning}
      size={size}
      tip={tip}
      delay={delay}
      indicator={indicator}
      wrapperClassName={combinedWrapperClassName}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntSpin>
  );
};

Spin.propTypes = {
  spinning: PropTypes.bool,
  size: PropTypes.oneOf(['small', 'default', 'large']),
  tip: PropTypes.node,
  delay: PropTypes.number,
  indicator: PropTypes.node,
  wrapperClassName: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node
};

Spin.defaultProps = {
  spinning: true,
  size: 'default',
  className: '',
  wrapperClassName: ''
};

export default Spin;
