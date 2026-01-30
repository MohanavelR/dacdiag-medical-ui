import { Badge as AntBadge } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Badge.css';

const Badge = forwardRef(({
  count,
  showZero,
  overflowCount,
  dot,
  status,
  text,
  color,
  size,
  offset,
  title,
  className,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-badge';
  const statusClass = status ? `ui-badge-${status}` : '';
  const sizeClass = size ? `ui-badge-${size}` : '';
  
  const combinedClassName = [
    baseClass,
    statusClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntBadge
      ref={ref}
      count={count}
      showZero={showZero}
      overflowCount={overflowCount}
      dot={dot}
      status={status}
      text={text}
      color={color}
      size={size}
      offset={offset}
      title={title}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntBadge>
  );
});

Badge.displayName = 'Badge';

Badge.Ribbon = AntBadge.Ribbon;

Badge.propTypes = {
  count: PropTypes.oneOfType([PropTypes.number, PropTypes.node]),
  showZero: PropTypes.bool,
  overflowCount: PropTypes.number,
  dot: PropTypes.bool,
  status: PropTypes.oneOf(['success', 'processing', 'default', 'error', 'warning']),
  text: PropTypes.node,
  color: PropTypes.string,
  size: PropTypes.oneOf(['default', 'small']),
  offset: PropTypes.arrayOf(PropTypes.number),
  title: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node
};

Badge.defaultProps = {
  showZero: false,
  overflowCount: 99,
  dot: false,
  size: 'default',
  className: ''
};

export default Badge;
