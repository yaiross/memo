import useFileUploadForm from "components/forms/FileUploadForm/useFileUploadForm";
import styles from './FileUploadForm.module.scss';
import Button from "components/general/Button/Button";
import FileField from "components/fields/FileField/FileField";

export interface FileUploadFormProps {
  onUpload: () => void;
}

function FileUploadForm({ onUpload }: FileUploadFormProps) {
  const {
    fileUploads,
    isSubmitting,
    fileUploadNames,
    invalidFileName,
    handleSubmit,
    handleUploadChange
  } = useFileUploadForm({ onUpload });

  return (
    <form className={styles.fileUploadForm} encType="multipart/form-data" onSubmit={handleSubmit}>
      <FileField
        multiple
        name={"files"}
        onChange={handleUploadChange}
      />

      <div className={styles.uploadedFileNames}>
        {fileUploadNames?.map((filename: string) => (
          <div className={styles.filenameContainer} key={filename}>
            <span className={styles.filename}>{filename}</span>
          </div>
        ))}
      </div>

      {fileUploads && invalidFileName && (
        <div className={styles.errorMessage}>{`שם הקובץ "${invalidFileName} " אינו חוקי יש להחליף את הצירוף ''`}</div>
      )}
      {fileUploads && !invalidFileName && (
        <Button loading={isSubmitting} disabled={isSubmitting}>{'העלה'}</Button>
      )}
    </form>
  );
}

export default FileUploadForm;