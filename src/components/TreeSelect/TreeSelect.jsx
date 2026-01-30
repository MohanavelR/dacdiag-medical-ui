import { TreeSelect as AntTreeSelect } from 'antd';
import PropTypes from 'prop-types';
import './TreeSelect.css';

const TreeSelect = ({
  value,
  defaultValue,
  treeData,
  onChange,
  onSelect,
  onSearch,
  onTreeExpand,
  placeholder,
  disabled,
  loading,
  allowClear,
  showSearch,
  treeCheckable,
  treeDefaultExpandAll,
  treeDefaultExpandedKeys,
  treeExpandedKeys,
  multiple,
  showCheckedStrategy,
  treeNodeFilterProp,
  filterTreeNode,
  size,
  status,
  bordered,
  placement,
  maxTagCount,
  treeLine,
  className,
  popupClassName,
  ...rest
}) => {
  const baseClass = 'ui-treeselect';
  const sizeClass = size ? `ui-treeselect-${size}` : '';
  const statusClass = status ? `ui-treeselect-${status}` : '';
  const disabledClass = disabled ? 'ui-treeselect-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    sizeClass,
    statusClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const combinedPopupClassName = [
    'ui-treeselect-dropdown',
    popupClassName
  ].filter(Boolean).join(' ');

  return (
    <AntTreeSelect
      value={value}
      defaultValue={defaultValue}
      treeData={treeData}
      onChange={onChange}
      onSelect={onSelect}
      onSearch={onSearch}
      onTreeExpand={onTreeExpand}
      placeholder={placeholder}
      disabled={disabled}
      loading={loading}
      allowClear={allowClear}
      showSearch={showSearch}
      treeCheckable={treeCheckable}
      treeDefaultExpandAll={treeDefaultExpandAll}
      treeDefaultExpandedKeys={treeDefaultExpandedKeys}
      treeExpandedKeys={treeExpandedKeys}
      multiple={multiple}
      showCheckedStrategy={showCheckedStrategy}
      treeNodeFilterProp={treeNodeFilterProp}
      filterTreeNode={filterTreeNode}
      size={size}
      status={status}
      variant={bordered === false ? 'borderless' : 'outlined'}
      placement={placement}
      maxTagCount={maxTagCount}
      treeLine={treeLine}
      className={combinedClassName}
      popupClassName={combinedPopupClassName}
      {...rest}
    />
  );
};

TreeSelect.SHOW_ALL = AntTreeSelect.SHOW_ALL;
TreeSelect.SHOW_PARENT = AntTreeSelect.SHOW_PARENT;
TreeSelect.SHOW_CHILD = AntTreeSelect.SHOW_CHILD;
TreeSelect.TreeNode = AntTreeSelect.TreeNode;

TreeSelect.propTypes = {
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
  treeData: PropTypes.array,
  onChange: PropTypes.func,
  onSelect: PropTypes.func,
  onSearch: PropTypes.func,
  onTreeExpand: PropTypes.func,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool,
  loading: PropTypes.bool,
  allowClear: PropTypes.bool,
  showSearch: PropTypes.bool,
  treeCheckable: PropTypes.bool,
  treeDefaultExpandAll: PropTypes.bool,
  treeDefaultExpandedKeys: PropTypes.array,
  treeExpandedKeys: PropTypes.array,
  multiple: PropTypes.bool,
  showCheckedStrategy: PropTypes.oneOf(['SHOW_ALL', 'SHOW_PARENT', 'SHOW_CHILD']),
  treeNodeFilterProp: PropTypes.string,
  filterTreeNode: PropTypes.oneOfType([PropTypes.bool, PropTypes.func]),
  size: PropTypes.oneOf(['large', 'middle', 'small']),
  status: PropTypes.oneOf(['error', 'warning']),
  bordered: PropTypes.bool,
  placement: PropTypes.oneOf(['bottomLeft', 'bottomRight', 'topLeft', 'topRight']),
  maxTagCount: PropTypes.oneOfType([PropTypes.number, PropTypes.oneOf(['responsive'])]),
  treeLine: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  className: PropTypes.string,
  popupClassName: PropTypes.string
};

TreeSelect.defaultProps = {
  disabled: false,
  loading: false,
  allowClear: false,
  showSearch: false,
  treeCheckable: false,
  treeDefaultExpandAll: false,
  multiple: false,
  showCheckedStrategy: 'SHOW_CHILD',
  treeNodeFilterProp: 'title',
  filterTreeNode: true,
  size: 'middle',
  bordered: true,
  placement: 'bottomLeft',
  treeLine: false,
  className: '',
  popupClassName: ''
};

export default TreeSelect;
