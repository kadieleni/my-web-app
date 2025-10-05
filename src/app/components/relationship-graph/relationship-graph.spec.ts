import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelationshipGraph } from './relationship-graph';

describe('RelationshipGraph', () => {
  let component: RelationshipGraph;
  let fixture: ComponentFixture<RelationshipGraph>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelationshipGraph]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RelationshipGraph);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
