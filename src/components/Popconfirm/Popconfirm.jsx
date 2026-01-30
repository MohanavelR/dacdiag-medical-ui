import { Popconfirm as AntPopconfirm } from 'antd';
import PropTypes from 'prop-types';
import './Popconfirm.css';

const Popconfirm = ({
  title,
  description,
  open,
  onConfirm,
  onCancel,
  onOpenChange,
  okText,
  cancelText,
  okType,
  okButtonProps,
  cancelButtonProps,
  showCancel,
  icon,
  disabled,
  placement,
  overlayClassName,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-popconfirm';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  const combinedOverlayClassName = [
    'ui-popconfirm-overlay',
    overlayClassName
  ].filter(Boolean).join(' ');

  return (
    <AntPopconfirm
      title={title}
      description={description}
      open={open}
      onConfirm={onConfirm}
      onCancel={onCancel}
      onOpenChange={onOpenChange}
      okText={okText}
      cancelText={cancelText}
      okType={okType}
      okButtonProps={okButtonProps}
      cancelButtonProps={cancelButtonProps}
      showCancel={showCancel}
      icon={icon}
      disabled={disabled}
      placement={placement}
      overlayClassName={combinedOverlayClassName}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntPopconfirm>
  );
};

Popconfirm.propTypes = {
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  open: PropTypes.bool,
  onConfirm: PropTypes.func,
  onCancel: PropTypes.func,
  onOpenChange: PropTypes.func,
  okText: PropTypes.node,
  cancelText: PropTypes.node,
  okType: PropTypes.oneOf(['primary', 'ghost', 'dashed', 'link', 'text', 'default']),
  okButtonProps: PropTypes.object,
  cancelButtonProps: PropTypes.object,
  showCancel: PropTypes.bool,
  icon: PropTypes.node,
  disabled: PropTypes.bool,
  placement: PropTypes.oneOf([
    'top',
    'left',
    'right',
    'bottom',
    'topLeft',
    'topRight',
    'bottomLeft',
    'bottomRight',
    'leftTop',
    'leftBottom',
    'rightTop',
    'rightBottom'
  ]),
  overlayClassName: PropTypes.string,
  className: PropTypes.string,
  children: PropTypes.node
};

Popconfirm.defaultProps = {
  okText: 'OK',
  cancelText: 'Cancel',
  okType: 'primary',
  showCancel: true,
  disabled: false,
  placement: 'top',
  overlayClassName: '',
  className: ''
};

export default Popconfirm;
