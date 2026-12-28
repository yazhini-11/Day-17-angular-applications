import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-employee-statistics',
  template: `
    <section>
      <h2>Employee Statistics</h2>
      <p class="count">{{ count() }}</p>
      <select #d><option>IT</option><option>HR</option><option>Sales</option></select>
      <button (click)="add(d.value)">Add employee</button>
      <button (click)="removeLast()">Remove last</button>
      <button class="danger" (click)="reset()">Reset</button>

      <h3>Department-wise count</h3>
      @for (s of stats(); track s.name) {
        <p>{{ s.name }}: {{ s.total }}</p>
      } @empty {
        <p>No employees</p>
      }
    </section>`
})
export class EmployeeStatistics {
  private start = ['IT', 'HR', 'IT'];
  departments = signal([...this.start]);
  count = signal(this.start.length);

  stats = computed(() => {
    const totals: Record<string, number> = {};
    for (const d of this.departments()) totals[d] = (totals[d] || 0) + 1;
    return Object.entries(totals).map(([name, total]) => ({ name, total }));
  });

  add(department: string) {
    this.departments.update(list => [...list, department]);
    this.count.update(n => n + 1);
  }

  removeLast() {
    if (this.count() === 0) return;
    this.departments.update(list => list.slice(0, -1));
    this.count.update(n => n - 1);
  }

  reset() {
    this.departments.set([...this.start]);
    this.count.set(this.start.length);
  }
}
