import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPatrimoinelist } from './admin-patrimoinelist';

describe('AdminPatrimoinelist', () => {
  let component: AdminPatrimoinelist;
  let fixture: ComponentFixture<AdminPatrimoinelist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPatrimoinelist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPatrimoinelist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
