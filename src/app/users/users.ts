import { Component, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { UserService, User } from '../services/user';

@Component({
  selector: 'app-users',
  imports: [JsonPipe],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  users_data: User[] = [];
  isLoading = true;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users_data = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('API error:', error);
        this.isLoading = false;
      }
    });
  }
}