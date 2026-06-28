import { ActivityService } from '../activity.service';

describe('ActivityService', () => {
  let service: ActivityService;

  beforeEach(() => {
    service = new ActivityService();
  });

  it('should return placeholder template metadata', () => {
    const result = service.getTemplate({
      keyword: 'citywalk',
      page: 1,
    });

    expect(result.module).toBe('activity');
    expect(result.status).toBe('placeholder');
    expect(result.recommendedResources).toContain('activities');
  });
});
