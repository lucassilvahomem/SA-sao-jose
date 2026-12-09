export async function buscarImagemProduto(nomeProduto) {
  try {
    const parametros = new URLSearchParams({
      action: "query",
      generator: "search",
      gsrsearch: nomeProduto,
      gsrnamespace: "6",
      gsrlimit: "1",
      prop: "imageinfo",
      iiprop: "url",
      iiurlwidth: "400",
      format: "json",
      formatversion: "2",
      origin: "*"
    });

    const resposta = await fetch(
      `https://commons.wikimedia.org/w/api.php?${parametros}`
    );

    if (!resposta.ok) {
      throw new Error("Erro ao consultar imagens");
    }

    const dados = await resposta.json();

    const paginas = dados.query?.pages || [];
    const imagem = paginas[0]?.imageinfo?.[0];

    return imagem?.thumburl || imagem?.url || null;

  } catch (erro) {
    console.error("Erro ao buscar imagem:", erro);
    return null;
  }
}
