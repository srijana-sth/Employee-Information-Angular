import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css'
})
export class EmployeeForm {
  employeeForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.employeeForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      salary: ['', [Validators.required, Validators.min(1)]]
    });

  }

  submitEmployee() {
    if (this.employeeForm.valid) {
      console.log(this.employeeForm.value);
      alert('Employee saved');
    } else {
      this.employeeForm.markAllAsTouched();
    }
  }
}