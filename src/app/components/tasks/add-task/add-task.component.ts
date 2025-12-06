import { Component, inject, input, output } from '@angular/core';
import { TaskService } from '../../../services/task.service';


@Component({
  selector: 'app-add-task',
  standalone: false,
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css'
})
export class AddTaskComponent {
  private taskService = inject(TaskService);
  close = output<void>();
  userID = input.required<string>();
  title = '';
  summary = '';
  dueDate = '';

  onClose(){
    this.close.emit()
  }

  onSave(){
    this.taskService.addTask({
      title: this.title,
      summary: this.summary,
      dueDate: this.dueDate
    }, this.userID())
    this.close.emit()
  }

}
