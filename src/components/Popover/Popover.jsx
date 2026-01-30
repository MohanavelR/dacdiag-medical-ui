import { Popover as AntPopover } from 'antd';
import PropTypes from 'prop-types';
import './Popover.css';

const Popover = ({
  title,
  content,
  open,
  onOpenChange,
  trigger,
  placement,
  arrow,
  overlayClassName,
  overlayStyle,
  overlayInnerStyle,
  mouseEnterDelay,
  mouseLeaveDelay,
  destroyTooltipOnHide,
  fresh,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-popover';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  const combinedOverlayClassName = [
    'ui-popover-overlay',
    overlayClassName
  ].filter(Boolean).join(' ');

  return (
    <AntPopover
      title={title}
      content={content}
      open={open}
      onOpenChange={onOpenChange}
      trigger={trigger}
      placement={placement}
      arrow={arrow}
      overlayClassName={combinedOverlayClassName}
      overlayStyle={overlayStyle}
      overlayInnerStyle={overlayInnerStyle}
      mouseEnterDelay={mouseEnterDelay}
      mouseLeaveDelay={mouseLeaveDelay}
      destroyTooltipOnHide={destroyTooltipOnHide}
      fresh={fresh}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntPopover>
  );
};

Popover.propTypes = {
  title: PropTypes.node,
  content: PropTypes.node,
  open: PropTypes.bool,
  onOpenChange: PropTypes.func,
  trigger: PropTypes.oneOfType([
    PropTypes.oneOf(['hover', 'focus', 'click', 'contextMenu']),
    PropTypes.arrayOf(PropTypes.oneOf(['hover', 'focus', 'click', 'contextMenu']))
  ]),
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
  arrow: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  overlayClassName: PropTypes.string,
  overlayStyle: PropTypes.object,
  overlayInnerStyle: PropTypes.object,
  mouseEnterDelay: PropTypes.number,
  mouseLeaveDelay: PropTypes.number,
  destroyTooltipOnHide: PropTypes.bool,
  fresh: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

Popover.defaultProps = {
  trigger: 'hover',
  placement: 'top',
  arrow: true,
  mouseEnterDelay: 0.1,
  mouseLeaveDelay: 0.1,
  destroyTooltipOnHide: false,
  fresh: false,
  overlayClassName: '',
  className: ''
};

export default Popover;
