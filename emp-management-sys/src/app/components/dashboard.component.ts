import { Component, computed, inject, signal } from '@angular/core';
import { Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';
import { EmployeeListComponent } from './employee-list.component';
import { EmployeeFormComponent } from './employee-form.component';
import { EmployeeDetailsComponent } from './employee-details.component';
import { EmployeeSummaryComponent } from './employee-summary.component';
import { EmployeeStatisticsComponent } from './employee-statistics.component';
@Component({ selector: 'app-dashboard', imports: [EmployeeListComponent, EmployeeFormComponent, EmployeeDetailsComponent,
  EmployeeSummaryComponent, EmployeeStatisticsComponent], template: `
<div id="intro"><h2>Every employee<br>is our asset.</h2><p>Add, find and manage your team.</p>
<div class="hero"><h3>Know your team at a glance</h3>
@for (row of belts(); track $index) { <div class="belt" [class.back]="$index === 1">
@for (p of row; track $index) { <span><i>{{ p.name[0] }}</i><div>{{ p.name }}<small>{{ p.title }}</small></div></span> } </div> }</div></div>
<nav><div class="brand"><h1><span>Employee</span><span>Dashboard</span></h1><div class="hr"><i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg></i><b>HR</b></div></div><div class="menu"><a href="#intro">Home</a><a href="#top">Dashboard</a><a href="#employees">Employees</a><a href="#stats">Statistics</a></div></nav>
<header id="top"><app-employee-summary /></header>
<main>
<app-employee-list (add)="form.set({employee: null})" (edit)="form.set({employee: $event})" (view)="viewing.set($event)" (remove)="remove($event)" />
<app-employee-statistics />
</main>
@if (form(); as f) { <app-employee-form [employee]="f.employee" (saved)="notify($event)" (closed)="form.set(null)" /> }
@if (viewing(); as id) { <app-employee-details [employeeId]="id" (closed)="viewing.set(0)" /> }
<div id="toast" role="status" [class.show]="message()">{{ message() }}</div>` })
export class DashboardComponent {
  private s = inject(EmployeeService);
  form = signal<{ employee: Employee | null } | null>(null);
  viewing = signal(0);
  message = signal('');
  private timer?: ReturnType<typeof setTimeout>;
  belts = computed(() => [0, 6].map(i => { const p = this.s.employees().slice(i, i + 6); return [...p, ...p]; }));
  notify(text: string) { this.message.set(text); clearTimeout(this.timer); this.timer = setTimeout(() => this.message.set(''), 2000); }
  remove(id: number) {
    const e = this.s.getById(id);
    if (e && confirm(`Delete ${e.name}?`)) { this.s.delete(id); this.notify('Employee deleted'); }
  }
}
