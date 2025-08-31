import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Toggles } from './toggles';

describe('Toggles', () => {
  let component: Toggles;
  let fixture: ComponentFixture<Toggles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Toggles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Toggles);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
