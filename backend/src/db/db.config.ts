import { Pool } from 'pg';

const db = new Pool({
  user: 'Samir2003',
  host: 'ep-fancy-credit-802269.us-east-2.aws.neon.tech',
  database: 'cs348',
  password: 'eLDPpxg5l8yG',
  ssl: true
});

export default db;
