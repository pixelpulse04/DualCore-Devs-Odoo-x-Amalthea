import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoleAssign } from './role-assign';

describe('RoleAssign', () => {
  let component: RoleAssign;
  let fixture: ComponentFixture<RoleAssign>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoleAssign]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RoleAssign);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
