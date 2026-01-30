import { Drawer as AntDrawer } from 'antd';
import Button from '../Button/Button.jsx';
import PropTypes from 'prop-types';
import './Drawer.css';

const Drawer = ({
  open,
  title,
  placement,
  width,
  height,
  closable,
  maskClosable,
  mask,
  keyboard,
  onClose,
  destroyOnClose,
  getContainer,
  extra,
  footer,
  push,
  size,
  className,
  headerStyle,
  bodyStyle,
  footerStyle,
  contentWrapperStyle,
  maskStyle,
  children,
  ...rest
}) => {
  const baseClass = 'ui-drawer';
  const placementClass = placement ? `ui-drawer-${placement}` : '';
  const sizeClass = size ? `ui-drawer-${size}` : '';
  
  const combinedClassName = [
    baseClass,
    placementClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntDrawer
      open={open}
      title={title}
      placement={placement}
      width={width}
      height={height}
      closable={closable}
      maskClosable={maskClosable}
      mask={mask}
      keyboard={keyboard}
      onClose={onClose}
      destroyOnClose={destroyOnClose}
      getContainer={getContainer}
      extra={extra}
      footer={footer}
      push={push}
      size={size}
      className={combinedClassName}
      styles={{
        header: headerStyle,
        body: bodyStyle,
        footer: footerStyle,
        wrapper: contentWrapperStyle,
        mask: maskStyle
      }}
      {...rest}
    >
      {children}
    </AntDrawer>
  );
};

Drawer.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.node,
  placement: PropTypes.oneOf(['top', 'right', 'bottom', 'left']),
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  height: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  closable: PropTypes.bool,
  maskClosable: PropTypes.bool,
  mask: PropTypes.bool,
  keyboard: PropTypes.bool,
  onClose: PropTypes.func,
  destroyOnClose: PropTypes.bool,
  getContainer: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.func,
    PropTypes.node,
    PropTypes.bool
  ]),
  extra: PropTypes.node,
  footer: PropTypes.node,
  push: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  size: PropTypes.oneOf(['default', 'large']),
  className: PropTypes.string,
  headerStyle: PropTypes.object,
  bodyStyle: PropTypes.object,
  footerStyle: PropTypes.object,
  contentWrapperStyle: PropTypes.object,
  maskStyle: PropTypes.object,
  children: PropTypes.node
};

Drawer.defaultProps = {
  open: false,
  placement: 'right',
  width: 378,
  height: 378,
  closable: true,
  maskClosable: true,
  mask: true,
  keyboard: true,
  destroyOnClose: false,
  push: true,
  size: 'default',
  className: ''
};

export default Drawer;
