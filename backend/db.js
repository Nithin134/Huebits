
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: "postgresql://neondb_owner:npg_agMqlQA0th5L@ep-jolly-violet-ah3wpjsp-pooler.c-3.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"
,
  ssl: { rejectUnauthorized: false }
});

pool.connect()
  .then(() => console.log("PostgreSQL connected"))
  .catch(err => console.error(err));

export default pool;
