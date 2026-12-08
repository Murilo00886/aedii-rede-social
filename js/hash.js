
// padrão aedlib 2.6

/**
 * [SOCIAL-26] Implementa uma tabela hash para armazenar e buscar usuários.
 * Utiliza encadeamento separado para tratar colisões.
 */
class TabelaDispersaSocial {
  /**
   * [SOCIAL-26] Inicializa a tabela com listas de encadeamento.
   * @param {number} capacidade - Quantidade de posições da tabela.
   */
  constructor(capacidade = 4099) {
    this.capacidade = capacidade;
    this.tabela = new Array(capacidade);

    for (let i = 0; i < capacidade; i++) {
      this.tabela[i] = [];
    }
  }

  /**
   * [SOCIAL-26] Calcula a posição hash de um usuário.
   * Utiliza uma função polinomial sobre os caracteres.
   * @param {string} usuario - Nome do usuário.
   * @returns {number} Índice da tabela.
   */
  socialHash(usuario) {
    let hash = 0;

    for (let i = 0; i < usuario.length; i++) {
      hash = (hash * 31 + usuario.charCodeAt(i))
        % this.capacidade;
    }

    return hash;
  }

  /**
   * [SOCIAL-26] Insere um usuário na tabela hash.
   * Se houver colisão, utiliza uma lista no mesmo índice.
   * @param {Object} usuario - Dados do usuário.
   * @returns {boolean} Indica se foi inserido.
   */
  socialInserir(usuario) {
    const indice = this.socialHash(usuario.usuario);
    const lista = this.tabela[indice];

    for (let i = 0; i < lista.length; i++) {
      if (lista[i].usuario === usuario.usuario) {
        return false;
      }
    }

    lista.push(usuario);
    return true;
  }

  /**
   * [SOCIAL-26] Busca um usuário pelo nome de usuário.
   * @param {string} nomeUsuario - Identificador iniciado por @.
   * @returns {Object|null} Usuário encontrado ou null.
   */
  socialBuscar(nomeUsuario) {
    const indice = this.socialHash(nomeUsuario);
    const lista = this.tabela[indice];

    for (let i = 0; i < lista.length; i++) {
      if (lista[i].usuario === nomeUsuario) {
        return lista[i];
      }
    }

    return null;
  }
}

module.exports = TabelaDispersaSocial;
