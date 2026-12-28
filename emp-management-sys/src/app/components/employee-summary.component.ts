import { Component, inject } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
@Component({ selector: 'app-employee-summary', template: `<div class="stats">
<div><b>{{ s.total() }}</b>Employees</div><div><b>{{ s.departments().length }}</b>Departments</div><div><b>{{ s.active() }}</b>Active</div></div>` })
export class EmployeeSummaryComponent { s = inject(EmployeeService); }
