import { Drawer as AntDrawer } from 'antd';
import { 
  EllipsisOutlined, 
  EyeOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  DownloadOutlined,
  SaveOutlined,
  CloseOutlined
} from '@ant-design/icons';
import { forwardRef } from 'react';
import Button from '../Button/Button.jsx';
import Dropdown from '../Dropdown/Dropdown.jsx';
import PropTypes from 'prop-types';
import './Drawer.css';

const Drawer = forwardRef(({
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
  data,
  onView,
  onEdit,
  onDelete,
  onDownload,
  onSave,
  showActions,
  showFooterActions,
  className,
  headerStyle,
  bodyStyle,
  footerStyle,
  contentWrapperStyle,
  maskStyle,
  children,
  ...rest
}, ref) => {
  const baseClass = 'ui-drawer';
  const placementClass = placement ? `ui-drawer-${placement}` : '';
  const sizeClass = size ? `ui-drawer-${size}` : '';
  
  const combinedClassName = [
    baseClass,
    placementClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ');

  // Build dropdown menu items for header actions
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
      <Button
        type="text"
        icon={<EllipsisOutlined />}
        className="ui-drawer-action-btn"
      />
    </Dropdown>
  ) : null;

  // Build footer with action buttons
  const buildFooter = () => {
    if (footer !== undefined) {
      return footer;
    }

    if (!showFooterActions) {
      return null;
    }

    return (
      <div className="ui-drawer-footer-actions">
        <Button onClick={onClose} icon={<CloseOutlined />}>
          Cancel
        </Button>
        {onSave && (
          <Button 
            type="primary" 
            onClick={() => onSave(data)}
            icon={<SaveOutlined />}
          >
            Save
          </Button>
        )}
      </div>
    );
  };

  const drawerExtra = extra || actionDropdown;
  const drawerFooter = buildFooter();

  return (
    <AntDrawer
      ref={ref}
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
      extra={drawerExtra}
      footer={drawerFooter}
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
});

Drawer.displayName = 'Drawer';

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
  data: PropTypes.object,
  onView: PropTypes.func,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onDownload: PropTypes.func,
  onSave: PropTypes.func,
  showActions: PropTypes.bool,
  showFooterActions: PropTypes.bool,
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
  data: {},
  showActions: true,
  showFooterActions: true,
  className: ''
};

export default Drawer;
