import { Pagination as AntPagination } from 'antd';
import PropTypes from 'prop-types';
import './Pagination.css';

const Pagination = ({
  current,
  defaultCurrent,
  total,
  pageSize,
  defaultPageSize,
  pageSizeOptions,
  onChange,
  onShowSizeChange,
  showSizeChanger,
  showQuickJumper,
  showTotal,
  showLessItems,
  simple,
  size,
  disabled,
  hideOnSinglePage,
  responsive,
  className,
  ...rest
}) => {
  const baseClass = 'ui-pagination';
  const sizeClass = size ? `ui-pagination-${size}` : '';
  const simpleClass = simple ? 'ui-pagination-simple' : '';
  const disabledClass = disabled ? 'ui-pagination-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    simpleClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntPagination
      current={current}
      defaultCurrent={defaultCurrent}
      total={total}
      pageSize={pageSize}
      defaultPageSize={defaultPageSize}
      pageSizeOptions={pageSizeOptions}
      onChange={onChange}
      onShowSizeChange={onShowSizeChange}
      showSizeChanger={showSizeChanger}
      showQuickJumper={showQuickJumper}
      showTotal={showTotal}
      showLessItems={showLessItems}
      simple={simple}
      size={size}
      disabled={disabled}
      hideOnSinglePage={hideOnSinglePage}
      responsive={responsive}
      className={combinedClassName}
      {...rest}
    />
  );
};

Pagination.propTypes = {
  current: PropTypes.number,
  defaultCurrent: PropTypes.number,
  total: PropTypes.number.isRequired,
  pageSize: PropTypes.number,
  defaultPageSize: PropTypes.number,
  pageSizeOptions: PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.number, PropTypes.string])),
  onChange: PropTypes.func,
  onShowSizeChange: PropTypes.func,
  showSizeChanger: PropTypes.bool,
  showQuickJumper: PropTypes.bool,
  showTotal: PropTypes.func,
  showLessItems: PropTypes.bool,
  simple: PropTypes.bool,
  size: PropTypes.oneOf(['default', 'small']),
  disabled: PropTypes.bool,
  hideOnSinglePage: PropTypes.bool,
  responsive: PropTypes.bool,
  className: PropTypes.string
};

Pagination.defaultProps = {
  defaultCurrent: 1,
  defaultPageSize: 10,
  pageSizeOptions: [10, 20, 50, 100],
  showSizeChanger: false,
  showQuickJumper: false,
  showLessItems: false,
  simple: false,
  size: 'default',
  disabled: false,
  hideOnSinglePage: false,
  responsive: false,
  className: ''
};

export default Pagination;
