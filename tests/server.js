import { spawn } from "node:child_process";

export default async function setup() {
  // `next start` não lê o .env.development, então o servidor herda dele aqui
  process.loadEnvFile(".env.development");

  const server = spawn("node_modules/.bin/next", ["start"], { detached: true });

  await new Promise((resolve, reject) => {
    server.stdout.on("data", (data) => {
      if (data.toString().includes("Ready")) resolve();
    });
    server.on("exit", reject);
  });

  return () => process.kill(-server.pid);
}
