# Relatório — Atividade Final de AED II
## Rede Social

### 1. Introdução

O projeto consiste no desenvolvimento de um sistema de rede social utilizando JavaScript e Node.js. O objetivo é aplicar estruturas de dados e algoritmos estudados na disciplina de Algoritmos e Estruturas de Dados II.

O sistema utiliza os dados fornecidos em arquivos CSV para realizar consultas, sugestões de usuários, identificação de comunidades, pesquisas de publicações e geração de rankings.

### 2. Organização do projeto

O projeto foi organizado em módulos, cada um responsável por uma estrutura de dados:

- `aedlib.js`: responsável pela leitura e carregamento dos arquivos CSV.
- `hash.js`: implementação da tabela de dispersão para localizar usuários.
- `grafo.js`: implementação do grafo para representar as relações entre usuários.
- `heap.js`: implementação do monte (heap) para selecionar os maiores valores.
- `avl.js`: implementação da árvore AVL para organizar e consultar publicações por data.
- `ordenacao.js`: implementação do algoritmo Merge Sort para ordenar os rankings.
- `main.js`: responsável por integrar as estruturas e executar os comandos do sistema.

### 3. Estruturas de dados utilizadas

#### 3.1 Tabela de dispersão (Hash)

Foi implementada uma tabela de dispersão para armazenar e localizar usuários por meio de seus nomes de usuário.

A estrutura utiliza uma função hash e tratamento de colisões por encadeamento.

A busca possui custo médio O(1), podendo chegar a O(n) no pior caso.

#### 3.2 Grafo

O grafo representa as relações entre os usuários da rede social.

As conexões são armazenadas por listas de adjacência, permitindo consultar quem cada usuário segue e quem o segue.

A estrutura também é utilizada para identificar comunidades por meio de busca em largura (BFS), considerando as conexões como não direcionadas nessa análise.

A identificação das comunidades possui complexidade O(V + E), sendo V o número de usuários e E o número de conexões.

#### 3.3 Monte (Heap)

Foi implementado um heap máximo para selecionar elementos com maiores prioridades.

Essa estrutura é utilizada nas sugestões de usuários, no ranking de usuários com mais seguidores e na seleção das publicações mais curtidas.

As operações de inserção e remoção possuem complexidade O(log n).

#### 3.4 Árvore AVL

A árvore AVL é utilizada para armazenar publicações organizadas por data.

A estrutura mantém o balanceamento por meio de rotações, permitindo consultas eficientes por intervalo de datas.

A inserção possui complexidade O(log n). A consulta por intervalo percorre os caminhos necessários da árvore e retorna as publicações dentro do período informado.

#### 3.5 Algoritmo Merge Sort

Foi implementado o Merge Sort para ordenar os usuários de acordo com o engajamento.

O algoritmo possui complexidade O(n log n), garantindo uma ordenação eficiente.

Em caso de empate no engajamento, os usuários são ordenados alfabeticamente pelo nome de usuário.

### 4. Funcionalidades implementadas

O sistema disponibiliza os seguintes comandos:

- `buscar`: consulta os dados de um usuário.
- `sugerir`: recomenda usuários com base nas conexões da rede.
- `comunidades`: identifica grupos de usuários conectados.
- `posts-entre`: consulta publicações em um intervalo de datas.
- `top-seguidos`: apresenta os usuários com mais seguidores.
- `top-curtidos`: apresenta as publicações com mais curtidas.
- `ranking`: apresenta os usuários ordenados por engajamento.
- `ajuda`: apresenta os comandos disponíveis e exemplos de utilização.

Também foi implementada a possibilidade de executar os comandos por argumentos no terminal e retornar resultados em formato JSON por meio da opção `--json`, nas funcionalidades que oferecem esse formato.

### 5. Critério de engajamento

O engajamento dos usuários é calculado utilizando a seguinte fórmula:

**Engajamento = (número de seguidores × 2) + total de curtidas nas publicações do usuário.**

O ranking apresenta os usuários em ordem decrescente de engajamento, considerando o nome de usuário em ordem alfabética como critério de desempate.

### 6. Testes realizados

Foram realizados testes manuais no terminal para verificar o funcionamento das funcionalidades implementadas.

Entre os testes realizados estão:

- Busca de usuários existentes.
- Busca de usuários inexistentes.
- Sugestões de novos usuários.
- Identificação de comunidades.
- Consulta de publicações por intervalo de datas.
- Listagem dos usuários com mais seguidores.
- Listagem das publicações mais curtidas.
- Geração do ranking de engajamento.
- Execução dos comandos com parâmetros inválidos.
- Verificação de comandos inexistentes.
- Verificação dos códigos de saída em situações de erro.

Os testes realizados apresentaram os resultados esperados.

### 7. Conclusão

O desenvolvimento do projeto permitiu aplicar, na prática, diferentes estruturas de dados e algoritmos estudados na disciplina de Algoritmos e Estruturas de Dados II.

A implementação foi dividida em módulos para facilitar a organização, manutenção e compreensão do código.

Com o desenvolvimento da tabela de dispersão, grafo, heap, árvore AVL e Merge Sort, foi possível construir um sistema capaz de realizar consultas e operações sobre os dados da rede social de maneira organizada e eficiente.