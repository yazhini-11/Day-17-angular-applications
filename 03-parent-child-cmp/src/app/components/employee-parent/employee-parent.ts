import { Component } from '@angular/core';
import { EmployeeCard } from '../employee-card/employee-card';

@Component({
  selector: 'app-employee-parent',
  imports: [EmployeeCard],
  template: `
    <h2>Employees</h2>
    <p class="info">Selected: {{ selectedName || 'None' }}</p>
    @for (e of employees; track e.id) {
      <app-employee-card [employee]="e" (selected)="selectedName = $event.name" (removed)="remove($event)" />
    } @empty {
      <p>No employees left</p>
    }`
})
export class EmployeeParent {
  selectedName = '';
  employees = [
    { id: 1, name: 'Priya', department: 'IT' },
    { id: 2, name: 'Arun', department: 'HR' },
    { id: 3, name: 'Meena', department: 'Sales' }
  ];

  remove(id: number) {
    const gone = this.employees.find(e => e.id === id);
    this.employees = this.employees.filter(e => e.id !== id);
    if (gone?.name === this.selectedName) this.selectedName = '';
  }
}
