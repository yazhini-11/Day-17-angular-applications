import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-list',
  template: `
    <section>
      <h2>Employee List</h2>
      <input #n placeholder="Name" />
      <select #d><option>IT</option><option>HR</option><option>Sales</option></select>
      <button (click)="add(n.value, d.value); n.value = ''">Add</button>
      @for (e of service.employees(); track e.id) {
        <p>{{ e.name }} - {{ e.department }}
          <button class="danger" (click)="service.delete(e.id)">Delete</button></p>
      }
    </section>`
})
export class EmployeeList {
  service = inject(EmployeeService);

  add(name: string, department: string) {
    if (name.trim()) this.service.add(name.trim(), department);
  }
}
