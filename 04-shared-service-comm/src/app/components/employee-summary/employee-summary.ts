import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-summary',
  template: `
    <section>
      <h2>Employee Summary</h2>
      <p class="count">{{ service.total() }}</p>
      <p>Total employees</p>
    </section>`
})
export class EmployeeSummary {
  service = inject(EmployeeService);
}
