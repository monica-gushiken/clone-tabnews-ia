import Confetti from "./confetti";

async function getTotalContents() {
  const response = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
    { next: { revalidate: 60 } },
  );
  return Number(response.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  const total = await getTotalContents();

  return (
    <main>
      <Confetti recycle={false} />
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        {total.toLocaleString("pt-BR")} conteúdos publicados no TabNews
      </p>
      <a href="https://www.tabnews.com.br">Acesse o TabNews oficial</a>
    </main>
  );
}
