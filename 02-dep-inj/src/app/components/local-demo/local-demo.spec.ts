import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocalDemo } from './local-demo';

describe('LocalDemo', () => {
  let component: LocalDemo;
  let fixture: ComponentFixture<LocalDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocalDemo],
    }).compileComponents();

    fixture = TestBed.createComponent(LocalDemo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
