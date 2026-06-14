import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PassdashComponent } from './passdash.component';

describe('PassdashComponent', () => {
  let component: PassdashComponent;
  let fixture: ComponentFixture<PassdashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PassdashComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PassdashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
