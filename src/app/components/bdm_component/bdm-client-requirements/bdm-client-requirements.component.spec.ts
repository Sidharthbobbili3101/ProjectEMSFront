import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BdmClientRequirementsComponent } from './bdm-client-requirements.component';

describe('BdmClientRequirementsComponent', () => {
  let component: BdmClientRequirementsComponent;
  let fixture: ComponentFixture<BdmClientRequirementsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BdmClientRequirementsComponent]
    });
    fixture = TestBed.createComponent(BdmClientRequirementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
