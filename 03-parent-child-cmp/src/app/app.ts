import { Component } from '@angular/core';
import { EmployeeParent } from './components/employee-parent/employee-parent';

@Component({
  selector: 'app-root',
  imports: [EmployeeParent],
  template: `
    <nav><h1>Employee<br>Dashboard</h1><b>HR</b></nav>
    <main><app-employee-parent /></main>`
})
export class App {}
