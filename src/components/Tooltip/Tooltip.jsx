import { Tooltip as AntTooltip } from 'antd';
import PropTypes from 'prop-types';
import './Tooltip.css';

const Tooltip = ({
  title,
  placement,
  trigger,
  open,
  onOpenChange,
  color,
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
  const baseClass = 'ui-tooltip';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  const combinedOverlayClassName = [
    'ui-tooltip-overlay',
    overlayClassName
  ].filter(Boolean).join(' ');

  return (
    <AntTooltip
      title={title}
      placement={placement}
      trigger={trigger}
      open={open}
      onOpenChange={onOpenChange}
      color={color}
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
    </AntTooltip>
  );
};

Tooltip.propTypes = {
  title: PropTypes.node,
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
  trigger: PropTypes.oneOfType([
    PropTypes.oneOf(['hover', 'focus', 'click', 'contextMenu']),
    PropTypes.arrayOf(PropTypes.oneOf(['hover', 'focus', 'click', 'contextMenu']))
  ]),
  open: PropTypes.bool,
  onOpenChange: PropTypes.func,
  color: PropTypes.string,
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

Tooltip.defaultProps = {
  placement: 'top',
  trigger: 'hover',
  arrow: true,
  mouseEnterDelay: 0.1,
  mouseLeaveDelay: 0.1,
  destroyTooltipOnHide: false,
  fresh: false,
  className: '',
  overlayClassName: ''
};

export default Tooltip;
