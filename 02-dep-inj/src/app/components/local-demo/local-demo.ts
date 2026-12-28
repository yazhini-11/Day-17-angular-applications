import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { EmployeeDetails } from '../employee-details/employee-details';

@Component({
  selector: 'app-local-demo',
  imports: [EmployeeDetails],
  providers: [EmployeeService], // new instance for this component
  template: `
    <section>
      <h2>Component-level provider</h2>
      <p>Changes here do NOT affect the list.</p>
      <app-employee-details />
    </section>`
})
export class LocalDemo {}
