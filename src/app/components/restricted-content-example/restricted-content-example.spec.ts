import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestrictedContentExample } from './restricted-content-example';

describe('RestrictedContentExample', () => {
  let component: RestrictedContentExample;
  let fixture: ComponentFixture<RestrictedContentExample>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestrictedContentExample],
    }).compileComponents();

    fixture = TestBed.createComponent(RestrictedContentExample);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
