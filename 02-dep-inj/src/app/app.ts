import { Component } from '@angular/core';
import { EmployeeList } from './components/employee-list/employee-list';
import { EmployeeDetails } from './components/employee-details/employee-details';
import { LocalDemo } from './components/local-demo/local-demo';

@Component({
  selector: 'app-root',
  imports: [EmployeeList, EmployeeDetails, LocalDemo],
  template: `
    <nav><h1>Employee<br>Dashboard</h1><b>HR</b></nav>
    <main>
      <app-employee-list />
      <section><h2>Root-level service (shared)</h2><app-employee-details /></section>
      <app-local-demo />
    </main>`
})
export class App {}
