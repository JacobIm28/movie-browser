const Pool = require('pg').Pool
const db = new Pool({
  user: 'my_user',
  host: 'localhost',
  database: 'cs348',
  password: 'root',
  port: 5432,
});

export default db;
