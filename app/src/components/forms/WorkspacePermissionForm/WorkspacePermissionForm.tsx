import Button from "components/general/Button/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheckCircle, faUserLock } from "@fortawesome/free-solid-svg-icons";
import useWorkspacePermissionForm from "components/forms/WorkspacePermissionForm/useWorkspacePermissionForm";
import styles from './WorkspacePermissionForm.module.scss';
import { FieldTypes } from "generics/enums/field-enums";
import FieldRepeat from "components/forms/utils/components/FieldRepeater/FieldRepeat/FieldRepeat";
import FormField from "components/forms/utils/components/FormField/FormField";
import FormError from "components/forms/utils/components/FormError/FormError";
import { WorkspaceUser } from "generics/interfaces/models/workspaceUser";
import { ButtonTypes } from "generics/enums/button-enums";
import EmptyState from "components/general/EmptyState/EmptyState";

export interface WorkspacePermissionFormProps {
  workspaceUser?: WorkspaceUser;
}

function WorkspacePermissionForm({ workspaceUser }: WorkspacePermissionFormProps) {
  const {
    error,
    userMi,
    editMode,
    userWorkspace,
    miCheckSuccessful,
    departmentOptions,
    permissionOptions,
    permissionFormData,
    canDeletePermission,
    handleSubmit,
    handleCheckMiClick,
    handleTotalUserChange,
    handlePermissionDelete,
    handleDepartmentIdChange,
    handleWorkspacePermissionLevelChange,
    handleDepartmentPermissionLevelChange
  } = useWorkspacePermissionForm({ workspaceUser });

  return (
    <form className={styles.workspacePermissionForm} onSubmit={handleSubmit}>
      <div className={styles.title}>הרשאות</div>
      <div className={styles.headerWrapper}>
        <span className={styles.directions}>
          {editMode ? 'ערוך הרשאה קיימת' : 'הזן מספרים אישיים ידנית או בחר רשימת תפוצה'}
        </span>
        <Button className={styles.checkMiButton} onClick={handleCheckMiClick} type={ButtonTypes.BUTTON}>
          בדוק מ"א
        </Button>
      </div>

      <FormField
        type={FieldTypes.INPUT}
        header={"מספרים אישיים"}
        placeholder={"מספרים אישיים"}
        value={userMi}
        disabled={editMode}
        onChange={handleTotalUserChange}
      />


      <div className={styles.permissions}>
        {userMi && (
          <>
            {Object.keys(permissionFormData).map((key: string) => {
              const mi = Number(key);
              return (
                <FieldRepeat
                  className={styles.permission}
                  id={mi}
                  key={mi}
                  canDelete={canDeletePermission}
                  onDelete={handlePermissionDelete}
                >
                  <div className={styles.entry}>
                    <FormField
                      type={FieldTypes.NUMBER}
                      header={"מספר אישי"}
                      placeholder={"מספר אישי"}
                      min={0}
                      max={9999999}
                      value={mi}
                      disabled
                    />
                    <span className={styles.soldierDetail}>
                      <span>{'שם החייל:'}</span>
                      <span>{permissionFormData[mi].username ? permissionFormData[mi].username : ''}</span>
                      {permissionFormData[mi].username && <FontAwesomeIcon icon={faCheckCircle} />}
                    </span>
                  </div>
                  <div className={styles.entry}>
                    <FormField
                      type={FieldTypes.INPUT}
                      header={'סביבה'}
                      placeholder={'סביבה'}
                      value={userWorkspace.title}
                      disabled={true}
                    />
                    <FormField
                      type={FieldTypes.SELECT}
                      header={'רמת הרשאה'}
                      placeholder={'רמת הרשאה'}
                      options={permissionOptions}
                      includeNone={false}
                      value={permissionFormData[mi].workspacePermissionLevel}
                      onChange={(val) => handleWorkspacePermissionLevelChange(mi, val)}
                    />
                  </div>
                  {!editMode && (
                    <div className={styles.entry}>
                      <FormField
                        type={FieldTypes.SELECT}
                        header={'תחום'}
                        placeholder={'תחום'}
                        options={departmentOptions}
                        value={permissionFormData[mi].departmentId}
                        onChange={(val) => handleDepartmentIdChange(mi, val)}
                      />
                      <FormField
                        type={FieldTypes.SELECT}
                        header={'רמת הרשאה'}
                        placeholder={'רמת הרשאה'}
                        options={permissionOptions}
                        includeNone={false}
                        value={permissionFormData[mi].departmentPermissionLevel}
                        onChange={(val) => handleDepartmentPermissionLevelChange(mi, val)}
                      />
                    </div>
                  )}
                </FieldRepeat>
              );
            })}
          </>
        )}

        {!userMi && (
          <EmptyState icon={faUserLock} title={"הרשאות הסביבה"} subtext={"צרף משתמשים והגדר הרשאות"} />
        )}
      </div>

      {error && <FormError content={error} />}
      <Button loading={false} disabled={!miCheckSuccessful}>שלח</Button>
    </form>
  );
}

export default WorkspacePermissionForm;