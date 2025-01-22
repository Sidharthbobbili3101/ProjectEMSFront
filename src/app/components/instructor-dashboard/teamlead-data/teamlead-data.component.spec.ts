import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleadDataComponent } from './teamlead-data.component';

describe('TeamleadDataComponent', () => {
  let component: TeamleadDataComponent;
  let fixture: ComponentFixture<TeamleadDataComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleadDataComponent]
    });
    fixture = TestBed.createComponent(TeamleadDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
