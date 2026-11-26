import { afterEach, describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import regras from "../renderer/regrasTarefas.js";

const html = readFileSync(
    resolve(process.cwd(), "src/renderer/telaPrincipal.html"),
    "utf8"
);

const codigoTela = readFileSync(
    resolve(process.cwd(), "src/renderer/telaPrincipal.js"),
    "utf8"
);

let dom;

afterEach(() => {
    dom?.window.close();
});

describe("integração da tela de tarefas", () => {
    it("carrega e exibe as tarefas salvas no localStorage", () => {
        dom = new JSDOM(html, {
            url: "http://localhost/telaPrincipal.html",
            runScripts: "outside-only"
        });

        const { window } = dom;

        window.localStorage.setItem(
            "usuarioLogado",
            JSON.stringify({ nome: "Arthur", email: "arthur@email.com" })
        );

        window.localStorage.setItem(
            "tarefas_arthur@email.com",
            JSON.stringify([
                {
                    id: 1,
                    texto: "Estudar para a prova",
                    data: "",
                    hora: "",
                    prioridade: "alta",
                    categoria: "Estudos",
                    concluida: false
                }
            ])
        );

        window.regrasTarefas = regras;
        window.eval(codigoTela);

        expect(
            window.document.querySelector(".tarefa-texto").textContent
        ).toBe("Estudar para a prova");

        expect(
            window.document.querySelector("#contador").textContent
        ).toBe("1 tarefa no total");
    });

    it("adiciona uma tarefa e salva no localStorage", () => {
        dom = new JSDOM(html, {
            url: "http://localhost/telaPrincipal.html",
            runScripts: "outside-only"
        });

        const { window } = dom;

        window.localStorage.setItem(
            "usuarioLogado",
            JSON.stringify({ nome: "Arthur", email: "arthur@email.com" })
        );

        window.regrasTarefas = regras;
        window.eval(codigoTela);

        const campoTexto = window.document.querySelector("#tarefa-texto");
        campoTexto.value = "Entregar o trabalho de testes";

        const formulario = window.document.querySelector("#form-tarefa");
        formulario.dispatchEvent(
            new window.Event("submit", {
                bubbles: true,
                cancelable: true
            })
        );

        const tarefasSalvas = JSON.parse(
            window.localStorage.getItem("tarefas_arthur@email.com")
        );

        expect(tarefasSalvas).toHaveLength(1);
        expect(tarefasSalvas[0].texto).toBe("Entregar o trabalho de testes");

        expect(
            window.document.querySelector(".tarefa-texto").textContent
        ).toBe("Entregar o trabalho de testes");
    });
});