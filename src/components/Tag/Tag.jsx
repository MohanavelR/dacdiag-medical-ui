import { Tag as AntTag } from 'antd';
import PropTypes from 'prop-types';
import './Tag.css';

const Tag = ({
  children,
  color,
  closable,
  closeIcon,
  onClose,
  icon,
  bordered,
  className,
  ...rest
}) => {
  const baseClass = 'ui-tag';
  const colorClass = color ? `ui-tag-${color}` : '';
  const borderedClass = bordered === false ? 'ui-tag-borderless' : '';
  
  const combinedClassName = [
    baseClass,
    colorClass,
    borderedClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTag
      color={color}
      closable={closable}
      closeIcon={closeIcon}
      onClose={onClose}
      icon={icon}
      bordered={bordered}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntTag>
  );
};

const CheckableTag = ({
  children,
  checked,
  onChange,
  className,
  ...rest
}) => {
  const baseClass = 'ui-tag-checkable';
  const checkedClass = checked ? 'ui-tag-checkable-checked' : '';
  
  const combinedClassName = [
    baseClass,
    checkedClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTag.CheckableTag
      checked={checked}
      onChange={onChange}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntTag.CheckableTag>
  );
};

Tag.CheckableTag = CheckableTag;

Tag.propTypes = {
  children: PropTypes.node,
  color: PropTypes.string,
  closable: PropTypes.bool,
  closeIcon: PropTypes.node,
  onClose: PropTypes.func,
  icon: PropTypes.node,
  bordered: PropTypes.bool,
  className: PropTypes.string
};

Tag.defaultProps = {
  closable: false,
  bordered: true,
  className: ''
};

CheckableTag.propTypes = {
  children: PropTypes.node,
  checked: PropTypes.bool,
  onChange: PropTypes.func,
  className: PropTypes.string
};

CheckableTag.defaultProps = {
  checked: false,
  className: ''
};

export default Tag;
