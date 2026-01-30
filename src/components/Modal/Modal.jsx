import { Modal as AntModal } from 'antd';
import Button from '../Button/Button.jsx';
import PropTypes from 'prop-types';
import './Modal.css';

const Modal = ({
  open,
  title,
  onOk,
  onCancel,
  okText,
  cancelText,
  confirmLoading,
  closable,
  maskClosable,
  centered,
  width,
  footer,
  destroyOnClose,
  afterClose,
  okButtonProps,
  cancelButtonProps,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-modal';
  
  const combinedClassName = [
    baseClass,
    className
  ].filter(Boolean).join(' ');

  const defaultFooter = footer === undefined ? (
    <div className="ui-modal-footer">
      <Button onClick={onCancel} {...cancelButtonProps}>
        {cancelText}
      </Button>
      <Button 
        type="primary" 
        onClick={onOk} 
        loading={confirmLoading}
        {...okButtonProps}
      >
        {okText}
      </Button>
    </div>
  ) : footer;

  return (
    <AntModal
      open={open}
      title={title}
      onOk={onOk}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      closable={closable}
      maskClosable={maskClosable}
      centered={centered}
      width={width}
      footer={defaultFooter}
      destroyOnClose={destroyOnClose}
      afterClose={afterClose}
      className={combinedClassName}
      {...rest}
    >
      {children}
    </AntModal>
  );
};

Modal.confirm = AntModal.confirm;
Modal.info = AntModal.info;
Modal.success = AntModal.success;
Modal.error = AntModal.error;
Modal.warning = AntModal.warning;

Modal.propTypes = {
  open: PropTypes.bool,
  title: PropTypes.node,
  onOk: PropTypes.func,
  onCancel: PropTypes.func,
  okText: PropTypes.string,
  cancelText: PropTypes.string,
  confirmLoading: PropTypes.bool,
  closable: PropTypes.bool,
  maskClosable: PropTypes.bool,
  centered: PropTypes.bool,
  width: PropTypes.oneOfType([PropTypes.number, PropTypes.string]),
  footer: PropTypes.node,
  destroyOnClose: PropTypes.bool,
  afterClose: PropTypes.func,
  okButtonProps: PropTypes.object,
  cancelButtonProps: PropTypes.object,
  className: PropTypes.string,
  children: PropTypes.node
};

Modal.defaultProps = {
  open: false,
  okText: 'OK',
  cancelText: 'Cancel',
  confirmLoading: false,
  closable: true,
  maskClosable: true,
  centered: false,
  width: 520,
  destroyOnClose: false,
  className: ''
};

export default Modal;
