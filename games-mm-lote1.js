/* Elenco completo + quiz/VS/sorteador — Lote 1 Mega Man (28/12/2026) — Battle & Chase + Battle Chip Challenge, carregado só ao abrir um dos 2. */
(function(){
  "use strict";
  var DADOS = {"ps1/mega-man-battle-chase": {"titulo": "Mega Man Battle & Chase", "nota": "12 pilotos jogáveis (10 do Grand Prix + Wily e Duo secretos do Versus/Time Attack). O GIF é slideshow de capturas reais — não achei GIF de gameplay confiável deste jogo.", "chars": [{"n": "Mega Man", "papel": "Piloto", "estreia": "Mega Man (1987)", "pais": "Robô do Dr. Light", "estilo": "Rush Roadstar — equilibrado", "golpes": ["Mega Buster", "Charge Shot que gira o rival"], "hist": "O herói azul troca o canhão pelo volante, com o Rush virando o próprio carro.", "curio": "Vencer o Grand Prix sem perder nenhuma corrida libera a música de encerramento cantada.", "img": "https://drive.google.com/thumbnail?id=1FweweWr7BWOx2ZW6p-ASZA6p6ADVmjtP&sz=w800"}, {"n": "Roll", "papel": "Pilota", "estreia": "Mega Man (1987)", "pais": "Robô do Dr. Light", "estilo": "Pop'n Beat — para iniciantes", "golpes": ["Pulo", "Ataque giratório"], "hist": "A irmã do Mega Man estreia como jogável num jogo de corrida, com o carro mais fácil de controlar.", "curio": "A voz cantada do final dela é de Yoshino Aoki, um dos primeiros trabalhos dela na Capcom.", "img": "https://drive.google.com/thumbnail?id=1a7mZZSUVz4tmvRh5n0FghXkAqqUZV8AR&sz=w800"}, {"n": "Proto Man", "papel": "Piloto", "estreia": "Mega Man 3 (1990)", "pais": "Protótipo do Dr. Light", "estilo": "Red Striker — velocidade alta", "golpes": ["Escudo", "Proto Strike"], "hist": "O irmão mais velho de óculos escuros e cachecol, rápido e estiloso na pista.", "curio": "É o primeiro robô humanoide do Dr. Light — e tem um defeito no núcleo de energia que ele esconde.", "img": "https://drive.google.com/thumbnail?id=18twVQdBAn7bhaxHfXw825To2nhau7A2z&sz=w800"}, {"n": "Bass", "papel": "Piloto", "estreia": "Mega Man 7 (1995)", "pais": "Robô do Dr. Wily", "estilo": "Treble Darkstar — equilibrado", "golpes": ["Bass Buster", "Bass Blast"], "hist": "O rival criado para superar o Mega Man, com o lobo Treble virando o carro.", "curio": "No Japão ele se chama Forte — e o lobo, Gospel.", "img": "https://drive.google.com/thumbnail?id=1bDZCB1d4xsUmWu4bgzdhHbaNYL0nw_F7&sz=w800"}, {"n": "Guts Man", "papel": "Piloto", "estreia": "Mega Man (1987)", "pais": "Robot Master", "estilo": "Wild Arms — off-road potente", "golpes": ["Joga pedras", "Terremoto que levanta rivais"], "hist": "O grandão da construção civil, forte fora da pista e na terra.", "curio": "A arte dele foi redesenhada fora do Japão: a pose original era considerada rude.", "img": "https://drive.google.com/thumbnail?id=1RMSdNAYrj5vyZDsgLvufnsNDu5JUh3sa&sz=w800"}, {"n": "Ice Man", "papel": "Piloto", "estreia": "Mega Man (1987)", "pais": "Robot Master", "estilo": "Ice Machine", "golpes": ["Blocos de gelo atrás", "Congela quem vai na frente"], "hist": "O baixinho do gelo, um dos seis Robot Masters originais.", "curio": "Ele foi feito para exploração polar — e odeia calor.", "img": "https://drive.google.com/thumbnail?id=13ZU3m7JjprWgBByTd4hUFkQk8Y_UT06r&sz=w800"}, {"n": "Quick Man", "papel": "Piloto", "estreia": "Mega Man 2 (1988)", "pais": "Robot Master", "estilo": "Sonic Formula — aceleração", "golpes": ["Slide Move", "Quick Turbo (sem arma)"], "hist": "O mais rápido dos Robot Masters: é o único sem arma, só velocidade e desvio.", "curio": "O nome japonês dele é Quick Man mesmo — raridade na série.", "img": "https://drive.google.com/thumbnail?id=10-mdPTLF254fkT4YYAdQUVyRvrokUMsP&sz=w800"}, {"n": "Shadow Man", "papel": "Piloto", "estreia": "Mega Man 3 (1990)", "pais": "Robot Master ninja", "estilo": "Shinobi Master", "golpes": ["Estrela ninja gigante", "Cortina de fumaça"], "hist": "O ninja misterioso, cuja estrela fica presa no carro do rival e derruba a velocidade dele.", "curio": "Dizem que ele não foi criado na Terra — a origem dele é um mistério da série.", "img": "https://drive.google.com/thumbnail?id=1GeWAvyGQm70mijyMC7xDa4lHCQO1RUk2&sz=w800"}, {"n": "Napalm Man", "papel": "Piloto", "estreia": "Mega Man 5 (1992)", "pais": "Robot Master", "estilo": "Patriot Bomber", "golpes": ["Mísseis teleguiados", "Bombardeio"], "hist": "Um tanque ambulante cheio de mísseis, direto do Mega Man 5.", "curio": "Ele foi criado pelo Dr. Wily para ser uma máquina de guerra pura.", "img": "https://drive.google.com/thumbnail?id=1sXyp_I-wZDCszqz2jg7GQ5BuVc5-epwm&sz=w800"}, {"n": "Spring Man", "papel": "Piloto", "estreia": "Mega Man 7 (1995)", "pais": "Robot Master", "estilo": "Surprise Boxer", "golpes": ["Soco de mola", "Pulo alto"], "hist": "O robô de molas do Mega Man 7, que quica pela pista.", "curio": "O corpo dele é literalmente uma mola gigante com braços.", "img": "https://drive.google.com/thumbnail?id=12DwlMRtv_igTqehJw9OwUXjTNWIP4TRu&sz=w800"}, {"n": "Dr. Wily", "papel": "Secreto", "estreia": "Mega Man (1987)", "pais": "Cientista vilão", "estilo": "Skull Machine XX", "golpes": ["Armas da caveira"], "hist": "O vilão de sempre, desbloqueável após terminar o jogo — só no Versus e Time Attack.", "curio": "Ele entra na corrida só para roubar o prêmio em dinheiro.", "img": "https://drive.google.com/thumbnail?id=1_4-XnuzlVEQAuIbKOMz7RDUP4Gc66aoo&sz=w800"}, {"n": "Duo", "papel": "Secreto", "estreia": "Mega Man 8 (1996)", "pais": "Robô espacial", "estilo": "Hard Grandeur", "golpes": ["Soco de energia cósmica"], "hist": "O robô gigante do espaço que ajudou o Mega Man no 8. Só Versus/Time Attack.", "curio": "No Japão original, ele era liberado por campanha de correio: mandar um código pra Capcom.", "img": "https://drive.google.com/thumbnail?id=1_0D7ygvQkRQPhK5pg94duN6q0odhGcfq&sz=w800"}], "quiz": [["Em que ano Battle & Chase saiu no PlayStation japonês?", ["1995", "1997", "1999"], 1], ["O que o vencedor rouba do rival no Grand Prix?", ["A arma dele", "Uma peça do carro", "O capacete"], 1], ["Quem é o único piloto sem arma, só velocidade?", ["Quick Man", "Shadow Man", "Napalm Man"], 0], ["Por que o jogo não saiu sozinho nos EUA em 1997?", ["A Capcom cancelou", "A Sony achou que já havia kart demais", "Faltou tradução"], 1], ["Qual carro é o do Mega Man?", ["Treble Darkstar", "Rush Roadstar", "Skull Machine"], 1]]}, "gba/mega-man-battle-chip-challenge": {"titulo": "Mega Man Battle Chip Challenge", "nota": "6 duplas jogáveis + Bass.EXE desbloqueável + apoio (Yai, Glide, Higsby) = 16 fichas. Os chefes são quase todos os Navis dos Battle Network 1–3.", "chars": [{"n": "Lan Hikari", "papel": "Operador", "estreia": "Battle Network (2001)", "pais": "ACDC Town", "estilo": "Operador do MegaMan.EXE", "golpes": ["Program Deck equilibrado"], "hist": "O garoto de bandana azul, protagonista da série Battle Network.", "curio": "O MegaMan.EXE é, na história, a consciência do irmão gêmeo dele, o Hub.", "img": "https://drive.google.com/thumbnail?id=15s_NzvkhDU-0iKYMSglufFpwKopHy3Kx&sz=w800"}, {"n": "MegaMan.EXE", "papel": "NetNavi", "estreia": "Battle Network (2001)", "pais": "PET do Lan", "estilo": "Equilibrado", "golpes": ["Charge Buster"], "hist": "O Navi azul mais famoso da rede, agora lutando no piloto automático do seu baralho.", "curio": "Ele é o único Navi que muda de cor conforme o estilo de luta nos jogos principais.", "img": "https://drive.google.com/thumbnail?id=18qbOTdUhjUoFqCKdC_XA4vkKgLKQB95q&sz=w800"}, {"n": "Mayl Sakurai", "papel": "Operadora", "estreia": "Battle Network (2001)", "pais": "ACDC Town", "estilo": "Operadora da Roll.EXE", "golpes": ["Deck de cura"], "hist": "A amiga de infância do Lan, pianista e dona da Roll.EXE.", "curio": "No Japão ela se chama Meiru.", "img": "https://drive.google.com/thumbnail?id=14lOwKhcXM8J9ee4ETXNqYgpbAF2pS3IS&sz=w800"}, {"n": "Roll.EXE", "papel": "NetNavi", "estreia": "Battle Network (2001)", "pais": "PET da Mayl", "estilo": "Cura e suporte", "golpes": ["Roll Arrow", "Recuperação"], "hist": "A Navi rosa de antenas compridas, especialista em curar e apoiar.", "curio": "As antenas dela viram chicotes nos jogos principais.", "img": "https://drive.google.com/thumbnail?id=1cjD78qOO2FKSJTJdyNIGiqPKJorFxf0l&sz=w800"}, {"n": "Dex Oyama", "papel": "Operador", "estreia": "Battle Network (2001)", "pais": "ACDC Town", "estilo": "Operador do GutsMan.EXE", "golpes": ["Deck de força bruta"], "hist": "O grandão da turma, que resolve tudo na força — e no GutsMan.", "curio": "No Japão ele é o Dekao.", "img": "https://drive.google.com/thumbnail?id=18ricBwhTw0Qndz0IigpzyERvPkXCCGJm&sz=w800"}, {"n": "GutsMan.EXE", "papel": "NetNavi", "estreia": "Battle Network (2001)", "pais": "PET do Dex", "estilo": "Força bruta", "golpes": ["Guts Hammer"], "hist": "O Navi gigante de punhos enormes: lento, mas cada golpe é um terremoto.", "curio": "Ele fala como um robô de desenho antigo: 'GUTS GUTS!'.", "img": "https://drive.google.com/thumbnail?id=19gat4Rt9CQpfHN_HYSYyIfc_4fj3bWiF&sz=w800"}, {"n": "Eugene Chaud", "papel": "Operador", "estreia": "Battle Network (2001)", "pais": "Netopia", "estilo": "Operador do ProtoMan.EXE", "golpes": ["Deck de velocidade"], "hist": "O prodígio frio dos Oficiais, rival e aliado do Lan.", "curio": "No Japão ele se chama Enzan — e tem 12 anos e já é oficial.", "img": "https://drive.google.com/thumbnail?id=1NfD-U6JbHI3JmMtD7spt4jtRiJI2Zx1V&sz=w800"}, {"n": "ProtoMan.EXE", "papel": "NetNavi", "estreia": "Battle Network (2001)", "pais": "PET do Chaud", "estilo": "Espada veloz", "golpes": ["Wide Sword", "Delta Ray Edge"], "hist": "O Navi de cachecol e espada de energia, o mais rápido do torneio.", "curio": "O visor dele esconde os olhos — igual ao Proto Man clássico de óculos.", "img": "https://drive.google.com/thumbnail?id=1mYFyQEVvWqzxZnnIv8KsfzMNbJrzOt8h&sz=w800"}, {"n": "Kai Todoroki", "papel": "Operador novo", "estreia": "Battle Chip Challenge (2003)", "pais": "—", "estilo": "Operador do TurboMan.EXE", "golpes": ["Deck de velocidade"], "hist": "Estreante exclusivo deste jogo, obcecado por velocidade.", "curio": "Ele e a Mary só existem neste jogo — nunca voltaram à série.", "img": "https://drive.google.com/thumbnail?id=19HVuPQQ3iS-wRNvdnQ9IVcd2sJTHgxjW&sz=w800"}, {"n": "TurboMan.EXE", "papel": "NetNavi novo", "estreia": "Battle Chip Challenge (2003)", "pais": "PET do Kai", "estilo": "Velocidade", "golpes": ["Turbo Wheel"], "hist": "O Navi-carro do Kai, feito para correr.", "curio": "É a versão EXE do Turbo Man do Mega Man 7.", "img": "https://drive.google.com/thumbnail?id=1WJqSu_bGI21PFwUK6jhHOUexfgSljZfn&sz=w800"}, {"n": "Mary Towa", "papel": "Operadora nova", "estreia": "Battle Chip Challenge (2003)", "pais": "—", "estilo": "Operadora da Ring.EXE", "golpes": ["Deck de controle"], "hist": "Estreante exclusiva deste jogo, parceira da Ring.EXE.", "curio": "Ela e o Kai são os dois personagens criados só para o Battle Chip GP.", "img": "https://drive.google.com/thumbnail?id=10zMUwVmAXbntZ5TNERftV52NgeJcyNYh&sz=w800"}, {"n": "Ring.EXE", "papel": "NetNavi nova", "estreia": "Battle Chip Challenge (2003)", "pais": "PET da Mary", "estilo": "Anéis de energia", "golpes": ["Ring Boomerang"], "hist": "A Navi de anéis luminosos da Mary, exclusiva deste jogo.", "curio": "O visual dela mistura ginasta com os anéis de Saturno.", "img": "https://drive.google.com/thumbnail?id=1UAnttiWSwVWJaT-n7xwxMdwckrtC4j3A&sz=w800"}, {"n": "Bass.EXE", "papel": "Desbloqueável", "estreia": "Battle Network (2001)", "pais": "Rede profunda", "estilo": "O Navi mais forte", "golpes": ["Earth Breaker", "Aura"], "hist": "O Navi solitário que o torneio inteiro foi montado para atrair. Desbloqueável para jogar.", "curio": "Ele foi criado pelo avô do Lan, o Dr. Hikari, como o Navi autônomo perfeito.", "img": "https://drive.google.com/thumbnail?id=1mpK-qz8nVETPlpPuhXMlg5NiVx3XNN0D&sz=w800"}, {"n": "Yai Ayanokoji", "papel": "Apoio", "estreia": "Battle Network (2001)", "pais": "ACDC Town", "estilo": "Patrocinadora do GP", "golpes": ["—"], "hist": "A menina rica da turma, dona do Glide.EXE e patrocinadora do Battle Chip GP.", "curio": "A casa dela tem uma sala só de servidores.", "img": "https://drive.google.com/thumbnail?id=1J3bS5aY63roSGnr0xM4fV1_BrytwBQLO&sz=w800"}, {"n": "Glide.EXE", "papel": "Apoio", "estreia": "Battle Network (2001)", "pais": "PET da Yai", "estilo": "Mordomo digital", "golpes": ["—"], "hist": "O Navi mordomo elegante da Yai.", "curio": "No Japão ele se chama Glyde.", "img": "https://drive.google.com/thumbnail?id=1VTghvra83p4AcFWBiWbAsqfN7ALQLv8A&sz=w800"}, {"n": "Higsby", "papel": "Apoio", "estreia": "Battle Network (2001)", "pais": "ACDC Town", "estilo": "Lojista de chips", "golpes": ["Vende chips por Zenny"], "hist": "O colecionador fanático que vende chips nas lojas do jogo.", "curio": "Ele já foi vilão no primeiro Battle Network — virou lojista depois.", "img": "https://drive.google.com/thumbnail?id=1xRdsEZ0uYkSvB2_KVpY_EoHC8gvNtDjp&sz=w800"}], "quiz": [["Quantos chips tem o Program Deck (sem o Navi Chip)?", ["6", "9", "12"], 1], ["Quem patrocina o Battle Chip GP?", ["Higsby", "Yai", "Chaud"], 1], ["Quais duplas são exclusivas deste jogo?", ["Lan e Mayl", "Kai/TurboMan e Mary/Ring", "Dex e Chaud"], 1], ["O torneio foi montado para atrair quem?", ["Bass.EXE", "ProtoMan.EXE", "GutsMan.EXE"], 0], ["Em que ano o jogo saiu no GBA japonês?", ["2001", "2003", "2005"], 1]]}};
  var css = [
    ".mm1{margin:26px auto;max-width:1180px;width:calc(100% - 32px);box-sizing:border-box}",
    ".mm1 h2{color:#fff}.mm1 .accent{color:#ffd34d}",
    ".mm1-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}",
    ".mm1-tools input{flex:1 1 160px;min-width:0;background:#170d33;color:#fff;border:1px solid #a855f7;border-radius:999px;padding:10px 16px;font-size:.95rem}",
    ".mm1-tools select{background:#170d33;color:#ffd34d;border:1px solid #a855f7;border-radius:999px;padding:10px 12px;font-size:.9rem;max-width:46vw}",
    ".mm1-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}",
    ".mm1-card{background:linear-gradient(160deg,#2a1454,#170d33);border:1px solid rgba(168,85,247,.55);border-radius:14px;padding:8px 6px 10px;color:#fff;cursor:pointer;text-align:center;font:inherit}",
    ".mm1-card:active{transform:scale(.97)}",
    ".mm1-card img{width:100%;height:104px;object-fit:contain;border-radius:8px;background:rgba(255,255,255,.06)}",
    ".mm1-semimg{height:104px;display:flex;align-items:center;justify-content:center;color:#ffd34d;font-size:.72rem;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.06);border-radius:8px}",
    ".mm1-card b{display:block;margin-top:6px;font-size:.85rem;line-height:1.15}",
    ".mm1-card span{display:block;font-size:.7rem;color:#ffd34d;margin-top:2px}",
    ".mm1-nota{opacity:.9;font-size:.9rem}",
    ".mm1-panel{position:fixed;inset:0;z-index:1200;background:rgba(10,4,26,.72);display:flex;align-items:flex-end;justify-content:center}",
    ".mm1-sheet{background:linear-gradient(165deg,#2a1454,#150b30);color:#fff;width:min(640px,100%);max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;border:1px solid #a855f7;padding:18px;box-sizing:border-box}",
    ".mm1-sheet img{width:100%;max-height:300px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".mm1-sheet h3{margin:10px 0 2px;font-size:1.4rem;color:#ffd34d}",
    ".mm1-sheet table{width:100%;border-collapse:collapse;margin:10px 0;font-size:.92rem}",
    ".mm1-sheet th{text-align:left;color:#ffd34d;padding:5px 8px 5px 0;vertical-align:top;white-space:nowrap}",
    ".mm1-sheet td{padding:5px 0}",
    ".mm1-nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".mm1-btn{background:#ffd34d;color:#1d1430;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-size:.92rem}",
    ".mm1-btn:active{transform:scale(.97)}",
    ".mm1-btn.ghost{background:transparent;color:#ffd34d;border:1px solid #ffd34d}",
    ".mm1-quiz{background:linear-gradient(150deg,#2a1454,#170d33);border:1px solid #a855f7;border-radius:16px;padding:16px;margin-top:18px;color:#fff}",
    ".mm1-quiz h3{color:#ffd34d;margin:0 0 8px}",
    ".mm1-opt{display:block;width:100%;text-align:left;margin:8px 0;background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(168,85,247,.6);border-radius:12px;padding:12px 14px;cursor:pointer;font:inherit}",
    ".mm1-opt.certa{background:#ffd34d;color:#1d1430;font-weight:800}",
    ".mm1-opt.errada{background:#7a1f1f;color:#fff}",
    ".mm1-vs{display:flex;align-items:center;gap:10px;justify-content:center;text-align:center;margin:12px 0;flex-wrap:wrap}",
    ".mm1-vs figure{margin:0;width:38%}.mm1-vs img{width:100%;height:150px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".mm1-vs .x{font-size:1.6rem;font-weight:900;color:#ffd34d}",
    "@media(max-width:560px){.mm1{width:calc(100% - 20px)}.mm1-grid{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}}"
  ].join("");
  var style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function slug(s){return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");}

  function mount(scope, game){
    var key=game.plat+"/"+game.id, d=DADOS[key];
    if(!d || scope.querySelector(".mm1")) return;
    var sec=document.createElement("section"); sec.className="mm1"; sec.setAttribute("data-gen","elenco-completo");
    var papeis=[]; d.chars.forEach(function(c){ if(papeis.indexOf(c.papel)<0) papeis.push(c.papel); });
    sec.innerHTML='<span class="sec-tag">Elenco completo</span>'+
      '<h2>Todos os '+d.chars.length+' personagens de <span class="accent">'+esc(d.titulo)+'</span></h2>'+
      '<p class="mm1-nota">Toque em um personagem para abrir a ficha dele aqui mesmo — estreia, origem, estilo, história, golpes e curiosidade.'+(d.nota?' '+esc(d.nota):'')+'</p>'+
      '<div class="mm1-tools"><input type="search" placeholder="Buscar personagem…" aria-label="Buscar personagem">'+
      '<select aria-label="Filtrar por papel"><option value="">Todos os papéis</option>'+
      papeis.map(function(p){return '<option>'+esc(p)+'</option>';}).join("")+'</select></div>'+
      '<div class="mm1-grid"></div><p class="mm1-nota" data-conta></p>'+
      '<div class="mm1-quiz" data-quiz></div>'+
      '<div class="mm1-quiz" data-vs></div>';
    var mais=scope.querySelector('[data-gen="mais"]');
    if(mais) mais.parentNode.insertBefore(sec,mais); else scope.appendChild(sec);
    var grid=sec.querySelector(".mm1-grid"), busca=sec.querySelector("input"), filtro=sec.querySelector("select"), conta=sec.querySelector("[data-conta]");
    var visiveis=d.chars.slice();
    function render(){
      var q=norm(busca.value), f=filtro.value;
      visiveis=d.chars.filter(function(c){ return (!q||norm(c.n).indexOf(q)>=0) && (!f||c.papel===f); });
      grid.innerHTML=visiveis.map(function(c){
        var art=c.img?'<img loading="lazy" decoding="async" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">'
                      :'<div class="mm1-semimg">imagem ainda não conferida</div>';
        return '<button class="mm1-card" type="button" data-nome="'+esc(c.n)+'">'+art+'<b>'+esc(c.n)+'</b><span>'+esc(c.papel)+'</span></button>';
      }).join("");
      conta.textContent="Mostrando "+visiveis.length+" de "+d.chars.length+" personagens.";
      grid.querySelectorAll(".mm1-card").forEach(function(b){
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
      painel=document.createElement("div"); painel.className="mm1-panel";
      painel.innerHTML='<div class="mm1-sheet" role="dialog" aria-label="Ficha de '+esc(c.n)+'">'+
        (c.img?'<img src="'+c.img+'" alt="'+esc(c.n)+'">':'<div class="mm1-semimg" style="height:120px">imagem ainda não conferida</div>')+
        '<h3>'+esc(c.n)+'</h3><span class="tag">'+esc(c.papel)+'</span>'+
        '<table><tr><th>Estreia</th><td>'+esc(c.estreia)+'</td></tr>'+
        '<tr><th>Origem</th><td>'+esc(c.pais)+'</td></tr>'+
        '<tr><th>Estilo / veículo</th><td>'+esc(c.estilo)+'</td></tr>'+
        '<tr><th>Golpes</th><td>'+esc((c.golpes||[]).join(" · "))+'</td></tr></table>'+
        '<p>'+esc(c.hist)+'</p><p><b style="color:#ffd34d">Curiosidade:</b> '+esc(c.curio)+'</p>'+
        '<div class="mm1-nav"><button class="mm1-btn ghost" data-ant>← Anterior</button>'+
        '<button class="mm1-btn ghost" data-prox>Próximo →</button>'+
        '<button class="mm1-btn" data-fechar>Fechar</button></div></div>';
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
        qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+'</h3><p>Você acertou <b>'+pontos+' de '+d.quiz.length+'</b>.'+(pontos===d.quiz.length?' Perfeito, campeão! 🏆':'')+'</p><button class="mm1-btn" data-re>Jogar de novo</button>';
        qbox.querySelector("[data-re]").addEventListener("click",function(){qi=0;pontos=0;quiz();});
        return;
      }
      var q=d.quiz[qi];
      qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+' — pergunta '+(qi+1)+' de '+d.quiz.length+'</h3><p>'+esc(q[0])+'</p>'+
        q[1].map(function(o,i){return '<button class="mm1-opt" data-i="'+i+'">'+esc(o)+'</button>';}).join("")+'<p data-msg></p>';
      qbox.querySelectorAll(".mm1-opt").forEach(function(b){
        b.addEventListener("click",function(){
          var i=parseInt(b.getAttribute("data-i"),10), certa=i===q[2];
          if(certa) pontos++;
          qbox.querySelectorAll(".mm1-opt").forEach(function(x,j){ x.disabled=true; if(j===q[2])x.classList.add("certa"); else if(j===i)x.classList.add("errada"); });
          qbox.querySelector("[data-msg]").innerHTML=(certa?"✅ Acertou!":"❌ Era: <b>"+esc(q[1][q[2]])+"</b>")+' <button class="mm1-btn" data-next>'+(qi+1<d.quiz.length?"Próxima":"Ver resultado")+'</button>';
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
      function fig(c){ return '<figure>'+(c.img?'<img loading="lazy" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">':'<div class="mm1-semimg" style="height:150px">imagem ainda não conferida</div>')+'<figcaption><b>'+esc(c.n)+'</b><br><small>'+esc(c.estilo)+'</small></figcaption></figure>'; }
      vbox.innerHTML='<h3>VS — quem vence?</h3><div class="mm1-vs">'+fig(a)+'<span class="x">VS</span>'+fig(b)+'</div>'+
        '<div style="text-align:center"><button class="mm1-btn" data-sort>🎲 Sortear outra luta</button> '+
        '<button class="mm1-btn ghost" data-um>Sortear meu personagem</button></div><p data-um-msg style="text-align:center"></p>';
      vbox.querySelector("[data-sort]").addEventListener("click",sortear);
      vbox.querySelector("[data-um]").addEventListener("click",function(){
        var c=d.chars[Math.floor(Math.random()*d.chars.length)];
        vbox.querySelector("[data-um-msg]").innerHTML='Seu personagem é <b style="color:#ffd34d">'+esc(c.n)+'</b> ('+esc(c.pais)+') — '+esc(c.estilo)+'.';
      });
    }
    sortear();
  }
  window.MMLote1={mount:mount};
})();
