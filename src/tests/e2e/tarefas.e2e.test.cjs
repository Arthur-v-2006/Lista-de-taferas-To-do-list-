const { test } = require("node:test");
const assert = require("node:assert/strict");
const { mkdtemp, rm } = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { _electron } = require("playwright");

test("usuário cria conta, entra e adiciona uma tarefa", async () => {
    const perfilTemporario = await mkdtemp(
        path.join(os.tmpdir(), "lista-tarefas-e2e-")
    );

    let aplicativo;

    try {
        aplicativo = await _electron.launch({
            args: [
                `--user-data-dir=${perfilTemporario}`,
                "."
            ]
        });

        const janela = await aplicativo.firstWindow();

        await janela.locator("#ir-cadastro").click();

        const email = `teste${Date.now()}@exemplo.com`;
        const senha = "senha-teste-123";

        await janela.locator("#nome-cadastro").fill("Usuário de teste");
        await janela.locator("#email-cadastro").fill(email);
        await janela.locator("#senha-cadastro").fill(senha);
        await janela.locator("#confirmar-senha").fill(senha);
        await janela.locator("#form-cadastro button[type=submit]").click();

        await janela.locator("#email").fill(email);
        await janela.locator("#senha").fill(senha);
        await janela.locator("#form-login button[type=submit]").click();

        await janela.waitForURL("**/telaPrincipal.html");

        const textoTarefa = "Tarefa criada pelo teste ponta a ponta";
        await janela.locator("#tarefa-texto").fill(textoTarefa);
        await janela.locator("#form-tarefa button[type=submit]").click();

        await janela.locator(".tarefa-texto").waitFor();

        const tarefaExibida = await janela
            .locator(".tarefa-texto")
            .textContent();

        assert.equal(tarefaExibida, textoTarefa);
    } finally {
        if (aplicativo) {
            await aplicativo.close();
        }

        await rm(perfilTemporario, { recursive: true, force: true });
    }
});