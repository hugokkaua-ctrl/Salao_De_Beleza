// ===== DADOS DO SALÃO: edite aqui =====
const CONFIG = {
  whatsapp: '5538991697359',
  instagram: 'https://www.instagram.com/centro_estetico_marlenemartins/',
  cidade: 'Janaúba, MG, 39440-000',
  endereco: '',   // preencha rua e número para exibir o mapa
  dias: [1, 2, 3, 4, 5],   // 0 = segunda ... 6 = domingo
  abre: '07:00', fecha: '19:00',
  horario: 'Terça a sábado',
  extra: ''
};
// Serviços da porta do salão: [nome, descrição, grupo, preço (vazio fica oculto)]
const SERVICOS = [
  ['Corte', 'Ajustado ao seu fio e à sua rotina', 'cabelo', ''],
  ['Escova', 'Fios alinhados e finalizados', 'cabelo', ''],
  ['Selagem', 'Menos frizz e mais alinhamento', 'cabelo', ''],
  ['Botox capilar', 'Aparência macia e disciplinada', 'cabelo', ''],
  ['Progressiva', 'Redução de volume com efeito liso', 'cabelo', ''],
  ['Alisamento', 'Planejado conforme o histórico do fio', 'cabelo', ''],
  ['Luzes', 'Pontos de luz e dimensão', 'cabelo', ''],
  ['Cauterização', 'Cuidado para fios fragilizados', 'cabelo', ''],
  ['Hidratação', 'Maciez e brilho', 'cabelo', ''],
  ['Sobrancelha', 'Design que valoriza o olhar', 'sobrancelha', '']
];
// ===== funções gerais =====
const $ = s => document.querySelector(s);
const wa = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const fora = (a, url) => Object.assign(a, { href: url, target: '_blank', rel: 'noopener' });
const icone = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">${d}</svg>`;
const ICONES = { cabelo: icone('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8 20 19M8.5 16 20 5"/>'), sobrancelha: icone('<path d="M3 9q8-7 18-1M4 15q8-6 16 0-8 6-16 0"/><circle cx="12" cy="15" r="2"/>') };
$('#listaServicos').innerHTML = `<article class="servico"><aside><img src="assets/images/logo/logo2-simbolo.png" alt=""><h3>Cabelo e sobrancelha</h3><p>Escolha o cuidado e agende direto pelo WhatsApp.</p><a class="btn claro" data-wa="Olá! Gostaria de agendar um horário.">Agendar horário</a></aside><div><ul>${SERVICOS.map(([n, d, g, preco]) =>
  `<li><a data-wa="Olá! Gostaria de agendar: ${n}.">${ICONES[g]}<span><b>${n}</b><small>${d}${preco ? ' · ' + preco : ''}</small></span><em aria-hidden="true">›</em></a></li>`).join('')}</ul><p>Também vendemos shampoos, máscaras, tinturas, vitaminas para cabelos e esmaltes.</p></div></article>`;
$('#rodapeServicos').innerHTML = `<h3>Serviços</h3><p>${SERVICOS.map(s => s[0]).join(', ')}</p>`;
const FONE = CONFIG.whatsapp.replace(/^55(\d{2})(\d+)(\d{4})$/, '($1) $2-$3');
$('#info').innerHTML = `<h3>Horário de atendimento</h3><p class="semana">${['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((d, i) => `<span class="${CONFIG.dias.includes(i) ? 'on' : ''}">${d}</span>`).join('')}</p><p class="hora">${CONFIG.abre} às ${CONFIG.fecha}</p><p>${CONFIG.horario}</p><p><b>WhatsApp:</b> ${FONE}<br><b>Local:</b> ${CONFIG.endereco ? CONFIG.endereco + ', ' : ''}${CONFIG.cidade}</p><p>${CONFIG.extra}</p>` +
  (CONFIG.endereco ? `<a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.endereco + ', ' + CONFIG.cidade)}">Abrir no Google Maps</a>` : '');
document.querySelectorAll('[data-wa]').forEach(a => fora(a, wa(a.dataset.wa)));
document.querySelectorAll('[data-ig]').forEach(a => fora(a, CONFIG.instagram));
$('#ano').textContent = new Date().getFullYear();
const nav = $('nav'), menu = $('#menu');
const abrir = v => { nav.classList.toggle('aberto', v); menu.setAttribute('aria-expanded', v); };
menu.onclick = () => abrir(!nav.classList.contains('aberto'));
nav.onclick = e => { if (e.target.closest('a')) abrir(false); };
