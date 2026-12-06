export function aplicarMovimentacao(produto, tipo, quantidade) {
  if (!produto) {
    return { sucesso: false, erro: "produto_inexistente" };
  }

  if (!Number.isInteger(quantidade) || quantidade <= 0) {
    return { sucesso: false, erro: "quantidade_invalida" };
  }

  if (tipo === "venda" && quantidade > produto.quantidade) {
    return { sucesso: false, erro: "estoque_insuficiente" };
  }

  if (tipo === "entrada") {
    produto.quantidade += quantidade;
  } else if (tipo === "venda") {
    produto.quantidade -= quantidade;
  } else {
    return { sucesso: false, erro: "tipo_invalido" };
  }

  return { sucesso: true };
}