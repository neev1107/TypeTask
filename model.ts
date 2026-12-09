// model.ts

export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

let nextTaskId = 1;

/**
 * Returns a new array with a newly created "todo" task appended.
 */
export function addTask(tasks: Task[], title: string): Task[] {
  const newTask: Task = {
    id: nextTaskId++,
    title: title.trim(),
    status: "todo",
  };

  return [...tasks, newTask];
}

/**
 * Returns a new array where the matching task id has its status set to "done".
 */
export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task
  );
}

/**
 * Returns only tasks matching the given TaskStatus.
 */
export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

/**
 * Extra typed operation ("Make It Yours"):
 * Advances a task's status one step along "todo" -> "in-progress" -> "done".
 */
export function advanceTask(tasks: Task[], id: number): Task[] {
  const nextStatusMap: Record<TaskStatus, TaskStatus> = {
    todo: "in-progress",
    "in-progress": "done",
    done: "done",
  };

  return tasks.map((task) =>
    task.id === id ? { ...task, status: nextStatusMap[task.status] } : task
  );
}