import { Upload as AntUpload, Modal, message } from 'antd';
import { 
  UploadOutlined, 
  PlusOutlined,
  EyeOutlined,
  DeleteOutlined,
  DownloadOutlined
} from '@ant-design/icons';
import { useState } from 'react';
import Button from '../Button/Button.jsx';
import PropTypes from 'prop-types';
import './Upload.css';

const Upload = ({
  action,
  headers,
  data,
  name,
  accept,
  multiple,
  maxCount,
  fileList,
  defaultFileList,
  onChange,
  onRemove,
  onPreview,
  onDownload,
  beforeUpload,
  customRequest,
  disabled,
  listType,
  showUploadList,
  directory,
  className,
  children,
  ...rest
}) => {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewImage, setPreviewImage] = useState('');
  const [previewTitle, setPreviewTitle] = useState('');

  const baseClass = 'ui-upload';
  const listTypeClass = listType ? `ui-upload-${listType}` : '';
  const disabledClass = disabled ? 'ui-upload-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    listTypeClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const getBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handlePreview = async (file) => {
    if (onPreview) {
      onPreview(file);
      return;
    }

    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }

    setPreviewImage(file.url || file.preview);
    setPreviewOpen(true);
    setPreviewTitle(file.name || file.url.substring(file.url.lastIndexOf('/') + 1));
  };

  const handleDownload = (file) => {
    if (onDownload) {
      onDownload(file);
      return;
    }

    if (file.url) {
      const link = document.createElement('a');
      link.href = file.url;
      link.download = file.name;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleRemove = (file) => {
    if (onRemove) {
      return onRemove(file);
    }
    return true;
  };

  const uploadListConfig = showUploadList === false ? false : {
    showPreviewIcon: true,
    showRemoveIcon: true,
    showDownloadIcon: true,
    previewIcon: <EyeOutlined />,
    removeIcon: <DeleteOutlined />,
    downloadIcon: <DownloadOutlined />,
    ...showUploadList
  };

  const uploadButton = children || (
    listType === 'picture-card' ? (
      <div className="ui-upload-button">
        <PlusOutlined />
        <div className="ui-upload-button-text">Upload</div>
      </div>
    ) : (
      <Button icon={<UploadOutlined />}>
        Click to Upload
      </Button>
    )
  );

  return (
    <>
      <AntUpload
        action={action}
        headers={headers}
        data={data}
        name={name}
        accept={accept}
        multiple={multiple}
        maxCount={maxCount}
        fileList={fileList}
        defaultFileList={defaultFileList}
        onChange={onChange}
        onRemove={handleRemove}
        onPreview={handlePreview}
        onDownload={handleDownload}
        beforeUpload={beforeUpload}
        customRequest={customRequest}
        disabled={disabled}
        listType={listType}
        showUploadList={uploadListConfig}
        directory={directory}
        className={combinedClassName}
        {...rest}
      >
        {uploadButton}
      </AntUpload>
      <Modal
        open={previewOpen}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewOpen(false)}
      >
        <img alt="preview" style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </>
  );
};

const Dragger = ({
  action,
  headers,
  data,
  name,
  accept,
  multiple,
  maxCount,
  fileList,
  defaultFileList,
  onChange,
  onRemove,
  onPreview,
  onDownload,
  beforeUpload,
  customRequest,
  disabled,
  showUploadList,
  className,
  children,
  ...rest
}) => {
  const baseClass = 'ui-upload-dragger';
  const disabledClass = disabled ? 'ui-upload-dragger-disabled' : '';
  
  const combinedClassName = [
    baseClass,
    disabledClass,
    className
  ].filter(Boolean).join(' ');

  const defaultContent = children || (
    <div className="ui-upload-dragger-content">
      <p className="ui-upload-dragger-icon">
        <UploadOutlined style={{ fontSize: 48 }} />
      </p>
      <p className="ui-upload-dragger-text">
        Click or drag file to this area to upload
      </p>
      <p className="ui-upload-dragger-hint">
        Support for single or bulk upload.
      </p>
    </div>
  );

  return (
    <AntUpload.Dragger
      action={action}
      headers={headers}
      data={data}
      name={name}
      accept={accept}
      multiple={multiple}
      maxCount={maxCount}
      fileList={fileList}
      defaultFileList={defaultFileList}
      onChange={onChange}
      onRemove={onRemove}
      onPreview={onPreview}
      onDownload={onDownload}
      beforeUpload={beforeUpload}
      customRequest={customRequest}
      disabled={disabled}
      showUploadList={showUploadList}
      className={combinedClassName}
      {...rest}
    >
      {defaultContent}
    </AntUpload.Dragger>
  );
};

Upload.Dragger = Dragger;

Upload.propTypes = {
  action: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  headers: PropTypes.object,
  data: PropTypes.oneOfType([PropTypes.object, PropTypes.func]),
  name: PropTypes.string,
  accept: PropTypes.string,
  multiple: PropTypes.bool,
  maxCount: PropTypes.number,
  fileList: PropTypes.array,
  defaultFileList: PropTypes.array,
  onChange: PropTypes.func,
  onRemove: PropTypes.func,
  onPreview: PropTypes.func,
  onDownload: PropTypes.func,
  beforeUpload: PropTypes.func,
  customRequest: PropTypes.func,
  disabled: PropTypes.bool,
  listType: PropTypes.oneOf(['text', 'picture', 'picture-card', 'picture-circle']),
  showUploadList: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  directory: PropTypes.bool,
  className: PropTypes.string,
  children: PropTypes.node
};

Upload.defaultProps = {
  name: 'file',
  multiple: false,
  disabled: false,
  listType: 'text',
  showUploadList: true,
  directory: false,
  className: ''
};

Dragger.propTypes = {
  action: PropTypes.oneOfType([PropTypes.string, PropTypes.func]),
  headers: PropTypes.object,
  data: PropTypes.oneOfType([PropTypes.object, PropTypes.func]),
  name: PropTypes.string,
  accept: PropTypes.string,
  multiple: PropTypes.bool,
  maxCount: PropTypes.number,
  fileList: PropTypes.array,
  defaultFileList: PropTypes.array,
  onChange: PropTypes.func,
  onRemove: PropTypes.func,
  onPreview: PropTypes.func,
  onDownload: PropTypes.func,
  beforeUpload: PropTypes.func,
  customRequest: PropTypes.func,
  disabled: PropTypes.bool,
  showUploadList: PropTypes.oneOfType([PropTypes.bool, PropTypes.object]),
  className: PropTypes.string,
  children: PropTypes.node
};

Dragger.defaultProps = {
  name: 'file',
  multiple: false,
  disabled: false,
  showUploadList: true,
  className: ''
};

export default Upload;
