/* Detalhe do filme/trabalho — componente compartilhado da seção XXX.
   Clicar num item .filme[data-detalhe] abre o detalhe (capa frente/verso
   limpas, informações e qual cena ela fez / destaque da série) e fechar
   volta ao mesmo ponto da página. Busca e filtros da página não mudam:
   este script só escuta cliques nos itens.
   Dados por página em #detalhe-filme-data (JSON):
   {"itens":{"id":{"titulo","tipo","frente","frenteLegenda","verso",
     "versoLegenda","info":[[rotulo,valor],...],"cena","sinopse",
     "lacunas":[...],"fonte","partes":[ {mesmos campos}, ... ]}}}
   Item sem dados abre com o título da lista e lacuna declarada. */
(function () {
  var dados = {};
  var elDados = document.getElementById('detalhe-filme-data');
  if (elDados) { try { dados = (JSON.parse(elDados.textContent) || {}).itens || {}; } catch (e) { dados = {}; } }

  var modal = document.createElement('div');
  modal.id = 'detalheFilme';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Detalhe do trabalho');
  var caixa = document.createElement('div');
  caixa.className = 'df-caixa';
  modal.appendChild(caixa);
  document.body.appendChild(modal);

  var scrollSalvo = 0, focoSalvo = null;

  function el(tag, classe, texto) {
    var n = document.createElement(tag);
    if (classe) n.className = classe;
    if (texto != null) n.textContent = texto;
    return n;
  }

  function capa(src, legenda, alt) {
    var fig = document.createElement('figure');
    var img = document.createElement('img');
    img.src = src; img.alt = alt; img.loading = 'lazy';
    fig.appendChild(img);
    if (legenda) fig.appendChild(el('figcaption', null, legenda));
    return fig;
  }

  function bloco(d, tituloPadrao) {
    var frag = document.createDocumentFragment();
    if (d.tipo) frag.appendChild(el('span', 'df-tipo', d.tipo));
    var capas = [];
    if (d.frente) capas.push(capa(d.frente, d.frenteLegenda || 'Capa — frente', 'Capa frente de ' + (d.titulo || tituloPadrao || '')));
    if (d.verso) capas.push(capa(d.verso, d.versoLegenda || 'Capa — verso', 'Capa verso de ' + (d.titulo || tituloPadrao || '')));
    if (capas.length) {
      var grade = el('div', 'df-capas' + (capas.length === 1 ? ' uma' : ''));
      capas.forEach(function (c) { grade.appendChild(c); });
      frag.appendChild(grade);
    } else if (d.semCapa) {
      frag.appendChild(el('div', 'df-sem-capa', d.semCapa));
    }
    if (d.info && d.info.length) {
      var dl = document.createElement('dl');
      d.info.forEach(function (par) {
        if (!par || par[1] == null || par[1] === '') return;
        var div = document.createElement('div');
        div.appendChild(el('dt', null, par[0]));
        div.appendChild(el('dd', null, par[1]));
        dl.appendChild(div);
      });
      frag.appendChild(dl);
    }
    if (d.sinopse) frag.appendChild(el('p', null, d.sinopse));
    if (d.cena) {
      var c = el('div', 'df-cena');
      c.appendChild(el('b', null, d.cenaRotulo || '🎬 Qual cena ela fez: '));
      c.appendChild(document.createTextNode(d.cena));
      frag.appendChild(c);
    }
    (d.lacunas || []).forEach(function (l) { frag.appendChild(el('p', 'df-lacuna', '⚠️ ' + l)); });
    if (d.fonte) {
      var p = el('p', 'df-fonte', 'Fonte: ');
      var a = document.createElement('a');
      a.href = d.fonte; a.target = '_blank'; a.rel = 'noopener'; a.textContent = d.fonte;
      p.appendChild(a);
      frag.appendChild(p);
    }
    return frag;
  }

  function abrir(item) {
    var id = item.getAttribute('data-detalhe');
    var d = dados[id];
    var tituloLista = (item.querySelector('b') || {}).textContent || 'Trabalho';
    if (!d) d = { titulo: tituloLista, lacunas: ['Detalhe ainda não pesquisado para este item — capa, informações e cena entram num próximo lote, sem inventar.'] };
    caixa.textContent = '';
    var topo = el('div', 'df-topo');
    topo.appendChild(el('h3', null, d.titulo || tituloLista));
    var fechar = el('button', 'df-fechar', '✖ Fechar');
    fechar.type = 'button';
    fechar.onclick = fecharModal;
    topo.appendChild(fechar);
    caixa.appendChild(topo);
    caixa.appendChild(bloco(d, tituloLista));
    (d.partes || []).forEach(function (parte) {
      var sec = el('div', 'df-parte');
      sec.appendChild(el('h4', null, parte.titulo || ''));
      sec.appendChild(bloco(parte, parte.titulo));
      caixa.appendChild(sec);
    });
    var voltar = el('button', 'df-voltar', '⬅ Voltar à lista de trabalhos');
    voltar.type = 'button';
    voltar.onclick = fecharModal;
    caixa.appendChild(voltar);

    scrollSalvo = window.scrollY || window.pageYOffset || 0;
    focoSalvo = item;
    modal.classList.add('on');
    modal.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    fechar.focus();
  }

  function fecharModal() {
    modal.classList.remove('on');
    document.body.style.overflow = '';
    window.scrollTo(0, scrollSalvo);
    if (focoSalvo && focoSalvo.focus) focoSalvo.focus({ preventScroll: true });
  }

  modal.addEventListener('click', function (e) { if (e.target === modal) fecharModal(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('on')) fecharModal();
  });

  document.querySelectorAll('.filme[data-detalhe]').forEach(function (item) {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-haspopup', 'dialog');
    var dica = el('span', 'toque-detalhe', '👆 Toque para ver capa, informações e a cena');
    var alvo = item.querySelector('div');
    if (alvo) alvo.appendChild(dica);
    item.addEventListener('click', function () { abrir(item); });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abrir(item); }
    });
  });
})();
