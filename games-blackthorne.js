/* Elenco completo + quiz/VS/sorteador — Blackthorne SNES (28/12/2026) — elenco completo, carregado só ao abrir o jogo. */
(function(){
  "use strict";
  var DADOS = {"snes/blackthorne": {"titulo": "Blackthorne", "nota": "Elenco completo com nome próprio e tipos de inimigo do manual/walkthrough. Thoros, Onehand, Spider Mines, Rock Beasts e Trip Guns ficaram sem imagem conferida — declarado, sem foto errada no lugar.", "chars": [{"n": "Kyle “Blackthorne” Vlaros", "papel": "Herói", "estreia": "Blackthorne (SNES, 1994)", "pais": "Androth, planeta Tuul (criado na Terra)", "estilo": "Espingarda de repetição e cobertura", "golpes": ["Tiro de cobertura", "Tiro para trás sem virar", "Hover bomb", "Remote wasp"], "hist": "Filho do rei Vlaros, foi mandado bebê para a Terra com a Pedra da Luz para escapar de Sarlac. Cresceu soldado, virou capitão mercenário, fugiu de uma corte marcial forjada e foi chamado de volta por Galadril para libertar Androth e retomar o trono.", "curio": "O nome Kyle veio de Kyle Reese, de O Exterminador do Futuro; a capa do SNES com ele é desenho de Jim Lee.", "img": "https://drive.google.com/thumbnail?id=1F0RBEuN77Gp791dPEb1sqSnYbjAxf21o&sz=w800"}, {"n": "Sarlac", "papel": "Vilão final", "estreia": "Blackthorne (SNES, 1994)", "pais": "Ka'dra'suul, planeta Tuul", "estilo": "Pedra das Trevas e magia", "golpes": ["Onda de choque no chão", "Esfera de energia", "Golpe de perto"], "hist": "Guerreiro ka'dra que pregou contra Androth, tomou o poder em Shadow Keep, invadiu o reino vizinho e escravizou os Androthi nas minas de xandralita para alimentar a Pedra das Trevas.", "curio": "Kyle promete pendurar o crânio dele na parede — e o final mostra exatamente isso.", "img": "https://drive.google.com/thumbnail?id=1CXAWRzizC96fyqz8s7JoEa8-QqyIeq04&sz=w800"}, {"n": "Galadril", "papel": "Aliado / mago", "estreia": "Blackthorne (SNES, 1994)", "pais": "Androth, planeta Tuul", "estilo": "Magia e teleporte", "golpes": ["Teleporte entre áreas", "Fortalecer Kyle (mais vida)"], "hist": "Mago e conselheiro do rei Vlaros: ajudou a esconder Kyle na Terra, chamou o príncipe de volta 20 anos depois e aparece no fim das áreas para fortalecer Kyle e mandá-lo à próxima etapa.", "curio": "É ele quem manda Kyle procurar a vidente Onehand na floresta.", "img": "https://drive.google.com/thumbnail?id=1k7z4OsbGaDBAvZLKe94rIuDR8jFRlEQZ&sz=w800"}, {"n": "Rei Vlaros", "papel": "Pai do herói", "estreia": "Blackthorne (SNES, 1994)", "pais": "Androth, planeta Tuul", "estilo": "Rei de Androth", "golpes": ["—"], "hist": "Rei de Androth que, vendo a derrota chegar, entregou o filho bebê e a Pedra da Luz a Galadril para salvar os dois. Kyle volta para vingar a morte dele.", "curio": "Na intro, Vlaros e Galadril decidem o destino do bebê Kyle.", "img": "https://drive.google.com/thumbnail?id=18M2yaP3oIJwneKxycOliZaojGYxe2O9u&sz=w800"}, {"n": "Thoros", "papel": "Lenda de Tuul", "estreia": "Blackthorne (SNES, 1994)", "pais": "Tuul", "estilo": "Xamã de todo o conhecimento", "golpes": ["Virou as pedras da Luz e das Trevas"], "hist": "O 99º xamã da linhagem: pai de gêmeos, não conseguiu escolher o sucessor, morreu no deserto das Areias da Tristeza e seu corpo virou a Pedra da Luz e a Pedra das Trevas, uma para cada filho.", "curio": "A divisão de Tuul em Androth e Ka'dra'suul nasceu dessa escolha impossível.", "img": null}, {"n": "Seer Onehand", "papel": "Aliada / vidente", "estreia": "Blackthorne (SNES, 1994)", "pais": "Floresta de Karrellia", "estilo": "Druida vidente", "golpes": ["Despertar a Pedra da Luz"], "hist": "A druida da floresta que Galadril manda Kyle encontrar para aprender a usar o poder da Pedra da Luz antes de cruzar o deserto até Shadow Keep.", "curio": "O nome Onehand (uma mão) já entrega o visual dela no jogo.", "img": null}, {"n": "Androthi escravizados", "papel": "Aliados / prisioneiros", "estreia": "Blackthorne (SNES, 1994)", "pais": "Androth, planeta Tuul", "estilo": "Prisioneiros das minas", "golpes": ["Dar poção, chave e senha a Kyle"], "hist": "O povo de Kyle, forçado a cavar xandralita nas próprias minas sob guarda de Sarlac. Falar com eles rende poções de vida, chaves, senhas e itens — nas outras versões, dá até para atirar neles depois.", "curio": "A EGM de 1994 elogiou justamente poder matar o prisioneiro depois de pegar a informação.", "img": "https://drive.google.com/thumbnail?id=1_itdNEJ9kYATZL3_3jOk-m9cGi3NVo2U&sz=w800"}, {"n": "Grag'ohr", "papel": "Inimigo comum", "estreia": "Blackthorne (SNES, 1994)", "pais": "Ka'dra'suul", "estilo": "Espingarda e cobertura", "golpes": ["Tiro de cobertura", "Coronhada de perto", "Rir de Kyle caído"], "hist": "Os goblins soldados de Sarlac, o inimigo mais comum do jogo. A cor manda na força: verde fraco, vermelho médio, roxo forte (o do remote wasp) e azul o mais resistente. Também encostam na parede para fugir dos seus tiros.", "curio": "Se um gragg te acertar de perto, atire enquanto ele ri de você.", "img": "https://drive.google.com/thumbnail?id=1cPci5T1o91cg07T4QYaxfyLzyKrU4X7f&sz=w800"}, {"n": "Whar'ork", "papel": "Inimigo / feitor", "estreia": "Blackthorne (SNES, 1994)", "pais": "Ka'dra'suul", "estilo": "Chicote, imune a tiro", "golpes": ["Chicotada de perto"], "hist": "Os grandões azuis de chifre que vigiam os escravos nas minas. A espingarda não faz nada neles: só bomba resolve, e de longe, porque o chicote alcança mesmo caindo.", "curio": "Também aparecem na área de neve exclusiva do 32X.", "img": "https://drive.google.com/thumbnail?id=1Z4v30hwnQFo9fkZTt30v2at39KXigofa&sz=w800"}, {"n": "Eekers", "papel": "Inimigo / armadilha viva", "estreia": "Blackthorne (SNES, 1994)", "pais": "Tuul", "estilo": "Tentáculos no chão", "golpes": ["Agarrar e machucar Kyle"], "hist": "Tentáculos que brotam do chão e do fundo dos fossos. Fáceis de matar de perto; em fosso, a saída é fire bomb jogada bem da beirinha.", "curio": "Dá para atirar neles até na tela seguinte, ouvindo o som da morte.", "img": "https://drive.google.com/thumbnail?id=1-TGOL23Un6mT8gqxoXCaLeXCmSV7xSGG&sz=w800"}, {"n": "Spider Mines", "papel": "Inimigo / mina viva", "estreia": "Blackthorne (SNES, 1994)", "pais": "Tuul", "estilo": "Aranha explosiva", "golpes": ["Explodir ao encostar"], "hist": "Aranhinhas vermelhas que andam pelo chão e explodem se chegarem perto com Kyle fora da cobertura. Baixas demais para a espingarda: esconda na parede, pule por cima ou gaste uma bomba.", "curio": "Escondido na parede, ela passa direto sem explodir.", "img": null}, {"n": "Andromedogs", "papel": "Inimigo / traidores", "estreia": "Blackthorne (SNES, 1994)", "pais": "Androth (a serviço de Sarlac)", "estilo": "Espingarda e chute", "golpes": ["Tiro em rajada aleatória", "Chute de perto"], "hist": "Androthi pálidos que traíram o próprio povo e servem a Sarlac, muitas vezes trocando tiro com os Androthi fiéis. Ajudar a matar o traidor pode salvar o aliado — que às vezes entrega item bom.", "curio": "Atire no instante em que ele disparar: você acerta e ele erra.", "img": "https://drive.google.com/thumbnail?id=1qeJrWgtI-QXoi0dU3iyQdWf_E3AJe-3X&sz=w800"}, {"n": "Rock Beasts", "papel": "Inimigo / golem", "estreia": "Blackthorne (SNES, 1994)", "pais": "Deserto e Shadow Keep", "estilo": "Pedra rolante", "golpes": ["Rolar contra Kyle"], "hist": "Bestas disfarçadas de pedra quadrada na beira do caminho: quando Kyle passa, levantam e rolam para cima dele. Só tomam tiro andando — rolando, é esconder na parede e esperar.", "curio": "No castelo de Sarlac elas são cinzentas e aguentam mais tiros.", "img": null}, {"n": "Plantas carnívoras", "papel": "Inimigo / flora de Tuul", "estreia": "Blackthorne (SNES, 1994)", "pais": "Deserto Wasteland", "estilo": "Planta que morde", "golpes": ["Mordida de perto"], "hist": "A flora faminta do deserto de Tuul guarda passagens e plataformas: o tipo de perigo que faz o Wasteland ser mais que areia e penhasco.", "curio": "Aparecem nas telas clássicas da terceira área.", "img": "https://drive.google.com/thumbnail?id=1_3tp112KeLVUltgHwdF6I4MK9OiV9dVe&sz=w800"}, {"n": "Trip Guns", "papel": "Armadilha", "estreia": "Blackthorne (SNES, 1994)", "pais": "Minas e Shadow Keep", "estilo": "Metralhadora de parede", "golpes": ["Rajada ao pisar na placa"], "hist": "Armas escondidas que surgem da parede quando Kyle pisa numa placa cinza no chão. Abaixe, role por baixo ou atire entre as rajadas até ela morrer.", "curio": "Rolar por baixo é o uso mais famoso do rolamento do Kyle.", "img": null}], "quiz": [["Quem fez Blackthorne?", ["Blizzard Entertainment", "Capcom", "Rare", "Konami"], 0], ["Em que ano e console ele estreou primeiro?", ["1994, Super Nintendo", "1995, Mega Drive", "1993, Arcade", "1996, PlayStation"], 0], ["Qual é a arma principal do Kyle?", ["Espingarda de repetição (pump-action)", "Metralhadora", "Arco e flecha", "Espada de luz"], 0], ["Como Kyle escapa dos tiros inimigos?", ["Encostando na parede (cobertura)", "Virando invisível", "Com escudo de energia", "Pulando sem parar"], 0], ["Quem desenhou a capa do SNES?", ["Jim Lee", "Akira Toriyama", "Yoshitaka Amano", "Frank Frazetta"], 0], ["Quantas fases e áreas tem a versão SNES?", ["17 fases em 4 áreas", "8 fases em 2 áreas", "32 fases em 8 áreas", "10 fases em 5 áreas"], 0], ["O que a versão de 32X tem que as outras não têm?", ["Uma quinta área de neve", "Modo 2 jogadores", "Final diferente", "Kyle jogável de armadura"], 0], ["Como o jogo se chamou na Europa?", ["Blackhawk", "Black Knight", "Darkthorne", "Tuul"], 0], ["Qual senha abre a fase do chefão Sarlac?", ["K3CH", "FBWC", "RRYB", "TJ1F"], 0], ["De onde veio o nome Kyle?", ["Kyle Reese, de O Exterminador do Futuro", "Kyle Katarn, de Star Wars", "Um funcionário da Blizzard", "Kyle do South Park"], 0]]}};
  var css = [
    ".bt1{margin:26px auto;max-width:1180px;width:calc(100% - 32px);box-sizing:border-box}",
    ".bt1 h2{color:#fff}.bt1 .accent{color:#ffd34d}",
    ".bt1-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}",
    ".bt1-tools input{flex:1 1 160px;min-width:0;background:#170d33;color:#fff;border:1px solid #a855f7;border-radius:999px;padding:10px 16px;font-size:.95rem}",
    ".bt1-tools select{background:#170d33;color:#ffd34d;border:1px solid #a855f7;border-radius:999px;padding:10px 12px;font-size:.9rem;max-width:46vw}",
    ".bt1-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}",
    ".bt1-card{background:linear-gradient(160deg,#2a1454,#170d33);border:1px solid rgba(168,85,247,.55);border-radius:14px;padding:8px 6px 10px;color:#fff;cursor:pointer;text-align:center;font:inherit}",
    ".bt1-card:active{transform:scale(.97)}",
    ".bt1-card img{width:100%;height:104px;object-fit:contain;border-radius:8px;background:rgba(255,255,255,.06)}",
    ".bt1-semimg{height:104px;display:flex;align-items:center;justify-content:center;color:#ffd34d;font-size:.72rem;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.06);border-radius:8px}",
    ".bt1-card b{display:block;margin-top:6px;font-size:.85rem;line-height:1.15}",
    ".bt1-card span{display:block;font-size:.7rem;color:#ffd34d;margin-top:2px}",
    ".bt1-nota{opacity:.9;font-size:.9rem}",
    ".bt1-panel{position:fixed;inset:0;z-index:1200;background:rgba(10,4,26,.72);display:flex;align-items:flex-end;justify-content:center}",
    ".bt1-sheet{background:linear-gradient(165deg,#2a1454,#150b30);color:#fff;width:min(640px,100%);max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;border:1px solid #a855f7;padding:18px;box-sizing:border-box}",
    ".bt1-sheet img{width:100%;max-height:300px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".bt1-sheet h3{margin:10px 0 2px;font-size:1.4rem;color:#ffd34d}",
    ".bt1-sheet table{width:100%;border-collapse:collapse;margin:10px 0;font-size:.92rem}",
    ".bt1-sheet th{text-align:left;color:#ffd34d;padding:5px 8px 5px 0;vertical-align:top;white-space:nowrap}",
    ".bt1-sheet td{padding:5px 0}",
    ".bt1-nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".bt1-btn{background:#ffd34d;color:#1d1430;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-size:.92rem}",
    ".bt1-btn:active{transform:scale(.97)}",
    ".bt1-btn.ghost{background:transparent;color:#ffd34d;border:1px solid #ffd34d}",
    ".bt1-quiz{background:linear-gradient(150deg,#2a1454,#170d33);border:1px solid #a855f7;border-radius:16px;padding:16px;margin-top:18px;color:#fff}",
    ".bt1-quiz h3{color:#ffd34d;margin:0 0 8px}",
    ".bt1-opt{display:block;width:100%;text-align:left;margin:8px 0;background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(168,85,247,.6);border-radius:12px;padding:12px 14px;cursor:pointer;font:inherit}",
    ".bt1-opt.certa{background:#ffd34d;color:#1d1430;font-weight:800}",
    ".bt1-opt.errada{background:#7a1f1f;color:#fff}",
    ".bt1-vs{display:flex;align-items:center;gap:10px;justify-content:center;text-align:center;margin:12px 0;flex-wrap:wrap}",
    ".bt1-vs figure{margin:0;width:38%}.bt1-vs img{width:100%;height:150px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".bt1-vs .x{font-size:1.6rem;font-weight:900;color:#ffd34d}",
    "@media(max-width:560px){.bt1{width:calc(100% - 20px)}.bt1-grid{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}}"
  ].join("");
  var style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function slug(s){return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");}

  function mount(scope, game){
    var key=game.plat+"/"+game.id, d=DADOS[key];
    if(!d || scope.querySelector(".bt1")) return;
    var sec=document.createElement("section"); sec.className="bt1"; sec.setAttribute("data-gen","elenco-completo");
    var papeis=[]; d.chars.forEach(function(c){ if(papeis.indexOf(c.papel)<0) papeis.push(c.papel); });
    sec.innerHTML='<span class="sec-tag">Elenco completo</span>'+
      '<h2>Todos os '+d.chars.length+' personagens de <span class="accent">'+esc(d.titulo)+'</span></h2>'+
      '<p class="bt1-nota">Toque em um personagem para abrir a ficha dele aqui mesmo — estreia, origem, estilo, história, golpes e curiosidade.'+(d.nota?' '+esc(d.nota):'')+'</p>'+
      '<div class="bt1-tools"><input type="search" placeholder="Buscar personagem…" aria-label="Buscar personagem">'+
      '<select aria-label="Filtrar por papel"><option value="">Todos os papéis</option>'+
      papeis.map(function(p){return '<option>'+esc(p)+'</option>';}).join("")+'</select></div>'+
      '<div class="bt1-grid"></div><p class="bt1-nota" data-conta></p>'+
      '<div class="bt1-quiz" data-quiz></div>'+
      '<div class="bt1-quiz" data-vs></div>';
    var mais=scope.querySelector('[data-gen="mais"]');
    if(mais) mais.parentNode.insertBefore(sec,mais); else scope.appendChild(sec);
    var grid=sec.querySelector(".bt1-grid"), busca=sec.querySelector("input"), filtro=sec.querySelector("select"), conta=sec.querySelector("[data-conta]");
    var visiveis=d.chars.slice();
    function render(){
      var q=norm(busca.value), f=filtro.value;
      visiveis=d.chars.filter(function(c){ return (!q||norm(c.n).indexOf(q)>=0) && (!f||c.papel===f); });
      grid.innerHTML=visiveis.map(function(c){
        var art=c.img?'<img loading="lazy" decoding="async" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">'
                      :'<div class="bt1-semimg">imagem ainda não conferida</div>';
        return '<button class="bt1-card" type="button" data-nome="'+esc(c.n)+'">'+art+'<b>'+esc(c.n)+'</b><span>'+esc(c.papel)+'</span></button>';
      }).join("");
      conta.textContent="Mostrando "+visiveis.length+" de "+d.chars.length+" personagens.";
      grid.querySelectorAll(".bt1-card").forEach(function(b){
        b.addEventListener("click",function(){ abrir(b.getAttribute("data-nome")); });
      });
    }
    busca.addEventListener("input",render); filtro.addEventListener("change",render); render();

    var painel=null;
    function fechar(){ if(painel){ painel.remove(); painel=null; document.removeEventListener("keydown",tecla); } }
    function tecla(e){ if(e.key==="Escape") fechar(); }
    function abrir(nome){
      var idx=d.chars.findIndex(function(c){return c.n===nome;}); if(idx<0) return;
      var c=d.chars[idx]; fechar();
      painel=document.createElement("div"); painel.className="bt1-panel";
      painel.innerHTML='<div class="bt1-sheet" role="dialog" aria-label="Ficha de '+esc(c.n)+'">'+
        (c.img?'<img src="'+c.img+'" alt="'+esc(c.n)+'">':'<div class="bt1-semimg" style="height:120px">imagem ainda não conferida</div>')+
        '<h3>'+esc(c.n)+'</h3><span class="tag">'+esc(c.papel)+'</span>'+
        '<table><tr><th>Estreia</th><td>'+esc(c.estreia)+'</td></tr>'+
        '<tr><th>Origem</th><td>'+esc(c.pais)+'</td></tr>'+
        '<tr><th>Estilo / veículo</th><td>'+esc(c.estilo)+'</td></tr>'+
        '<tr><th>Golpes</th><td>'+esc((c.golpes||[]).join(" · "))+'</td></tr></table>'+
        '<p>'+esc(c.hist)+'</p><p><b style="color:#ffd34d">Curiosidade:</b> '+esc(c.curio)+'</p>'+
        '<div class="bt1-nav"><button class="bt1-btn ghost" data-ant>← Anterior</button>'+
        '<button class="bt1-btn ghost" data-prox>Próximo →</button>'+
        '<button class="bt1-btn" data-fechar>Fechar</button></div></div>';
      document.body.appendChild(painel);
      painel.addEventListener("click",function(e){ if(e.target===painel) fechar(); });
      painel.querySelector("[data-fechar]").addEventListener("click",fechar);
      painel.querySelector("[data-ant]").addEventListener("click",function(){ abrir(d.chars[(idx-1+d.chars.length)%d.chars.length].n); });
      painel.querySelector("[data-prox]").addEventListener("click",function(){ abrir(d.chars[(idx+1)%d.chars.length].n); });
      document.addEventListener("keydown",tecla);
      try{ history.replaceState(null,"","#/jogo/"+key+"/personagem/"+slug(c.n)); }catch(e){}
    }
    /* abrir direto pelo link do personagem */
    var m=location.hash.match(/\/personagem\/([a-z0-9-]+)/);
    if(m){ var alvo=d.chars.filter(function(c){return slug(c.n)===m[1];})[0]; if(alvo) abrir(alvo.n); }

    /* Quiz */
    var qbox=sec.querySelector("[data-quiz]"), qi=0, pontos=0;
    function quiz(){
      if(qi>=d.quiz.length){
        qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+'</h3><p>Você acertou <b>'+pontos+' de '+d.quiz.length+'</b>.'+(pontos===d.quiz.length?' Perfeito, campeão! 🏆':'')+'</p><button class="bt1-btn" data-re>Jogar de novo</button>';
        qbox.querySelector("[data-re]").addEventListener("click",function(){qi=0;pontos=0;quiz();});
        return;
      }
      var q=d.quiz[qi];
      qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+' — pergunta '+(qi+1)+' de '+d.quiz.length+'</h3><p>'+esc(q[0])+'</p>'+
        q[1].map(function(o,i){return '<button class="bt1-opt" data-i="'+i+'">'+esc(o)+'</button>';}).join("")+'<p data-msg></p>';
      qbox.querySelectorAll(".bt1-opt").forEach(function(b){
        b.addEventListener("click",function(){
          var i=parseInt(b.getAttribute("data-i"),10), certa=i===q[2];
          if(certa) pontos++;
          qbox.querySelectorAll(".bt1-opt").forEach(function(x,j){ x.disabled=true; if(j===q[2])x.classList.add("certa"); else if(j===i)x.classList.add("errada"); });
          qbox.querySelector("[data-msg]").innerHTML=(certa?"✅ Acertou!":"❌ Era: <b>"+esc(q[1][q[2]])+"</b>")+' <button class="bt1-btn" data-next>'+(qi+1<d.quiz.length?"Próxima":"Ver resultado")+'</button>';
          qbox.querySelector("[data-next]").addEventListener("click",function(){qi++;quiz();});
        });
      });
    }
    quiz();

    /* VS / sorteador */
    var vbox=sec.querySelector("[data-vs]");
    function sortear(){
      var a=d.chars[Math.floor(Math.random()*d.chars.length)], b;
      do{ b=d.chars[Math.floor(Math.random()*d.chars.length)]; }while(b===a);
      function fig(c){ return '<figure>'+(c.img?'<img loading="lazy" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">':'<div class="bt1-semimg" style="height:150px">imagem ainda não conferida</div>')+'<figcaption><b>'+esc(c.n)+'</b><br><small>'+esc(c.estilo)+'</small></figcaption></figure>'; }
      vbox.innerHTML='<h3>VS — quem vence?</h3><div class="bt1-vs">'+fig(a)+'<span class="x">VS</span>'+fig(b)+'</div>'+
        '<div style="text-align:center"><button class="bt1-btn" data-sort>🎲 Sortear outra luta</button> '+
        '<button class="bt1-btn ghost" data-um>Sortear meu personagem</button></div><p data-um-msg style="text-align:center"></p>';
      vbox.querySelector("[data-sort]").addEventListener("click",sortear);
      vbox.querySelector("[data-um]").addEventListener("click",function(){
        var c=d.chars[Math.floor(Math.random()*d.chars.length)];
        vbox.querySelector("[data-um-msg]").innerHTML='Seu personagem é <b style="color:#ffd34d">'+esc(c.n)+'</b> ('+esc(c.pais)+') — '+esc(c.estilo)+'.';
      });
    }
    sortear();
  }
  window.BlackthorneElenco={mount:mount};
})();
