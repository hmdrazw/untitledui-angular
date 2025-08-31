import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RatingBadgeAndStars } from './rating-badge-and-stars';

describe('RatingBadgeAndStars', () => {
  let component: RatingBadgeAndStars;
  let fixture: ComponentFixture<RatingBadgeAndStars>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RatingBadgeAndStars]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RatingBadgeAndStars);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
