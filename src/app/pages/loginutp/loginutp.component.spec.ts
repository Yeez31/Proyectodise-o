import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginutpComponent } from './loginutp.component';

describe('LoginutpComponent', () => {
  let component: LoginutpComponent;
  let fixture: ComponentFixture<LoginutpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoginutpComponent]
    });
    fixture = TestBed.createComponent(LoginutpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
