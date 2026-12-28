import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';

@Component({
  selector: 'app-employee-details',
  template: `
    @if (service.getById(service.selectedId()); as e) {
      <h3>{{ e.name }} ({{ e.department }})</h3>
      <input #n [value]="e.name" />
      <input #d [value]="e.department" />
      <button (click)="service.update({ id: e.id, name: n.value, department: d.value })">Update</button>
    }`
})
export class EmployeeDetails {
  
  constructor(public service: EmployeeService) {}
}
