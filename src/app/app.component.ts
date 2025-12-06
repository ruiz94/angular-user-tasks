import { Component, computed, signal } from '@angular/core';
import { DUMMY_USERS } from './mock/dummy-users';

@Component({
  selector: 'app-root',
  standalone: false,
  // imports: [HeaderComponent, UserComponent, TasksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  users = DUMMY_USERS;
  selectedUserId = signal<string | null>(null);
  selectedUser = computed( () => DUMMY_USERS.find( user => user.id === this.selectedUserId()));

  onHandleSelectedUser(id: string){
    this.selectedUserId.set(id);
  }
}
