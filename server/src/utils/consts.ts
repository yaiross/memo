export function userTaskCreateNotification(taskOwner: string, taskDescription: string): string {
  return taskOwner + ' ' + 'שייך אלך משימה חדשה' + ' ' + taskDescription;
}

export function departmentTaskCreateNotification(taskOwner: string, taskDescription: string): string {
  return taskOwner + ' ' + 'פתח משימה חדשה' + ' ' + taskDescription;
}

export function messageCreateNotification(sender: string): string {
  return sender + ' ' + 'שלח לך הודעה';
}

export function departmentUserCreateNotification(newUser: string): string {
  return newUser + ' ' + 'צורף לתחום';
}

export function workspaceUserCreateNotification(newUser: string): string {
  return newUser + ' ' + 'צורף לסביבה';
}