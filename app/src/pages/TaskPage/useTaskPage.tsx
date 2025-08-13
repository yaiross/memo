import * as TasksService from 'services/tasks-service';
import * as Config from 'utils/config';
import { useEffect, useContext, useRef, KeyboardEvent, useState } from 'react';
import { useParams } from 'react-router-dom';
import { UserContext } from 'providers/UserProvider/UserProvider';
import { ModalContext } from 'providers/ModalProvider/ModalProvider';
import ErrorMessage from 'components/general/ErrorMessage/ErrorMessage';
import { TaskStatuses } from 'generics/enums/status-enums';
import { Task, UpdateTask } from 'generics/interfaces/models/task';
import { NewTaskMessage, TaskMessage } from 'generics/interfaces/models/task-message';
import { WorkspaceContext } from "providers/WorkspaceProvider/WorkspaceProvider";
import { AxiosError } from "axios";
import { NotificationsContext } from "providers/NotificationsProvider/NotificationsProvider";
import FileUploadForm from "components/forms/FileUploadForm/FileUploadForm";
import { DepartmentContext } from "providers/DepartmentProvider/DepartmentProvider";

const MAX_MESSAGE_COUNT = 3;

function useTaskPage() {
  const { fetchNotifications } = useContext(NotificationsContext);
  const { canEditDepartment } = useContext(DepartmentContext);
  const { userWorkspace } = useContext(WorkspaceContext);
  const { handleOpenModal } = useContext(ModalContext);
  const { user } = useContext(UserContext);
  const params = useParams();

  const chatRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const textFieldRef = useRef<HTMLInputElement>(null);

  const departmentId: number = Number(params.department);
  const taskId: number = Number(params.task);

  const [description, setDescription] = useState<string>('');
  const [edit, setEdit] = useState<boolean>(false);
  const [altPressed, setAltPressed] = useState<boolean>(false);
  const [task, setTask] = useState<Task | null>(null);
  const [messages, setMessages] = useState<TaskMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState<boolean>(false);

  const isTaskOwner: boolean = user.mi === task?.owner.mi;
  const messageCount: number = task ? Math.abs((isTaskOwner ? task.meta.ownerMessageCount : task.meta.assigneeMessageCount) - MAX_MESSAGE_COUNT) : 0;

  useEffect(() => {
    fetchTask();
    fetchMessages();
    setLoadingMessages(true);

    const interval = setInterval(async () => {
      fetchMessages();
    }, 2000);

    setLoadingMessages(false);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!messagesRef.current) return;
    scrollToBottom();
  }, [messagesRef.current]);

  useEffect(() => {
    task && setDescription(task?.description ?? '');
  }, [task]);

  const fetchTask = async (): Promise<void> => {
    const { data: task } = await TasksService.getTask(userWorkspace.id, departmentId, taskId);
    setTask(task);
  };

  const fetchMessages = async (): Promise<void> => {
    const { data: messages } = await TasksService.listTaskMessages(userWorkspace.id, departmentId, taskId);
    setMessages(messages);
  };

  const handleDescriptionChange = (value: any): void => {
    setDescription(value);
  };

  const handleMessageKeyDown = (e: KeyboardEvent): void => {
    if (e.code === 'AltLeft' || e.code === 'AltRight') {
      setAltPressed(true);
    }

    if (e.code === 'Enter') {
      if (altPressed && textFieldRef.current) {
        textFieldRef.current.value += '\r\n';
        setAltPressed(false);
      } else {
        handleSendMessageClick();
      }
    };
  };

  const handleSendMessageClick = async (): Promise<void> => {
    if (!textFieldRef.current) return;
    if (textFieldRef.current.value === '') return;

    try {
      const newMessage: NewTaskMessage = { content: textFieldRef.current.value };
      const { data: message } = await TasksService.createTaskMessage(userWorkspace.id, departmentId, taskId, newMessage);

      const messageToAdd: TaskMessage = {
        ...message,
        sender: user,
        taskId: taskId,
        content: textFieldRef.current.value
      };
      setMessages([...messages, messageToAdd]);

      textFieldRef.current.value = '';
      scrollToBottom();

      fetchTask();
      fetchNotifications();
    } catch (e: any) {
      const error = e as AxiosError;
      const maxMessageErrorMessage = 'הגעת למקסימום הודעות שניתן לשלוח';
      const defaultErrorMessage = 'שליחת הודעה נכשלה';
      const errorMessage: string = error.response?.status === 429 ? maxMessageErrorMessage : defaultErrorMessage;
      handleOpenModal(<ErrorMessage text={errorMessage} />);
    }
  };

  const handleFileUpload = (): void => {
    fetchTask();
  };

  const handleDocumentsClick = (): void => {
    handleOpenModal(<FileUploadForm onUpload={handleFileUpload} />);
  };

  const handleDownloadFileClick = async (filename: string): Promise<void> => {
    try {
      const encodeName: string = encodeURIComponent(filename);
      window.open(`${Config.SQL_SERVER_BASE_URL}${encodeName}`);
    } catch (e: any) {
      console.log(e);
    }
  };
  const handleUpdateAssignee = async (): Promise<void> => {
    const update: UpdateTask = { assigneeId: task?.assignee ? null : user.mi };
    const { data: updatedTask } = await TasksService.updateTask(userWorkspace.id, departmentId, taskId, update);
    setTask(updatedTask);
  };

  const handleUpdateStatus = async (status: TaskStatuses): Promise<void> => {
    const update: UpdateTask = { status: status };
    const { data: updatedTask } = await TasksService.updateTask(userWorkspace.id, departmentId, taskId, update);
    setTask(updatedTask);
  };

  const handleUpdateDescription = async (): Promise<void> => {
    const update: UpdateTask = { description: description };
    const { data: updatedTask } = await TasksService.updateTask(userWorkspace.id, departmentId, taskId, update);
    setTask(updatedTask);
    setEdit(false);
  };

  const scrollToBottom = (): void => {
    if (!messagesRef.current) return;
    messagesRef.current.scrollTo({ left: 0, top: messagesRef.current.scrollHeight });
  };

  const toggleEdit = (): void => {
    setEdit(!edit);
    setDescription(task?.description ?? '');
  };

  return {
    user,
    edit,
    task,
    chatRef,
    messages,
    messagesRef,
    description,
    departmentId,
    textFieldRef,
    messageCount,
    userWorkspace,
    loadingMessages,
    canEditDepartment,
    toggleEdit,
    handleUpdateStatus,
    handleUpdateAssignee,
    handleMessageKeyDown,
    handleDocumentsClick,
    handleSendMessageClick,
    handleDescriptionChange,
    handleUpdateDescription,
    handleDownloadFileClick
  };
};

export default useTaskPage;