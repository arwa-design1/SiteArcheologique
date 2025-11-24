import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminPatrimoineform } from './admin-patrimoineform';

describe('AdminPatrimoineform', () => {
  let component: AdminPatrimoineform;
  let fixture: ComponentFixture<AdminPatrimoineform>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminPatrimoineform]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminPatrimoineform);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
