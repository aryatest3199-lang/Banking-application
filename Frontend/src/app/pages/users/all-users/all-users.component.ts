import { Component } from '@angular/core';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-all-users',
  standalone: false,
  templateUrl: './all-users.component.html',
  styleUrl: './all-users.component.scss',
})
export class AllUsersComponent {
  users: any[] = [];
  errorMessage: string = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.getAllUsers();
  }

  getAllUsers(): void {
    // this.loading = true;
    // this.errorMessage = '';

    this.userService.getAllUsers().subscribe({
      next: (res: any) => {
        this.users = res;
        console.log(" this.users",  this.users)
        // this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load users';
      }
    });
  }
}
