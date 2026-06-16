import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../services/user';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  employees: User[] = [];

  constructor(private userService: UserService) {}
  
  ngOnInit() {
    this.userService.getUsers().subscribe((data) => {
      console.log('API data:', data);
      this.employees = data;
      console.log('Assigned employees:', this.employees);
    });
  }  
 
  get totalEmployees() {
    return this.employees.length;
  }

  get verifiedEmployees() {
    return this.employees.filter(emp => emp.status === 'Verified').length;
  }

  get pendingEmployees() {
    return this.employees.filter(emp => emp.status === 'Pending').length;
  }

  get rejectedEmployees() {
    return this.employees.filter(emp => emp.status === 'Rejected').length;
  }
}