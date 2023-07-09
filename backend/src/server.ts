import express from 'express';
import movieUtils from './utils/movieUtils';
import cors from 'cors';
import dotenv from 'dotenv';
import {
  setupDb,
} from './db/db.setup';
import { userRouter } from './routers/user'
import { movieRouter } from './routers/movieRouter'
import middleware from './middleware';
const { createProxyMiddleware } = require('http-proxy-middleware');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(middleware.authChecker);

app.get('/movies', movieUtils.getMovies);

app.use('/users', userRouter);
app.use('/movies', movieRouter);
app.use('/api', createProxyMiddleware({ 
  target: 'http://localhost:8080/', //original url
  changeOrigin: true, 
  //secure: false,
  onProxyRes: function (proxyRes: any, req: any, res: any) {
     proxyRes.headers['Access-Control-Allow-Origin'] = '*';
  }
}));

setupDb().then(() => {
  console.log('Database setup complete');
}).catch((e) => {
  console.log(e);
});

app.listen(3000, () => {
  console.log('Server is listening on port 3000');
});
