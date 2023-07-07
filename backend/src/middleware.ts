import { Request, Response, NextFunction } from 'express';
import { UserDetails } from 'cs-348-project-shared';
import userUtils from './utils/userUtils';

export interface RequestWithUser extends Request {
  user: UserDetails;
}

async function checkAuthStatus(req: Request): Promise<[UserDetails | null, any]> {
  try {
    const userId = req.body.userId;
    if (!userId) return [null, null];

    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return [null, 'Please provide a token.'];

    const [user, err] = await userUtils.fetchUserDetails(token);
    if (!user) return [null, err];
    if (user.uid !== userId) return [null, 'Token not valid for given user id.'];
  
    return [user, null];
  } catch (err) {
    console.error(err);
    return [null, err];
  }
}

async function authChecker(req: Request, res: Response, next: NextFunction) {
  const [user, err] = await checkAuthStatus(req);
  if (user) {
    (req as RequestWithUser).user = user;
  }
  if (err) {
    res.status(401).send(err);
  }
  next();
}

export default {
  authChecker 
}
