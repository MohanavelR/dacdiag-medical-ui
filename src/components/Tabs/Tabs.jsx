import { Tabs as AntTabs } from 'antd';
import PropTypes from 'prop-types';
import './Tabs.css';

const Tabs = ({
  activeKey,
  defaultActiveKey,
  items,
  type,
  size,
  tabPosition,
  centered,
  animated,
  tabBarGutter,
  tabBarStyle,
  tabBarExtraContent,
  destroyInactiveTabPane,
  onChange,
  onTabClick,
  onEdit,
  className,
  ...rest
}) => {
  const baseClass = 'ui-tabs';
  const typeClass = type ? `ui-tabs-${type}` : '';
  const sizeClass = size ? `ui-tabs-${size}` : '';
  const positionClass = tabPosition ? `ui-tabs-${tabPosition}` : '';
  
  const combinedClassName = [
    baseClass,
    typeClass,
    sizeClass,
    positionClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTabs
      activeKey={activeKey}
      defaultActiveKey={defaultActiveKey}
      items={items}
      type={type}
      size={size}
      tabPosition={tabPosition}
      centered={centered}
      animated={animated}
      tabBarGutter={tabBarGutter}
      tabBarStyle={tabBarStyle}
      tabBarExtraContent={tabBarExtraContent}
      destroyInactiveTabPane={destroyInactiveTabPane}
      onChange={onChange}
      onTabClick={onTabClick}
      onEdit={onEdit}
      className={combinedClassName}
      {...rest}
    />
  );
};

Tabs.TabPane = AntTabs.TabPane;

Tabs.propTypes = {
  activeKey: PropTypes.string,
  defaultActiveKey: PropTypes.string,
  items: PropTypes.array,
  type: PropTypes.oneOf(['line', 'card', 'editable-card']),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  tabPosition: PropTypes.oneOf(['top', 'right', 'bottom', 'left']),
  centered: PropTypes.bool,
  animated: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  tabBarGutter: PropTypes.number,
  tabBarStyle: PropTypes.object,
  tabBarExtraContent: PropTypes.node,
  destroyInactiveTabPane: PropTypes.bool,
  onChange: PropTypes.func,
  onTabClick: PropTypes.func,
  onEdit: PropTypes.func,
  className: PropTypes.string
};

Tabs.defaultProps = {
  type: 'line',
  size: 'middle',
  tabPosition: 'top',
  centered: false,
  destroyInactiveTabPane: false,
  className: ''
};

export default Tabs;
