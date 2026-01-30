import { Tree as AntTree } from 'antd';
import PropTypes from 'prop-types';
import './Tree.css';

const Tree = ({
  treeData,
  selectedKeys,
  defaultSelectedKeys,
  expandedKeys,
  defaultExpandedKeys,
  checkedKeys,
  defaultCheckedKeys,
  autoExpandParent,
  checkable,
  checkStrictly,
  defaultExpandAll,
  defaultExpandParent,
  disabled,
  draggable,
  multiple,
  selectable,
  showIcon,
  showLine,
  switcherIcon,
  blockNode,
  virtual,
  height,
  onCheck,
  onSelect,
  onExpand,
  onDragStart,
  onDragEnd,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onRightClick,
  className,
  ...rest
}) => {
  const baseClass = 'ui-tree';
  const disabledClass = disabled ? 'ui-tree-disabled' : '';
  const checkableClass = checkable ? 'ui-tree-checkable' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    checkableClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTree
      treeData={treeData}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      expandedKeys={expandedKeys}
      defaultExpandedKeys={defaultExpandedKeys}
      checkedKeys={checkedKeys}
      defaultCheckedKeys={defaultCheckedKeys}
      autoExpandParent={autoExpandParent}
      checkable={checkable}
      checkStrictly={checkStrictly}
      defaultExpandAll={defaultExpandAll}
      defaultExpandParent={defaultExpandParent}
      disabled={disabled}
      draggable={draggable}
      multiple={multiple}
      selectable={selectable}
      showIcon={showIcon}
      showLine={showLine}
      switcherIcon={switcherIcon}
      blockNode={blockNode}
      virtual={virtual}
      height={height}
      onCheck={onCheck}
      onSelect={onSelect}
      onExpand={onExpand}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onRightClick={onRightClick}
      className={combinedClassName}
      {...rest}
    />
  );
};

const DirectoryTree = ({
  treeData,
  selectedKeys,
  expandedKeys,
  defaultExpandAll,
  multiple,
  onSelect,
  onExpand,
  className,
  ...rest
}) => {
  const baseClass = 'ui-tree-directory';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  return (
    <AntTree.DirectoryTree
      treeData={treeData}
      selectedKeys={selectedKeys}
      expandedKeys={expandedKeys}
      defaultExpandAll={defaultExpandAll}
      multiple={multiple}
      onSelect={onSelect}
      onExpand={onExpand}
      className={combinedClassName}
      {...rest}
    />
  );
};

Tree.DirectoryTree = DirectoryTree;
Tree.TreeNode = AntTree.TreeNode;

Tree.propTypes = {
  treeData: PropTypes.array,
  selectedKeys: PropTypes.array,
  defaultSelectedKeys: PropTypes.array,
  expandedKeys: PropTypes.array,
  defaultExpandedKeys: PropTypes.array,
  checkedKeys: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
  defaultCheckedKeys: PropTypes.array,
  autoExpandParent: PropTypes.bool,
  checkable: PropTypes.bool,
  checkStrictly: PropTypes.bool,
  defaultExpandAll: PropTypes.bool,
  defaultExpandParent: PropTypes.bool,
  disabled: PropTypes.bool,
  draggable: PropTypes.oneOfType([PropTypes.bool, PropTypes.func, PropTypes.object]),
  multiple: PropTypes.bool,
  selectable: PropTypes.bool,
  showIcon: PropTypes.bool,
  showLine: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  switcherIcon: PropTypes.node,
  blockNode: PropTypes.bool,
  virtual: PropTypes.bool,
  height: PropTypes.number,
  onCheck: PropTypes.func,
  onSelect: PropTypes.func,
  onExpand: PropTypes.func,
  onDragStart: PropTypes.func,
  onDragEnd: PropTypes.func,
  onDragEnter: PropTypes.func,
  onDragLeave: PropTypes.func,
  onDragOver: PropTypes.func,
  onDrop: PropTypes.func,
  onRightClick: PropTypes.func,
  className: PropTypes.string
};

Tree.defaultProps = {
  autoExpandParent: true,
  checkable: false,
  checkStrictly: false,
  defaultExpandAll: false,
  defaultExpandParent: true,
  disabled: false,
  draggable: false,
  multiple: false,
  selectable: true,
  showIcon: false,
  showLine: false,
  blockNode: false,
  virtual: true,
  className: ''
};

DirectoryTree.propTypes = {
  treeData: PropTypes.array,
  selectedKeys: PropTypes.array,
  expandedKeys: PropTypes.array,
  defaultExpandAll: PropTypes.bool,
  multiple: PropTypes.bool,
  onSelect: PropTypes.func,
  onExpand: PropTypes.func,
  className: PropTypes.string
};

DirectoryTree.defaultProps = {
  defaultExpandAll: false,
  multiple: false,
  className: ''
};

export default Tree;
