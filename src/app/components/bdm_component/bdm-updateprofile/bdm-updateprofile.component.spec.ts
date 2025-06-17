import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BdmUpdateprofileComponent } from './bdm-updateprofile.component';

describe('BdmUpdateprofileComponent', () => {
  let component: BdmUpdateprofileComponent;
  let fixture: ComponentFixture<BdmUpdateprofileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BdmUpdateprofileComponent]
    });
    fixture = TestBed.createComponent(BdmUpdateprofileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
