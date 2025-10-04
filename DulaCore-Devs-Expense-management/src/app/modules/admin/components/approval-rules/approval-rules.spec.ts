import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ApprovalRules } from './approval-rules';

describe('ApprovalRules', () => {
  let component: ApprovalRules;
  let fixture: ComponentFixture<ApprovalRules>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApprovalRules]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ApprovalRules);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
