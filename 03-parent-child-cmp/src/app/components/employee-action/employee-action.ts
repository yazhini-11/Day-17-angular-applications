import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-employee-action',
  template: `
    <button (click)="select.emit()">Select</button>
    <button class="danger" (click)="delete.emit()">Delete</button>`
})
export class EmployeeAction {
  @Output() select = new EventEmitter<void>();
  @Output() delete = new EventEmitter<void>();
}
