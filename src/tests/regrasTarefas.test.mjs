import { describe, expect, it } from "vitest";
import regras from "../renderer/regrasTarefas.js";

const tarefas = [
    { id: 1, concluida: false, data: "2026-11-28", prioridade: "baixa" },
    { id: 2, concluida: true, data: "2026-11-25", prioridade: "alta" },
    { id: 3, concluida: false, data: "", prioridade: "media" }
];

describe("filtrarEOrdenar", () => {
    it("retorna somente as tarefas pendentes", () => {
        const resultado = regras.filtrarEOrdenar(
            tarefas,
            "pendentes",
            "recentes"
        );

        expect(resultado.map((tarefa) => tarefa.id)).toEqual([3, 1]);
    });

    it("ordena as tarefas por prioridade", () => {
        const resultado = regras.filtrarEOrdenar(
            tarefas,
            "todas",
            "prioridade"
        );

        expect(resultado.map((tarefa) => tarefa.id)).toEqual([2, 3, 1]);
    });
});

    it("retorna somente as tarefas concluídas", () => {
        const resultado = regras.filtrarEOrdenar(
            tarefas,
            "concluidas",
            "recentes"
        );

        expect(resultado.map((tarefa) => tarefa.id)).toEqual([2]);
    });