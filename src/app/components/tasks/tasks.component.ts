import { Component, inject, input, signal } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-tasks',
  standalone: false,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent {
  taskService = inject(TaskService);
  userId = input.required<string>();
  name = input<string>();
  isAddTaskActive = signal<boolean>(false);


  get selectedUserTasks(){
    return this.taskService.getUserTask(this.userId()!);
  }

  activeSectionAddTask(){
    this.isAddTaskActive.set(true)
  }

  closeAddTaskSection(){
    this.isAddTaskActive.set(false)
  }
}
