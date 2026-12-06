import { expect, test } from "vitest";

test("home retorna 200 e mostra Em construção", async () => {
  const response = await fetch("http://localhost:3000");
  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Em construção");
});

test("endereço inexistente retorna 404", async () => {
  const response = await fetch("http://localhost:3000/nao-existe");
  expect(response.status).toBe(404);
});
