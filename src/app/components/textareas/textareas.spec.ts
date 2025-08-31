import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Textareas } from './textareas';

describe('Textareas', () => {
  let component: Textareas;
  let fixture: ComponentFixture<Textareas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Textareas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Textareas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
