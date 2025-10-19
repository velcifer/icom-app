import { createPool } from "mysql2/promise";
import { database } from "./config.js";

export const pool = createPool({
  ...database,
  waitForConnections: true,
  connectionLimit: database.connectionLimit || 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  connectTimeout: 10000,
  acquireTimeout: 10000
});
export default pool;