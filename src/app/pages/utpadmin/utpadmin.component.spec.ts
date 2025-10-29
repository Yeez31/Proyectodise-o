import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UtpadminComponent } from './utpadmin.component';

describe('UtpadminComponent', () => {
  let component: UtpadminComponent;
  let fixture: ComponentFixture<UtpadminComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UtpadminComponent]
    });
    fixture = TestBed.createComponent(UtpadminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
