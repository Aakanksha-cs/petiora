import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rescue } from './rescue';

describe('Rescue', () => {
  let component: Rescue;
  let fixture: ComponentFixture<Rescue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rescue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rescue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
