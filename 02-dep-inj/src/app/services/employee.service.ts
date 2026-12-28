import { Injectable, signal } from '@angular/core';

export interface Employee { id: number; name: string; department: string; }

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  employees = signal<Employee[]>([
    { id: 1, name: 'Priya', department: 'IT' },
    { id: 2, name: 'Arun', department: 'HR' }
  ]);
  selectedId = signal(1);

  getById(id: number) {
    return this.employees().find(e => e.id === id);
  }

  update(updated: Employee) {
    this.employees.update(list => list.map(e => e.id === updated.id ? updated : e));
  }
}
