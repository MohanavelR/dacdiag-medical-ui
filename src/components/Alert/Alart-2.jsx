import { Alert as AntAlert } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Alert.css';

const Alert = forwardRef(({
  message,
  description,
  type,
  showIcon,
  icon,
  closable,
  closeIcon,
  onClose,
  afterClose,
  banner,
  action,
  className,
  ...rest
}, ref) => {
  const baseClass = 'ui-alert';
  const typeClass = type ? `ui-alert-${type}` : '';
  const bannerClass = banner ? 'ui-alert-banner' : '';
  
  const combinedClassName = [
    baseClass,
    typeClass,
    bannerClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntAlert
      ref={ref}
      message={message}
      description={description}
      type={type}
      showIcon={showIcon}
      icon={icon}
      closable={closable}
      closeIcon={closeIcon}
      onClose={onClose}
      afterClose={afterClose}
      banner={banner}
      action={action}
      className={combinedClassName}
      {...rest}
    />
  );
});

Alert.displayName = 'Alert';

Alert.ErrorBoundary = AntAlert.ErrorBoundary;

Alert.propTypes = {
  message: PropTypes.node.isRequired,
  description: PropTypes.node,
  type: PropTypes.oneOf(['success', 'info', 'warning', 'error']),
  showIcon: PropTypes.bool,
  icon: PropTypes.node,
  closable: PropTypes.bool,
  closeIcon: PropTypes.node,
  onClose: PropTypes.func,
  afterClose: PropTypes.func,
  banner: PropTypes.bool,
  action: PropTypes.node,
  className: PropTypes.string
};

Alert.defaultProps = {
  type: 'info',
  showIcon: false,
  closable: false,
  banner: false,
  className: ''
};

export default Alert;
