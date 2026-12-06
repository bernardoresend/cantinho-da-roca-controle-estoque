import { describe, it, expect } from "vitest";
import { aplicarMovimentacao } from "../estoque.js";

describe("aplicarMovimentacao", () => {
  it("aumenta a quantidade em uma entrada", () => {
    const produto = { quantidade: 8 };

    const resultado = aplicarMovimentacao(produto, "entrada", 1);

    expect(resultado.sucesso).toBe(true);
    expect(produto.quantidade).toBe(9);
  });

  it("diminui a quantidade em uma venda válida", () => {
    const produto = { quantidade: 8 };

    const resultado = aplicarMovimentacao(produto, "venda", 3);

    expect(resultado.sucesso).toBe(true);
    expect(produto.quantidade).toBe(5);
  });

  it("recusa venda maior que o estoque", () => {
    const produto = { quantidade: 2 };

    const resultado = aplicarMovimentacao(produto, "venda", 3);

    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toBe("estoque_insuficiente");
    expect(produto.quantidade).toBe(2);
  });

  it("recusa quantidade inválida", () => {
    const produto = { quantidade: 8 };

    const resultado = aplicarMovimentacao(produto, "entrada", 0);

    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toBe("quantidade_invalida");
    expect(produto.quantidade).toBe(8);
  });

  it("recusa tipo de movimentação inválido", () => {
    const produto = { quantidade: 8 };

    const resultado = aplicarMovimentacao(produto, "ajuste", 1);

    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toBe("tipo_invalido");
    expect(produto.quantidade).toBe(8);
  });

  it("recusa produto inexistente", () => {
    const resultado = aplicarMovimentacao(null, "entrada", 1);

    expect(resultado.sucesso).toBe(false);
    expect(resultado.erro).toBe("produto_inexistente");
  });
});