export enum ToDoStatus {
  TO_DO = 'to-do',
  IN_PROGRESS = 'in-progress',
  DONE = 'done',
}
export interface ToDo {
  id: number;
  task: string;
  status: ToDoStatus;
}
