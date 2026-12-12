import { Client } from "pg";

export async function GET() {
  const client = new Client({
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });
  await client.connect();

  try {
    const version = await client.query("SHOW server_version;");
    const maxConnections = await client.query("SHOW max_connections;");
    const openedConnections = await client.query(
      "SELECT count(*)::int FROM pg_stat_activity WHERE datname = $1;",
      [process.env.POSTGRES_DB],
    );

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: {
        database: {
          version: version.rows[0].server_version,
          max_connections: Number(maxConnections.rows[0].max_connections),
          opened_connections: openedConnections.rows[0].count,
        },
      },
    });
  } finally {
    await client.end();
  }
}
