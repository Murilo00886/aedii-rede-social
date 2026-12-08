
/*
 * Atividade Final - AED II - Rede Social
 * Arquivo principal do projeto.
 */

const aedlib = require("./aedlib");

const TabelaDispersaSocial = require("./hash");
const GrafoSocial = require("./grafo");
const ArvoreAVLSocial = require("./avl");
const OrdenadorSocial = require("./ordenacao");
const MonteSocial = require("./heap");

// [SOCIAL-26] Exibe erros e sinaliza falha na execução.
function socialErro(mensagem) {
  console.error("Erro: " + mensagem);
  process.exitCode = 1;
}

function main() {
  const [usuarios, seguidores, posts] = aedlib.socialCarregarDados();

  const comando = process.argv[2];
  const argumento = process.argv[3];

  // Cria a tabela hash e insere todos os usuários.
  const tabelaUsuarios = new TabelaDispersaSocial();

  for (let i = 0; i < usuarios.length; i++) {
    const usuario = {
      id: usuarios[i][0],
      usuario: usuarios[i][1],
      nome: usuarios[i][2],
      dataCadastro: usuarios[i][3]
    };

    tabelaUsuarios.socialInserir(usuario);
  }

  // Descobre o maior ID para dimensionar o grafo e os vetores.
  let maiorId = 0;

  for (let i = 0; i < usuarios.length; i++) {
    const id = Number(usuarios[i][0]);

    if (id > maiorId) {
      maiorId = id;
    }
  }

  // Cria o grafo e adiciona todas as conexões.
  const grafo = new GrafoSocial(maiorId);

  for (let i = 0; i < seguidores.length; i++) {
    const seguidor = Number(seguidores[i][0]);
    const seguido = Number(seguidores[i][1]);

    grafo.socialAdicionarConexao(seguidor, seguido);
  }

  // Cria a árvore AVL e insere todos os posts.
  const arvorePosts = new ArvoreAVLSocial();

  for (let i = 0; i < posts.length; i++) {
    const post = {
      id: Number(posts[i][0]),
      autor: Number(posts[i][1]),
      data: posts[i][2],
      curtidas: Number(posts[i][3]),
      texto: posts[i][4]
    };

    arvorePosts.socialInserir(post);
  }

  // Conta seguidores e curtidas de cada usuário.
  const contagemSeguidores = new Array(maiorId + 1).fill(0);
  const somaCurtidas = new Array(maiorId + 1).fill(0);

  for (let i = 0; i < seguidores.length; i++) {
    const idSeguido = Number(seguidores[i][1]);
    contagemSeguidores[idSeguido]++;
  }

  for (let i = 0; i < posts.length; i++) {
    const idAutor = Number(posts[i][1]);
    const curtidas = Number(posts[i][3]);

    somaCurtidas[idAutor] += curtidas;
  }

  // Monta o ranking de engajamento.
  const ranking = [];

  for (let i = 0; i < usuarios.length; i++) {
    const id = Number(usuarios[i][0]);

    ranking.push({
      id: id,
      usuario: usuarios[i][1],
      nome: usuarios[i][2],
      seguidores: contagemSeguidores[id],
      curtidas: somaCurtidas[id],
      engajamento: contagemSeguidores[id] * 2 + somaCurtidas[id]
    });
  }

  const ordenador = new OrdenadorSocial();
  const rankingOrdenado = ordenador.socialMergeSort(ranking);


  // Comando BUSCAR.
  if (comando === "buscar") {
    if (!argumento) {
      socialErro("informe o nome do usuário.");
      return;
    }

    const usuario = tabelaUsuarios.socialBuscar(argumento);

    if (!usuario) {
      socialErro(`Usuário ${argumento} não encontrado.`);
      return;
    }

    let seguindo = 0;
    let seguidoresUsuario = 0;
    let quantidadePosts = 0;

    for (let i = 0; i < seguidores.length; i++) {
      if (seguidores[i][0] === String(usuario.id)) {
        seguindo++;
      }

      if (seguidores[i][1] === String(usuario.id)) {
        seguidoresUsuario++;
      }
    }

    for (let i = 0; i < posts.length; i++) {
      if (posts[i][1] === String(usuario.id)) {
        quantidadePosts++;
      }
    }

    const perfil = {
      usuario: usuario.usuario,
      nome: usuario.nome,
      cadastro: usuario.dataCadastro,
      seguindo: seguindo,
      seguidores: seguidoresUsuario,
      posts: quantidadePosts
    };

    if (process.argv.includes("--json")) {
      console.log(JSON.stringify(perfil, null, 2));
    } else {
      console.log("\n===== PERFIL DO USUÁRIO =====");
      console.log(`Usuário: ${perfil.usuario}`);
      console.log(`Nome: ${perfil.nome}`);
      console.log(`Cadastro: ${perfil.cadastro}`);
      console.log(`Seguindo: ${perfil.seguindo}`);
      console.log(`Seguidores: ${perfil.seguidores}`);
      console.log(`Posts: ${perfil.posts}`);
    }

    return;
  }



  // Comando SUGERIR.
  if (comando === "sugerir") {
    const quantidade = Number(process.argv[4]);
    const formatoJson = process.argv.includes("--json");

    if (!argumento || !Number.isInteger(quantidade) || quantidade <= 0) {
      console.log("Erro: use sugerir @usuario quantidade.");
      return;
    }

    const usuario = tabelaUsuarios.socialBuscar(argumento);

    if (!usuario) {
      socialErro("use sugerir @usuario quantidade.");
      return;
    }

    const idUsuario = Number(usuario.id);
    const seguindo = grafo.socialObterSeguindo(idUsuario);
    const candidatos = [];

    for (let i = 0; i < seguindo.length; i++) {
      const pessoasSeguidas = grafo.socialObterSeguindo(seguindo[i]);

      for (let j = 0; j < pessoasSeguidas.length; j++) {
        const candidato = pessoasSeguidas[j];

        if (
          candidato !== idUsuario &&
          !seguindo.includes(candidato) &&
          !candidatos.includes(candidato)
        ) {
          candidatos.push(candidato);
        }
      }
    }

    const heapSugestoes = new MonteSocial();

    for (let i = 0; i < candidatos.length; i++) {
      const idCandidato = candidatos[i];
      const seguidoresCandidato =
        grafo.socialObterSeguidores(idCandidato);

      let conexoesEmComum = 0;

      for (let j = 0; j < seguindo.length; j++) {
        if (seguidoresCandidato.includes(seguindo[j])) {
          conexoesEmComum++;
        }
      }

      for (let j = 0; j < ranking.length; j++) {
        if (ranking[j].id === idCandidato) {
          const sugestao = {
            usuario: ranking[j].usuario,
            nome: ranking[j].nome,
            conexoesEmComum: conexoesEmComum
          };

          heapSugestoes.socialInserir(sugestao, conexoesEmComum);
          break;
        }
      }
    }

    const sugestoes = [];

    for (
      let i = 0;
      i < quantidade && !heapSugestoes.socialEstaVazia();
      i++
    ) {
      const resultado = heapSugestoes.socialRemover();
      sugestoes.push(resultado.valor);
    }

    if (formatoJson) {
      console.log(JSON.stringify({
        usuario: argumento,
        sugestoes: sugestoes
      }, null, 2));
    } else {
      console.log(`\n===== SUGESTÕES PARA ${argumento} =====`);

      if (sugestoes.length === 0) {
        console.log("Nenhuma sugestão encontrada.");
      }

      for (let i = 0; i < sugestoes.length; i++) {
        const sugestao = sugestoes[i];

        console.log(
          `${i + 1}º - ${sugestao.usuario} | ` +
          `Nome: ${sugestao.nome} | ` +
          `Conexões em comum: ${sugestao.conexoesEmComum}`
        );
      }
    }

    return;
  }


  // Comando COMUNIDADES.
  if (comando === "comunidades") {
    const resultado = grafo.socialEncontrarComunidades();

    if (process.argv.includes("--json")) {
      console.log(JSON.stringify({
        quantidadeComunidades: resultado.comunidades.length,
        usuariosIsolados: resultado.isolados,
        comunidades: resultado.comunidades
      }, null, 2));
    } else {
      console.log("\n===== COMUNIDADES =====");
      console.log(`Comunidades encontradas: ${resultado.comunidades.length}`);
      console.log(`Usuários isolados: ${resultado.isolados}`);
      console.log("Tamanhos das comunidades:", resultado.comunidades);
    }

    return;
  }


  // Comando POSTS_ENTRE.
  if (comando === "posts-entre") {
    const dataInicial = process.argv[3];
    const dataFinal = process.argv[4];

    if (!dataInicial || !dataFinal) {
      socialErro("informe a data inicial e a data final.");
      return;
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(dataInicial) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dataFinal) ||
      Number.isNaN(Date.parse(dataInicial)) ||
      Number.isNaN(Date.parse(dataFinal)) ||
      new Date(dataInicial).toISOString().slice(0, 10) !== dataInicial ||
      new Date(dataFinal).toISOString().slice(0, 10) !== dataFinal ||
      dataInicial > dataFinal
    ) {
      socialErro("informe um intervalo de datas válido.");
      return;
    }

    const resultado = arvorePosts.socialBuscarIntervalo(
      dataInicial,
      dataFinal
    );

    console.log("\n===== POSTS NO PERÍODO =====");
    console.log(`Quantidade de posts: ${resultado.length}`);

    for (let i = 0; i < resultado.length; i++) {
      const post = resultado[i];

      console.log(
        `Post ${post.id} | Autor: ${post.autor} | ` +
        `Data: ${post.data} | Curtidas: ${post.curtidas}`
      );
      console.log(`Texto: ${post.texto}\n`);
    }

    return;
  }


  // Comando RANKING.
  if (comando === "ranking") {
    let limite = 20;
    const formatoJson = process.argv.includes("--json");

    const indiceLimite = process.argv.indexOf("--limite");

    if (indiceLimite !== -1) {
      limite = Number(process.argv[indiceLimite + 1]);

      if (!Number.isInteger(limite) || limite <= 0) {
        socialErro("informe um limite inteiro positivo.");
        return;
      }
    }

    const resultadoRanking = rankingOrdenado.slice(0, limite);

    if (formatoJson) {
      console.log(JSON.stringify(resultadoRanking, null, 2));
    } else {
      console.log("\n===== RANKING DE ENGAJAMENTO =====");

      for (let i = 0; i < resultadoRanking.length; i++) {
        const usuario = resultadoRanking[i];

        console.log(
          `${i + 1}º - ${usuario.usuario} | ` +
          `Engajamento: ${usuario.engajamento} | ` +
          `Seguidores: ${usuario.seguidores} | ` +
          `Curtidas: ${usuario.curtidas}`
        );
      }
    }

    return;
  }



  // Comando TOP_SEGUIDOS.
  if (comando === "top-seguidos") {
    const quantidade = Number(argumento);
    const formatoJson = process.argv.includes("--json");

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      socialErro("informe uma quantidade inteira positiva.");
      return;
    }

    const heapSeguidos = new MonteSocial();

    for (let i = 0; i < ranking.length; i++) {
      heapSeguidos.socialInserir(
        ranking[i],
        ranking[i].seguidores
      );
    }

    const resultadoSeguidos = [];

    for (
      let i = 0;
      i < quantidade && !heapSeguidos.socialEstaVazia();
      i++
    ) {
      const resultado = heapSeguidos.socialRemover();

      resultadoSeguidos.push({
        usuario: resultado.valor.usuario,
        nome: resultado.valor.nome,
        seguidores: resultado.prioridade
      });
    }

    if (formatoJson) {
      console.log(JSON.stringify(resultadoSeguidos, null, 2));
    } else {
      console.log("\n===== USUÁRIOS MAIS SEGUIDOS =====");

      for (let i = 0; i < resultadoSeguidos.length; i++) {
        const usuario = resultadoSeguidos[i];

        console.log(
          `${i + 1}º - ${usuario.usuario} | ` +
          `Seguidores: ${usuario.seguidores}`
        );
      }
    }

    return;
  }



  // Comando TOP_CURTIDOS.
  if (comando === "top-curtidos") {
    const quantidade = Number(argumento);
    const formatoJson = process.argv.includes("--json");

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
      socialErro("informe uma quantidade inteira positiva.");
      return;
    }

    const heapCurtidos = new MonteSocial();

    for (let i = 0; i < posts.length; i++) {
      const post = {
        id: posts[i][0],
        autor: posts[i][1],
        data: posts[i][2],
        curtidas: Number(posts[i][3]),
        texto: posts[i][4]
      };

      heapCurtidos.socialInserir(post, post.curtidas);
    }

    const resultadoCurtidos = [];

    for (
      let i = 0;
      i < quantidade && !heapCurtidos.socialEstaVazia();
      i++
    ) {
      const resultado = heapCurtidos.socialRemover();
      resultadoCurtidos.push(resultado.valor);
    }

    if (formatoJson) {
      console.log(JSON.stringify(resultadoCurtidos, null, 2));
    } else {
      console.log("\n===== POSTS MAIS CURTIDOS =====");

      for (let i = 0; i < resultadoCurtidos.length; i++) {
        const post = resultadoCurtidos[i];

        console.log(
          `${i + 1}º - Post ${post.id} | ` +
          `Autor: ${post.autor} | ` +
          `Curtidas: ${post.curtidas}`
        );

        console.log(`Texto: ${post.texto}\n`);
      }
    }

    return;
  }



  // Comando AJUDA.
  if (comando === "ajuda") {
    console.log("\n===== REDE SOCIAL - AED II =====");
    console.log("\nComandos disponíveis:");
    console.log("buscar @usuario");
    console.log("sugerir @usuario quantidade");
    console.log("comunidades");
    console.log("posts-entre data-inicial data-final");
    console.log("top-seguidos quantidade");
    console.log("top-curtidos quantidade");
    console.log("ranking");
    console.log("ajuda");

    console.log("\nExemplos:");
    console.log("node js/main.js buscar @ana_silva");
    console.log("node js/main.js sugerir @ana_silva 5");
    console.log("node js/main.js comunidades");
    console.log("node js/main.js posts-entre 2025-09-01 2025-09-30");
    console.log("node js/main.js top-seguidos 10");
    console.log("node js/main.js top-curtidos 10");
    console.log("node js/main.js ranking");

    return;
  }


  // Sem comando: mostra um resumo dos dados carregados.
  if (!comando) {
    const resultadoComunidades = grafo.socialEncontrarComunidades();

    console.log(`Usuários carregados: ${usuarios.length}`);
    console.log(`Conexões carregadas: ${seguidores.length}`);
    console.log(`Posts carregados: ${posts.length}`);
    console.log(`Comunidades encontradas: ${resultadoComunidades.comunidades.length}`);
    console.log(`Usuários isolados: ${resultadoComunidades.isolados}`);
    console.log("\nUse um comando: buscar, comunidades, posts-entre, ranking, top-seguidos ou top-curtidos.");
    return;
  }

  socialErro(`Comando desconhecido: ${comando}`);
}

main();
