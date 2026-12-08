const TODAS_HABILIDADES = [
  "Atendimento",
  "Vendas",
  "Excel",
  "Logística",
  "Cozinha",
  "Informática básica",
  "Programação",
  "Design",
  "Costura",
  "Construção civil",
  "Cuidador",
  "Comunicação",
  "Contabilidade",
  "Idiomas",
  "Motorista",
];
const estado = {
  tab: "inicio",
  me: {
    nome: "Seu Nome",
    cidade: "Porto Alegre, RS",
    status: "Em busca",
    bio: "Em transição de carreira, aberto a novas oportunidades.",
    habilidades: ["Atendimento", "Informática básica", "Comunicação"],
  },
  candidaturas: {},
  salvas: {},
  mentoresSolicitados: {},
  concluidos: {},
  apoiados: {},
  posts: [
    {
      id: 1,
      autor: "Marina Souza",
      cidade: "Recife, PE",
      texto:
        "Fiquei 14 meses desempregada. O que me ajudou foi aprender Excel por um curso gratuito e pedir mentoria aqui no Elo. Hoje trabalho em um escritório de contabilidade. Não desistam!",
      apoios: 128,
      tag: "História de superação",
    },
    {
      id: 2,
      autor: "Padaria Pão Quente",
      cidade: "Manaus, AM",
      texto:
        "Estamos contratando 3 auxiliares de padaria. Aceitamos candidatos sem experiência, damos treinamento no primeiro mês.",
      apoios: 42,
      tag: "Vaga aberta",
    },
    {
      id: 3,
      autor: "Carlos Mendes",
      cidade: "São Paulo, SP",
      texto:
        "Dica para entrevistas: conte uma história real em que você resolveu um problema. Vale mais do que listar qualidades.",
      apoios: 77,
      tag: "Dica",
    },
  ],
  vagas: [
    {
      id: 1,
      titulo: "Auxiliar administrativo",
      empresa: "Contabilidade Alfa",
      local: "Porto Alegre, RS",
      modalidade: "Presencial",
      exigeExperiencia: false,
      habilidades: ["Excel", "Informática básica", "Comunicação"],
      salario: "R$ 2.100",
    },
    {
      id: 2,
      titulo: "Atendente de loja",
      empresa: "Moda Sul",
      local: "Porto Alegre, RS (Centro Histórico)",
      modalidade: "Presencial",
      exigeExperiencia: false,
      habilidades: ["Atendimento", "Vendas", "Comunicação"],
      salario: "R$ 1.800",
    },
    {
      id: 3,
      titulo: "Desenvolvedor júnior",
      empresa: "TechNorte",
      local: "Remoto",
      modalidade: "Remoto",
      exigeExperiencia: true,
      habilidades: ["Programação", "Idiomas", "Informática básica"],
      salario: "R$ 4.500",
    },
    {
      id: 4,
      titulo: "Auxiliar de logística",
      empresa: "Rápido Log",
      local: "Canoas, RS · ~15 km de Porto Alegre",
      modalidade: "Presencial",
      exigeExperiencia: false,
      habilidades: ["Logística", "Informática básica"],
      salario: "R$ 2.200",
    },
    {
      id: 5,
      titulo: "Designer gráfico",
      empresa: "Studio Cor",
      local: "Remoto",
      modalidade: "Remoto",
      exigeExperiencia: true,
      habilidades: ["Design", "Comunicação"],
      salario: "R$ 3.200",
    },
    {
      id: 6,
      titulo: "Cuidador de idosos",
      empresa: "Casa Serena",
      local: "Porto Alegre, RS (Menino Deus)",
      modalidade: "Presencial",
      exigeExperiencia: false,
      habilidades: ["Cuidador", "Comunicação"],
      salario: "R$ 2.000",
    },
    {
      id: 7,
      titulo: "Ajudante de cozinha",
      empresa: "Restaurante Sabor",
      local: "Porto Alegre, RS (Cidade Baixa)",
      modalidade: "Presencial",
      exigeExperiencia: false,
      habilidades: ["Cozinha", "Atendimento"],
      salario: "R$ 1.700",
    },
  ],
  cursos: [
    {
      id: 1,
      titulo: "Excel do zero ao intermediário",
      organizacao: "Parceria Senac/SENAI",
      carga: "20h",
      habilidade: "Excel",
    },
    {
      id: 2,
      titulo: "Informática básica",
      organizacao: "Curso gratuito online",
      carga: "12h",
      habilidade: "Informática básica",
    },
    {
      id: 3,
      titulo: "Atendimento ao cliente",
      organizacao: "Sebrae",
      carga: "8h",
      habilidade: "Atendimento",
    },
    {
      id: 4,
      titulo: "Lógica de programação",
      organizacao: "Plataforma aberta",
      carga: "30h",
      habilidade: "Programação",
    },
    {
      id: 5,
      titulo: "Como montar um currículo e se preparar para entrevistas",
      organizacao: "Elo Academia",
      carga: "3h",
      habilidade: "Comunicação",
    },
  ],
  mentores: [
    {
      id: 1,
      nome: "Ana Ribeiro",
      cargo: "Analista de RH",
      a: "Currículo e entrevistas",
    },
    {
      id: 2,
      nome: "Paulo Teixeira",
      cargo: "Gerente de logística",
      a: "Logística e operações",
    },
    {
      id: 3,
      nome: "Júlia Campos",
      cargo: "Desenvolvedora sênior",
      a: "Tecnologia e transição de carreira",
    },
  ],
  regioes: [
    ["Norte", 7.1],
    ["Nordeste", 8.4],
    ["Sudeste", 6.5],
    ["Sul", 4.3],
    ["Centro-Oeste", 5.2],
  ],
  faixasEtarias: [
    ["14–17 anos", 22],
    ["18–24 anos", 14],
    ["25–39 anos", 6.5],
    ["40–59 anos", 4],
    ["60+ anos", 2.8],
  ],
};
const el = (s) => document.querySelector(s);
const iniciais = (nome) =>
  nome
    .split(" ")
    .map((x) => x[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
function toast(mensagem) {
  const caixa = el("#toast");
  caixa.textContent = mensagem;
  caixa.classList.add("visivel");
  setTimeout(() => caixa.classList.remove("visivel"), 2200);
}
function compatibilidade(vaga) {
  const acertos = vaga.habilidades.filter((k) => estado.me.habilidades.includes(k)).length;
  return Math.round((acertos / vaga.habilidades.length) * 100);
}
const ABAS = [
  ["inicio", "Início"],
  ["vagas", "Vagas"],
  ["aprender", "Capacitação"],
  ["mentoria", "Mentoria"],
  ["painel", "Painel"],
  ["curriculo", "Currículo"],
  ["perfil", "Perfil"],
  ["sobre", "Sobre"],
];
function desenharMenu() {
  el("#nav").innerHTML = ABAS.map(
    ([k, l]) =>
      `<button class="${estado.tab == k ? "ativo" : ""}" onclick="irPara('${k}')">${l}</button>`,
  ).join("");
}
function irPara(aba) {
  estado.tab = aba;
  render();
  window.scrollTo(0, 0);
}
function desenharLateral() {
  const eu = estado.me;
  el("#side").innerHTML =
    `<div class="cartao"><div class="linha"><div class="avatar">${iniciais(eu.nome)}</div><div><h3>${escapar(eu.nome)}</h3><div class="suave">${escapar(eu.cidade)}</div></div></div>
<p style="margin:12px 0 6px"><span class="etiqueta alerta">${eu.status}</span></p>
<div class="suave">Habilidades: ${eu.habilidades.length}</div>
<div class="suave" style="margin-top:6px">Candidaturas: ${Object.keys(estado.candidaturas).length} · Cursos: ${Object.keys(estado.concluidos).length}</div><div class="barra" style="margin-top:8px"><i style="width:${(Object.keys(estado.concluidos).length / estado.cursos.length) * 100}%"></i></div>
<button class="botao contorno" style="margin-top:12px;width:100%" onclick="irPara('perfil')">Editar perfil</button><button class="botao contorno" style="margin-top:10px;width:100%" onclick="sair()">Sair</button></div>
<div class="cartao"><h3>Por que o Elo?</h3><p class="suave" style="margin:6px 0 0">Aqui o seu valor está nas habilidades, não só no currículo. Conectamos quem busca trabalho a vagas, cursos e mentores.</p></div>`;
}
function inicio() {
  return (
    `<div class="cartao destaque"><h1>Seu valor está nas habilidades, não só no currículo.</h1><p>Vagas ordenadas pela sua compatibilidade, cursos gratuitos e mentoria de quem já chegou lá.</p><button class="botao branco" onclick="irPara('vagas')">Ver vagas para mim</button><button class="botao branco contorno" onclick="irPara('aprender')">Começar um curso</button></div><div class="cartao"><textarea id="np" placeholder="Compartilhe uma dica, conquista ou vaga..."></textarea>
<div style="text-align:right;margin-top:8px"><button class="botao" onclick="publicar()">Publicar</button></div></div>` +
    estado.posts
      .map(
        (
          p,
        ) => `<div class="cartao"><div class="linha"><div class="avatar">${iniciais(p.autor)}</div><div><h3>${escapar(p.autor)}</h3><div class="suave">${escapar(p.cidade)}</div></div></div>
<p style="margin:12px 0 6px">${escapar(p.texto)}</p><span class="etiqueta ${p.tag == "Vaga aberta" ? "alerta" : ""}">${p.tag}</span>
<div class="acoes"><button class="${estado.apoiados[p.id] ? "ativo" : ""}" onclick="apoiar(${p.id})">Apoiar (${p.apoios + (estado.apoiados[p.id] ? 1 : 0)})</button><button onclick="toast('Compartilhado com sua rede')">Compartilhar</button></div></div>`,
      )
      .join("")
  );
}
function publicar() {
  const texto = el("#np").value.trim();
  if (!texto) return toast("Escreva algo primeiro");
  estado.posts.unshift({
    id: Date.now(),
    autor: estado.me.nome,
    cidade: estado.me.cidade,
    texto: texto,
    apoios: 0,
    tag: "Publicação",
  });
  render();
}
function apoiar(id) {
  estado.apoiados[id] = !estado.apoiados[id];
  render();
}
const REGIOES = ["Porto Alegre primeiro", "Só Porto Alegre", "Grande Porto Alegre", "Remoto"],
  ordemRegiao = (vaga) =>
    vaga.local.startsWith("Porto Alegre") ? 0 : vaga.modalidade == "Remoto" ? 2 : 1;
function filtrarVagas() {
  const busca = (estado.busca || "").toLowerCase(),
    regiao = estado.regiao || REGIOES[0];
  return estado.vagas
    .filter(
      (vaga) =>
        (vaga.titulo + vaga.empresa + vaga.local).toLowerCase().includes(busca) &&
        (!estado.modalidade || vaga.modalidade == estado.modalidade) &&
        (!estado.semExperiencia || !vaga.exigeExperiencia) &&
        (regiao == REGIOES[0] || REGIOES.indexOf(regiao) - 1 == ordemRegiao(vaga)),
    )
    .sort((a, b) => ordemRegiao(a) - ordemRegiao(b) || compatibilidade(b) - compatibilidade(a));
}
function htmlListaVagas() {
  const L = filtrarVagas(),
    limite = estado.limiteVagas || 12;
  return (
    `<div class="suave" style="margin:0 4px 10px">${L.length} vagas encontradas · Porto Alegre aparece primeiro</div>` +
    cartoesVagas(L.slice(0, limite)) +
    (L.length > limite
      ? `<button class="botao contorno" style="width:100%" onclick="estado.limiteVagas=${limite}+12;atualizarListaVagas()">Mostrar mais vagas (${L.length - limite})</button>`
      : "")
  );
}
function atualizarListaVagas() {
  el("#vl").innerHTML = htmlListaVagas();
}
function vagas() {
  const modalidade = estado.modalidade || "",
    semExperiencia = estado.semExperiencia,
    regiao = estado.regiao || REGIOES[0];
  return `<div class="cartao"><h2>Vagas para você</h2><div class="filtros"><input placeholder="Buscar cargo, empresa ou bairro" value="${escapar(estado.busca || "")}" oninput="estado.busca=this.value;estado.limiteVagas=12;atualizarListaVagas()"><select onchange="estado.regiao=this.value;estado.limiteVagas=12;atualizarListaVagas()">${REGIOES.map((x) => `<option ${regiao == x ? "selected" : ""}>${x}</option>`).join("")}</select><select onchange="estado.modalidade=this.value;estado.limiteVagas=12;atualizarListaVagas()"><option value="">Todas as modalidades</option><option ${modalidade == "Remoto" ? "selected" : ""}>Remoto</option><option ${modalidade == "Presencial" ? "selected" : ""}>Presencial</option></select></div>
<label class="suave"><input type="checkbox" style="width:auto" ${semExperiencia ? "checked" : ""} onchange="estado.semExperiencia=this.checked;estado.limiteVagas=12;atualizarListaVagas()"> Mostrar só vagas sem exigência de experiência</label>
<div class="nota">Diferencial do Elo: priorizamos as vagas de Porto Alegre e, dentro de cada região, ordenamos pela compatibilidade com as suas habilidades.</div></div><div id="vl">${htmlListaVagas()}</div>`;
}
function cartoesVagas(lista) {
  return lista.length
    ? lista
        .map((vaga) => {
          const m = compatibilidade(vaga),
            miss = vaga.habilidades.filter((k) => !estado.me.habilidades.includes(k));
          return `<div class="cartao"><div class="linha" style="justify-content:space-between;align-items:flex-start"><div><h3>${vaga.titulo}</h3><div class="suave">${vaga.empresa} · ${vaga.local} · ${vaga.modalidade}</div></div><div class="compat">${m}%</div></div>
<div class="barra" style="margin:8px 0"><i style="width:${m}%"></i></div>
<div>${vaga.habilidades.map((k) => `<span class="etiqueta ${estado.me.habilidades.includes(k) ? "" : "alerta"}">${k}</span>`).join("")}${vaga.exigeExperiencia ? "" : '<span class="etiqueta">Sem experiência</span>'}</div>
<div class="suave" style="margin-top:6px">Salário: ${vaga.salario}${miss.length ? " · Falta desenvolver: " + miss.join(", ") : " · Você tem todas as habilidades!"}</div>
<div class="acoes"><button class="botao" ${estado.candidaturas[vaga.id] ? "disabled" : ""} onclick="candidatar(${vaga.id})">${estado.candidaturas[vaga.id] ? "Candidatura enviada ✓" : "Candidatar-se"}</button>
<button class="botao contorno" onclick="salvarVaga(${vaga.id})">${estado.salvas[vaga.id] ? "Salva" : "Salvar"}</button>${miss.length ? `<button class="botao contorno" onclick="estado.vagaAlvo=${vaga.id};irPara('aprender')">Ver trilha de cursos</button>` : ""}</div></div>`;
        })
        .join("")
    : '<div class="cartao suave">Nenhuma vaga encontrada.</div>';
}
function candidatar(id) {
  estado.candidaturas[id] = 1;
  toast("Candidatura enviada!");
  render();
}
function salvarVaga(id) {
  estado.salvas[id] = !estado.salvas[id];
  render();
}
function aprender() {
  if (estado.aulaAberta) return telaAula();
  const pend = estado.cursos
      .filter(
        (curso) =>
          !estado.concluidos[curso.id] && !estado.me.habilidades.includes(curso.habilidade),
      )
      .sort((a, b) => demanda(b) - demanda(a)),
    recomendado = pend[0],
    alvo = estado.vagas.find((vaga) => vaga.id == estado.vagaAlvo),
    opcoes = estado.vagas
      .slice()
      .sort((a, b) => ordemRegiao(a) - ordemRegiao(b) || compatibilidade(b) - compatibilidade(a))
      .slice(0, 25),
    feitos = Object.keys(estado.concluidos).length;
  return (
    `<div class="cartao"><h2>Capacitação gratuita</h2><p class="suave" style="margin:0">Cada aula tem uma explicação curta e uma pergunta para fixar o conteúdo. Ao terminar, a habilidade entra no seu perfil e melhora a compatibilidade com as vagas.</p>
<div class="suave" style="margin-top:10px">Seu progresso: ${feitos} de ${estado.cursos.length} cursos</div><div class="barra"><i style="width:${(feitos / estado.cursos.length) * 100}%"></i></div></div>
<div class="cartao"><h3>Trilha para uma vaga</h3><select style="margin-top:8px" onchange="estado.vagaAlvo=+this.value||null;render()"><option value="">Escolha uma vaga-alvo</option>${(alvo && !opcoes.includes(alvo) ? opcoes.concat(alvo) : opcoes).map((vaga) => `<option value="${vaga.id}" ${vaga.id == estado.vagaAlvo ? "selected" : ""}>${vaga.titulo} – ${vaga.empresa} (${compatibilidade(vaga)}%)</option>`).join("")}</select>
${alvo ? htmlTrilha(alvo) : '<div class="nota">Escolha uma vaga e veja quais cursos faltam para chegar a 100% de compatibilidade.</div>'}</div>
${recomendado ? `<div class="cartao" style="border-color:var(--cor)"><span class="etiqueta">Recomendado para você</span><h3 style="margin-top:6px">${recomendado.titulo}</h3><div class="suave">Desenvolve ${recomendado.habilidade}, habilidade pedida em ${demanda(recomendado)} das ${estado.vagas.length} vagas.</div></div>` : ""}` +
    estado.cursos.map(cartaoCurso).join("")
  );
}
const AULAS = {
  1: [
    [
      "Planilhas e células",
      "Uma planilha é uma grade de <b>linhas</b> (números) e <b>colunas</b> (letras). O cruzamento entre as duas é uma <b>célula</b>, identificada pelo endereço: <b>B3</b> é a coluna B, linha 3. Use a primeira linha como cabeçalho (Nome, Valor, Data) e digite os dados abaixo dela.",
      "Qual é o endereço da célula na coluna C, linha 5?",
      ["C5", "5C", "C-5"],
      0,
    ],
    [
      "Fórmulas essenciais",
      "Toda fórmula começa com <b>=</b>. <b>=SOMA(B2:B6)</b> soma de B2 até B6; <b>=MÉDIA(B2:B6)</b> calcula a média; <b>=B2*C2</b> multiplica duas células. Se um número mudar, o resultado se atualiza sozinho.",
      "Qual fórmula soma os valores de A1 até A10?",
      ["=A1+A10", "=SOMA(A1:A10)", "SOMA(A1:A10)"],
      1,
    ],
    [
      "Tabelas e gráficos",
      "Selecione a tabela e use <b>Inserir &gt; Gráfico</b>. Colunas comparam categorias (vendas por produto), <b>linhas</b> mostram evolução no tempo (vendas mês a mês) e pizza mostra partes de um total. Sempre dê um título ao gráfico.",
      "Qual gráfico mostra melhor a evolução das vendas mês a mês?",
      ["Pizza", "Nenhum, só tabela", "Linhas"],
      2,
    ],
  ],
  2: [
    [
      "Computador e internet",
      "O <b>hardware</b> é a parte física (tela, teclado, processador); o <b>software</b> são os programas. O <b>navegador</b> (Chrome, Edge, Firefox) é o programa que abre sites, e cada site tem um endereço, como www.exemplo.com.br, digitado na barra de endereços.",
      "O Chrome é um exemplo de quê?",
      ["Hardware", "Site", "Navegador (software)"],
      2,
    ],
    [
      "E-mail e documentos",
      "Um e-mail tem <b>Para</b> (quem recebe), <b>Assunto</b> (resumo claro do conteúdo) e a mensagem. Anexos são arquivos enviados junto. Salve seus documentos em pastas, com nomes claros como Curriculo_Maria.pdf, para achar depois.",
      "Para que serve o campo Assunto?",
      ["Resumir do que trata o e-mail", "Informar quem recebe", "Anexar arquivos"],
      0,
    ],
    [
      "Segurança digital",
      "Use senhas longas e diferentes em cada site e ative a <b>verificação em duas etapas</b>. O <b>phishing</b> são mensagens falsas, com links que pedem senhas ou dados. Na dúvida, não clique: acesse o site oficial digitando o endereço.",
      "Chega uma mensagem do “banco” com um link pedindo sua senha. O que fazer?",
      [
        "Clicar e informar rápido",
        "Não clicar e entrar no site oficial digitando o endereço",
        "Encaminhar aos amigos",
      ],
      1,
    ],
  ],
  3: [
    [
      "Postura e escuta",
      "Bom atendimento começa por cumprimentar, olhar nos olhos e ouvir sem interromper. Use a <b>escuta ativa</b>: repita com suas palavras o que entendeu (“Então você quer trocar o produto, certo?”) para confirmar antes de responder.",
      "O que é escuta ativa?",
      [
        "Falar mais alto",
        "Ouvir e confirmar o que entendeu",
        "Responder antes de o cliente terminar",
      ],
      1,
    ],
    [
      "Resolvendo reclamações",
      "Diante de uma reclamação: 1) mantenha a calma e não leve para o lado pessoal; 2) <b>reconheça</b> o problema (“Entendo, vamos resolver”); 3) proponha uma solução com prazo realista; 4) confirme se o cliente ficou satisfeito.",
      "Qual é a primeira atitude com um cliente irritado?",
      [
        "Discutir quem tem razão",
        "Dizer que o problema não é seu",
        "Manter a calma e reconhecer o problema",
      ],
      2,
    ],
    [
      "Atendimento digital",
      "Por WhatsApp ou chat, responda rápido, com texto claro e educado, sem excesso de gírias. Cumprimente, diga seu nome, resuma a solução e finalize perguntando se pode ajudar em mais alguma coisa.",
      "Em um atendimento por chat, o ideal é:",
      ["Ser claro, educado e responder rápido", "Usar só emojis", "Demorar para parecer cuidadoso"],
      0,
    ],
  ],
  4: [
    [
      "Algoritmos",
      "Um <b>algoritmo</b> é uma sequência de passos para resolver um problema, como uma receita. Trocar uma lâmpada: 1) desligar a energia; 2) retirar a queimada; 3) colocar a nova; 4) religar. A ordem dos passos importa.",
      "O que é um algoritmo?",
      [
        "Um tipo de computador",
        "Uma sequência de passos para resolver um problema",
        "Uma linguagem de programação",
      ],
      1,
    ],
    [
      "Variáveis e condições",
      "Uma <b>variável</b> guarda um valor, como idade = 17. Uma <b>condição</b> faz o programa escolher: <i>se</i> idade &gt;= 18 <i>então</i> mostre “maior de idade”, <i>senão</i> mostre “menor de idade”.",
      "Se idade = 16, o que o exemplo mostra?",
      ["menor de idade", "maior de idade", "nada"],
      0,
    ],
    [
      "Laços e funções",
      "Um <b>laço</b> repete passos: <i>repita 3 vezes: bata palmas</i>. Uma <b>função</b> é um bloco de código com nome, como calcularTroco(), que você chama quando precisar, sem reescrevê-lo.",
      "Para que serve uma função?",
      ["Apagar variáveis", "Desligar o programa", "Reutilizar um bloco de código sem reescrevê-lo"],
      2,
    ],
  ],
  5: [
    [
      "Currículo que se destaca",
      "Em 1 página: nome e contato, <b>resumo</b> de 2 a 3 linhas, experiências (da mais recente para a mais antiga), formação e habilidades. Prefira verbos de ação e resultados concretos. Revise a ortografia e deixe de fora dados pessoais desnecessários.",
      "Qual frase fortalece mais um currículo?",
      [
        "Responsável por várias coisas",
        "Pessoa dedicada e esforçada",
        "Atendi cerca de 40 clientes por dia",
      ],
      2,
    ],
    [
      "Carta e LinkedIn",
      "No e-mail de candidatura, use um assunto claro, apresente-se em poucas linhas, diga por que a vaga combina com você e anexe o currículo em PDF. No LinkedIn, use foto simples, um título profissional e liste suas habilidades.",
      "Qual é um bom assunto para o e-mail de candidatura?",
      ["Candidatura – Auxiliar Administrativo", "Oi", "Urgente!!!"],
      0,
    ],
    [
      "Simulando a entrevista",
      "Pesquise a empresa, chegue 10 minutos antes e treine as respostas. Use o método <b>SAR</b> para contar uma história real: <b>S</b>ituação, <b>A</b>ção e <b>R</b>esultado. No fim, faça uma pergunta sobre a vaga: mostra interesse.",
      "No método SAR, o que você conta?",
      ["Salário, Área e Região", "Situação, Ação e Resultado", "Sorte, Atitude e Ritmo"],
      1,
    ],
  ],
};
function demanda(curso) {
  return estado.vagas.filter((vaga) => vaga.habilidades.includes(curso.habilidade)).length;
}
function htmlTrilha(vaga) {
  const miss = vaga.habilidades.filter((habilidade) => !estado.me.habilidades.includes(habilidade));
  if (!miss.length)
    return `<div class="nota">Você já tem todas as habilidades para ${vaga.titulo}. Candidate-se na aba Vagas!</div>`;
  return (
    `<div class="suave" style="margin:10px 0 6px">Compatibilidade atual: <b class="compat">${compatibilidade(vaga)}%</b>. Falta desenvolver:</div>` +
    miss
      .map((habilidade) => {
        const curso = estado.cursos.find((x) => x.habilidade == habilidade);
        return `<div class="suave">• ${habilidade}: ${curso ? `curso <b>${curso.titulo}</b>` : "ainda sem curso no Elo"}</div>`;
      })
      .join("")
  );
}
function cartaoCurso(curso) {
  const aulas = AULAS[curso.id],
    feitas = estado.progresso[curso.id] || 0,
    concluido = estado.concluidos[curso.id];
  return `<div class="cartao"><div class="linha" style="justify-content:space-between;align-items:flex-start"><div><h3>${curso.titulo}</h3><div class="suave">${curso.organizacao} · ${curso.carga}</div></div><span class="etiqueta${concluido ? "" : " alerta"}">${concluido ? "Concluído" : feitas ? "Em andamento" : "Novo"}</span></div>
<div style="margin:6px 0"><span class="etiqueta">${curso.habilidade}</span></div><ol class="passos">${aulas.map((aula, i) => `<li class="${i < feitas ? "suave" : ""}">${aula[0]}${i < feitas ? " (feita)" : ""}</li>`).join("")}</ol>
<div class="barra" style="margin:8px 0"><i style="width:${(feitas / aulas.length) * 100}%"></i></div><button class="botao" ${concluido ? "disabled" : ""} onclick="abrirAula(${curso.id})">${concluido ? "Concluído" : feitas ? `Fazer aula ${feitas + 1} de ${aulas.length}` : "Começar curso"}</button></div>`;
}
function abrirAula(cursoId) {
  estado.aulaAberta = [
    cursoId,
    Math.min(estado.progresso[cursoId] || 0, AULAS[cursoId].length - 1),
  ];
  estado.respostaAula = null;
  render();
  scrollTo(0, 0);
}
function responder(escolha) {
  estado.respostaAula = escolha;
  render();
}
function proximaAula() {
  const [cursoId, idx] = estado.aulaAberta;
  estado.progresso[cursoId] = idx + 1;
  estado.respostaAula = null;
  if (idx + 1 >= AULAS[cursoId].length) {
    estado.aulaAberta = null;
    concluirCurso(cursoId);
  } else {
    estado.aulaAberta = [cursoId, idx + 1];
    render();
    scrollTo(0, 0);
  }
}
function telaAula() {
  const [cursoId, idx] = estado.aulaAberta,
    curso = estado.cursos.find((texto) => texto.id == cursoId),
    aulas = AULAS[cursoId],
    [titulo, texto, pergunta, opcoes, correta] = aulas[idx],
    escolhida = estado.respostaAula;
  return `<div class="cartao"><button class="botao contorno" onclick="estado.aulaAberta=estado.respostaAula=null;render()">Voltar aos cursos</button><div class="suave" style="margin-top:12px">${curso.titulo} · Aula ${idx + 1} de ${aulas.length}</div><div class="barra" style="margin:6px 0 12px"><i style="width:${(idx / aulas.length) * 100}%"></i></div>
<h2>${titulo}</h2><p>${texto}</p><div class="nota" style="margin:12px 0"><b>Pergunta:</b> ${pergunta}</div>
${opcoes.map((opcao, indice) => `<button class="botao contorno" style="display:block;width:100%;text-align:left;margin:6px 0${escolhida == indice ? (indice == correta ? ";background:var(--cor-clara)" : ";opacity:.6") : ""}" ${escolhida == null ? "" : "disabled"} onclick="responder(${indice})">${opcao}</button>`).join("")}
${escolhida == null ? "" : escolhida == correta ? `<p><b class="compat">Correto!</b></p><button class="botao" onclick="proximaAula()">${idx + 1 < aulas.length ? "Próxima aula" : "Concluir curso"}</button>` : `<p><b>Não foi dessa vez.</b> Releia a explicação acima e tente de novo.</p><button class="botao" onclick="estado.respostaAula=null;render()">Tentar de novo</button>`}</div>`;
}
function concluirCurso(cursoId) {
  const curso = estado.cursos.find((x) => x.id == cursoId);
  estado.concluidos[cursoId] = 1;
  if (!estado.me.habilidades.includes(curso.habilidade))
    estado.me.habilidades.push(curso.habilidade);
  toast("Habilidade adicionada: " + curso.habilidade);
  render();
}
const ASSUNTOS = [
    "Currículo",
    "Entrevista",
    "Primeiro emprego",
    "Mudança de carreira",
    "Tecnologia",
    "Logística e operações",
    "Outro assunto",
  ],
  PERIODOS = ["Manhã", "Tarde", "Noite", "Fins de semana"],
  ASSUNTOS_POR_MENTOR = {
    1: ["Currículo", "Entrevista", "Primeiro emprego"],
    2: ["Logística e operações", "Mudança de carreira"],
    3: ["Tecnologia", "Mudança de carreira"],
  };
const novoPedido = () => ({
  tp: "",
  m: "",
  msg: "",
  av: [],
  fm: "Videochamada",
  ur: "Sem pressa",
  ok: false,
});
function mentoria() {
  const form = estado.formPedido,
    sel = (k, opcao) =>
      `<select onchange="estado.formPedido.${k}=this.value">${opcao.map((opcao) => `<option ${form[k] == opcao ? "selected" : ""}>${opcao}</option>`).join("")}</select>`;
  return (
    `<div class="cartao"><h2>Mentoria solidária</h2><p class="suave" style="margin:0">Profissionais empregados dedicam algumas horas por mês para orientar quem está em busca de trabalho. Preencha o formulário para pedir ajuda.</p></div>
<div class="cartao form" id="fm"><h3>Pedir ajuda</h3><label class="suave">Do que você precisa? *</label><select onchange="estado.formPedido.tp=this.value;render()"><option value="">Selecione</option>${ASSUNTOS.map((opcao) => `<option ${form.tp == opcao ? "selected" : ""}>${opcao}</option>`).join("")}</select>
<label class="suave">Mentor</label><select onchange="estado.formPedido.m=this.value"><option value="">Qualquer mentor compatível</option>${estado.mentores.map((mentor) => `<option value="${mentor.id}" ${form.m == mentor.id ? "selected" : ""}>${mentor.nome} – ${mentor.cargo}</option>`).join("")}</select>
<label class="suave">Conte sua situação e o que espera da mentoria *</label><textarea placeholder="Ex.: estou há 8 meses desempregado e preciso montar meu primeiro currículo..." oninput="estado.formPedido.msg=this.value">${escapar(form.msg)}</textarea>
<label class="suave">Horários disponíveis *</label><div class="chips">${PERIODOS.map((opcao) => `<button class="${form.av.includes(opcao) ? "ativo" : ""}" onclick="alternarPeriodo('${opcao}')">${opcao}</button>`).join("")}</div>
<div class="filtros" style="margin-top:4px"><div><label class="suave">Formato</label>${sel("fm", ["Videochamada", "Chat/WhatsApp", "Presencial"])}</div><div><label class="suave">Urgência</label>${sel("ur", ["Sem pressa", "Nas próximas semanas", "Tenho entrevista marcada"])}</div></div>
<label class="suave" style="margin-top:12px"><input type="checkbox" style="width:auto" ${form.ok ? "checked" : ""} onchange="estado.formPedido.ok=this.checked"> Concordo em compartilhar meu perfil e minhas habilidades com o mentor *</label>
<button class="botao" style="margin-top:12px" onclick="enviarPedido()">Enviar pedido</button></div>` +
    (estado.pedidos.length
      ? `<div class="cartao"><h3>Meus pedidos</h3>${estado.pedidos
          .map((pedido) => {
            const mentor = estado.mentores.find((opcao) => opcao.id == pedido.m);
            return `<div style="border-top:1px solid var(--borda);margin-top:10px;padding-top:10px"><div class="linha" style="justify-content:space-between"><b>${pedido.tp}</b><span class="etiqueta alerta">Aguardando mentor</span></div><div class="suave">${mentor ? mentor.nome : "Qualquer mentor compatível"} · ${pedido.fm} · ${pedido.ur} · ${pedido.d}</div><div class="suave">Horários: ${pedido.av.join(", ")}</div><p style="margin:6px 0">${escapar(pedido.msg)}</p><button class="botao contorno" onclick="cancelarPedido(${pedido.id})">Cancelar pedido</button></div>`;
          })
          .join("")}</div>`
      : "") +
    `<h3 style="margin:16px 0 10px">Mentores disponíveis</h3>` +
    estado.mentores
      .map(
        (
          mentor,
        ) => `<div class="cartao"><div class="linha"><div class="avatar">${iniciais(mentor.nome)}</div><div style="flex:1"><h3>${mentor.nome}</h3><div class="suave">${mentor.cargo}</div></div>
<button class="botao" ${estado.mentoresSolicitados[mentor.id] ? "disabled" : ""} onclick="pedirMentor(${mentor.id})">${estado.mentoresSolicitados[mentor.id] ? "Solicitada" : "Pedir mentoria"}</button></div>
<div style="margin-top:8px">${ASSUNTOS_POR_MENTOR[mentor.id].map((opcao) => `<span class="etiqueta ${opcao == form.tp ? "alerta" : ""}">${opcao}</span>`).join("")}</div>${form.tp && ASSUNTOS_POR_MENTOR[mentor.id].includes(form.tp) ? '<div class="suave" style="margin-top:4px">Compatível com o seu pedido</div>' : ""}</div>`,
      )
      .join("") +
    formularioMentor()
  );
}
const novaCandidaturaMentor = () => ({
  ar: [],
  cg: "",
  ex: "3 a 5 anos",
  msg: "",
  av: [],
  fm: "Videochamada",
  hr: "2 horas por mês",
  ok: false,
});
function formularioMentor() {
  const form = estado.formMentor,
    sel = (k, opcao) =>
      `<select onchange="estado.formMentor.${k}=this.value">${opcao.map((opcao) => `<option ${form[k] == opcao ? "selected" : ""}>${opcao}</option>`).join("")}</select>`;
  return (
    `<h3 style="margin:16px 0 10px">Seja mentor</h3><div class="cartao form" id="gm"><p class="suave" style="margin:0">Já está empregado e quer ajudar quem procura uma vaga? Candidate-se: nossa equipe avalia o perfil e libera o seu cadastro como mentor.</p>
<label class="suave">Profissão e empresa atual *</label><input placeholder="Ex.: Analista administrativa na empresa X" value="${escapar(form.cg)}" oninput="estado.formMentor.cg=this.value">
<label class="suave">Em quais assuntos você pode ajudar? *</label><div class="chips">${ASSUNTOS.map((opcao) => `<button class="${form.ar.includes(opcao) ? "ativo" : ""}" onclick="alternarCandidatura('ar','${opcao}')">${opcao}</button>`).join("")}</div>
<div class="filtros"><div><label class="suave">Tempo de experiência</label>${sel("ex", ["Até 2 anos", "3 a 5 anos", "6 a 10 anos", "Mais de 10 anos"])}</div><div><label class="suave">Dedicação</label>${sel("hr", ["2 horas por mês", "4 horas por mês", "8 horas por mês"])}</div></div>
<label class="suave">Por que quer ser mentor e como pode ajudar? *</label><textarea placeholder="Conte sua trajetória e o tipo de apoio que pode oferecer..." oninput="estado.formMentor.msg=this.value">${escapar(form.msg)}</textarea>
<label class="suave">Horários disponíveis *</label><div class="chips">${PERIODOS.map((opcao) => `<button class="${form.av.includes(opcao) ? "ativo" : ""}" onclick="alternarCandidatura('av','${opcao}')">${opcao}</button>`).join("")}</div>
<label class="suave">Formato</label>${sel("fm", ["Videochamada", "Chat/WhatsApp", "Presencial"])}
<label class="suave" style="margin-top:12px"><input type="checkbox" style="width:auto" ${form.ok ? "checked" : ""} onchange="estado.formMentor.ok=this.checked"> Concordo com o código de conduta do Elo e em compartilhar meu perfil com quem pedir ajuda *</label>
<button class="botao" style="margin-top:12px" onclick="enviarCandidaturaMentor()">Enviar candidatura</button></div>` +
    (estado.candidaturasMentor.length
      ? `<div class="cartao"><h3>Minhas candidaturas a mentor</h3>${estado.candidaturasMentor.map((cand) => `<div style="border-top:1px solid var(--borda);margin-top:10px;padding-top:10px"><div class="linha" style="justify-content:space-between"><b>${escapar(cand.cg)}</b><span class="etiqueta alerta">Em análise</span></div><div class="suave">${cand.ar.join(", ")} · ${cand.ex} · ${cand.hr} · ${cand.d}</div><div class="suave">Horários: ${cand.av.join(", ")} · ${cand.fm}</div><p style="margin:6px 0">${escapar(cand.msg)}</p><button class="botao contorno" onclick="cancelarCandidaturaMentor(${cand.id})">Cancelar candidatura</button></div>`).join("")}</div>`
      : "")
  );
}
function alternarCandidatura(campo, valor) {
  const lista = estado.formMentor[campo],
    pos = lista.indexOf(valor);
  pos < 0 ? lista.push(valor) : lista.splice(pos, 1);
  render();
}
function enviarCandidaturaMentor() {
  const form = estado.formMentor;
  if (form.cg.trim().length < 5) return toast("Informe sua profissão e empresa");
  if (!form.ar.length) return toast("Marque ao menos um assunto");
  if (form.msg.trim().length < 30) return toast("Conte um pouco mais (mínimo de 30 caracteres)");
  if (!form.av.length) return toast("Marque ao menos um horário");
  if (!form.ok) return toast("Aceite o código de conduta");
  estado.candidaturasMentor.unshift({
    id: Date.now(),
    cg: form.cg.trim(),
    ar: form.ar.slice(),
    ex: form.ex,
    hr: form.hr,
    msg: form.msg.trim(),
    av: form.av.slice(),
    fm: form.fm,
    d: new Date().toLocaleDateString("pt-BR"),
  });
  estado.formMentor = novaCandidaturaMentor();
  toast("Candidatura enviada! Nossa equipe vai avaliar o seu perfil.");
  render();
}
function cancelarCandidaturaMentor(id) {
  estado.candidaturasMentor = estado.candidaturasMentor.filter((r) => r.id != id);
  render();
}
function alternarPeriodo(periodo) {
  const lista = estado.formPedido.av,
    pos = lista.indexOf(periodo);
  pos < 0 ? lista.push(periodo) : lista.splice(pos, 1);
  render();
}
function pedirMentor(id) {
  estado.formPedido.m = id;
  render();
  el("#fm").scrollIntoView({
    behavior: "smooth",
  });
}
function enviarPedido() {
  const form = estado.formPedido;
  if (!form.tp) return toast("Escolha do que você precisa");
  if (form.msg.trim().length < 20) return toast("Conte um pouco mais (mínimo de 20 caracteres)");
  if (!form.av.length) return toast("Marque ao menos um horário");
  if (!form.ok) return toast("Aceite compartilhar seu perfil");
  estado.pedidos.unshift({
    id: Date.now(),
    tp: form.tp,
    m: form.m,
    msg: form.msg.trim(),
    av: form.av.slice(),
    fm: form.fm,
    ur: form.ur,
    d: new Date().toLocaleDateString("pt-BR"),
  });
  if (form.m) estado.mentoresSolicitados[form.m] = 1;
  estado.formPedido = novoPedido();
  toast("Pedido enviado ao mentor!");
  render();
}
function cancelarPedido(id) {
  estado.pedidos = estado.pedidos.filter((r) => r.id != id);
  estado.mentoresSolicitados = {};
  estado.pedidos.forEach((r) => r.m && (estado.mentoresSolicitados[r.m] = 1));
  render();
}
function barras(dados, unidade, maximo) {
  return dados
    .map(
      ([k, v]) =>
        `<div style="margin:8px 0"><div class="linha" style="justify-content:space-between"><span style="font-size:14px">${k}</span><b>${v}${unidade}</b></div><div class="barra"><i style="width:${(v / maximo) * 100}%"></i></div></div>`,
    )
    .join("");
}
function painel() {
  return `<div class="cartao"><h2>Painel do desemprego no Brasil</h2>
<div class="numeros"><div><b>5,6%</b><span class="suave">desocupação média em 2025, a menor da série (IBGE)</span></div><div><b>16,2%</b><span class="suave">subutilização em 2024, cerca de 19 milhões de pessoas</span></div><div><b>38,1%</b><span class="suave">informalidade em 2025 (39,0% em 2024)</span></div></div>
<p class="suave" style="margin:10px 0 0">A queda do desemprego não elimina a informalidade, a subutilização e as desigualdades de acesso ao trabalho.</p></div>
<div class="cartao"><h3>Taxa média anual de desocupação (%)</h3>${barras(
    [
      ["2021", 13.2],
      ["2022", 9.3],
      ["2024", 6.6],
      ["2025", 5.6],
    ],
    "%",
    15,
  )}<div class="suave">Em 2020, o país chegou a 13,4 milhões de desocupados, a maior marca da série.</div></div>
<div class="cartao"><h3>Quem sofre mais: desocupação por grupo, 2º tri de 2022 (%)</h3>${barras(
    [
      ["Jovens de 18 a 24 anos", 19.3],
      ["Mulheres", 11.6],
      ["Pretos", 11.3],
      ["Pardos", 10.8],
      ["Média nacional", 9.3],
      ["Homens", 7.5],
      ["Brancos", 7.3],
    ],
    "%",
    20,
  )}</div>
<div class="cartao"><h3>Empregados do setor privado com carteira assinada, 4º tri de 2024 (%)</h3>${barras(
    [
      ["Brasil", 73.4],
      ["Região Norte", 60.3],
      ["Região Nordeste", 58.1],
    ],
    "%",
    100,
  )}<div class="suave">O Nordeste teve a maior desocupação regional: 8,6%, contra 6,2% da média nacional.</div></div>
<div class="cartao"><h3>Causas</h3><ol class="passos"><li><b>Estruturais:</b> descompasso entre a qualificação dos trabalhadores e as exigências do mercado</li><li><b>Conjunturais:</b> crises econômicas e políticas e choques como a pandemia</li><li>Globalização e automação, que pressionam as ocupações menos qualificadas</li><li>Má distribuição de renda e disparidades regionais</li><li>Pouco incentivo ao empreendedorismo e à inovação</li></ol></div>
<div class="cartao"><h3>Como o Elo responde</h3><ul class="passos"><li><b>Jovens e primeiro emprego:</b> filtro de vagas sem exigência de experiência</li><li><b>Descompasso de qualificação:</b> cursos ligados às habilidades que as vagas pedem</li><li><b>Desigualdade regional:</b> busca por cidade e vagas remotas</li><li><b>Exclusão e desalento:</b> mentoria e rede de apoio entre pessoas na mesma situação</li></ul><div class="suave">Fonte: artigo “O Desemprego no Brasil”, com dados do IBGE (PNAD Contínua).</div></div>`;
}
function sobre() {
  return `<div class="cartao"><h2>Sobre o projeto</h2><p>O <b>Elo</b> nasceu do artigo “O Desemprego no Brasil”, que analisa as causas históricas e estruturais do desemprego, seus impactos sociais e econômicos e as políticas públicas de enfrentamento.</p><p>A conclusão do artigo é que o desemprego exige uma abordagem ampla e de longo prazo. Entre as medidas, destacam-se a qualificação alinhada ao mercado, o incentivo ao primeiro emprego e à formalização e a atenção às desigualdades regionais e sociais. O Elo transforma essas ideias em funcionalidades.</p></div>
<div class="cartao"><h3>Metodologia do artigo</h3><p class="suave" style="margin:6px 0 0">Pesquisa qualitativa e bibliográfica, com relatórios do IBGE, IPEA, DIEESE e OIT, artigos acadêmicos e legislação. Recorte de 2012 a 2025 (PNAD Contínua).</p></div>
<div class="cartao"><h3>Políticas públicas citadas</h3><div><span class="etiqueta">Seguro-desemprego</span><span class="etiqueta">SINE</span><span class="etiqueta">Lei da Aprendizagem</span><span class="etiqueta">Pronatec</span><span class="etiqueta">Economia solidária</span></div></div>
<div class="cartao"><h3>Por que o pleno emprego importa</h3><p class="suave" style="margin:6px 0 0">A busca do pleno emprego é um princípio da ordem econômica na Constituição Federal de 1988 (art. 170, inc. VIII). Para o artigo, é uma exigência ética, social e constitucional.</p></div>`;
}
function perfil() {
  const eu = estado.me;
  return `<div class="cartao"><h2>Meu perfil</h2>
<label class="suave">Nome</label><input value="${escapar(eu.nome)}" oninput="estado.me.nome=this.value">
<label class="suave">Cidade</label><input value="${escapar(eu.cidade)}" oninput="estado.me.cidade=this.value">
<label class="suave">Situação</label><select onchange="estado.me.status=this.value;desenharLateral()"><option ${eu.status == "Em busca" ? "selected" : ""}>Em busca</option><option ${eu.status == "Empregado" ? "selected" : ""}>Empregado</option><option ${eu.status == "Mentor voluntário" ? "selected" : ""}>Mentor voluntário</option></select>
<label class="suave">Sobre mim</label><textarea oninput="estado.me.bio=this.value">${escapar(eu.bio)}</textarea>
<label class="suave">Habilidades (toque para marcar)</label><div class="chips">${TODAS_HABILIDADES.map((habilidade) => `<button class="${eu.habilidades.includes(habilidade) ? "ativo" : ""}" onclick="alternarHabilidade('${habilidade}')">${habilidade}</button>`).join("")}</div>
<button class="botao" style="margin-top:14px" onclick="toast('Perfil salvo!');desenharLateral()">Salvar</button> ${estado.emailLogado ? '<button class="botao contorno" style="margin-top:14px" onclick="sair()">Sair da conta</button>' : '<button class="botao contorno" style="margin-top:14px" onclick="reiniciar()">Reiniciar demonstração</button>'}</div>
<div class="cartao"><h3>Vagas salvas</h3>${
    Object.keys(estado.salvas)
      .filter((id) => estado.salvas[id])
      .map((id) => {
        const vaga = estado.vagas.find((x) => x.id == id);
        return `<div class="suave">${vaga.titulo} – ${vaga.empresa}</div>`;
      })
      .join("") || '<div class="suave">Nenhuma ainda.</div>'
  }</div>`;
}
function alternarHabilidade(habilidade) {
  const lista = estado.me.habilidades,
    pos = lista.indexOf(habilidade);
  pos < 0 ? lista.push(habilidade) : lista.splice(pos, 1);
  render();
}
function render() {
  document.body.classList.toggle("acesso", !estado.logado);
  if (!estado.logado) {
    document.body.dataset.tab = "inicio";
    el("#view").innerHTML = telaAcesso();
    return;
  }
  salvar();
  document.body.dataset.tab = estado.tab;
  desenharMenu();
  desenharLateral();
  el("#view").innerHTML = {
    inicio,
    vagas,
    aprender,
    mentoria,
    painel,
    curriculo,
    perfil,
    sobre,
  }[estado.tab]();
}
const escapar = (texto) =>
  String(texto).replace(
    /[&<>"]/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
      })[c],
  );
const MODELOS_CURRICULO = [
  {
    nome: "Primeiro emprego",
    descricao: "Para quem ainda não tem experiência formal",
    dados: {
      obj: "Busco minha primeira oportunidade profissional, com vontade de aprender, responsabilidade e compromisso com horários e prazos.",
      exp: "Sem experiência formal ainda\nAtividade voluntária: [ex.: ajuda em evento da escola, da igreja ou do bairro]\nProjeto escolar: [o que você fez e qual foi o resultado]",
      edu: "Ensino Médio [completo/em andamento] – [nome da escola], [ano]",
    },
  },
  {
    nome: "Atendimento e vendas",
    descricao: "Lojas, mercados, restaurantes e call center",
    dados: {
      obj: "Atuar em atendimento e vendas, com boa comunicação e foco em resolver a necessidade do cliente.",
      exp: "[Loja/empresa] – Atendente ([ano]–[ano]): atendi cerca de [número] clientes por dia\nOrganização do estoque e reposição de produtos\nOperação de caixa e conferência de valores",
      edu: "Ensino Médio completo – [nome da escola], [ano]",
    },
  },
  {
    nome: "Administrativo",
    descricao: "Escritórios e rotinas administrativas",
    dados: {
      obj: "Atuar na área administrativa, com organização, atenção a detalhes e domínio de planilhas.",
      exp: "[Empresa] – Auxiliar administrativo ([ano]–[ano]): controle de planilhas e arquivo de documentos\nAtendimento telefônico e agendamento de reuniões\nEmissão e conferência de relatórios",
      edu: "Ensino Médio completo – [nome da escola], [ano]",
    },
  },
  {
    nome: "Operacional",
    descricao: "Logística, estoque, cozinha e produção",
    dados: {
      obj: "Atuar em operações (logística, estoque ou cozinha), com pontualidade, trabalho em equipe e cuidado com a segurança.",
      exp: "[Empresa] – Auxiliar de [logística/cozinha] ([ano]–[ano]): separação e conferência de pedidos ou preparo de ingredientes\nOrganização do estoque e controle de validade\nCumprimento das normas de higiene e segurança do trabalho",
      edu: "Ensino [Fundamental/Médio] completo – [nome da escola], [ano]",
    },
  },
];
function curriculo() {
  const cv = estado.curriculo,
    campoTexto = (campo, rotulo, dica) =>
      `<label class="suave">${rotulo}</label><textarea placeholder="${dica}" oninput="atualizarCurriculo('${campo}',this.value)">${escapar(cv[campo])}</textarea>`;
  return `<div class="cartao naoimprimir"><h2>Currículo</h2><p class="suave" style="margin:0">Comece por um modelo pronto, edite o texto e veja o resultado na hora. Nome, cidade e habilidades vêm do seu Perfil, e os cursos concluídos entram sozinhos.</p></div>
<div class="cartao naoimprimir"><h3>Modelos prontos</h3>${MODELOS_CURRICULO.map((m, i) => `<div class="linha" style="justify-content:space-between;border-top:1px solid var(--borda);margin-top:8px;padding-top:8px"><div><b>${m.nome}</b><div class="suave">${m.descricao}</div></div><button class="botao contorno" onclick="aplicarModelo(${i})">${estado.modeloEscolhido === i ? "Substituir" : "Usar"}</button></div>`).join("")}</div>
<div class="cartao naoimprimir form"><h3>Editar currículo</h3><div class="filtros"><div><label class="suave">Telefone</label><input value="${escapar(cv.tel)}" oninput="atualizarCurriculo('tel',this.value)"></div><div><label class="suave">E-mail</label><input value="${escapar(cv.email)}" oninput="atualizarCurriculo('email',this.value)"></div></div>
${campoTexto("obj", "Objetivo profissional", "Quem você é e o que busca")}${campoTexto("exp", "Experiências (uma por linha)", "Empresa – cargo (ano): o que fez")}${campoTexto("edu", "Formação (uma por linha)", "Escola ou curso – ano")}
<label class="suave">Layout</label><div class="chips">${[
    ["classico", "Clássico"],
    ["moderno", "Moderno"],
  ]
    .map(
      ([campo, rotulo]) =>
        `<button class="${cv.lay == campo ? "ativo" : ""}" onclick="estado.curriculo.lay='${campo}';render()">${rotulo}</button>`,
    )
    .join("")}</div>
<button class="botao" style="margin-top:14px" onclick="window.print()">Imprimir / salvar em PDF</button></div><div id="cvp">${previaCurriculo()}</div>`;
}
function atualizarCurriculo(campo, valor) {
  estado.curriculo[campo] = valor;
  el("#cvp").innerHTML = previaCurriculo();
}
function aplicarModelo(indice) {
  const cv = estado.curriculo;
  if ((cv.exp.trim() || cv.edu.trim()) && estado.modeloEscolhido !== indice) {
    estado.modeloEscolhido = indice;
    render();
    return toast("Toque em Substituir para trocar o seu texto pelo modelo");
  }
  estado.modeloEscolhido = null;
  Object.assign(cv, MODELOS_CURRICULO[indice].dados);
  render();
  scrollTo(0, 0);
  toast("Modelo aplicado. Troque o que está entre [colchetes]");
}
function previaCurriculo() {
  const eu = estado.me,
    cv = estado.curriculo,
    cursosFeitos = estado.cursos.filter((x) => estado.concluidos[x.id]),
    itens = (texto) =>
      texto
        .split("\n")
        .filter((x) => x.trim())
        .map((x) => `<li>${escapar(x)}</li>`)
        .join(""),
    formacao =
      itens(cv.edu) +
      cursosFeitos.map((x) => `<li>${x.titulo} – ${x.organizacao} (${x.carga})</li>`).join("");
  return `<div class="cartao previa cv-${cv.lay}">${/\[/.test(cv.obj + cv.exp + cv.edu) ? '<div class="nota naoimprimir" style="margin:0 0 10px">Ainda há trechos entre [colchetes]. Troque pelos seus dados antes de imprimir.</div>' : ""}<div class="cabecalho"><h2 style="font-size:24px">${escapar(eu.nome)}</h2><div class="suave">${[
    eu.cidade,
    cv.tel,
    cv.email,
  ]
    .filter(Boolean)
    .map((x) => escapar(x))
    .join(" · ")}</div></div>
${cv.obj.trim() ? `<h3>Objetivo</h3><p style="margin:4px 0">${escapar(cv.obj)}</p>` : ""}${cv.exp.trim() ? `<h3>Experiência</h3><ul>${itens(cv.exp)}</ul>` : ""}${formacao ? `<h3>Formação</h3><ul>${formacao}</ul>` : ""}<h3>Habilidades</h3><div>${eu.habilidades.map((k) => `<span class="etiqueta">${k}</span>`).join("") || "—"}</div></div>`;
}
const CHAVE_SESSAO = "elo-session",
  CHAVE_CONTAS = "elo-users";
const contas = () => {
  try {
    return JSON.parse(localStorage.getItem(CHAVE_CONTAS) || "{}");
  } catch (e) {
    return {};
  }
};
async function gerarHash(senha, salt) {
  const dados = salt + ":" + senha;
  if (crypto.subtle) {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(dados));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  let valor = 5381;
  for (const c of dados) valor = ((valor * 33) ^ c.charCodeAt(0)) >>> 0;
  return "f" + valor;
}
function mostrarErro(mensagem) {
  const caixa = el("#err");
  caixa.textContent = mensagem;
  caixa.style.display = "block";
}
function telaAcesso() {
  const cadastro = estado.modoAcesso == "cad",
    campo = (id, rotulo) => `<label class="suave" for="${id}">${rotulo}</label>`;
  return `<div class="cartao destaque"><h1>Entre no Elo.</h1><p>Crie sua conta para guardar seu progresso, suas candidaturas e seu currículo.</p></div>
<div class="cartao form" onkeydown="if(event.key=='Enter'&&event.target.tagName=='INPUT')${cadastro ? "cadastrar()" : "entrar()"}"><div class="chips" style="margin:0 0 6px"><button class="${cadastro ? "" : "ativo"}" onclick="estado.modoAcesso='login';render()">Entrar</button><button class="${cadastro ? "ativo" : ""}" onclick="estado.modoAcesso='cad';render()">Criar conta</button></div>
<div id="err" class="nota" role="alert" style="display:none"></div>
${cadastro ? campo("an", "Nome completo") + '<input id="an" autocomplete="name">' : ""}${campo("ae", "E-mail")}<input id="ae" type="email" autocomplete="email">
${cadastro ? campo("ac", "Cidade") + '<input id="ac" placeholder="Ex.: Porto Alegre, RS">' + campo("as", "Situação") + '<select id="as"><option>Em busca</option><option>Empregado</option><option>Mentor voluntário</option></select><label class="suave">Suas habilidades (toque para marcar)</label><div class="chips" id="rsk">' + TODAS_HABILIDADES.map((k) => `<button onclick="this.classList.toggle('ativo')">${k}</button>`).join("") + "</div>" : ""}
${campo("ap", "Senha")}<input id="ap" type="password" autocomplete="${cadastro ? "new-password" : "current-password"}" placeholder="${cadastro ? "Mínimo de 6 caracteres" : ""}">
${cadastro ? campo("ap2", "Confirmar senha") + '<input id="ap2" type="password" autocomplete="new-password"><label class="suave" style="margin-top:12px"><input id="at" type="checkbox" style="width:auto"> Concordo com o uso dos meus dados nesta demonstração</label>' : ""}
<button class="botao" style="margin-top:14px;width:100%" onclick="${cadastro ? "cadastrar()" : "entrar()"}">${cadastro ? "Criar minha conta" : "Entrar"}</button>
<button class="botao contorno" style="margin-top:10px;width:100%" onclick="visitante()">Continuar como visitante</button></div>`;
}
async function cadastrar() {
  const campo = (i) => el("#" + i).value.trim(),
    nome = campo("an"),
    email = campo("ae").toLowerCase(),
    senha = el("#ap").value,
    registros = contas();
  if (nome.length < 3) return mostrarErro("Informe seu nome completo.");
  if (!/^\S+@\S+\.\S+$/.test(email)) return mostrarErro("Digite um e-mail válido.");
  if (registros[email])
    return mostrarErro("Já existe uma conta com esse e-mail. Use a aba Entrar.");
  if (senha.length < 6) return mostrarErro("A senha precisa ter pelo menos 6 caracteres.");
  if (senha !== el("#ap2").value) return mostrarErro("As senhas não conferem.");
  if (!el("#at").checked) return mostrarErro("Aceite o uso dos dados para continuar.");
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(8))).join("");
  registros[email] = {
    n: nome,
    s: salt,
    h: await gerarHash(senha, salt),
  };
  try {
    localStorage.setItem(CHAVE_CONTAS, JSON.stringify(registros));
    localStorage.setItem(
      "elo-v2-u-" + email,
      JSON.stringify({
        me: {
          nome: nome,
          cidade: campo("ac") || "Brasil",
          status: el("#as").value,
          bio: "",
          habilidades: [...document.querySelectorAll("#rsk .ativo")].map((b) => b.textContent),
        },
        curriculo: {
          lay: "classico",
          tel: "",
          email: email,
          obj: "",
          exp: "",
          edu: "",
        },
      }),
    );
    localStorage.setItem(CHAVE_SESSAO, email);
  } catch (x) {
    return mostrarErro("Não foi possível salvar a conta neste navegador.");
  }
  location.reload();
}
async function entrar() {
  const email = el("#ae").value.trim().toLowerCase(),
    conta = contas()[email];
  if (!conta || conta.h !== (await gerarHash(el("#ap").value, conta.s)))
    return mostrarErro("E-mail ou senha incorretos.");
  try {
    localStorage.setItem(CHAVE_SESSAO, email);
  } catch (x) {}
  location.reload();
}
function visitante() {
  try {
    localStorage.setItem(CHAVE_SESSAO, "guest");
  } catch (x) {}
  location.reload();
}
function sair() {
  try {
    localStorage.removeItem(CHAVE_SESSAO);
  } catch (x) {}
  location.reload();
}
const BAIRROS = [
    "Centro Histórico",
    "Cidade Baixa",
    "Menino Deus",
    "Moinhos de Vento",
    "Bom Fim",
    "Floresta",
    "Navegantes",
    "Partenon",
    "Cristal",
    "Petrópolis",
    "Azenha",
    "Santana",
    "Restinga",
    "Sarandi",
    "Ipanema",
    "Teresópolis",
    "Cavalhada",
    "São João",
    "Passo d’Areia",
    "Tristeza",
  ],
  CIDADES_GRANDE_POA = [
    ["Canoas", 15],
    ["Cachoeirinha", 20],
    ["Gravataí", 25],
    ["Viamão", 25],
    ["Alvorada", 20],
    ["Esteio", 25],
    ["Sapucaia do Sul", 30],
    ["São Leopoldo", 35],
    ["Novo Hamburgo", 40],
    ["Guaíba", 25],
  ],
  EMPRESAS_POR_SETOR = [
    ["Contabilidade Alfa", "Escritório Prisma", "Grupo Meridional", "Assessoria Pampa"],
    ["Moda Sul", "Casa Praça", "Loja Girassol", "Magazine Aurora"],
    ["Mercado Bom Dia", "Supermercado Pátio", "Empório Vila Nova", "Mercado Tri Bom"],
    ["Padaria Trigo Dourado", "Restaurante Sabor", "Bistrô Lampião", "Cantina do Largo"],
    ["Rápido Log", "TransPampa", "Armazém Central", "Distribuidora Rio Sul"],
    ["Construtora Horizonte", "Obras Sul", "Reforma Já", "Engenharia Cais"],
    ["Ateliê Fio e Cor", "Confecções Pampa", "Costura Viva", "Moda Sul"],
    ["Casa Serena", "Residencial Bem Viver", "Cuidar Mais", "Lar Girassol"],
    ["TechNorte", "Studio Cor", "Pixel Sul", "Núcleo Digital"],
    ["Contato Center Sul", "Linha Direta", "Atende+", "Central Pampa"],
    ["Hotel Praça do Sol", "Hotel Orla Sul", "Pousada Lampião", "Hotel Cais"],
    ["Metalúrgica Delta", "Plásticos do Sul", "Indústria Nova Era", "Fábrica Gaúcha"],
  ],
  TIPOS_DE_VAGA = [
    ["Auxiliar administrativo", ["Excel", "Informática básica", "Comunicação"], 2100, 0, 0, 0],
    ["Assistente administrativo", ["Excel", "Comunicação", "Informática básica"], 2400, 0, 0, 0],
    ["Atendente de loja", ["Atendimento", "Vendas"], 1850, 0, 1, 0],
    ["Vendedor(a) de varejo", ["Vendas", "Atendimento", "Comunicação"], 2000, 0, 1, 0],
    ["Operador(a) de caixa", ["Atendimento", "Informática básica"], 1900, 0, 2, 0],
    ["Repositor(a) de mercado", ["Logística", "Atendimento"], 1800, 0, 2, 0],
    ["Atendente de padaria", ["Atendimento", "Cozinha"], 1800, 0, 3, 0],
    ["Ajudante de cozinha", ["Cozinha", "Atendimento"], 1800, 0, 3, 0],
    ["Cozinheiro(a)", ["Cozinha", "Logística"], 2500, 1, 3, 0],
    ["Garçom / Garçonete", ["Atendimento", "Comunicação"], 1900, 0, 3, 0],
    ["Auxiliar de logística", ["Logística", "Informática básica"], 2200, 0, 4, 0],
    ["Conferente de estoque", ["Logística", "Excel"], 2300, 0, 4, 0],
    ["Motorista entregador", ["Motorista", "Logística"], 2600, 1, 4, 0],
    ["Entregador de moto", ["Motorista", "Atendimento"], 2000, 0, 4, 0],
    ["Operador(a) de empilhadeira", ["Logística", "Motorista"], 2700, 1, 11, 0],
    ["Auxiliar de produção", ["Logística", "Informática básica"], 2300, 0, 11, 0],
    ["Servente de obras", ["Construção civil"], 2100, 0, 5, 0],
    ["Pedreiro(a)", ["Construção civil"], 3000, 1, 5, 0],
    ["Auxiliar de costura", ["Costura"], 1900, 0, 6, 0],
    ["Costureiro(a)", ["Costura", "Design"], 2200, 1, 6, 0],
    ["Cuidador(a) de idosos", ["Cuidador", "Comunicação"], 2100, 0, 7, 0],
    ["Auxiliar de contabilidade", ["Contabilidade", "Excel"], 2500, 0, 0, 0],
    ["Assistente financeiro", ["Contabilidade", "Excel", "Informática básica"], 3000, 1, 0, 1],
    [
      "Atendente de call center",
      ["Atendimento", "Comunicação", "Informática básica"],
      1900,
      0,
      9,
      1,
    ],
    ["Recepcionista", ["Atendimento", "Comunicação", "Informática básica"], 2000, 0, 10, 0],
    ["Atendente bilíngue", ["Idiomas", "Atendimento"], 2600, 1, 10, 0],
    ["Suporte técnico de TI", ["Informática básica", "Atendimento", "Programação"], 2800, 0, 8, 1],
    ["Designer gráfico júnior", ["Design", "Comunicação"], 3000, 1, 8, 1],
    ["Desenvolvedor(a) júnior", ["Programação", "Informática básica", "Idiomas"], 4200, 1, 8, 1],
    ["Auxiliar de comércio exterior", ["Idiomas", "Excel", "Logística"], 3200, 1, 4, 0],
    ["Analista de e-commerce júnior", ["Vendas", "Excel", "Design"], 3300, 1, 8, 1],
  ];
let proximoId = 100;
TIPOS_DE_VAGA.forEach((x, i) => {
  for (let k = 0; k < 3; k++) {
    const E = EMPRESAS_POR_SETOR[x[4]],
      pa = k < 2,
      rm = k == 2 && x[5],
      mc = CIDADES_GRANDE_POA[(i + k * 3) % CIDADES_GRANDE_POA.length],
      c = pa
        ? "Porto Alegre, RS (" + BAIRROS[(i * 7 + k * 5) % BAIRROS.length] + ")"
        : rm
          ? "Remoto"
          : mc[0] + ", RS · ~" + mc[1] + " km de Porto Alegre";
    estado.vagas.push({
      id: ++proximoId,
      titulo: x[0],
      empresa: E[(i + k) % E.length],
      local: c,
      modalidade: rm ? "Remoto" : "Presencial",
      exigeExperiencia: !!x[3],
      habilidades: x[1],
      salario:
        "R$ " + String(x[2] + [0, 100, -50][k] + (i % 3) * 50).replace(/\B(?=(\d{3})+$)/g, "."),
    });
  }
});
let chaveDados = "elo-v2";
const CAMPOS_SALVOS = [
  "me",
  "candidaturas",
  "salvas",
  "mentoresSolicitados",
  "concluidos",
  "apoiados",
  "progresso",
  "posts",
  "vagaAlvo",
  "pedidos",
  "curriculo",
  "candidaturasMentor",
];
function salvar() {
  if (estado.reiniciando || !estado.logado) return;
  try {
    localStorage.setItem(
      chaveDados,
      JSON.stringify(Object.fromEntries(CAMPOS_SALVOS.map((k) => [k, estado[k]]))),
    );
  } catch (e) {}
}
function reiniciar() {
  estado.reiniciando = 1;
  try {
    localStorage.removeItem(chaveDados);
  } catch (e) {}
  location.reload();
}
estado.progresso = {};
estado.vagaAlvo = null;
estado.pedidos = [];
estado.candidaturasMentor = [];
estado.formMentor = novaCandidaturaMentor();
estado.formPedido = novoPedido();
estado.curriculo = {
  lay: "classico",
  tel: "",
  email: "",
  obj: estado.me.bio,
  exp: "",
  edu: "",
};
estado.logado = false;
estado.emailLogado = "";
estado.modoAcesso = "login";
try {
  const se = localStorage.getItem(CHAVE_SESSAO);
  if (se === "guest") estado.logado = true;
  else if (se && contas()[se]) {
    estado.logado = true;
    estado.emailLogado = se;
    chaveDados = "elo-v2-u-" + se;
  }
  if (estado.logado) {
    const salvo = localStorage.getItem(chaveDados);
    if (salvo) Object.assign(estado, JSON.parse(salvo));
    else estado.me.nome = (contas()[estado.emailLogado] || {}).n || estado.me.nome;
  }
} catch (e) {}
addEventListener("pagehide", salvar);
el("#aviso").remove();
render();
