
// padrão aedlib 2.6

/**
 * [SOCIAL-26] Representa as conexões entre usuários da rede social.
 * Utiliza listas de adjacência para representar o grafo dirigido.
 */
class GrafoSocial {
  /**
   * [SOCIAL-26] Inicializa as listas de adjacência.
   * @param {number} quantidade - Maior ID de usuário.
   */
  constructor(quantidade) {
    this.seguindo = new Array(quantidade + 1);
    this.seguidores = new Array(quantidade + 1);

    for (let i = 0; i <= quantidade; i++) {
      this.seguindo[i] = [];
      this.seguidores[i] = [];
    }
  }

  /**
   * [SOCIAL-26] Adiciona uma conexão dirigida entre usuários.
   * O primeiro usuário segue o segundo.
   * @param {number} seguidor - ID de quem segue.
   * @param {number} seguido - ID de quem é seguido.
   */
  socialAdicionarConexao(seguidor, seguido) {
    this.seguindo[seguidor].push(seguido);
    this.seguidores[seguido].push(seguidor);
  }

  /**
   * [SOCIAL-26] Retorna os usuários que uma pessoa segue.
   * @param {number} id - ID do usuário.
   * @returns {Array<number>} Lista de IDs seguidos.
   */
  socialObterSeguindo(id) {
    return this.seguindo[id];
  }

  /**
   * [SOCIAL-26] Retorna os seguidores de uma pessoa.
   * @param {number} id - ID do usuário.
   * @returns {Array<number>} Lista de IDs seguidores.
   */
  socialObterSeguidores(id) {
    return this.seguidores[id];
  }

  /**
   * [SOCIAL-26] Encontra as comunidades usando busca em largura (BFS).
   * Considera cada conexão como não dirigida.
   * @returns {Array<number>} Tamanhos das comunidades.
   */
  socialEncontrarComunidades() {
    const visitados = new Array(this.seguindo.length).fill(false);
    const comunidades = [];
    let isolados = 0;

    for (let inicio = 1; inicio < this.seguindo.length; inicio++) {
      if (visitados[inicio]) {
        continue;
      }

      // Usuários sem conexões em nenhuma direção são isolados.
      if (
        this.seguindo[inicio].length === 0 &&
        this.seguidores[inicio].length === 0
      ) {
        visitados[inicio] = true;
        isolados++;
        continue;
      }

      const fila = [inicio];
      let frente = 0;
      let tamanho = 0;
      visitados[inicio] = true;

      while (frente < fila.length) {
        const atual = fila[frente];
        frente++;
        tamanho++;

        // Percorre quem o usuário segue.
        for (let i = 0; i < this.seguindo[atual].length; i++) {
          const vizinho = this.seguindo[atual][i];

          if (!visitados[vizinho]) {
            visitados[vizinho] = true;
            fila.push(vizinho);
          }
        }

        // Percorre quem segue o usuário.
        for (let i = 0; i < this.seguidores[atual].length; i++) {
          const vizinho = this.seguidores[atual][i];

          if (!visitados[vizinho]) {
            visitados[vizinho] = true;
            fila.push(vizinho);
          }
        }
      }

      comunidades.push(tamanho);
    }

    // Ordena os tamanhos manualmente, do maior para o menor.
    for (let i = 0; i < comunidades.length - 1; i++) {
      for (let j = i + 1; j < comunidades.length; j++) {
        if (comunidades[j] > comunidades[i]) {
          const temporario = comunidades[i];
          comunidades[i] = comunidades[j];
          comunidades[j] = temporario;
        }
      }
    }

    return { comunidades, isolados };
  }
}

module.exports = GrafoSocial;
