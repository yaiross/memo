import * as TasksService from 'services/tasks-service';
import * as Validators from 'components/forms/utils/validators';
import { useContext, useMemo, useState } from "react";
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { useParams } from "react-router-dom";
import { FormSubmitEvent } from "generics/types/event-types";
import { ModalContext } from "providers/ModalProvider/ModalProvider";
import { FileUploadFormProps } from "components/forms/FileUploadForm/FileUploadForm";

function useFileUploadForm({ onUpload }: FileUploadFormProps) {
  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleCloseModal } = useContext(ModalContext);
  const params = useParams();

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [fileUploads, setFileUploads] = useState<FileList | null>(null);
  const [invalidFileName, setInvalidFileName] = useState<string | null>(null);

  const departmentId: number = Number(params.department);
  const taskId: number = Number(params.task);

  const fileUploadNames: string[] | undefined = useMemo(() => {
    if (!fileUploads) return;

    const filenames: string[] = [];
    for (const file of fileUploads) {
      if (Validators.fileNameValidator(file)) {
        filenames.push(file.name);
      } else {
        setInvalidFileName(file.name);
      }
    }
    return filenames;
  }, [fileUploads]);

  const handleUploadChange = (files: FileList): void => {
    setFileUploads(files);
  };

  function getUploadFormData(fileUploads: FileList): FormData {
    const formData = new FormData();
    for (let i = 0; i < fileUploads.length; i++) {
      const file: File = fileUploads[i];
      if (Validators.fileNameValidator(file)) {
        const encodedFileName: string = encodeURIComponent(file.name);
        formData.append('files', file, encodedFileName);
      }
    }
    return formData;
  }

  const handleSubmit = async (e: FormSubmitEvent): Promise<void> => {
    e.preventDefault();
    if (!fileUploads) return;

    try {
      setIsSubmitting(true);
      const uploadFormData: FormData = getUploadFormData(fileUploads);
      await TasksService.uploadFile(userWorkspace.id, departmentId, taskId, uploadFormData);
      setIsSubmitting(false);
      handleCloseModal();
      onUpload();
    } catch (e: any) {
      setIsSubmitting(false);
      console.log(e);
    }
  };

  return {
    fileUploads,
    isSubmitting,
    fileUploadNames,
    invalidFileName,
    handleSubmit,
    handleUploadChange
  };
}

export default useFileUploadForm;