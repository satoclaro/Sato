(function(){
"use strict";
var NOMES={"atari2600": "Atari 2600", "nes": "Nintendo", "snes": "Super Nintendo", "n64": "Nintendo 64", "gba": "Game Boy Advance", "megadrive": "Mega Drive", "arcade": "Arcade", "pc": "PC", "dreamcast": "Dreamcast", "ps1": "PlayStation", "ps2": "PlayStation 2", "ps3": "PlayStation 3", "ps4": "PlayStation 4", "ps5": "PlayStation 5", "xbox360": "Xbox 360"};
var atual=null, dados={}, busca="";
function norm(s){return (s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
var lista=document.getElementById("lista"), contador=document.getElementById("contador"), vazio=document.getElementById("vazio");
function render(){
  var itens=dados[atual]||[];
  var termo=norm(busca);
  var vis=itens.filter(function(x){return !termo||norm(x.t+" "+x.g+" "+x.dv+" "+x.y).indexOf(termo)>=0;});
  contador.textContent="Top 100 — "+NOMES[atual]+" · "+vis.length+" de "+itens.length+" jogos"+
    (termo?" para \""+busca+"\"":"")+" · "+itens.filter(function(x){return x.cat;}).length+" já estão na Seção Games";
  vazio.hidden=vis.length>0;
  lista.innerHTML=vis.map(function(x){
    var medalha=x.r===1?"🥇":x.r===2?"🥈":x.r===3?"🥉":"";
    var tag=x.cat?(x.ficha?'<a class="tag" href="'+esc(x.ficha)+'">★ Já está na Seção Games — abrir ficha</a>':'<span class="tag">★ Já está na Seção Games</span>'):"";
    return '<article class="item'+(x.r<=3?" top3":"")+'">'+
      '<div class="rank">'+medalha+x.r+'<small>POSIÇÃO</small></div>'+
      '<div class="capa" data-capa="'+esc(x.c)+'" data-titulo="'+esc(x.t)+" ("+NOMES[atual]+", "+x.y+')"><img loading="lazy" decoding="async" src="'+esc(x.c)+'" alt="Capa de '+esc(x.t)+' — '+esc(NOMES[atual])+'"></div>'+
      '<div class="info"><h3>'+esc(x.t)+'</h3>'+
      '<p class="meta">'+x.y+' · '+esc(x.g)+' · '+esc(x.dv)+'</p>'+
      '<p class="why">'+esc(x.w)+'</p>'+tag+'</div></article>';
  }).join("");
}
function abrir(cid){
  atual=cid;
  document.querySelectorAll(".aba").forEach(function(b){b.classList.toggle("ativa",b.dataset.console===cid);});
  if(location.hash!=="#"+cid) history.replaceState(null,"","#"+cid);
  if(dados[cid]){render();return;}
  contador.textContent="Carregando o Top 100 do "+NOMES[cid]+"…";
  var s=document.createElement("script");
  s.src="top-games-dados/"+cid+".js?v=8.1";
  s.onload=function(){dados[cid]=(window.TOPGAMES||{})[cid]||[];render();};
  s.onerror=function(){contador.textContent="Não consegui carregar esta lista agora. Toque na aba de novo.";};
  document.head.appendChild(s);
}
document.getElementById("abas").addEventListener("click",function(e){
  var b=e.target.closest(".aba"); if(b) abrir(b.dataset.console);
});
document.getElementById("busca").addEventListener("input",function(e){busca=e.target.value;render();});
var lb=document.getElementById("lightbox");
lista.addEventListener("click",function(e){
  var c=e.target.closest(".capa"); if(!c) return;
  document.getElementById("lbImg").src=c.dataset.capa;
  document.getElementById("lbTxt").textContent=c.dataset.titulo;
  lb.classList.add("aberto");
});
function fechar(){lb.classList.remove("aberto");}
document.getElementById("lbFechar").addEventListener("click",fechar);
lb.addEventListener("click",function(e){if(e.target===lb)fechar();});
document.addEventListener("keydown",function(e){if(e.key==="Escape")fechar();});
var inicial=(location.hash||"").replace("#","");
abrir(NOMES[inicial]?inicial:"snes");
})();
