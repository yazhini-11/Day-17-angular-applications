import { Component, EventEmitter, Output, computed, inject, signal } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';
type Key = 'name' | 'email' | 'department' | 'title' | 'status';
@Component({ selector: 'app-employee-list', template: `
<section id="employees"><h2>Employees</h2>
<div class="bar"><input id="q" placeholder="Search by name or email" [value]="s.term()" (input)="s.term.set($any($event.target).value)">
<select id="dept" (change)="s.setFilter({department: $any($event.target).value})">
<option value="" [selected]="!s.filter().department">All departments</option>
@for (d of s.departments(); track d) { <option [value]="d" [selected]="s.filter().department === d">{{ d }}</option> }</select>
<button class="main" id="add" (click)="add.emit()">Add employee</button><button id="csv" (click)="exportCsv()">Export to CSV</button></div>
<p>Showing {{ rows().length }} of {{ s.total() }} employees <button (click)="s.clear()">Show all</button></p>
<div class="wrap"><table><thead><tr>
@for (k of keys; track k) { <th [attr.aria-sort]="sort().key === k ? (sort().dir > 0 ? 'ascending' : 'descending') : null"><button (click)="sortBy(k)">{{ k[0].toUpperCase() + k.slice(1) }}</button></th> }
<th>Actions</th></tr></thead><tbody>
@for (e of rows(); track e.id) { <tr class="in">
@for (k of keys; track k) { <td [class]="k === 'status' ? (e.status === 'On Leave' ? 'Leave' : e.status) : ''">{{ e[k] }}</td> }
<td><button (click)="view.emit(e.id)">View</button><button (click)="edit.emit(e)">Edit</button><button class="del" (click)="remove.emit(e.id)">Delete</button></td></tr>
} @empty { <tr><td colspan="6">No employees match. Clear the search or add one.</td></tr> }
</tbody></table></div></section>` })
export class EmployeeListComponent {
  s = inject(EmployeeService);
  keys: Key[] = ['name', 'email', 'department', 'title', 'status'];
  sort = signal<{ key: Key | ''; dir: number }>({ key: '', dir: 1 });
  rows = computed(() => {
    const { key, dir } = this.sort();
    return key ? [...this.s.filtered()].sort((a, b) => a[key].localeCompare(b[key]) * dir) : this.s.filtered();
  });
  @Output() add = new EventEmitter<void>();
  @Output() view = new EventEmitter<number>();
  @Output() edit = new EventEmitter<Employee>();
  @Output() remove = new EventEmitter<number>();
  sortBy(key: Key) { this.sort.update(x => ({ key, dir: x.key === key ? -x.dir : 1 })); }
  exportCsv() {
    const keys = [...this.keys, 'gender' as const];
    const cell = (v: string) => '"' + (/^[=+\-@]/.test(v) ? "'" : '') + v.replace(/"/g, '""') + '"';
    const data = [keys, ...this.rows().map(e => keys.map(k => e[k]))].map(r => r.map(cell).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['\ufeff' + data], { type: 'text/csv' }));
    a.download = 'employees.csv'; a.click();
  }
}
