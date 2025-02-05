import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsDailyStatusComponent } from './rms-daily-status.component';

describe('RmsDailyStatusComponent', () => {
  let component: RmsDailyStatusComponent;
  let fixture: ComponentFixture<RmsDailyStatusComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsDailyStatusComponent]
    });
    fixture = TestBed.createComponent(RmsDailyStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
