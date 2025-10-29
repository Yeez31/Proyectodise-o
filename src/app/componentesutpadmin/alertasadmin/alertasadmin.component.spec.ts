import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertasadminComponent } from './alertasadmin.component';

describe('AlertasadminComponent', () => {
  let component: AlertasadminComponent;
  let fixture: ComponentFixture<AlertasadminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AlertasadminComponent]
    });
    fixture = TestBed.createComponent(AlertasadminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
