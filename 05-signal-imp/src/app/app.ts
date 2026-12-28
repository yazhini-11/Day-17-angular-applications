import { Component } from '@angular/core';
import { EmployeeStatistics } from './components/employee-statistics/employee-statistics';

@Component({
  selector: 'app-root',
  imports: [EmployeeStatistics],
  template: `
    <nav><h1>Employee<br>Dashboard</h1><b>HR</b></nav>
    <main><app-employee-statistics /></main>`
})
export class App {}
