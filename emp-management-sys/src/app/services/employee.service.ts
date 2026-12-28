import { Injectable, computed, signal } from '@angular/core';
import { Employee, STATUSES } from '../models/employee.model';
import { ROWS } from '../models/sample-data';
const WOMEN = 'Asha Meena Divya Priya Sneha Lakshmi Anitha Kavya Pooja Swathi Nisha Revathi Keerthana Fathima Ishita'.split(' ');

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private list = signal<Employee[]>(ROWS.map(([name, department, title], i) => {
    const first = name.split(' ')[0];
    return { id: i + 1, name, department, title, status: STATUSES[i % 3],
      gender: WOMEN.includes(first) ? 'Female' : 'Male', email: first.toLowerCase() + '@example.com' };
  }));
  private nextId = 1000;
  readonly employees = this.list.asReadonly();
  readonly term = signal('');
  readonly filter = signal({ department: '', status: '', gender: '' });
  readonly total = computed(() => this.list().length);
  readonly departments = computed(() => [...new Set(this.list().map(e => e.department))].sort());
  readonly active = computed(() => this.list().filter(e => e.status === 'Active').length);
  readonly filtered = computed(() => {
    const f = this.filter(), t = this.term().toLowerCase();
    return this.list().filter(e => (!f.department || e.department === f.department) && (!f.status || e.status === f.status)
      && (!f.gender || e.gender === f.gender) && (e.name + ' ' + e.email).toLowerCase().includes(t));
  });
  getById(id: number) { return this.list().find(e => e.id === id); }
  emailTaken(email: string, id: number) { return this.list().some(e => e.id !== id && e.email.toLowerCase() === email.toLowerCase()); }
  add(e: Employee) { this.list.update(l => [{ ...e, id: this.nextId++ }, ...l]); }
  update(e: Employee) { this.list.update(l => l.map(x => x.id === e.id ? { ...e } : x)); }
  delete(id: number) { this.list.update(l => l.filter(e => e.id !== id)); }
  setFilter(part: Partial<{ department: string; status: string; gender: string }>) { this.filter.update(f => ({ ...f, ...part })); }
  clear() { this.term.set(''); this.filter.set({ department: '', status: '', gender: '' }); }
}
