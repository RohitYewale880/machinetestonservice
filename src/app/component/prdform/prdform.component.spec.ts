import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrdformComponent } from './prdform.component';

describe('PrdformComponent', () => {
  let component: PrdformComponent;
  let fixture: ComponentFixture<PrdformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrdformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrdformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
