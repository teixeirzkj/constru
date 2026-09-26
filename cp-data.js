// Construpiso — camada de dados mock. Espelha as tabelas do Supabase (ver supabase-schema.sql).
// Troque CP.db por chamadas supabase.from(table) para conectar ao banco real.
(function () {
  const A = 'assets/p-';
  const categories = [
    { id: 'materiais', name: 'Materiais de Construção', count: 412, img: A + 'barrilha.png' },
    { id: 'ferramentas', name: 'Ferramentas', count: 386, img: A + 'furadeira.png' },
    { id: 'tintas', name: 'Tintas', count: 254, img: A + 'coral.png' },
    { id: 'hidraulica', name: 'Hidráulica', count: 198, img: A + 'fortlev.png' },
    { id: 'eletrica', name: 'Elétrica', count: 231, img: A + 'luminaria.png' },
    { id: 'ferragens', name: 'Ferragens', count: 167, img: A + 'toolkit.png' },
    { id: 'pisos', name: 'Pisos e Revestimentos', count: 143, img: A + 'porcelanato.png' },
    { id: 'acabamentos', name: 'Acabamentos', count: 121, img: A + 'argamassa.png' },
    { id: 'utilidades', name: 'Utilidades', count: 289, img: A + 'garrafa.png' },
    { id: 'jardinagem', name: 'Jardinagem', count: 76, img: A + 'mop.png' },
    { id: 'equipamentos', name: 'Equipamentos', count: 94, img: A + 'escada.png' },
    { id: 'ofertas', name: 'Ofertas', count: 58, img: A + 'esmerilhadeira.png' }
  ];
  const P = (id, sku, name, cat, brand, price, promo, stock, min, img, gallery, rating, reviews, desc, featured) =>
    ({ id, sku, name, cat, brand, cost: Math.round(price * 0.62 * 100) / 100, price, promo, stock, min, img: A + img + '.png',
       gallery: [img, ...gallery].map(g => A + g + '.png'), rating, reviews, desc, featured: !!featured, status: 'ativo',
       weight: '—', dims: '—' });
  const products = [
    P(1, 'FER-ESM-0450', 'Esmerilhadeira Angular 4½" 670W', 'ferramentas', 'Bosch', 649.9, 559.9, 14, 4, 'esmerilhadeira', ['vonder', 'toolkit'], 4.8, 132, 'Esmerilhadeira compacta para corte e desbaste em metal e alvenaria. Empunhadura lateral, trava do eixo e proteção ajustável.', 1),
    P(2, 'FER-FUR-0550', 'Furadeira de Impacto 1/2" 550W', 'ferramentas', 'Vonder', 219.9, 174.9, 22, 5, 'furadeira', ['toolkit', 'vonder'], 4.7, 88, 'Furadeira com função impacto para concreto, madeira e metal. Velocidade variável e reversível.', 1),
    P(3, 'FER-MRT-0800', 'Martelete Perfurador Rompedor 800W', 'ferramentas', 'Hanabi', 689.9, 569.9, 6, 3, 'martelete', ['toolkit'], 4.6, 41, 'Martelete SDS Plus com 3 funções: furar, furar com impacto e romper. Maleta inclusa.', 1),
    P(4, 'FER-KIT-0108', 'Jogo de Ferramentas 108 peças', 'ferramentas', 'Vonder', 299.9, 249.9, 9, 3, 'toolkit', ['vonder'], 4.5, 57, 'Maleta com soquetes, chaves, bits e acessórios para manutenção doméstica e profissional.'),
    P(5, 'TIN-COR-1800', 'Tinta Acrílica Coral Rende Muito 18L Branco', 'tintas', 'Coral', 459.9, 399.9, 31, 8, 'coral', ['coralshelf', 'paintlady'], 4.9, 214, 'Tinta acrílica fosca de alto rendimento para paredes internas e externas. Até 380 m² por demão.', 1),
    P(6, 'TIN-SAY-0900', 'Cupinicida Sayerlack Incolor 900ml', 'tintas', 'Sayerlack', 89.9, null, 18, 6, 'cupim', [], 4.6, 39, 'Exterminador de cupim de madeira seca. Penetra profundamente e protege por mais tempo.'),
    P(7, 'TIN-PER-0200', 'Lustra-Móveis Peroba 200ml', 'acabamentos', 'Peroba', 12.9, 9.9, 64, 20, 'peroba', [], 4.8, 76, 'Realça o brilho de móveis de madeira e protege contra manchas.'),
    P(8, 'MAT-BAR-0002', 'Barrilha Leve Genco 2kg', 'materiais', 'Genco', 39.9, null, 3, 10, 'barrilha', [], 4.4, 22, 'Elevador de pH e alcalinidade para piscinas.'),
    P(9, 'MAT-ARG-0020', 'Argamassa Macx Plus Cerâmica 20kg', 'materiais', 'Macx', 24.9, 21.9, 120, 40, 'argamassa', [], 4.7, 63, 'Argamassa colante para assentamento de cerâmica em pisos e paredes internas.', 1),
    P(10, 'HID-FOR-1000', 'Caixa d’Água Fortlev 1.000L', 'hidraulica', 'Fortlev', 519.9, 469.9, 7, 3, 'fortlev', [], 4.9, 98, 'Caixa d’água em polietileno com tampa de rosca. Produto aprovado e reconhecido em todo o Brasil.', 1),
    P(11, 'ELE-NIT-0010', 'Luminária de Emergência LED Nitrolux', 'eletrica', 'Nitrolux', 69.9, 54.9, 0, 5, 'luminaria', [], 4.3, 18, 'Luminária de emergência com 2 faróis LED e bateria recarregável.'),
    P(12, 'PIS-POR-6060', 'Porcelanato Polido Marmorizado 60x60 (m²)', 'pisos', 'Eliane', 89.9, 74.9, 380, 100, 'porcelanato', ['piso2'], 4.7, 51, 'Porcelanato retificado de alto brilho com efeito mármore. Caixa com 1,44 m².', 1),
    P(13, 'PIS-POR-2012', 'Porcelanato Amadeirado 20x120 (m²)', 'pisos', 'Portobello', 119.9, null, 210, 80, 'piso2', ['porcelanato'], 4.8, 27, 'Porcelanato efeito madeira para ambientes internos. Acabamento acetinado.'),
    P(14, 'UTI-GAR-0150', 'Garrafa Térmica Inox 1,5L', 'utilidades', 'Sanremo', 119.9, 94.9, 25, 6, 'garrafainox', ['garrafa'], 4.6, 44, 'Garrafa térmica de aço inox com ampola de vidro. Mantém a temperatura por até 12h.'),
    P(15, 'UTI-LIX-0012', 'Lixeira Automática com Sensor 12L', 'utilidades', 'Tuut', 189.9, 159.9, 11, 4, 'lixeira', [], 4.5, 31, 'Abertura automática por sensor de aproximação. Recarregável via USB.'),
    P(16, 'UTI-CXT-0034', 'Caixa Térmica 34L', 'utilidades', 'Soprano', 159.9, null, 8, 4, 'caixatermica', [], 4.4, 19, 'Caixa térmica com alça e tampa de fechamento seguro.'),
    P(17, 'UTI-MOP-0001', 'Mop Giratório com Balde', 'jardinagem', 'Flash Limp', 129.9, 99.9, 16, 5, 'mop', [], 4.6, 72, 'Mop 360° com centrífuga e refil em microfibra.'),
    P(18, 'EQP-ESC-0380', 'Escada Articulada Multifuncional 4x3', 'equipamentos', 'Mor', 689.9, 599.9, 4, 2, 'escada', [], 4.8, 36, 'Escada de alumínio articulada com 12 degraus e 8 posições de uso.', 1),
    P(19, 'EQP-ASP-0020', 'Aspirador de Pó e Água 20L 1400W', 'equipamentos', 'Vonder', 449.9, 389.9, 5, 2, 'aspirador', [], 4.5, 23, 'Aspirador para pó e líquidos com função sopro. Ideal para obras.'),
    P(20, 'UTI-INS-0300', 'Inseticida Pró Inset Multi 300ml', 'utilidades', 'Pró Inset', 24.9, null, 48, 15, 'inseticida', [], 4.3, 15, 'Elimina diversos tipos de insetos com ação rápida.'),
    P(21, 'UTI-ESC-0400', 'Mata Escorpião Pratik 400ml', 'utilidades', 'Pratik', 34.9, 29.9, 2, 10, 'escorpiao', [], 4.5, 28, 'Proteção completa para sua casa e família contra escorpiões.'),
    P(22, 'HID-DVE-1000', 'Desentupidor Líquido Diabo Verde 1L', 'hidraulica', 'Diabo Verde', 29.9, null, 37, 12, 'diaboverde', [], 4.7, 61, 'Desentope pias, ralos e vasos com rapidez.'),
    P(23, 'UTI-BOT-0040', 'Botina de Segurança Couro', 'equipamentos', 'Marluvas', 139.9, 119.9, 13, 5, 'botina', [], 4.6, 20, 'Botina com biqueira de composite e solado antiderrapante. CA aprovado.'),
    P(24, 'UTI-CHU-0001', 'Churrasqueira a Bafo Tampa Articulada', 'utilidades', 'Mor', 299.9, 249.9, 6, 2, 'grill', ['churrasqueira'], 4.6, 17, 'Churrasqueira em aço esmaltado com tampa e grelha cromada.')
  ];
  const brands = [...new Set(products.map(p => p.brand))].sort();
  const cities = ['Serrolândia', 'Jacobina', 'Várzea do Poço', 'Quixabeira', 'Capim Grosso', 'Mairi'];
  const names = ['Maria Souza', 'João Almeida', 'Construtora Horizonte', 'Ana Paula Lima', 'Carlos Nascimento', 'Fernanda Rocha', 'Pedro Santos', 'Juliana Carvalho', 'Marcos Oliveira', 'Luciana Ferreira', 'Roberto Silva', 'Elaine Costa'];
  const customers = names.map((n, i) => ({ id: i + 1, name: n, whatsapp: '(74) 9' + (8100 + i * 37) + '-' + (1000 + i * 413), email: n.toLowerCase().split(' ')[0].normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '@email.com', doc: i === 2 ? '12.345.678/0001-90' : '0' + (10 + i) + '.4' + i + '2.7' + i + '8-0' + i, city: cities[i % cities.length] }));
  const pays = ['Pix', 'Pix', 'Cartão de crédito', 'Cartão de débito', 'Pagamento na loja', 'Pix', 'Cartão de crédito'];
  const ost = ['Entregue', 'Entregue', 'Pago', 'Em preparação', 'Enviado', 'Aguardando pagamento', 'Entregue', 'Cancelado'];
  const day = 86400000, now = Date.now();
  const orders = [];
  for (let i = 0; i < 36; i++) {
    const c = customers[(i * 5) % customers.length];
    const items = [];
    const n = 1 + (i % 3);
    for (let k = 0; k < n; k++) { const p = products[(i * 7 + k * 5) % products.length]; items.push({ product_id: p.id, name: p.name, qty: 1 + ((i + k) % 3), price: p.promo || p.price }); }
    const total = items.reduce((s, x) => s + x.qty * x.price, 0);
    orders.push({ id: 10480 + i, customer_id: c.id, customer: c.name, whatsapp: c.whatsapp, date: new Date(now - (i * 0.9 + (i % 4) * 0.4) * day).toISOString(), items, total: Math.round(total * 100) / 100, payment: pays[i % pays.length], status: ost[i % ost.length], address: 'Rua ' + ['Sete de Setembro', 'Castro Alves', 'Rui Barbosa', 'da Matriz'][i % 4] + ', ' + (40 + i * 3) + ' — ' + c.city + '/BA' });
  }
  orders.reverse();
  const d = (o, h) => { const x = new Date(now + o * day); return x.toISOString().slice(0, 10); };
  const quote_requests = [
    { id: 1, name: 'Ana Paula Lima', whatsapp: '(74) 98174-2239', email: 'ana@email.com', city: 'Serrolândia', client_type: 'Pessoa física', service: 'Orçamento de materiais', products: 'Porcelanato 60x60, argamassa, rejunte', date: d(1), time: '09:00', status: 'Novo', notes: 'Sala e cozinha, aproximadamente 42 m².', created_at: new Date(now - 0.1 * day).toISOString(), file: 'planta-cozinha.jpg' },
    { id: 2, name: 'Construtora Horizonte', whatsapp: '(74) 98211-0457', email: 'compras@horizonte.com', city: 'Jacobina', client_type: 'Empresa / Construtora', service: 'Compra em volume', products: 'Cimento, vergalhão, blocos', date: d(2), time: '14:00', status: 'Em análise', notes: 'Obra residencial de 6 unidades. Precisam de entrega programada.', created_at: new Date(now - 0.6 * day).toISOString(), file: '' },
    { id: 3, name: 'Carlos Nascimento', whatsapp: '(74) 98137-5507', email: 'carlos@email.com', city: 'Capim Grosso', client_type: 'Profissional / Pedreiro', service: 'Visita técnica', products: 'Tintas Coral, massa corrida', date: d(0), time: '15:30', status: 'Agendado', notes: 'Pintura externa de sobrado.', created_at: new Date(now - 1.3 * day).toISOString(), file: 'fachada.jpg' },
    { id: 4, name: 'Juliana Carvalho', whatsapp: '(74) 98359-3984', email: 'juliana@email.com', city: 'Serrolândia', client_type: 'Pessoa física', service: 'Orçamento de materiais', products: 'Caixa d’água 1.000L, conexões', date: d(3), time: '10:00', status: 'Orçamento enviado', notes: '', created_at: new Date(now - 2.2 * day).toISOString(), file: '' },
    { id: 5, name: 'Marcos Oliveira', whatsapp: '(74) 98396-4397', email: 'marcos@email.com', city: 'Mairi', client_type: 'Pessoa física', service: 'Retirada agendada', products: 'Escada articulada', date: d(-1), time: '08:30', status: 'Concluído', notes: '', created_at: new Date(now - 4 * day).toISOString(), file: '' },
    { id: 6, name: 'Elaine Costa', whatsapp: '(74) 98507-5543', email: 'elaine@email.com', city: 'Quixabeira', client_type: 'Pessoa física', service: 'Visita técnica', products: 'Revestimento banheiro', date: d(5), time: '11:00', status: 'Agendado', notes: 'Reforma de banheiro social.', created_at: new Date(now - 3 * day).toISOString(), file: '' }
  ];
  const users = [
    { id: 1, name: 'Administrador', email: 'admin@construpiso.com.br', role: 'Administrador', active: true, perms: ['dashboard', 'vendas', 'pedidos', 'produtos', 'categorias', 'estoque', 'clientes', 'orcamentos', 'agendamentos', 'usuarios', 'relatorios', 'configuracoes'] },
    { id: 2, name: 'Rita Gerente', email: 'rita@construpiso.com.br', role: 'Gerente', active: true, perms: ['dashboard', 'vendas', 'pedidos', 'produtos', 'estoque', 'clientes', 'relatorios'] },
    { id: 3, name: 'Tiago Balcão', email: 'tiago@construpiso.com.br', role: 'Funcionário', active: true, perms: ['pedidos', 'orcamentos', 'agendamentos'] }
  ];
  const inventory_movements = [
    { id: 1, product_id: 5, type: 'Entrada', qty: 24, date: new Date(now - 0.4 * day).toISOString(), user: 'Rita Gerente', note: 'NF 55821 — Coral' },
    { id: 2, product_id: 1, type: 'Saída', qty: 2, date: new Date(now - 0.8 * day).toISOString(), user: 'Sistema', note: 'Pedido #10514' },
    { id: 3, product_id: 11, type: 'Saída', qty: 3, date: new Date(now - 1.2 * day).toISOString(), user: 'Sistema', note: 'Pedido #10511' },
    { id: 4, product_id: 12, type: 'Entrada', qty: 144, date: new Date(now - 2 * day).toISOString(), user: 'Rita Gerente', note: 'NF 55790 — Eliane' },
    { id: 5, product_id: 8, type: 'Saída', qty: 6, date: new Date(now - 2.6 * day).toISOString(), user: 'Tiago Balcão', note: 'Venda balcão' },
    { id: 6, product_id: 10, type: 'Entrada', qty: 5, date: new Date(now - 3.5 * day).toISOString(), user: 'Rita Gerente', note: 'NF 55702 — Fortlev' }
  ];
  const settings = { name: 'Construpiso Material de Construção', phone: '(74) 98110-0036', whatsapp: '5574981100036', email: 'contato@construpiso.com.br', address: 'Serrolândia — BA', instagram: '@construpiso2012', hours: 'Seg a Sáb, 7h às 18h', freight: 'Grátis em Serrolândia acima de R$ 299', exchange: 'Trocas em até 7 dias com nota fiscal.', privacy: 'Seus dados são usados apenas para processar pedidos e atendimento.' };
  const seed = { categories, products, customers, orders, quote_requests, users, inventory_movements, settings };
  const KEY = 'cp_db_v1';
  const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.products) return s; } catch (e) {} return JSON.parse(JSON.stringify(seed)); };
  let data = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  const db = {
    all: t => data[t],
    get: (t, id) => data[t].find(r => r.id === id),
    insert: (t, row) => { const id = Math.max(0, ...data[t].map(r => r.id)) + 1; const r = { id, ...row }; data[t] = [r, ...data[t]]; save(); return r; },
    update: (t, id, patch) => { data[t] = data[t].map(r => r.id === id ? { ...r, ...patch } : r); save(); },
    remove: (t, id) => { data[t] = data[t].filter(r => r.id !== id); save(); },
    setSettings: s => { data.settings = { ...data.settings, ...s }; save(); },
    reload: () => { data = load(); },
    reset: () => { data = JSON.parse(JSON.stringify(seed)); save(); }
  };
  const brl = n => 'R$ ' + (n || 0).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dt = s => new Date(s).toLocaleDateString('pt-BR');
  const wa = (phone, msg) => 'https://wa.me/55' + String(phone).replace(/\D/g, '') + '?text=' + encodeURIComponent(msg);
  window.CP = { db, brands, brl, dt, wa, KEY, seed };
})();
