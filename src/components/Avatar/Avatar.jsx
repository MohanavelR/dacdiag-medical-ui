import { Avatar as AntAvatar } from 'antd';
import PropTypes from 'prop-types';
import './Avatar.css';

const Avatar = ({
  src,
  srcSet,
  alt,
  icon,
  size,
  shape,
  gap,
  draggable,
  crossOrigin,
  onError,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-avatar';
  const sizeClass = typeof size === 'string' ? `ui-avatar-${size}` : '';
  const shapeClass = shape ? `ui-avatar-${shape}` : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    shapeClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntAvatar
      src={src}
      srcSet={srcSet}
      alt={alt}
      icon={icon}
      size={size}
      shape={shape}
      gap={gap}
      draggable={draggable}
      crossOrigin={crossOrigin}
      onError={onError}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntAvatar>
  );
};

const AvatarGroup = ({
  maxCount,
  maxStyle,
  maxPopoverPlacement,
  maxPopoverTrigger,
  size,
  shape,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-avatar-group';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntAvatar.Group
      maxCount={maxCount}
      maxStyle={maxStyle}
      maxPopoverPlacement={maxPopoverPlacement}
      maxPopoverTrigger={maxPopoverTrigger}
      size={size}
      shape={shape}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntAvatar.Group>
  );
};

Avatar.Group = AvatarGroup;

Avatar.propTypes = {
  src: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  srcSet: PropTypes.string,
  alt: PropTypes.string,
  icon: PropTypes.node,
  size: PropTypes.oneOfType([
    PropTypes.oneOf(['large', 'small', 'default']),
    PropTypes.number,
    PropTypes.object
  ]),
  shape: PropTypes.oneOf(['circle', 'square']),
  gap: PropTypes.number,
  draggable: PropTypes.bool,
  crossOrigin: PropTypes.oneOf(['anonymous', 'use-credentials', '']),
  onError: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node
};

Avatar.defaultProps = {
  size: 'default',
  shape: 'circle',
  gap: 4,
  className: ''
};

AvatarGroup.propTypes = {
  maxCount: PropTypes.number,
  maxStyle: PropTypes.object,
  maxPopoverPlacement: PropTypes.oneOf(['top', 'bottom']),
  maxPopoverTrigger: PropTypes.oneOf(['hover', 'click']),
  size: PropTypes.oneOfType([
    PropTypes.oneOf(['large', 'small', 'default']),
    PropTypes.number,
    PropTypes.object
  ]),
  shape: PropTypes.oneOf(['circle', 'square']),
  className: PropTypes.string,
  children: PropTypes.node
};

AvatarGroup.defaultProps = {
  maxPopoverPlacement: 'top',
  maxPopoverTrigger: 'hover',
  size: 'default',
  shape: 'circle',
  className: ''
};

export default Avatar;
