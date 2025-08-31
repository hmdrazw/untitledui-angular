import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BadgeGroups } from './badge-groups';

describe('BadgeGroups', () => {
  let component: BadgeGroups;
  let fixture: ComponentFixture<BadgeGroups>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeGroups]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BadgeGroups);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
