import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BdmResetpasswordComponent } from './bdm-resetpassword.component';

describe('BdmResetpasswordComponent', () => {
  let component: BdmResetpasswordComponent;
  let fixture: ComponentFixture<BdmResetpasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BdmResetpasswordComponent]
    });
    fixture = TestBed.createComponent(BdmResetpasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
