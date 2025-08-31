import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationCodeInputs } from './verification-code-inputs';

describe('VerificationCodeInputs', () => {
  let component: VerificationCodeInputs;
  let fixture: ComponentFixture<VerificationCodeInputs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerificationCodeInputs]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerificationCodeInputs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
