import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Users } from './users/users';
import { Reports } from './reports/reports';
import { Login } from './login/login';
import { EmployeeForm } from './employee-form/employee-form';

export const routes: Routes = [
    { path: '', component: Dashboard },
    { path: 'users', component: Users },
    { path: 'reports', component: Reports },
    { path: 'login', component: Login},
    { path: 'employee-form', component: EmployeeForm}
];
