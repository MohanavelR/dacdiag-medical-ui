import { Breadcrumb as AntBreadcrumb } from 'antd';
import PropTypes from 'prop-types';
import { forwardRef } from 'react';
import './Breadcrumb.css';

const Breadcrumb = forwardRef(({
  items,
  separator,
  className,
  ...rest
}, ref) => {
  const baseClass = 'ui-breadcrumb';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntBreadcrumb
      ref={ref}
      items={items}
      separator={separator}
      className={combinedClassName}
      {...rest}
    />
  );
});

Breadcrumb.displayName = 'Breadcrumb';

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
