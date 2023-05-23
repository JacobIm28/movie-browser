const Pool = require('pg').Pool
const db = new Pool({
  user: 'my_user',
  host: 'ep-fancy-credit-802269.us-east-2.aws.neon.tech',
  database: 'cs348',
  password: 'eLDPpxg5l8yG',
  ssl: {
    require: true
  }
});

export default db;
