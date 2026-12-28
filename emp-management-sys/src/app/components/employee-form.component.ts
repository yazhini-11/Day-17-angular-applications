import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Employee, STATUSES } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';
@Component({ selector: 'app-employee-form', imports: [FormsModule], template: `
<dialog #d (close)="closed.emit()"><h2>{{ model.id ? 'Edit' : 'Add' }} employee</h2><form (ngSubmit)="save()">
<label>Name<input name="name" [(ngModel)]="model.name"></label><label>Email<input name="email" [(ngModel)]="model.email"></label>
<label>Department<input name="department" [(ngModel)]="model.department"></label><label>Title<input name="title" [(ngModel)]="model.title"></label>
<label>Gender<select name="gender" [(ngModel)]="model.gender">@for (g of genders; track g) { <option>{{ g }}</option> }</select></label>
<label>Status<select name="status" [(ngModel)]="model.status">@for (x of statuses; track x) { <option>{{ x }}</option> }</select></label>
<p id="err">{{ error }}</p><button class="main">Save employee</button><button type="button" (click)="d.close()">Cancel</button></form></dialog>` })
export class EmployeeFormComponent implements OnInit, AfterViewInit {
  private s = inject(EmployeeService);
  @ViewChild('d') dialog!: ElementRef<HTMLDialogElement>;
  @Input() employee: Employee | null = null;
  @Output() saved = new EventEmitter<string>();
  @Output() closed = new EventEmitter<void>();
  genders = ['Female', 'Male', 'Other']; statuses = STATUSES; error = '';
  model: Employee = { id: 0, name: '', email: '', department: '', title: '', gender: 'Female', status: 'Active' };
  ngOnInit() { if (this.employee) this.model = { ...this.employee }; }
  ngAfterViewInit() { this.dialog.nativeElement.showModal(); }
  save() {
    const m = { ...this.model, name: this.model.name.trim(), email: this.model.email.trim(), department: this.model.department.trim(), title: this.model.title.trim() };
    if (!m.name || !m.department || !m.title) { this.error = 'Fill in every field.'; return; }
    if (!/^\S+@\S+\.\S+$/.test(m.email)) { this.error = 'Enter a valid email, like name@example.com.'; return; }
    if (this.s.emailTaken(m.email, m.id)) { this.error = 'This email already exists.'; return; }
    if (m.id) this.s.update(m); else this.s.add(m);
    this.saved.emit(m.id ? 'Employee updated' : 'Employee added');
    this.dialog.nativeElement.close();
  }
}
