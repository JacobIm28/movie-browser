import { Request, Response, NextFunction } from 'express';
import { UserDetails } from 'cs-348-project-shared';
import userUtils from './utils/userUtils';

export interface RequestWithUser extends Request {
  user: UserDetails;
}

async function authChecker(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.body.userId;
    if (!userId) return;
  
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) throw new Error('Please provide a token.');

    const [user, err] = await userUtils.fetchUserDetails(token);
    if (!user) throw new Error(err);
    if (user.uid !== userId) throw new Error('Token not valid for given user id.');
  
    console.log(user);
    (req as RequestWithUser).user = user;
    next();
  } catch (err) {
    console.error(err);
    res.status(401).send(err);
  }
}

export default {
  authChecker 
}
