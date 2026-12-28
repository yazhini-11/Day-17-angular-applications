import { AfterViewInit, Component, ElementRef, EventEmitter, Input, Output, ViewChild, inject } from '@angular/core';
import { EmployeeService } from '../services/employee.service';
@Component({ selector: 'app-employee-details', template: `
<dialog #d (close)="closed.emit()">@if (s.getById(employeeId); as e) {
<h2>{{ e.name }}</h2><p>Email: {{ e.email }}</p><p>Department: {{ e.department }}</p><p>Title: {{ e.title }}</p><p>Gender: {{ e.gender }}</p><p>Status: {{ e.status }}</p> }
<button (click)="d.close()">Close</button></dialog>` })
export class EmployeeDetailsComponent implements AfterViewInit {
  s = inject(EmployeeService);
  @ViewChild('d') dialog!: ElementRef<HTMLDialogElement>;
  @Input() employeeId = 0;
  @Output() closed = new EventEmitter<void>();
  ngAfterViewInit() { this.dialog.nativeElement.showModal(); }
}
