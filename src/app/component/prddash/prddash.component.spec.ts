import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrddashComponent } from './prddash.component';

describe('PrddashComponent', () => {
  let component: PrddashComponent;
  let fixture: ComponentFixture<PrddashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrddashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrddashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
