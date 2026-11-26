(function (root) {
    const ordemPrioridade = {
        alta: 0,
        media: 1,
        baixa: 2
    };

    function filtrarEOrdenar(tarefas, filtro, ordem) {
        let resultado = [...tarefas];

        if (filtro === "pendentes") {
            resultado = resultado.filter((tarefa) => !tarefa.concluida);
        } else if (filtro === "concluidas") {
            resultado = resultado.filter((tarefa) => tarefa.concluida);
        }

        if (ordem === "recentes") {
            resultado.sort((a, b) => b.id - a.id);
        } else if (ordem === "data") {
            resultado.sort((a, b) => {
                if (!a.data && !b.data) return 0;
                if (!a.data) return 1;
                if (!b.data) return -1;
                return a.data.localeCompare(b.data);
            });
        } else if (ordem === "prioridade") {
            resultado.sort(
                (a, b) => ordemPrioridade[a.prioridade] - ordemPrioridade[b.prioridade]
            );
        }

        return resultado;
    }

    const regras = { filtrarEOrdenar };

    if (typeof module !== "undefined" && module.exports) {
        module.exports = regras;
    }
    root.regrasTarefas = regras;
})(globalThis);