import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MobileAppStoreButtons } from './mobile-app-store-buttons';

describe('MobileAppStoreButtons', () => {
  let component: MobileAppStoreButtons;
  let fixture: ComponentFixture<MobileAppStoreButtons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MobileAppStoreButtons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MobileAppStoreButtons);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
