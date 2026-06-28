import type { Request } from 'express';

import type { AuthenticatedUser } from '../../modules/auth/interfaces/authenticated-user.interface';

export interface RequestWithUser extends Request {
  user?: AuthenticatedUser;
  requestId?: string;
}
