import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Greenpaws } from './greenpaws';

describe('Greenpaws', () => {
  let component: Greenpaws;
  let fixture: ComponentFixture<Greenpaws>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Greenpaws]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Greenpaws);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
