import { Table as AntTable, Popconfirm } from 'antd';
import { 
  EyeOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  DownloadOutlined,
  MoreOutlined
} from '@ant-design/icons';
import Dropdown from '../Dropdown/Dropdown.jsx';
import PropTypes from 'prop-types';
import './Table.css';

const Table = ({
  columns,
  dataSource,
  rowKey,
  loading,
  pagination,
  bordered,
  size,
  scroll,
  rowSelection,
  expandable,
  onView,
  onEdit,
  onDelete,
  onDownload,
  showActions,
  actionsColumnTitle,
  actionsColumnWidth,
  deleteConfirm,
  deleteConfirmTitle,
  onChange,
  className,
  ...rest
}) => {
  const baseClass = 'ui-table';
  const borderedClass = bordered ? 'ui-table-bordered' : '';
  
  const combinedClassName = [
    baseClass,
    borderedClass,
    className
  ].filter(Boolean).join(' ');

  const buildActionItems = (record) => {
    const items = [];
    
    if (onView) {
      items.push({
        key: 'view',
        icon: <EyeOutlined />,
        label: 'View',
        onClick: () => onView(record)
      });
    }
    
    if (onEdit) {
      items.push({
        key: 'edit',
        icon: <EditOutlined />,
        label: 'Edit',
        onClick: () => onEdit(record)
      });
    }
    
    if (onDownload) {
      items.push({
        key: 'download',
        icon: <DownloadOutlined />,
        label: 'Download',
        onClick: () => onDownload(record)
      });
    }
    
    if (onDelete) {
      items.push({
        key: 'delete',
        icon: <DeleteOutlined />,
        label: 'Delete',
        danger: true,
        onClick: () => {
          if (!deleteConfirm) {
            onDelete(record);
          }
        }
      });
    }
    
    return items;
  };

  const actionsColumn = {
    title: actionsColumnTitle,
    key: 'actions',
    width: actionsColumnWidth,
    fixed: 'right',
    render: (_, record) => {
      const items = buildActionItems(record);
      
      if (items.length === 0) return null;

      const handleDelete = () => {
        if (onDelete) {
          onDelete(record);
        }
      };

      if (deleteConfirm && onDelete) {
        const filteredItems = items.filter(item => item.key !== 'delete');
        
        return (
          <div className="ui-table-actions">
            <Dropdown
              menu={{ items: filteredItems }}
              trigger={['click']}
              placement="bottomRight"
            >
              <MoreOutlined className="ui-table-action-icon" />
            </Dropdown>
            <Popconfirm
              title={deleteConfirmTitle}
              onConfirm={handleDelete}
              okText="Yes"
              cancelText="No"
            >
              <DeleteOutlined className="ui-table-delete-icon" />
            </Popconfirm>
          </div>
        );
      }

      return (
        <Dropdown
          menu={{ items }}
          trigger={['click']}
          placement="bottomRight"
        >
          <MoreOutlined className="ui-table-action-icon" />
        </Dropdown>
      );
    }
  };

  const finalColumns = showActions && (onView || onEdit || onDelete || onDownload)
    ? [...columns, actionsColumn]
    : columns;

  return (
    <AntTable
      columns={finalColumns}
      dataSource={dataSource}
      rowKey={rowKey}
      loading={loading}
      pagination={pagination}
      bordered={bordered}
      size={size}
      scroll={scroll}
      rowSelection={rowSelection}
      expandable={expandable}
      onChange={onChange}
      className={combinedClassName}
      {...rest}
    />
  );
};

Table.propTypes = {
  columns: PropTypes.array.isRequired,
  dataSource: PropTypes.array,
  rowKey: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  loading: PropTypes.bool,
  pagination: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  bordered: PropTypes.bool,
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  scroll: PropTypes.object,
  rowSelection: PropTypes.object,
  expandable: PropTypes.object,
  onView: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onDownload: PropTypes.func,
  showActions: PropTypes.bool,
  actionsColumnTitle: PropTypes.string,
  actionsColumnWidth: PropTypes.number,
  deleteConfirm: PropTypes.bool,
  deleteConfirmTitle: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string
};

Table.defaultProps = {
  dataSource: [],
  rowKey: 'id',
  loading: false,
  pagination: true,
  bordered: false,
  size: 'middle',
  showActions: true,
  actionsColumnTitle: 'Actions',
  actionsColumnWidth: 100,
  deleteConfirm: false,
  deleteConfirmTitle: 'Are you sure you want to delete this item?',
  className: ''
};

export default Table;
