import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsClientDetailsComponent } from './rms-client-details.component';

describe('RmsClientDetailsComponent', () => {
  let component: RmsClientDetailsComponent;
  let fixture: ComponentFixture<RmsClientDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsClientDetailsComponent]
    });
    fixture = TestBed.createComponent(RmsClientDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
