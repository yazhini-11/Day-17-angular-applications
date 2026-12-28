import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class EmployeeComponent {
  service = inject(EmployeeService);
  selected?: Employee;
  editingId = 0;

  save(name: string, department: string) {
    if (!name.trim() || !department.trim()) return;
    if (this.editingId) {
      this.service.update({ id: this.editingId, name, department });
    } else {
      this.service.add(name, department);
    }
    this.editingId = 0;
    this.selected = undefined;
  }

  view(id: number) {
    this.selected = this.service.getById(id);
  }

  remove(id: number) {
    this.service.delete(id);
    this.editingId = 0;
    this.selected = undefined;
  }
}
