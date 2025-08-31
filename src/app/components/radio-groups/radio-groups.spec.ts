import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RadioGroups } from './radio-groups';

describe('RadioGroups', () => {
  let component: RadioGroups;
  let fixture: ComponentFixture<RadioGroups>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioGroups]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RadioGroups);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
