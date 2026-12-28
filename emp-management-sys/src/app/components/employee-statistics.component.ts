import { AfterViewInit, Component, ElementRef, computed, inject } from '@angular/core';
import { STATUSES } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';
const COLORS = ['#3b82f6', '#22d3ee', '#a78bfa', '#1e40af', '#93c5fd'];
type Key = 'department' | 'gender';
@Component({ selector: 'app-employee-statistics', template: `
<section id="stats"><h2>Statistics</h2><p>Click a slice or bar to filter the table. <button (click)="s.clear()">Clear filters</button></p>
<div id="charts">
@for (c of pies(); track c.key) { <div><h3>{{ c.heading }}</h3><div [id]="c.key === 'department' ? 'pie' : 'gender'">
<svg viewBox="0 0 64 64" class="pie">@for (p of c.parts; track p.name) {
<svg:circle cx="32" cy="32" fill="none" pathLength="100" [attr.r]="c.r" [attr.stroke-width]="c.width" [attr.stroke]="p.color"
 [attr.stroke-dasharray]="p.size + ' ' + (100 - p.size)" [attr.stroke-dashoffset]="-p.start" (click)="pick(c.key, p.name)" /> }</svg>
@for (p of c.parts; track p.name) { <span tabindex="0" [style.border-left-color]="p.color" (click)="pick(c.key, p.name)" (keydown.enter)="pick(c.key, p.name)">{{ p.name }}: {{ p.count }} ({{ p.percent }}%)</span> }
</div></div> }
<div><h3>Status by department</h3><div id="titles">
@for (g of status(); track g.name) { <h4>{{ g.name }}</h4>
@for (r of g.rows; track r.status) { <div class="bar" tabindex="0" (click)="s.setFilter({department: g.name, status: r.status})"><span>{{ r.status }}</span><div><i [style.width.%]="r.width" [style.background]="r.color"></i></div><b>{{ r.count }}</b></div> } }
</div></div></div></section>` })
export class EmployeeStatisticsComponent implements AfterViewInit {
  s = inject(EmployeeService);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);
  private slices(key: Key) {
    const list = this.s.employees(), total = list.length || 1;
    let start = 0;
    return [...new Set(list.map(e => e[key]))].map((name, i) => {
      const count = list.filter(e => e[key] === name).length, size = count / total * 100;
      const part = { name, count, size, start, percent: Math.round(size), color: COLORS[i % COLORS.length] };
      start += size; return part;
    });
  }
  pies = computed(() => [
    { key: 'department' as Key, heading: 'Employees by department', r: 16, width: 32, parts: this.slices('department') },
    { key: 'gender' as Key, heading: 'Gender split', r: 24, width: 14, parts: this.slices('gender') }]);
  status = computed(() => {
    const groups = this.s.departments().map(name => ({ name, counts: STATUSES.map(st => this.s.employees().filter(e => e.department === name && e.status === st).length) }));
    const max = Math.max(1, ...groups.flatMap(g => g.counts));
    return groups.map(g => ({ name: g.name, rows: g.counts.map((count, i) => ({ status: STATUSES[i], count, width: count / max * 100, color: ['#4ade80', '#facc15', '#f87171'][i] })) }));
  });
  pick(key: Key, name: string) { this.s.setFilter({ [key]: this.s.filter()[key] === name ? '' : name }); }
  ngAfterViewInit() {
    const el = this.host.nativeElement.querySelector('#stats')!;
    new IntersectionObserver(([x]) => el.classList.toggle('play', x.isIntersecting), { threshold: .15 }).observe(el);
  }
}
