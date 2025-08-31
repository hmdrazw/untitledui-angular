import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtilityButtons } from './utility-buttons';

describe('UtilityButtons', () => {
  let component: UtilityButtons;
  let fixture: ComponentFixture<UtilityButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilityButtons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UtilityButtons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
