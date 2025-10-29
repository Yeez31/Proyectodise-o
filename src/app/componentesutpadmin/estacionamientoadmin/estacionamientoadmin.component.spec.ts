import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EstacionamientoadminComponent } from './estacionamientoadmin.component';

describe('EstacionamientoadminComponent', () => {
  let component: EstacionamientoadminComponent;
  let fixture: ComponentFixture<EstacionamientoadminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EstacionamientoadminComponent]
    });
    fixture = TestBed.createComponent(EstacionamientoadminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
