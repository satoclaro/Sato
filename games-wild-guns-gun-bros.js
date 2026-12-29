/* Elenco completo + quiz/VS/sorteador — Wild Guns + Gun Bros (28/12/2026) — elenco completo, carregado só ao abrir um dos 2. */
(function(){
  "use strict";
  var DADOS = {"snes/wild-guns": {"titulo": "Wild Guns", "nota": "Elenco completo do manual do SNES: 2 heróis, King Kid, 9 inimigos nomeados e 5 chefões. Só Clint, Annie, Mechaman e Big Bertha têm imagem conferida; os demais ficaram sem imagem declarada, sem foto errada no lugar.", "chars": [{"n": "Clint", "papel": "Herói jogável", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Revólver, laço e Vulcan", "golpes": ["Tiro com mira", "Laço que congela", "Coronhada", "Devolver dinamite"], "hist": "Caçador de recompensas espacial renomado, contratado por Annie para acabar com a família Kid. Tentou dispensar a parceira, mas ela insistiu — e provou atirar tão bem quanto ele.", "curio": "A voz dele no jogo é do próprio diretor, gravada no banheiro do escritório por falta de verba.", "img": "https://drive.google.com/thumbnail?id=1dNXEa8Jvw-OlrkxuaHTs3zkA4O6e7hGO&sz=w800"}, {"n": "Annie", "papel": "Heroína jogável", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Revólver, laço e Vulcan", "golpes": ["Tiro com mira", "Laço que congela", "Coronhada", "Devolver dinamite"], "hist": "Jovem cuja família inteira foi sequestrada e morta pela família Kid. Ofereceu a Clint o que ele quisesse pela vingança e fez questão de ir junto, com vendeta pessoal.", "curio": "O vestido dela foi pensado para diferenciar do Clint e facilitar a animação no SNES.", "img": "https://drive.google.com/thumbnail?id=1yM4-vhF-HIN7pcobL3IjXdTL26A1vaHL&sz=w800"}, {"n": "King Kid", "papel": "Vilão final", "estreia": "Wild Guns (SNES, 1994)", "pais": "Esconderijo da família Kid", "estilo": "Armadilha e luta suja", "golpes": ["Chefão final"], "hist": "Patriarca da infame família Kid, o homem que mandou sequestrar e matar a família de Annie. Espera no fim do jogo, no próprio esconderijo.", "curio": "O manual resume a luta final num aviso: ele luta muito sujo.", "img": null}, {"n": "Mechaman", "papel": "Inimigo / subchefe", "estreia": "Wild Guns (SNES, 1994)", "pais": "Carson City", "estilo": "Robô pistoleiro", "golpes": ["Tiros em rajada"], "hist": "O robô cowboy que fecha o primeiro trecho de Carson City: um pistoleiro mecânico de chapéu que testa sua mira logo de cara.", "curio": "É o primeiro nome da galeria de inimigos do manual.", "img": "https://drive.google.com/thumbnail?id=1jB__tSKO6eseMYDuai0MLfst383FuMaz&sz=w800"}, {"n": "Jack-The Knife", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Faca", "golpes": ["Avanço com faca"], "hist": "O valentão da faca: em vez de atirar de longe, ele vem para cima de você em primeiro plano — coronhada nele.", "curio": "Quem chega perto demais em Wild Guns leva coronhada, e ele é o especialista nisso.", "img": null}, {"n": "Aktron", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Robô de combate", "golpes": ["Tiros e avanço"], "hist": "Um dos robôs de guerra da família Kid espalhados pelas fases, parte do exército mecânico que mistura cowboy com ficção científica.", "curio": "O nome mistura ação com robô, no espírito sci-fi western do jogo.", "img": null}, {"n": "Missilo", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Mísseis", "golpes": ["Lançar mísseis"], "hist": "O lançador de mísseis da gangue: projéteis que dá para derrubar no tiro antes de chegarem em você.", "curio": "Derrubar projétil inimigo enche a barra da Vulcan Gun.", "img": null}, {"n": "Sky Rider", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Desolation Canyon", "estilo": "Voo", "golpes": ["Tiros do alto"], "hist": "O cowboy voador — no cânion, o manual manda vigiar o sujeito na balsa de hélio que atira de cima.", "curio": "É o inimigo que o manual destaca na descrição de Desolation Canyon.", "img": null}, {"n": "Galaxian", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Arma espacial", "golpes": ["Tiros de energia"], "hist": "Inimigo de visual alienígena no meio do faroeste, prova de que esse Oeste é espacial de verdade.", "curio": "O nome é homenagem aos clássicos de nave da era arcade.", "img": null}, {"n": "Duncan Bantana", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Pistoleiro", "golpes": ["Tiros rápidos"], "hist": "Pistoleiro nomeado da família Kid no manual, um dos capangas humanos entre tantos robôs.", "curio": "Um dos poucos inimigos com nome e sobrenome no manual.", "img": null}, {"n": "Skyder", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Robô aranha", "golpes": ["Avanço e tiros"], "hist": "Robô de patas que avança pelo cenário atirando, no estilo das máquinas de guerra dos Kid.", "curio": "O nome brinca com spider, aranha em inglês.", "img": null}, {"n": "Pony Express", "papel": "Inimigo", "estreia": "Wild Guns (SNES, 1994)", "pais": "Armored Train", "estilo": "Cavalo mecânico", "golpes": ["Carga a cavalo"], "hist": "O cavaleiro do trem blindado: cowboys a cavalo ao lado de carrinhos futuristas na fase do Armored Train.", "curio": "Pony Express era o correio a cavalo do Velho Oeste real.", "img": null}, {"n": "Power Brothers", "papel": "Inimigos", "estreia": "Wild Guns (SNES, 1994)", "pais": "Oeste espacial", "estilo": "Dupla de força", "golpes": ["Ataque em dupla"], "hist": "A dupla de brutamontes da família Kid apresentada no manual como inimigos nomeados.", "curio": "Entram na galeria do manual ao lado dos robôs e pistoleiros.", "img": null}, {"n": "Big Bertha", "papel": "Chefão de Carson City", "estreia": "Wild Guns (SNES, 1994)", "pais": "Carson City", "estilo": "Mecha gigante", "golpes": ["Gatling", "Mísseis em pares"], "hist": "A máquina de guerra que fecha Carson City no telhado: um mecha dourado gigante com metralhadora giratória e lançadores de mísseis.", "curio": "É o chefão da capa e das capturas mais famosas do jogo.", "img": "https://drive.google.com/thumbnail?id=1zKyuPcJurQ8mnEoo4Q6j8dN5TPWzs7lY&sz=w800"}, {"n": "Desert Storm", "papel": "Chefão de Desolation Canyon", "estreia": "Wild Guns (SNES, 1994)", "pais": "Desolation Canyon", "estilo": "Tanque de guerra", "golpes": ["Canhões e mísseis"], "hist": "O tanque que comanda o cânion da desolação, chefão da fase dos inimigos camuflados nas pedras.", "curio": "Nome de operação militar aplicado a um tanque do Velho Oeste espacial.", "img": null}, {"n": "Crystalien", "papel": "Chefão do Ammunition Depot", "estreia": "Wild Guns (SNES, 1994)", "pais": "Ammunition Depot", "estilo": "Criatura de cristal", "golpes": ["Ataques de energia"], "hist": "A criatura de cristal que guarda o depósito de munição dos Kid — o manual promete o encontro cara a cara com ela.", "curio": "É o chefão mais alienígena do jogo, longe do tema cowboy.", "img": null}, {"n": "Dungeness", "papel": "Chefão da Gold Mine", "estreia": "Wild Guns (SNES, 1994)", "pais": "Gold Mine", "estilo": "Caranguejo mecânico", "golpes": ["Garras e tiros"], "hist": "O caranguejo gigante que protege o ouro roubado na mina da família Kid.", "curio": "Dungeness é uma espécie real de caranguejo comestível do Pacífico.", "img": null}, {"n": "Armored Express", "papel": "Chefão do Armored Train", "estreia": "Wild Guns (SNES, 1994)", "pais": "Armored Train", "estilo": "Locomotiva blindada", "golpes": ["Canhões do trem"], "hist": "A locomotiva mortal que fecha a fase do trem: você luta vagão a vagão até encarar a máquina de frente.", "curio": "A fase inteira é um passeio de trem pelo deserto, como diz o manual.", "img": null}], "quiz": [["Quem contrata Clint para vingar a família?", "Annie", ["Annie", "Doris", "King Kid", "Big Bertha"]], ["Qual é a profissão do Clint?", "Caçador de recompensas espacial", ["Xerife", "Caçador de recompensas espacial", "Maquinista", "Garimpeiro"]], ["Como se enche a barra da Vulcan Gun?", "Acertando as balas inimigas", ["Matando chefões", "Pegando ouro", "Acertando as balas inimigas", "Usando o laço"]], ["Qual fase abre o jogo?", "Carson City", ["Gold Mine", "Armored Train", "Carson City", "Final Fight"]], ["Quem é o patriarca da família Kid?", "King Kid", ["Mechaman", "King Kid", "Duncan Bantana", "Jack-The Knife"]], ["O que o laço faz com o inimigo?", "Congela por um tempo", ["Mata na hora", "Rouba a arma", "Congela por um tempo", "Dá pontos"]], ["Qual arma do manual é inútil e deve ser evitada?", "Pop Gun", ["Vulcan Gun", "Pop Gun", "Grenade Gun", "Machine Gun"]], ["Quem fez Wild Guns?", "Natsume", ["Capcom", "Konami", "Natsume", "Taito"]], ["Quantos jogadores no cooperativo?", "2", ["1", "2", "3", "4"]], ["Como se chama a versão refeita de 2016?", "Wild Guns Reloaded", ["Wild Guns 2", "Wild Guns Reloaded", "Wild Guns Returns", "Super Wild Guns"]]]}, "pc/gun-bros": {"titulo": "Gun Bros", "nota": "Elenco completo nomeado: Percy, Francis, Mother Gun, a T.O.O.L. e os tipos de inimigo das ondas. Percy e Francis têm imagem da tela de seleção; Mother Gun e os inimigos ficaram sem imagem conferida individual, declarado — as capturas de gameplay mostram a T.O.O.L. em ação sem inventar retrato.", "chars": [{"n": "Percy Gun", "papel": "Herói jogável", "estreia": "Gun Bros (2010)", "pais": "F.R.A.G.G.E.D.", "estilo": "Armas gigantes e armadura", "golpes": ["Twin-stick", "Trocar de arma", "Bro Buffs"], "hist": "Um dos dois únicos agentes de campo ativos da F.R.A.G.G.E.D., codinome Percy. Desce nos planetas ao lado do irmão para expulsar a T.O.O.L. onda a onda.", "curio": "Na tela de seleção ele aparece de um lado, Francis do outro — escolha seu irmão.", "img": "https://drive.google.com/thumbnail?id=1WhJJGxfe4xvR8s078sS3N07fZhdyKLpd&sz=w800"}, {"n": "Francis Gun", "papel": "Herói jogável", "estreia": "Gun Bros (2010)", "pais": "F.R.A.G.G.E.D.", "estilo": "Armas gigantes e armadura", "golpes": ["Twin-stick", "Trocar de arma", "Bro Buffs"], "hist": "O outro irmão Gun. Se você controlar o Percy, o Francis luta ao seu lado pela IA — ou pelo seu amigo, no multiplayer e na Brotherhood.", "curio": "O slogan do jogo brinca: não seja um T.O.O.L., aliste-se com os Gun Bros.", "img": "https://drive.google.com/thumbnail?id=11ynRUXCzDIZqJ9qQohUPGYkvGPWpQdK-&sz=w800"}, {"n": "Mother Gun", "papel": "Comandante", "estreia": "Gun Bros (2010)", "pais": "F.R.A.G.G.E.D.", "estilo": "Ciência e comando", "golpes": ["Comandar os Bros"], "hist": "Soldado brilhante que virou cientista e comanda a F.R.A.G.G.E.D. desde a fundação da divisão que cria agentes sobre-humanos.", "curio": "É a chefe — e a mãe no nome — dos dois únicos agentes restantes.", "img": null}, {"n": "T.O.O.L.", "papel": "Organização vilã", "estreia": "Gun Bros (2010)", "pais": "Galáxia inteira", "estilo": "Exército e Xplodium", "golpes": ["Ondas infinitas"], "hist": "Os Tyrannical Oppressors of Life: cresceram do submundo do crime para todos os cantos da galáxia atrás do Xplodium, para armas maiores e o controle total.", "curio": "O nome é trocadilho com tool, ferramenta — e com trouxa, no slogan do jogo.", "img": "https://drive.google.com/thumbnail?id=1IaqtnkmIHp5EuBYQpLXZg3HJ9pXzdOB5&sz=w800"}, {"n": "Runner", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Velocidade", "golpes": ["Avanço rápido"], "hist": "O inimigo rápido das primeiras ondas: vem correndo para cima dos irmãos e testa sua mira em movimento.", "curio": "É um dos 5 tipos da demo Gun Bros Lite do navegador.", "img": null}, {"n": "Grunt", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Arma comum", "golpes": ["Tiros em onda"], "hist": "O soldado básico da T.O.O.L., a massa das ondas que enche a arena de todos os lados.", "curio": "Aparece desde a primeira onda de Cerberus Prime.", "img": null}, {"n": "Kamikaze", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Explosão", "golpes": ["Correr e explodir"], "hist": "Corre para perto e explode: tem que derrubar de longe antes de virar dano na sua cara.", "curio": "Entra a partir da onda 2 na demo Lite.", "img": null}, {"n": "Robocrab", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Caranguejo robô", "golpes": ["Avanço blindado"], "hist": "Caranguejo mecânico da T.O.O.L., mais duro que os soldados comuns das ondas.", "curio": "Aparece na onda 4 da demo do navegador.", "img": null}, {"n": "Elite", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Armadura e arma pesada", "golpes": ["Tiros pesados"], "hist": "A tropa de elite da T.O.O.L.: mais vida, mais dano e o fechamento das ondas difíceis.", "curio": "Fecha a demo Lite na onda 5, como mini-chefão.", "img": null}, {"n": "Pus Tank", "papel": "Inimigo T.O.O.L.", "estreia": "Gun Bros (2010)", "pais": "Planetas ocupados", "estilo": "Tanque de pus", "golpes": ["Avanço tanque"], "hist": "O grandão icônico da T.O.O.L., um tanque de carne e pus que absorve tiro e avança sem parar.", "curio": "É tão icônico que a wiki nota a ausência dele na demo Lite.", "img": null}, {"n": "Zombie T.O.O.L.", "papel": "Inimigo de Bokor", "estreia": "Gun Bros (2010)", "pais": "Bokor", "estilo": "Horda zumbi", "golpes": ["Horda infinita"], "hist": "Os zumbis do planeta Bokor: em hordas que não acabam, cada leva morta sobe o nível e a força da próxima.", "curio": "Bokor troca as ondas por 10 hordas regulares e depois loop infinito.", "img": null}], "quiz": [["Como se chamam os dois irmãos Gun?", "Percy e Francis", ["Percy e Francis", "Clint e Annie", "Mario e Luigi", "Billy e Jimmy"]], ["Quem comanda a F.R.A.G.G.E.D.?", "Mother Gun", ["Father Gun", "Mother Gun", "King Kid", "Percy"]], ["Contra quem os Bros lutam?", "T.O.O.L.", ["F.R.A.G.G.E.D.", "T.O.O.L.", "Família Kid", "Glu"]], ["Qual minério eles coletam?", "Xplodium", ["Ouro", "Xplodium", "Diamante", "Carvão"]], ["Quantas ondas tem uma revolução?", "50", ["10", "25", "50", "100"]], ["Qual é o planeta zumbi?", "Bokor", ["Haven", "Ceres 2", "Bokor", "Yeroc Sina"]], ["Em que ano Gun Bros saiu no celular?", "2010", ["2008", "2010", "2013", "2016"]], ["Como Gun Bros rodava no PC?", "No navegador (Facebook/Chrome)", ["Em CD-ROM", "No navegador (Facebook/Chrome)", "Só emulador", "Nunca rodou"]], ["O que a arma Shuricannon atira?", "Shuriken", ["Facão", "Shuriken", "Laser", "Granada"]], ["Quem fez Gun Bros?", "Glu Mobile", ["Natsume", "Glu Mobile", "Capcom", "Rovio"]]]}};
  var css = [
    ".wgb1{margin:26px auto;max-width:1180px;width:calc(100% - 32px);box-sizing:border-box}",
    ".wgb1 h2{color:#fff}.wgb1 .accent{color:#ffd34d}",
    ".wgb1-tools{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}",
    ".wgb1-tools input{flex:1 1 160px;min-width:0;background:#170d33;color:#fff;border:1px solid #a855f7;border-radius:999px;padding:10px 16px;font-size:.95rem}",
    ".wgb1-tools select{background:#170d33;color:#ffd34d;border:1px solid #a855f7;border-radius:999px;padding:10px 12px;font-size:.9rem;max-width:46vw}",
    ".wgb1-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}",
    ".wgb1-card{background:linear-gradient(160deg,#2a1454,#170d33);border:1px solid rgba(168,85,247,.55);border-radius:14px;padding:8px 6px 10px;color:#fff;cursor:pointer;text-align:center;font:inherit}",
    ".wgb1-card:active{transform:scale(.97)}",
    ".wgb1-card img{width:100%;height:104px;object-fit:contain;border-radius:8px;background:rgba(255,255,255,.06)}",
    ".wgb1-semimg{height:104px;display:flex;align-items:center;justify-content:center;color:#ffd34d;font-size:.72rem;padding:6px;box-sizing:border-box;background:rgba(255,255,255,.06);border-radius:8px}",
    ".wgb1-card b{display:block;margin-top:6px;font-size:.85rem;line-height:1.15}",
    ".wgb1-card span{display:block;font-size:.7rem;color:#ffd34d;margin-top:2px}",
    ".wgb1-nota{opacity:.9;font-size:.9rem}",
    ".wgb1-panel{position:fixed;inset:0;z-index:1200;background:rgba(10,4,26,.72);display:flex;align-items:flex-end;justify-content:center}",
    ".wgb1-sheet{background:linear-gradient(165deg,#2a1454,#150b30);color:#fff;width:min(640px,100%);max-height:88vh;overflow:auto;border-radius:20px 20px 0 0;border:1px solid #a855f7;padding:18px;box-sizing:border-box}",
    ".wgb1-sheet img{width:100%;max-height:300px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".wgb1-sheet h3{margin:10px 0 2px;font-size:1.4rem;color:#ffd34d}",
    ".wgb1-sheet table{width:100%;border-collapse:collapse;margin:10px 0;font-size:.92rem}",
    ".wgb1-sheet th{text-align:left;color:#ffd34d;padding:5px 8px 5px 0;vertical-align:top;white-space:nowrap}",
    ".wgb1-sheet td{padding:5px 0}",
    ".wgb1-nav{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".wgb1-btn{background:#ffd34d;color:#1d1430;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-size:.92rem}",
    ".wgb1-btn:active{transform:scale(.97)}",
    ".wgb1-btn.ghost{background:transparent;color:#ffd34d;border:1px solid #ffd34d}",
    ".wgb1-quiz{background:linear-gradient(150deg,#2a1454,#170d33);border:1px solid #a855f7;border-radius:16px;padding:16px;margin-top:18px;color:#fff}",
    ".wgb1-quiz h3{color:#ffd34d;margin:0 0 8px}",
    ".wgb1-opt{display:block;width:100%;text-align:left;margin:8px 0;background:rgba(255,255,255,.07);color:#fff;border:1px solid rgba(168,85,247,.6);border-radius:12px;padding:12px 14px;cursor:pointer;font:inherit}",
    ".wgb1-opt.certa{background:#ffd34d;color:#1d1430;font-weight:800}",
    ".wgb1-opt.errada{background:#7a1f1f;color:#fff}",
    ".wgb1-vs{display:flex;align-items:center;gap:10px;justify-content:center;text-align:center;margin:12px 0;flex-wrap:wrap}",
    ".wgb1-vs figure{margin:0;width:38%}.wgb1-vs img{width:100%;height:150px;object-fit:contain;background:rgba(255,255,255,.06);border-radius:12px}",
    ".wgb1-vs .x{font-size:1.6rem;font-weight:900;color:#ffd34d}",
    "@media(max-width:560px){.wgb1{width:calc(100% - 20px)}.wgb1-grid{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}}"
  ].join("");
  var style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  function esc(s){return String(s||"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  function slug(s){return norm(s).replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");}

  function mount(scope, game){
    var key=game.plat+"/"+game.id, d=DADOS[key];
    if(!d || scope.querySelector(".wgb1")) return;
    var sec=document.createElement("section"); sec.className="wgb1"; sec.setAttribute("data-gen","elenco-completo");
    var papeis=[]; d.chars.forEach(function(c){ if(papeis.indexOf(c.papel)<0) papeis.push(c.papel); });
    sec.innerHTML='<span class="sec-tag">Elenco completo</span>'+
      '<h2>Todos os '+d.chars.length+' personagens de <span class="accent">'+esc(d.titulo)+'</span></h2>'+
      '<p class="wgb1-nota">Toque em um personagem para abrir a ficha dele aqui mesmo — estreia, origem, estilo, história, golpes e curiosidade.'+(d.nota?' '+esc(d.nota):'')+'</p>'+
      '<div class="wgb1-tools"><input type="search" placeholder="Buscar personagem…" aria-label="Buscar personagem">'+
      '<select aria-label="Filtrar por papel"><option value="">Todos os papéis</option>'+
      papeis.map(function(p){return '<option>'+esc(p)+'</option>';}).join("")+'</select></div>'+
      '<div class="wgb1-grid"></div><p class="wgb1-nota" data-conta></p>'+
      '<div class="wgb1-quiz" data-quiz></div>'+
      '<div class="wgb1-quiz" data-vs></div>';
    var mais=scope.querySelector('[data-gen="mais"]');
    if(mais) mais.parentNode.insertBefore(sec,mais); else scope.appendChild(sec);
    var grid=sec.querySelector(".wgb1-grid"), busca=sec.querySelector("input"), filtro=sec.querySelector("select"), conta=sec.querySelector("[data-conta]");
    var visiveis=d.chars.slice();
    function render(){
      var q=norm(busca.value), f=filtro.value;
      visiveis=d.chars.filter(function(c){ return (!q||norm(c.n).indexOf(q)>=0) && (!f||c.papel===f); });
      grid.innerHTML=visiveis.map(function(c){
        var art=c.img?'<img loading="lazy" decoding="async" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">'
                      :'<div class="wgb1-semimg">imagem ainda não conferida</div>';
        return '<button class="wgb1-card" type="button" data-nome="'+esc(c.n)+'">'+art+'<b>'+esc(c.n)+'</b><span>'+esc(c.papel)+'</span></button>';
      }).join("");
      conta.textContent="Mostrando "+visiveis.length+" de "+d.chars.length+" personagens.";
      grid.querySelectorAll(".wgb1-card").forEach(function(b){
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
      painel=document.createElement("div"); painel.className="wgb1-panel";
      painel.innerHTML='<div class="wgb1-sheet" role="dialog" aria-label="Ficha de '+esc(c.n)+'">'+
        (c.img?'<img src="'+c.img+'" alt="'+esc(c.n)+'">':'<div class="wgb1-semimg" style="height:120px">imagem ainda não conferida</div>')+
        '<h3>'+esc(c.n)+'</h3><span class="tag">'+esc(c.papel)+'</span>'+
        '<table><tr><th>Estreia</th><td>'+esc(c.estreia)+'</td></tr>'+
        '<tr><th>Origem</th><td>'+esc(c.pais)+'</td></tr>'+
        '<tr><th>Estilo / veículo</th><td>'+esc(c.estilo)+'</td></tr>'+
        '<tr><th>Golpes</th><td>'+esc((c.golpes||[]).join(" · "))+'</td></tr></table>'+
        '<p>'+esc(c.hist)+'</p><p><b style="color:#ffd34d">Curiosidade:</b> '+esc(c.curio)+'</p>'+
        '<div class="wgb1-nav"><button class="wgb1-btn ghost" data-ant>← Anterior</button>'+
        '<button class="wgb1-btn ghost" data-prox>Próximo →</button>'+
        '<button class="wgb1-btn" data-fechar>Fechar</button></div></div>';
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
        qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+'</h3><p>Você acertou <b>'+pontos+' de '+d.quiz.length+'</b>.'+(pontos===d.quiz.length?' Perfeito, campeão! 🏆':'')+'</p><button class="wgb1-btn" data-re>Jogar de novo</button>';
        qbox.querySelector("[data-re]").addEventListener("click",function(){qi=0;pontos=0;quiz();});
        return;
      }
      var q=d.quiz[qi];
      qbox.innerHTML='<h3>Quiz '+esc(d.titulo)+' — pergunta '+(qi+1)+' de '+d.quiz.length+'</h3><p>'+esc(q[0])+'</p>'+
        q[1].map(function(o,i){return '<button class="wgb1-opt" data-i="'+i+'">'+esc(o)+'</button>';}).join("")+'<p data-msg></p>';
      qbox.querySelectorAll(".wgb1-opt").forEach(function(b){
        b.addEventListener("click",function(){
          var i=parseInt(b.getAttribute("data-i"),10), certa=i===q[2];
          if(certa) pontos++;
          qbox.querySelectorAll(".wgb1-opt").forEach(function(x,j){ x.disabled=true; if(j===q[2])x.classList.add("certa"); else if(j===i)x.classList.add("errada"); });
          qbox.querySelector("[data-msg]").innerHTML=(certa?"✅ Acertou!":"❌ Era: <b>"+esc(q[1][q[2]])+"</b>")+' <button class="wgb1-btn" data-next>'+(qi+1<d.quiz.length?"Próxima":"Ver resultado")+'</button>';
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
      function fig(c){ return '<figure>'+(c.img?'<img loading="lazy" src="'+c.img.replace("sz=w800","sz=w400")+'" alt="'+esc(c.n)+'">':'<div class="wgb1-semimg" style="height:150px">imagem ainda não conferida</div>')+'<figcaption><b>'+esc(c.n)+'</b><br><small>'+esc(c.estilo)+'</small></figcaption></figure>'; }
      vbox.innerHTML='<h3>VS — quem vence?</h3><div class="wgb1-vs">'+fig(a)+'<span class="x">VS</span>'+fig(b)+'</div>'+
        '<div style="text-align:center"><button class="wgb1-btn" data-sort>🎲 Sortear outra luta</button> '+
        '<button class="wgb1-btn ghost" data-um>Sortear meu personagem</button></div><p data-um-msg style="text-align:center"></p>';
      vbox.querySelector("[data-sort]").addEventListener("click",sortear);
      vbox.querySelector("[data-um]").addEventListener("click",function(){
        var c=d.chars[Math.floor(Math.random()*d.chars.length)];
        vbox.querySelector("[data-um-msg]").innerHTML='Seu personagem é <b style="color:#ffd34d">'+esc(c.n)+'</b> ('+esc(c.pais)+') — '+esc(c.estilo)+'.';
      });
    }
    sortear();
  }
  window.WildGunsGunBrosElenco={mount:mount};
})();
