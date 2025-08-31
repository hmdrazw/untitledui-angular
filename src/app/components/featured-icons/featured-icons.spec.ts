import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturedIcons } from './featured-icons';

describe('FeaturedIcons', () => {
  let component: FeaturedIcons;
  let fixture: ComponentFixture<FeaturedIcons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturedIcons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeaturedIcons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
