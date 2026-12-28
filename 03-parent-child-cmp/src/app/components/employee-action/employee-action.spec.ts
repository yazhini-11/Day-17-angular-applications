import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeAction } from './employee-action';

describe('EmployeeAction', () => {
  let component: EmployeeAction;
  let fixture: ComponentFixture<EmployeeAction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmployeeAction],
    }).compileComponents();

    fixture = TestBed.createComponent(EmployeeAction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
