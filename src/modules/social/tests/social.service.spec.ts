import { SocialService } from '../social.service';

describe('SocialService', () => {
  let service: SocialService;

  beforeEach(() => {
    service = new SocialService();
  });

  it('should return placeholder template metadata', () => {
    const result = service.getTemplate({
      scene: 'team-discovery',
    });

    expect(result.module).toBe('social');
    expect(result.status).toBe('placeholder');
    expect(result.recommendedResources).toContain('teams');
  });
});
