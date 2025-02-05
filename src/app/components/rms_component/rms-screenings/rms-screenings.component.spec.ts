import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsScreeningsComponent } from './rms-screenings.component';

describe('RmsScreeningsComponent', () => {
  let component: RmsScreeningsComponent;
  let fixture: ComponentFixture<RmsScreeningsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsScreeningsComponent]
    });
    fixture = TestBed.createComponent(RmsScreeningsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
