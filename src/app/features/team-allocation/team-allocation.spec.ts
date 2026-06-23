import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamAllocation } from './team-allocation';

describe('TeamAllocation', () => {
  let component: TeamAllocation;
  let fixture: ComponentFixture<TeamAllocation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamAllocation],
    }).compileComponents();

    fixture = TestBed.createComponent(TeamAllocation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
