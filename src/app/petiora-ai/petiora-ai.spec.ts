import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PetioraAi } from './petiora-ai';

describe('PetioraAi', () => {
  let component: PetioraAi;
  let fixture: ComponentFixture<PetioraAi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PetioraAi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PetioraAi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
