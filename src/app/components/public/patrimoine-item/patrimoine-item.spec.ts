import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatrimoineItem } from './patrimoine-item';

describe('PatrimoineItem', () => {
  let component: PatrimoineItem;
  let fixture: ComponentFixture<PatrimoineItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PatrimoineItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PatrimoineItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
