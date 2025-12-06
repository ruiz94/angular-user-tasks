import { Component, inject, input } from '@angular/core';
import { TaskService } from '../../../services/task.service';
import { type Task } from '../../../models/task.model';


@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  private taskService = inject(TaskService);
  task = input.required<Task>();

  handleComplete(){
    this.taskService.deleteTask(this.task().id);
  }
}
