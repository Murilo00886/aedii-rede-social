
// padrão aedlib 2.6

/**
 * [SOCIAL-26] Representa um nó da árvore AVL.
 * Cada nó armazena uma data e todos os posts dessa data.
 */
class NoArvoreSocial {
  /**
   * [SOCIAL-26] Cria um nó com uma data e um post.
   * @param {string} data - Data do post no formato AAAA-MM-DD.
   * @param {Object} post - Dados da publicação.
   */
  constructor(data, post) {
    this.data = data;
    this.posts = [post];
    this.esquerda = null;
    this.direita = null;
    this.altura = 1;
  }
}

/**
 * [SOCIAL-26] Implementa uma árvore AVL indexada pela data dos posts.
 * Mantém a árvore balanceada através de rotações.
 */
class ArvoreAVLSocial {
  /**
   * [SOCIAL-26] Inicializa uma árvore AVL vazia.
   */
  constructor() {
    this.raiz = null;
  }

  /**
   * [SOCIAL-26] Retorna a altura de um nó.
   * @param {NoArvoreSocial|null} no - Nó consultado.
   * @returns {number} Altura do nó.
   */
  socialAltura(no) {
    return no === null ? 0 : no.altura;
  }

  /**
   * [SOCIAL-26] Calcula o fator de balanceamento de um nó.
   * @param {NoArvoreSocial} no - Nó consultado.
   * @returns {number} Diferença entre as alturas.
   */
  socialFatorBalanceamento(no) {
    if (no === null) return 0;

    return this.socialAltura(no.esquerda) -
           this.socialAltura(no.direita);
  }

  /**
   * [SOCIAL-26] Atualiza a altura de um nó após modificações.
   * @param {NoArvoreSocial} no - Nó atualizado.
   */
  socialAtualizarAltura(no) {
    no.altura = 1 + Math.max(
      this.socialAltura(no.esquerda),
      this.socialAltura(no.direita)
    );
  }

  /**
   * [SOCIAL-26] Realiza uma rotação simples à direita.
   * Reorganiza a subárvore para corrigir o desbalanceamento.
   * @param {NoArvoreSocial} y - Raiz da subárvore.
   * @returns {NoArvoreSocial} Nova raiz.
   */
  socialRotacaoDireita(y) {
    const x = y.esquerda;
    const temporario = x.direita;

    x.direita = y;
    y.esquerda = temporario;

    this.socialAtualizarAltura(y);
    this.socialAtualizarAltura(x);

    return x;
  }

  /**
   * [SOCIAL-26] Realiza uma rotação simples à esquerda.
   * @param {NoArvoreSocial} x - Raiz da subárvore.
   * @returns {NoArvoreSocial} Nova raiz.
   */
  socialRotacaoEsquerda(x) {
    const y = x.direita;
    const temporario = y.esquerda;

    y.esquerda = x;
    x.direita = temporario;

    this.socialAtualizarAltura(x);
    this.socialAtualizarAltura(y);

    return y;
  }

  /**
   * [SOCIAL-26] Insere um post recursivamente na árvore AVL.
   * Rebalanceia a árvore quando necessário.
   * @param {NoArvoreSocial|null} no - Nó atual.
   * @param {string} data - Data do post.
   * @param {Object} post - Dados do post.
   * @returns {NoArvoreSocial} Raiz atualizada.
   */
  socialInserirNo(no, data, post) {
    if (no === null) {
      return new NoArvoreSocial(data, post);
    }

    if (data < no.data) {
      no.esquerda = this.socialInserirNo(no.esquerda, data, post);
    } else if (data > no.data) {
      no.direita = this.socialInserirNo(no.direita, data, post);
    } else {
      // Datas iguais compartilham o mesmo nó.
      no.posts.push(post);
      return no;
    }

    this.socialAtualizarAltura(no);

    const fator = this.socialFatorBalanceamento(no);

    // Caso esquerda-esquerda.
    if (fator > 1 && data < no.esquerda.data) {
      return this.socialRotacaoDireita(no);
    }

    // Caso direita-direita.
    if (fator < -1 && data > no.direita.data) {
      return this.socialRotacaoEsquerda(no);
    }

    // Caso esquerda-direita.
    if (fator > 1 && data > no.esquerda.data) {
      no.esquerda = this.socialRotacaoEsquerda(no.esquerda);
      return this.socialRotacaoDireita(no);
    }

    // Caso direita-esquerda.
    if (fator < -1 && data < no.direita.data) {
      no.direita = this.socialRotacaoDireita(no.direita);
      return this.socialRotacaoEsquerda(no);
    }

    return no;
  }

  /**
   * [SOCIAL-26] Insere um post na árvore AVL.
   * @param {Object} post - Post contendo a propriedade data.
   */
  socialInserir(post) {
    this.raiz = this.socialInserirNo(
      this.raiz,
      post.data,
      post
    );
  }

  /**
   * [SOCIAL-26] Busca posts dentro de um intervalo de datas.
   * Percorre somente os ramos que podem conter datas válidas.
   * @param {NoArvoreSocial|null} no - Nó atual.
   * @param {string} inicio - Data inicial inclusiva.
   * @param {string} fim - Data final inclusiva.
   * @param {Array} resultado - Lista de posts encontrados.
   */
  socialBuscarIntervaloNo(no, inicio, fim, resultado) {
    if (no === null) return;

    // Só visita a esquerda se ela puder conter datas do intervalo.
    if (inicio < no.data) {
      this.socialBuscarIntervaloNo(
        no.esquerda, inicio, fim, resultado
      );
    }

    // Inclui todos os posts cuja data está no intervalo.
    if (no.data >= inicio && no.data <= fim) {
      for (let i = 0; i < no.posts.length; i++) {
        resultado.push(no.posts[i]);
      }
    }

    // Só visita a direita se ela puder conter datas do intervalo.
    if (fim > no.data) {
      this.socialBuscarIntervaloNo(
        no.direita, inicio, fim, resultado
      );
    }
  }

  /**
   * [SOCIAL-26] Retorna os posts entre duas datas, inclusive.
   * A travessia em ordem já produz as datas cronologicamente.
   * @param {string} inicio - Data inicial AAAA-MM-DD.
   * @param {string} fim - Data final AAAA-MM-DD.
   * @returns {Array} Posts encontrados.
   */
  socialBuscarIntervalo(inicio, fim) {
    const resultado = [];

    if (inicio > fim) {
      return resultado;
    }

    this.socialBuscarIntervaloNo(
      this.raiz, inicio, fim, resultado
    );

    return resultado;
  }
}

module.exports = ArvoreAVLSocial;
