import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RmsBDMTappingsComponent } from './rms-bdm-tappings.component';

describe('RmsBDMTappingsComponent', () => {
  let component: RmsBDMTappingsComponent;
  let fixture: ComponentFixture<RmsBDMTappingsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RmsBDMTappingsComponent]
    });
    fixture = TestBed.createComponent(RmsBDMTappingsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
