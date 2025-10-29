import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportesadminComponent } from './reportesadmin.component';

describe('ReportesadminComponent', () => {
  let component: ReportesadminComponent;
  let fixture: ComponentFixture<ReportesadminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportesadminComponent]
    });
    fixture = TestBed.createComponent(ReportesadminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
