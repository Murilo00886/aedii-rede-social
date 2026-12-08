
// padrão aedlib 2.6

/**
 * [SOCIAL-26] Implementa o algoritmo Merge Sort
 * para ordenar usuários pelo engajamento.
 */
class OrdenadorSocial {
  /**
   * [SOCIAL-26] Compara dois usuários pelo engajamento.
   * Em caso de empate, utiliza ordem alfabética.
   * @param {Object} a - Primeiro usuário.
   * @param {Object} b - Segundo usuário.
   * @returns {number} Resultado da comparação.
   */
  socialComparar(a, b) {
    if (a.engajamento > b.engajamento) return -1;
    if (a.engajamento < b.engajamento) return 1;

    if (a.usuario < b.usuario) return -1;
    if (a.usuario > b.usuario) return 1;

    return 0;
  }

  /**
   * [SOCIAL-26] Intercala duas partes já ordenadas.
   * @param {Array} esquerda - Primeira metade.
   * @param {Array} direita - Segunda metade.
   * @returns {Array} Partes combinadas e ordenadas.
   */
  socialIntercalar(esquerda, direita) {
    const resultado = [];
    let i = 0;
    let j = 0;

    while (i < esquerda.length && j < direita.length) {
      if (this.socialComparar(esquerda[i], direita[j]) <= 0) {
        resultado.push(esquerda[i]);
        i++;
      } else {
        resultado.push(direita[j]);
        j++;
      }
    }

    while (i < esquerda.length) {
      resultado.push(esquerda[i]);
      i++;
    }

    while (j < direita.length) {
      resultado.push(direita[j]);
      j++;
    }

    return resultado;
  }

  /**
   * [SOCIAL-26] Ordena os usuários utilizando Merge Sort.
   * Divide o array em metades e depois intercala os resultados.
   * @param {Array} usuarios - Usuários com engajamento calculado.
   * @returns {Array} Novo array ordenado.
   */
  socialMergeSort(usuarios) {
    if (usuarios.length <= 1) {
      return usuarios.slice();
    }

    const meio = Math.floor(usuarios.length / 2);

    const esquerda = this.socialMergeSort(
      usuarios.slice(0, meio)
    );

    const direita = this.socialMergeSort(
      usuarios.slice(meio)
    );

    return this.socialIntercalar(esquerda, direita);
  }
}

module.exports = OrdenadorSocial;
