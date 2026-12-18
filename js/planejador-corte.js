(() => {
  const lista = s => s.split('|');
  const PERGUNTAS = [ // [chave, título, opções, etapa]
    ['tipo', 'Tipo de cabelo', lista('Liso 1A|Liso 1B|Liso 1C|Ondulado 2A|Ondulado 2B|Ondulado 2C|Cacheado 3A|Cacheado 3B|Cacheado 3C|Crespo 4A|Crespo 4B|Crespo 4C'), 0],
    ['comp', 'Comprimento atual', lista('Muito curto|Curto|Médio|Longo|Muito longo'), 0],
    ['esp', 'Espessura dos fios', lista('Finos|Médios|Grossos'), 0],
    ['dens', 'Densidade', lista('Baixa|Média|Alta'), 0],
    ['vol', 'Volume atual', lista('Pouco volume|Volume moderado|Muito volume'), 0],
    ['cond', 'Condição dos fios (marque quantas quiser)', lista('Saudáveis|Ressecados|Com frizz|Quebradiços|Quimicamente tratados|Pontas danificadas'), 0],
    ['rosto', 'Formato do rosto (opcional)', lista('Oval|Redondo|Quadrado|Alongado|Coração|Não sei identificar'), 1],
    ['estilo', 'Estilo desejado', lista('Moderno|Clássico|Delicado|Repicado|Volumoso|Minimalista|Natural'), 1],
    ['manut', 'Manutenção desejada', lista('Baixa manutenção|Manutenção moderada|Alta manutenção'), 1],
    ['tempo', 'Tempo para cuidados', lista('Pouco tempo no dia a dia|Tempo moderado|Posso estilizar diariamente'), 1]
  ];
  // nome, descrição, características, comprimento final (-1 = mantém), manutenção 1-3, estilos, camadas, franja, foto
  const CORTES = [
    ['Long Bob', 'Bob alongado, perto dos ombros.', 'Versátil e prático', 2, 2, 'Moderno Clássico Minimalista', 0, 0],
    ['Bob Cut', 'Curto, na altura do queixo ou pescoço.', 'Linhas marcadas', 1, 2, 'Moderno Clássico Minimalista', 0, 0],
    ['Butterfly Cut', 'Camadas curtas na frente e longas atrás.', 'Movimento e volume', 3, 3, 'Volumoso Moderno Repicado', 1, 0],
    ['Shaggy Hair', 'Camadas soltas e textura.', 'Ar despojado', 2, 2, 'Repicado Natural Volumoso', 1, 1],
    ['Wolf Cut', 'Volume no topo e pontas alongadas.', 'Marcante', 2, 3, 'Moderno Repicado Volumoso', 1, 1],
    ['Corte em camadas', 'Camadas que distribuem o peso.', 'Leveza', 2, 2, 'Volumoso Natural Delicado', 1, 0],
    ['Corte reto', 'Base uniforme.', 'Pontas encorpadas', -1, 1, 'Clássico Minimalista Natural', 0, 0],
    ['Corte repicado', 'Mechas em alturas variadas.', 'Textura', 2, 2, 'Repicado Moderno Volumoso', 1, 0],
    ['Pixie Cut', 'Bem curto, com nuca e laterais leves.', 'Ousado', 0, 3, 'Moderno Delicado', 1, 0],
    ['Chanel', 'Curto clássico, com base precisa.', 'Elegante', 1, 3, 'Clássico Delicado', 0, 0],
    ['Corte em U', 'Contorno arredondado atrás.', 'Suave', 3, 1, 'Natural Clássico Delicado', 0, 0],
    ['Corte em V', 'Pontas formando um V.', 'Alonga o visual', 3, 1, 'Moderno Delicado Repicado', 1, 0],
    ['Corte com franja', 'Franja adaptada ao rosto e ao fio.', 'Renova sem mudar o comprimento', -1, 3, 'Delicado Moderno Clássico', 0, 1],
    ['Camadas longas', 'Camadas discretas preservando o comprimento.', 'Movimento sutil', 3, 1, 'Natural Delicado Volumoso', 1, 0]
  ];
  const form = document.querySelector('#planner'), saida = document.querySelector('#resultado');
  const campo = ([k, t, ops]) => `<fieldset data-k="${k}"><legend>${t}</legend><div class="op">${ops.map(o => `<label><input type="${k === 'cond' ? 'checkbox' : 'radio'}" name="${k}" value="${o}"> ${o}</label>`).join('')}</div></fieldset>`;
  // desenho do corte: [altura, ponta (r, u, v), franja, camadas]
  const FORMAS = [[82, 'r'], [70, 'r'], [108, 'u', 0, 1], [84, 'u', 1, 1], [94, 'v', 1, 1], [92, 'u', 0, 1], [104, 'r'], [88, 'v', 0, 1], [52, 'u', 1], [68, 'u'], [108, 'u'], [104, 'v'], [96, 'u', 1], [114, 'u', 0, 1]];
  const desenho = i => {
    if (i < 0) return '<span class="desenho duvida">?</span>';
    const [y, p, f, c] = FORMAS[i], base = { r: `L22 ${y}L98 ${y}`, u: `L24 ${y - 10}Q60 ${y + 14} 96 ${y - 10}`, v: `L22 ${y - 16}L60 ${y + 10}L98 ${y - 16}` }[p];
    return `<svg class="desenho" viewBox="0 0 120 130" aria-hidden="true"><path fill="#4a2c35" d="M60 8C32 8 27 30 27 50${base}L93 50C93 30 88 8 60 8Z"/><ellipse cx="60" cy="47" rx="19" ry="24" fill="#f3c9b4"/>${f ? '<path fill="#4a2c35" d="M39 46Q40 18 66 19Q82 22 82 42Q62 26 39 46Z"/>' : ''}${c ? `<path fill="none" stroke="#ea9db5" stroke-width="2.5" stroke-linecap="round" d="M32 ${y - 34}q10 8 5 20M88 ${y - 34}q-10 8-5 20"/>` : ''}</svg>`;
  };
  const cartao = (v, n, d, c) => `<label class="corte"><input type="radio" name="corte" value="${v}">${desenho(v)}<b>${n}</b><span>${d}</span><small>${c}</small></label>`;
  form.innerHTML = `<ol class="passos"><li>Seu cabelo</li><li>Seu estilo</li><li>O corte</li></ol>` + [0, 1].map(e => `<div class="etapa">${PERGUNTAS.filter(p => p[3] === e).map(campo).join('')}</div>`).join('') +
    `<div class="etapa"><fieldset><legend>Escolha o corte</legend><div class="cortes">${cartao(-1, 'Ainda não decidi', 'Receba uma sugestão a partir das respostas.', 'Sugestão inicial')}${CORTES.map((c, i) => cartao(i, c[0], c[1], c[2])).join('')}</div></fieldset></div>` +
    `<p class="erro" role="alert"></p><p class="acoes"><button type="button" class="btn alt" id="voltar">Voltar</button><button class="btn" id="avancar"></button></p>`;
  const etapas = form.querySelectorAll('.etapa'), erro = form.querySelector('.erro');
  let atual = 0;
  const mostrar = n => {
    atual = n; erro.textContent = ''; etapas.forEach((e, i) => e.hidden = i !== n); form.querySelectorAll('.passos li').forEach((l, i) => l.className = i <= n ? 'feito' : '');
    form.querySelector('#voltar').hidden = !n; form.querySelector('#avancar').textContent = n === 2 ? 'Analisar meu corte' : `Continuar (etapa ${n + 1} de 3)`;
  };
  form.querySelector('#voltar').onclick = () => mostrar(atual - 1);
  form.onchange = e => {
    if (e.target.name !== 'cond' || !e.target.checked) return;
    const saud = e.target.value === 'Saudáveis';
    form.querySelectorAll('[name=cond]').forEach(i => { if (saud ? i !== e.target : i.value === 'Saudáveis') i.checked = false; });
  };
  form.onsubmit = ev => {
    ev.preventDefault();
    const d = new FormData(form);
    const falta = atual < 2 ? PERGUNTAS.find(p => p[3] === atual && p[0] !== 'rosto' && !d.get(p[0])) : !d.get('corte') && [0, 'corte'];
    if (falta) { erro.textContent = `Falta escolher: ${falta[1]}.`; return; }
    if (atual < 2) { mostrar(atual + 1); form.scrollIntoView(); return; }
    analisar(d);
  };
  function analisar(d) {
    const r = Object.fromEntries(PERGUNTAS.map(([k]) => [k, d.get(k) || 'Não informado']));
    const cond = d.getAll('cond'), tem = x => cond.includes(x);
    r.cond = cond.join(', ');
    const tipo = r.tipo.split(' ')[0], ic = PERGUNTAS[1][2].indexOf(r.comp);
    const quer = { 'Baixa manutenção': 1, 'Manutenção moderada': 2, 'Alta manutenção': 3 }[r.manut];
    const curl = tipo === 'Cacheado' || tipo === 'Crespo', poucoTempo = r.tempo.startsWith('Pouco');
    const nota = c => (c[5].includes(r.estilo) ? 4 : 0) - Math.abs(c[4] - quer) * 2 - (c[3] > ic ? 5 : 0) - (c[3] >= 0 && ic - c[3] > 1 ? 2 : 0) - (poucoTempo && c[4] === 3 ? 3 : 0) - (r.dens === 'Baixa' && c[6] ? 1 : 0);
    let i = +d.get('corte'); const sugerido = i < 0;
    if (sugerido) i = CORTES.indexOf([...CORTES].sort((a, b) => nota(b) - nota(a))[0]);
    const [nome, desc, , alvo, nivel, estilos, camadas, franja] = CORTES[i];
    const compat = [sugerido ? `Como você ainda não decidiu, uma opção para avaliar é ${nome}.` : '',
    estilos.includes(r.estilo) ? `Combina com o estilo ${r.estilo.toLowerCase()} que você busca.` : `Não é o caminho mais comum para um visual ${r.estilo.toLowerCase()}, mas a finalização pode aproximar.`,
    { Liso: `No cabelo ${r.tipo.toLowerCase()}, as linhas do corte ficam bem aparentes.`, Ondulado: `As ondas (${r.tipo}) dão movimento, e o desenho muda conforme você seca.`, Cacheado: `Nos cachos (${r.tipo}), o fio encolhe ao secar, então o comprimento deve ser medido com isso em mente.`, Crespo: `No crespo (${r.tipo}), o fator encolhimento é grande: o formato deve ser pensado com o cabelo no volume natural.` }[tipo]];
    const adapt = [
      alvo < 0 ? 'Dá para manter o seu comprimento atual.' : ic < alvo ? 'Seu cabelo está mais curto do que o corte costuma pedir: pode ser preciso deixar crescer ou fazer uma versão adaptada.' : ic - alvo > 1 ? 'É uma mudança grande de comprimento; vale reduzir em etapas se houver dúvida.' : 'O comprimento atual já está próximo do necessário.',
      camadas ? (r.dens === 'Baixa' || r.esp === 'Finos' ? 'Use poucas camadas e preserve peso na base para as pontas não ficarem ralas.' : 'As camadas podem ser graduadas para controlar onde fica o volume.') : (r.dens === 'Alta' || r.esp === 'Grossos' ? 'Pode ser útil retirar peso por dentro para a base não armar.' : 'A base reta ou contínua ajuda a manter as pontas encorpadas.'),
      r.vol === 'Muito volume' ? 'Evite camadas curtas demais no topo.' : r.vol === 'Pouco volume' ? 'Secar levantando a raiz ajuda a criar volume.' : 'O volume atual permite ajustar o acabamento ao seu gosto.',
      franja ? (curl ? 'A franja deve ser cortada considerando o encolhimento, de preferência a seco.' : 'Comece com a franja mais longa; dá para encurtar depois.') : 'Franja é opcional e deve ser conversada.',
      { Redondo: 'Para o rosto redondo, mechas abaixo do queixo ajudam a alongar.', Quadrado: 'Para o rosto quadrado, contornos suaves equilibram o maxilar.', Alongado: 'Para o rosto alongado, volume lateral ou franja podem equilibrar.', Coração: 'Para o rosto coração, movimento na altura do queixo equilibra.', Oval: 'O rosto oval permite várias posições de mecha frontal.' }[r.rosto] || 'O contorno frontal pode ser definido presencialmente, observando seu rosto.'];
    const prep = [tem('Ressecados') && 'Uma hidratação antes ou depois pode ajudar.', tem('Com frizz') && 'Converse sobre controle de frizz; o corte sozinho não resolve.', tem('Quebradiços') && 'Fios quebradiços pedem avaliação antes de qualquer química ou desgaste.', tem('Quimicamente tratados') && 'Informe quais químicas e quando foram feitas.', tem('Pontas danificadas') && 'Pode ser necessário retirar mais alguns centímetros das pontas.', tem('Saudáveis') && 'Pelas suas respostas, mantenha a rotina de cuidado.'].filter(Boolean);
    const niv = ['Baixa', 'Moderada', 'Frequente'][nivel - 1];
    const depois = [`Retoque estimado a cada ${['3 a 4 meses', '2 a 3 meses', '4 a 8 semanas'][nivel - 1]}.`, curl ? 'Finalize com o cabelo úmido e creme ou gel, amassando ou definindo.' : 'Use protetor térmico se for secar ou modelar.', poucoTempo ? 'Peça uma versão que funcione secando ao natural.' : r.tempo.startsWith('Posso') ? 'Com tempo diário, dá para variar com escova e modeladores.' : 'Reserve alguns minutos para alinhar o contorno.'];
    const falar = ['Leve 2 ou 3 fotos de referência e diga o que gosta em cada uma.', 'Combine o comprimento mínimo que você aceita.', nivel > quer ? 'Este corte pede mais manutenção do que você quer: peça uma versão mais simples.' : 'Confirme se a manutenção cabe na sua rotina.', cond.length && !tem('Saudáveis') ? 'Mostre as áreas danificadas e o histórico de química.' : 'Conte como costuma usar o cabelo.'];
    const final = `Um visual ${r.estilo.toLowerCase()}, inspirado em ${nome}: ${desc.toLowerCase()} O resultado varia com o seu fio e não será idêntico a uma foto.`;
    const bloco = (t, l) => `<div class="bloco"><h3>${t}</h3><p>${[].concat(l).filter(Boolean).join(' ')}</p></div>`;
    saida.innerHTML = `<div class="topo">${desenho(i)}<h2>${nome}</h2></div><p class="resumo">${PERGUNTAS.map(([k, t]) => `<span><strong>${t.split(' (')[0]}:</strong> ${r[k]}</span>`).join('')}</p><div class="blocos">` +
      bloco('Compatibilidade', compat) + bloco('Adaptações', adapt) + bloco('Preparação dos fios', prep) + bloco('Cuidados posteriores', depois) + bloco('Nível de manutenção', niv) + bloco('O que conversar com o profissional', falar) + bloco('Resultado esperado', final) + '</div>' +
      `<p><em>Orientação geral: a profissional precisa avaliar seus fios presencialmente antes de confirmar o corte.</em></p><p class="acoes"><button class="btn alt" id="refazer">Refazer planejamento</button><a class="btn" id="agendar">Agendar este corte pelo WhatsApp</a></p>`;
    fora(saida.querySelector('#agendar'), wa(`Olá! Fiz o planejamento de corte pelo site e gostaria de conversar sobre a realização desse procedimento. Meu cabelo é ${r.tipo}, possui comprimento ${r.comp.toLowerCase()} e o corte desejado é ${nome}${sugerido ? ' (sugerido pelo site)' : ''}. Fios: ${r.esp.toLowerCase()}, densidade ${r.dens.toLowerCase()}, ${r.vol.toLowerCase()}. Condição: ${r.cond}. Estilo: ${r.estilo.toLowerCase()}, ${r.manut.toLowerCase()}. Gostaria de agendar uma avaliação.`));
    saida.querySelector('#refazer').onclick = () => { form.reset(); saida.hidden = true; form.hidden = false; mostrar(0); form.scrollIntoView(); };
    form.hidden = true; saida.hidden = false; saida.scrollIntoView();
  }
  mostrar(0);
})();
