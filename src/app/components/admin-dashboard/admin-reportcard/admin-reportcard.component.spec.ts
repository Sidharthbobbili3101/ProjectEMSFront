import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminReportcardComponent } from './admin-reportcard.component';

describe('AdminReportcardComponent', () => {
  let component: AdminReportcardComponent;
  let fixture: ComponentFixture<AdminReportcardComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminReportcardComponent]
    });
    fixture = TestBed.createComponent(AdminReportcardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
