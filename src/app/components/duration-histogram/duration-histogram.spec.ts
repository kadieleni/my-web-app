import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DurationHistogram } from './duration-histogram';

describe('DurationHistogram', () => {
  let component: DurationHistogram;
  let fixture: ComponentFixture<DurationHistogram>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DurationHistogram]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DurationHistogram);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
