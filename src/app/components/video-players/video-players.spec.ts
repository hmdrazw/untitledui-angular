import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoPlayers } from './video-players';

describe('VideoPlayers', () => {
  let component: VideoPlayers;
  let fixture: ComponentFixture<VideoPlayers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoPlayers]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoPlayers);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
