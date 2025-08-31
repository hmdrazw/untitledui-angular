import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ButtonGroups } from './button-groups';

describe('ButtonGroups', () => {
  let component: ButtonGroups;
  let fixture: ComponentFixture<ButtonGroups>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonGroups]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ButtonGroups);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
