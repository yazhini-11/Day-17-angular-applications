import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private employees = signal<Employee[]>([
    { id: 1, name: 'Priya', department: 'IT' },
    { id: 2, name: 'Arun', department: 'HR' }
  ]);

  getAll() {
    return this.employees();
  }

  getById(id: number) {
    return this.employees().find(e => e.id === id);
  }

  add(name: string, department: string) {
    const id = Math.max(0, ...this.getAll().map(e => e.id)) + 1;
    this.employees.update(list => [...list, { id, name, department }]);
  }

  update(updated: Employee) {
    this.employees.update(list => list.map(e => e.id === updated.id ? updated : e));
  }

  delete(id: number) {
    this.employees.update(list => list.filter(e => e.id !== id));
  }
}
