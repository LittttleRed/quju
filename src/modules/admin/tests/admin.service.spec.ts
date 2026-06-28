import { AdminService } from '../admin.service';

describe('AdminService', () => {
  let service: AdminService;

  beforeEach(() => {
    service = new AdminService();
  });

  it('should return placeholder template metadata', () => {
    const result = service.getTemplate({
      scope: 'user-review',
    });

    expect(result.module).toBe('admin');
    expect(result.status).toBe('placeholder');
    expect(result.recommendedResources).toContain('users');
  });
});
