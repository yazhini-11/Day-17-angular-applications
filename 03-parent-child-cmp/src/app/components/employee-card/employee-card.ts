import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EmployeeAction } from '../employee-action/employee-action';

@Component({
  selector: 'app-employee-card',
  imports: [EmployeeAction],
  template: `
    <div class="card">
      <h3>{{ employee.name }}</h3>
      <p>{{ employee.department }}</p>
      <app-employee-action (select)="selected.emit(employee)" (delete)="removed.emit(employee.id)" />
    </div>`
})
export class EmployeeCard {
  @Input() employee = { id: 0, name: '', department: '' };
  @Output() selected = new EventEmitter<{ id: number; name: string; department: string }>();
  @Output() removed = new EventEmitter<number>();
}
