import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsTrainingDetailsComponent } from './rms-training-details.component';

describe('RmsTrainingDetailsComponent', () => {
  let component: RmsTrainingDetailsComponent;
  let fixture: ComponentFixture<RmsTrainingDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsTrainingDetailsComponent]
    });
    fixture = TestBed.createComponent(RmsTrainingDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
