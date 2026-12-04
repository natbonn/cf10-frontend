import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Step15CreateUser } from './step15-create-user';

describe('Step15CreateUser', () => {
  let component: Step15CreateUser;
  let fixture: ComponentFixture<Step15CreateUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Step15CreateUser],
    }).compileComponents();

    fixture = TestBed.createComponent(Step15CreateUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
