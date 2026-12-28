import { Component } from '@angular/core';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeSummary } from './components/employee-summary/employee-summary';

@Component({
  selector: 'app-root',
  imports: [EmployeeList, EmployeeSummary],
  template: `
    <nav><h1>Employee<br>Dashboard</h1><b>HR</b></nav>
    <main>
      <app-employee-summary />
      <app-employee-list />
    </main>`
})
export class App {}
