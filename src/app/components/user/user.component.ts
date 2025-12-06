import { Component, computed, input, output } from '@angular/core';
import type { User } from '../../models/user.model';


@Component({
  selector: 'app-user',
  standalone: false,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent {
  // @Input({required: true}) avatar!: string;
  // @Input({required: true}) name!: string;
  // @Output() handleSelectedUser = new EventEmitter<string>();
  handleSelectedUser = output<string>();
  // avatar = input.required<string>();
  // name = input.required<string>();
  // id = input.required<string>();
  user = input<User>();
  selected = input<boolean>();

  imagePath = computed(() => 'assets/users/' + this.user()?.avatar);

  onSelectUser(){
    console.log('Clicked!');
    this.handleSelectedUser.emit(this.user()!.id);
  }

  // get imagePath(){
  //   return 'assets/users/' + this.avatar();
  // }

}
