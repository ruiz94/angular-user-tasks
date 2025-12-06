import { Injectable } from '@angular/core';
import { NewTaskData, Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private STORE_TITLE = 'tasks';
  private tasks: Task[] = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master angulat',
      summary: "Dummy SUMMARY",
      dueDate: '2025-12-31'
    },
    {
      id: 't2',
      userId: 'u1',
      title: 'Master React',
      summary: "Dummy SUMMARY",
      dueDate: '2025-12-31'
    },
  ]

  constructor() {
    this.getStoredTasks()
  }

  getUserTask(userId: string){
    return this.tasks.filter( task => task.userId === userId);
  }

  addTask(taskData: NewTaskData, userId: string){
    this.tasks.push({
      id: new Date().getTime().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate
    });
    this.handleStoreTasks();
  }

  deleteTask(id: string){
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.handleStoreTasks();
  }

  getStoredTasks(){
    const tasks = localStorage.getItem(this.STORE_TITLE);

    if(tasks){
      this.tasks = JSON.parse(tasks);
    }
  }

  handleStoreTasks(){
    localStorage.setItem(this.STORE_TITLE, JSON.stringify(this.tasks));
  }
}
