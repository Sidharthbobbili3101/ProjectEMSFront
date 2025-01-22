import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleadClientComponent } from './teamlead-client.component';

describe('TeamleadClientComponent', () => {
  let component: TeamleadClientComponent;
  let fixture: ComponentFixture<TeamleadClientComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleadClientComponent]
    });
    fixture = TestBed.createComponent(TeamleadClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
