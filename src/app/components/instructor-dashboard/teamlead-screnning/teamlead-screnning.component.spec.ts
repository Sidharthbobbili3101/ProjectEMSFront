import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamleadScrenningComponent } from './teamlead-screnning.component';

describe('TeamleadScrenningComponent', () => {
  let component: TeamleadScrenningComponent;
  let fixture: ComponentFixture<TeamleadScrenningComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TeamleadScrenningComponent]
    });
    fixture = TestBed.createComponent(TeamleadScrenningComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
