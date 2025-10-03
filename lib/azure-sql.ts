import sql from 'mssql';

const config = {
  server: process.env.AZURE_SQL_SERVER,
  database: process.env.AZURE_SQL_DATABASE,
  user: process.env.AZURE_SQL_USER,
  password: process.env.AZURE_SQL_PASSWORD,
  options: {
    encrypt: true,
    trustServerCertificate: false,
  },
};

export async function queryAzureSQL(query: string) {
  try {
    if (!config.server || !config.database || !config.user || !config.password) {
      throw new Error('Missing one or more required SQL config environment variables');
    }
    console.log('Connecting to Azure SQL with config:', config);
    const pool = await sql.connect(config);
    const result = await pool.request().query(query);
    return result.recordset;
  } catch (err) {
    console.error('Azure SQL error:', err);
    throw err;
  }
}
