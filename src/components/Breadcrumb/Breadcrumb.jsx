import { Breadcrumb as AntBreadcrumb } from 'antd';
import PropTypes from 'prop-types';
import './Breadcrumb.css';

const Breadcrumb = ({
  items,
  separator,
  className,
  ...rest
}) => {
  const baseClass = 'ui-breadcrumb';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntBreadcrumb
      items={items}
      separator={separator}
      className={combinedClassName}
      {...rest}
    />
  );
};

Breadcrumb.Item = AntBreadcrumb.Item;
Breadcrumb.Separator = AntBreadcrumb.Separator;

Breadcrumb.propTypes = {
  items: PropTypes.array,
  separator: PropTypes.node,
  className: PropTypes.string
};

Breadcrumb.defaultProps = {
  separator: '/',
  className: ''
};

export default Breadcrumb;
