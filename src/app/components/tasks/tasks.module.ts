import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

import { SharedModule } from "../../shared/shared.module";
import { TaskComponent } from "./task/task.component";
import { AddTaskComponent } from "./add-task/add-task.component";
import { TasksComponent } from "./tasks.component";
import { TaskService } from "../../services/task.service";

@NgModule({
  declarations: [TasksComponent, TaskComponent, AddTaskComponent],
  exports: [TasksComponent],
  imports: [SharedModule, CommonModule, FormsModule]
})
export class TasksModule {

}
