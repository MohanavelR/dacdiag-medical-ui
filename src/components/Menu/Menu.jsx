import { Menu as AntMenu } from 'antd';
import PropTypes from 'prop-types';
import './Menu.css';

const Menu = ({
  items,
  mode,
  theme,
  selectedKeys,
  defaultSelectedKeys,
  openKeys,
  defaultOpenKeys,
  inlineCollapsed,
  inlineIndent,
  multiple,
  selectable,
  triggerSubMenuAction,
  onClick,
  onSelect,
  onDeselect,
  onOpenChange,
  className,
  ...rest
}) => {
  const baseClass = 'ui-menu';
  const modeClass = mode ? `ui-menu-${mode}` : '';
  const themeClass = theme ? `ui-menu-${theme}` : '';
  const collapsedClass = inlineCollapsed ? 'ui-menu-collapsed' : '';
  
  const combinedClassName = [
    baseClass,
    modeClass,
    themeClass,
    collapsedClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntMenu
      items={items}
      mode={mode}
      theme={theme}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      openKeys={openKeys}
      defaultOpenKeys={defaultOpenKeys}
      inlineCollapsed={inlineCollapsed}
      inlineIndent={inlineIndent}
      multiple={multiple}
      selectable={selectable}
      triggerSubMenuAction={triggerSubMenuAction}
      onClick={onClick}
      onSelect={onSelect}
      onDeselect={onDeselect}
      onOpenChange={onOpenChange}
      className={combinedClassName}
      {...rest}
    />
  );
};

Menu.Item = AntMenu.Item;
Menu.SubMenu = AntMenu.SubMenu;
Menu.ItemGroup = AntMenu.ItemGroup;
Menu.Divider = AntMenu.Divider;

Menu.propTypes = {
  items: PropTypes.array,
  mode: PropTypes.oneOf(['vertical', 'horizontal', 'inline']),
  theme: PropTypes.oneOf(['light', 'dark']),
  selectedKeys: PropTypes.arrayOf(PropTypes.string),
  defaultSelectedKeys: PropTypes.arrayOf(PropTypes.string),
  openKeys: PropTypes.arrayOf(PropTypes.string),
  defaultOpenKeys: PropTypes.arrayOf(PropTypes.string),
  inlineCollapsed: PropTypes.bool,
  inlineIndent: PropTypes.number,
  multiple: PropTypes.bool,
  selectable: PropTypes.bool,
  triggerSubMenuAction: PropTypes.oneOf(['hover', 'click']),
  onClick: PropTypes.func,
  onSelect: PropTypes.func,
  onDeselect: PropTypes.func,
  onOpenChange: PropTypes.func,
  className: PropTypes.string
};

Menu.defaultProps = {
  mode: 'vertical',
  theme: 'light',
  inlineCollapsed: false,
  inlineIndent: 24,
  multiple: false,
  selectable: true,
  triggerSubMenuAction: 'hover',
  className: ''
};

export default Menu;
