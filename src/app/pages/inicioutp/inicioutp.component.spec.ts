import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InicioutpComponent } from './inicioutp.component';

describe('InicioutpComponent', () => {
  let component: InicioutpComponent;
  let fixture: ComponentFixture<InicioutpComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InicioutpComponent]
    });
    fixture = TestBed.createComponent(InicioutpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
