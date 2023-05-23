const Pool = require('pg').Pool
const db = new Pool({
  user: 'Samir2003',
  host: 'ep-fancy-credit-802269.us-east-2.aws.neon.tech',
  database: 'cs348',
  password: 'y0eIPc5FDOVE',
  ssl: {
    require: true
  }
});

export default db;
