import { Component } from '@angular/core';
import { EmployeeComponent } from './components/employee/employee';

@Component({
  selector: 'app-root',
  imports: [EmployeeComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
