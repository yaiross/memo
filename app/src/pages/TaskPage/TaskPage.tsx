import * as StringHelpers from 'utils/string-helpers';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPaperPlane, faSpinner, faArrowRight, faEnvelopeOpen, faPencil, faFile } from '@fortawesome/free-solid-svg-icons';
import statusStyles from 'components/general/StatusSelector/StatusSelector.module.scss';
import { TaskMessage } from 'generics/interfaces/models/task-message';
import styles from 'pages/TaskPage/TaskPage.module.scss';
import TextField from "components/fields/TextField/TextField";
import useTaskPage from "pages/TaskPage/useTaskPage";
import Button from "components/general/Button/Button";
import StatusSelector from "components/general/StatusSelector/StatusSelector";
import { faUserCircle } from "@fortawesome/free-solid-svg-icons";
import { ReactNode } from "react";
import EmptyState from "components/general/EmptyState/EmptyState";

function TaskPage() {
  const {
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
  } = useTaskPage();

  if (!task) return <></>;

  return (
    <div className={styles.taskPage}>
      <div className={styles.headerActions}>
        <Link className={styles.backButton} to={`/workspaces/${userWorkspace.id}/departments/${departmentId}`}>
          <FontAwesomeIcon icon={faArrowRight} />
          <span>לכל המשימות</span>
        </Link>
        <Button secondary={Boolean(task.assignee)} onClick={handleUpdateAssignee} >
          {task.assignee ? 'הסר שיוך' : 'שייך אלי'}
        </Button>
      </div>
      <h1 className={styles.taskTitle}>{task.title}</h1>
      <div className={styles.stats}>
        <div>
          <StatusSelector
            className={`${styles.value} ${statusStyles.wide}`}
            value={task.status}
            edit={canEditDepartment}
            onUpdate={handleUpdateStatus}
          />
        </div>

        <div>
          <span className={styles.header}>פותח המשימה</span>
          <span className={styles.value}>{task.owner.firstName + ' ' + task.owner.lastName + ' ' + task.owner.mi}</span>
        </div>
        <div>
          <span className={styles.header}>אחריות</span>
          {task.assignee ? (
            <div className={styles.assigneeDeclared}>
              <span className={styles.value}>{task.assignee.firstName + ' ' + task.assignee.lastName + ' ' + task.assignee.mi}</span>
            </div>
          ) : (
            <div className={styles.assigneeDeclared}>
              <FontAwesomeIcon className={styles.anonymousIcon} icon={faUserCircle} />
              <span className={styles.value}>אנונימי</span>
            </div>
          )}
        </div>
        <div>
          <span className={styles.header}>תאריך פתיחה</span>
          <span className={styles.value}>{StringHelpers.formatDateWithTime(task.createdAt)}</span>
        </div>
        <div>
          <span className={styles.header}>תאריך יעד</span>
          <span className={styles.value}>{task.dueDate ? StringHelpers.formatDate(task.dueDate) : '-'}</span>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.description}>
          <span className={styles.header}>
            <span className={styles.title}>תוכן המשימה</span>
            <FontAwesomeIcon icon={faPencil} className={`${styles.edit} ${edit && styles.active}`} onClick={toggleEdit} />
          </span>
          {!edit && (
            <div className={styles.text}>
              {description.split('').map((char: string): ReactNode => char === '\n' ? <br /> : char)}
            </div>
          )}
          {edit && (
            <div className={styles.editContainer}>
              <TextField value={description} onChange={handleDescriptionChange} />
              <div className={styles.actions}>
                <Button onClick={handleUpdateDescription}>עדכן</Button>
                <Button delete onClick={toggleEdit}>בטל</Button>
              </div>
            </div>
          )}
          {task.files && (
            <div className={styles.downloadFiles}>
              {task.files?.map((filename: string, index: number) => {
                const firstDashIndex: number = filename.indexOf('-');
                const displayName: string = filename.slice(firstDashIndex + 1);
                return (
                  <Button
                    secondary
                    key={index}
                    className={styles.downloadFile}
                    onClick={() => handleDownloadFileClick(filename)}
                  >
                    {displayName}
                  </Button>
                );
              })}
            </div>
          )}
        </div>

        <div className={styles.chat} ref={chatRef}>
          <div className={styles.infoBuffer}>
            <div className={styles.messageCounter}>{messageCount}</div>
          </div>
          <div className={styles.messages} ref={messagesRef}>
            {loadingMessages && <FontAwesomeIcon spin icon={faSpinner} />}
            {!loadingMessages && messages.length > 0 && messages.map((message: TaskMessage) => (
              <div key={message.id} className={`${styles.message} ${message.sender.mi == user.mi && styles.mine}`}>
                <span className={styles.date}>{message.sender.firstName} {message.sender.lastName} - {StringHelpers.formatDate(message.createdAt)}</span>
                <span className={styles.text}>{message.content}</span>
              </div>
            ))}
            {!loadingMessages && messages.length === 0 && (
              <EmptyState icon={faEnvelopeOpen} title={"אין עדיין הודעות"} />
            )}
          </div>

          <div className={styles.inputContainer}>
            <Button className={styles.fileButton} onClick={handleDocumentsClick}>
              <FontAwesomeIcon icon={faFile} />
            </Button>
            <TextField
              ref={textFieldRef}
              autoResize={true}
              placeholder={'הודעה...'}
              onKeyDown={handleMessageKeyDown}
            />
            <Button className={styles.planeButton} onClick={handleSendMessageClick}>
              <FontAwesomeIcon icon={faPaperPlane} />
            </Button>
          </div>
        </div>
      </div>
    </div >
  );
}

export default TaskPage;;