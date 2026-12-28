import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  template: `
    <section>
      <h2>Employee List</h2>
      @for (e of service.employees(); track e.id) {
        <p>{{ e.name }} - {{ e.department }}
          <button (click)="service.selectedId.set(e.id)">Details</button></p>
      }
    </section>`
})
export class EmployeeList {
  service = inject(EmployeeService);
}
