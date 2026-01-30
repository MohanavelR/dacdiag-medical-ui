import { Card as AntCard } from 'antd';
import { 
  EllipsisOutlined, 
  EyeOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  DownloadOutlined 
} from '@ant-design/icons';
import { forwardRef } from 'react';
import Dropdown from '../Dropdown/Dropdown.jsx';
import PropTypes from 'prop-types';
import './Card.css';

const Card = forwardRef(({
  title,
  extra,
  cover,
  actions,
  bordered,
  hoverable,
  loading,
  size,
  data,
  onView,
  onEdit,
  onDelete,
  onDownload,
  showActions,
  className,
  bodyStyle,
  headStyle,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-card';
  const hoverableClass = hoverable ? 'ui-card-hoverable' : '';
  const loadingClass = loading ? 'ui-card-loading' : '';
  
  const combinedClassName = [
    baseClass,
    hoverableClass,
    loadingClass,
    className
  ].filter(Boolean).join(' ');

  const buildMenuItems = () => {
    const items = [];
    
    if (onView) {
      items.push({
        key: 'view',
        icon: <EyeOutlined />,
        label: 'View',
        onClick: () => onView(data)
      });
    }
    
    if (onEdit) {
      items.push({
        key: 'edit',
        icon: <EditOutlined />,
        label: 'Edit',
        onClick: () => onEdit(data)
      });
    }
    
    if (onDownload) {
      items.push({
        key: 'download',
        icon: <DownloadOutlined />,
        label: 'Download',
        onClick: () => onDownload(data)
      });
    }
    
    if (onDelete) {
      items.push({
        key: 'delete',
        icon: <DeleteOutlined />,
        label: 'Delete',
        danger: true,
        onClick: () => onDelete(data)
      });
    }
    
    return items;
  };

  const menuItems = buildMenuItems();
  const actionDropdown = showActions && menuItems.length > 0 ? (
    <Dropdown
      menu={{ items: menuItems }}
      trigger={['click']}
      placement="bottomRight"
    >
      <EllipsisOutlined className="ui-card-action-icon" />
    </Dropdown>
  ) : null;

  const cardExtra = extra || actionDropdown;

  return (
    <AntCard
      ref={ref}
      title={title}
      extra={cardExtra}
      cover={cover}
      actions={actions}
      bordered={bordered}
      hoverable={hoverable}
      loading={loading}
      size={size}
      className={combinedClassName}
      styles={{
        body: bodyStyle,
        header: headStyle
      }}
      {...rest}
    >
      {children}
    </AntCard>
  );
});

Card.displayName = 'Card';

Card.Meta = AntCard.Meta;
Card.Grid = AntCard.Grid;

Card.propTypes = {
  title: PropTypes.node,
  extra: PropTypes.node,
  cover: PropTypes.node,
  actions: PropTypes.arrayOf(PropTypes.node),
  bordered: PropTypes.bool,
  hoverable: PropTypes.bool,
  loading: PropTypes.bool,
  size: PropTypes.oneOf(['default', 'small']),
  data: PropTypes.object,
  onView: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onDownload: PropTypes.func,
  showActions: PropTypes.bool,
  className: PropTypes.string,
  bodyStyle: PropTypes.object,
  headStyle: PropTypes.object,
  children: PropTypes.node
};

Card.defaultProps = {
  bordered: true,
  hoverable: false,
  loading: false,
  size: 'default',
  data: {},
  showActions: true,
  className: '',
  bodyStyle: {},
  headStyle: {}
};

export default Card;
