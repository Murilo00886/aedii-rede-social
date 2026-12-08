
// padrão aedlib 2.6

/**
 * [SOCIAL-26] Implementa uma Max-Heap para organizar elementos
 * de acordo com sua prioridade.
 */
class MonteSocial {
  /**
   * [SOCIAL-26] Inicializa a Heap vazia.
   */
  constructor() {
    this.elementos = [];
  }

  /**
   * [SOCIAL-26] Troca dois elementos de posição.
   * @param {number} i - Primeira posição.
   * @param {number} j - Segunda posição.
   */
  socialTrocar(i, j) {
    const temporario = this.elementos[i];
    this.elementos[i] = this.elementos[j];
    this.elementos[j] = temporario;
  }

  /**
   * [SOCIAL-26] Move um elemento para cima enquanto
   * sua prioridade for maior que a do pai.
   * @param {number} indice - Posição inicial.
   */
  socialSubir(indice) {
    while (indice > 0) {
      const pai = Math.floor((indice - 1) / 2);

      if (
        this.elementos[indice].prioridade <=
        this.elementos[pai].prioridade
      ) {
        break;
      }

      this.socialTrocar(indice, pai);
      indice = pai;
    }
  }

  /**
   * [SOCIAL-26] Move um elemento para baixo para
   * restaurar a propriedade da Max-Heap.
   * @param {number} indice - Posição inicial.
   */
  socialDescer(indice) {
    const tamanho = this.elementos.length;

    while (true) {
      const esquerda = 2 * indice + 1;
      const direita = 2 * indice + 2;
      let maior = indice;

      if (
        esquerda < tamanho &&
        this.elementos[esquerda].prioridade >
        this.elementos[maior].prioridade
      ) {
        maior = esquerda;
      }

      if (
        direita < tamanho &&
        this.elementos[direita].prioridade >
        this.elementos[maior].prioridade
      ) {
        maior = direita;
      }

      if (maior === indice) {
        break;
      }

      this.socialTrocar(indice, maior);
      indice = maior;
    }
  }

  /**
   * [SOCIAL-26] Insere um elemento na Heap.
   * @param {*} valor - Elemento que será armazenado.
   * @param {number} prioridade - Prioridade do elemento.
   */
  socialInserir(valor, prioridade) {
    this.elementos.push({ valor, prioridade });
    this.socialSubir(this.elementos.length - 1);
  }

  /**
   * [SOCIAL-26] Remove e retorna o elemento de maior prioridade.
   * @returns {Object|null} Elemento removido ou null.
   */
  socialRemover() {
    if (this.elementos.length === 0) {
      return null;
    }

    if (this.elementos.length === 1) {
      return this.elementos.pop();
    }

    const maior = this.elementos[0];
    this.elementos[0] = this.elementos.pop();

    this.socialDescer(0);

    return maior;
  }

  /**
   * [SOCIAL-26] Consulta o elemento de maior prioridade.
   * @returns {Object|null} Elemento do topo.
   */
  socialObterTopo() {
    if (this.elementos.length === 0) {
      return null;
    }

    return this.elementos[0];
  }

  /**
   * [SOCIAL-26] Retorna a quantidade de elementos.
   * @returns {number} Tamanho da Heap.
   */
  socialTamanho() {
    return this.elementos.length;
  }

  /**
   * [SOCIAL-26] Verifica se a Heap está vazia.
   * @returns {boolean} Verdadeiro se estiver vazia.
   */
  socialEstaVazia() {
    return this.elementos.length === 0;
  }
}

module.exports = MonteSocial;
