const produto = JSON.parse(
  localStorage.getItem("produtoSelecionado")
);

if (!produto) {
  alert ("Nenhum produto foi selecionado.");
  loadPage("catalogo", document.querySelector('[data-page="catalogo"]'));
} else {
  console.log(produto);

  console.log(document.getElementById("product-name"));

  document.getElementById("product-name").textContent = produto.nome;

  document.getElementById("product-category").textContent =
    produto.categoria;

  document.getElementById("detail-category").textContent =
    produto.categoria;

  document.getElementById("product-price").textContent =
    `R$ ${produto.preco.toFixed(2).replace(".", ",")}`;

  document.getElementById("product-quantity").textContent =
    `${produto.quantidade} Unidades`;

  document.getElementById("product-cost").textContent =
    `R$ ${produto.preco.toFixed(2).replace(".", ",")}`;

  const vendas = [
      { data: "01/12/2026", quantidade: 2, valor: 30.00 },
      { data: "30/11/2026", quantidade: 1, valor: 15.00 },
      { data: "29/11/2026", quantidade: 3, valor: 45.00 }
  ];

  const historicoVendas = document.getElementById("recent-sales");

  vendas.forEach((venda) => {
      const item = document.createElement("div");

      item.classList.add("sale-item");

      item.innerHTML = `
          <p>Data: ${venda.data}</p>
          <p>Quantidade: ${venda.quantidade}</p>
          <p>Valor: R$ ${venda.valor.toFixed(2)}</p>
      `;

      historicoVendas.appendChild(item);
  });
}

