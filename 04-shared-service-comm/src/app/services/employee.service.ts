import { Injectable, computed, signal } from '@angular/core';

export interface Employee { id: number; name: string; department: string; }

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private list = signal<Employee[]>([
    { id: 1, name: 'Priya', department: 'IT' },
    { id: 2, name: 'Arun', department: 'HR' }
  ]);
  employees = this.list.asReadonly();
  total = computed(() => this.list().length);

  add(name: string, department: string) {
    const id = Math.max(0, ...this.list().map(e => e.id)) + 1;
    this.list.update(l => [...l, { id, name, department }]);
  }

  delete(id: number) {
    this.list.update(l => l.filter(e => e.id !== id));
  }
}
