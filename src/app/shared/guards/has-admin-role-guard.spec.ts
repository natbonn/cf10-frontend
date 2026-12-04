import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { hasAdminRoleGuard } from './has-admin-role-guard';

describe('hasAdminRoleGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => hasAdminRoleGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
