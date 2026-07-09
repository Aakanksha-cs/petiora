import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlipAuth } from './flip-auth';

describe('FlipAuth', () => {
  let component: FlipAuth;
  let fixture: ComponentFixture<FlipAuth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlipAuth]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlipAuth);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
