// Fernando Sato — site v1.5 — 14/12/2026 16:01
// Carrosséis aleatórios: a ordem das imagens é embaralhada a cada carregamento.
// Para usar suas próprias fotos, troque as URLs abaixo por "img/sua-foto.jpg"
// e coloque os arquivos na pasta img/.

// ADM: a senha é conferida por hash (SHA-256), sem o valor escrito no código.
const SENHA_ADM_HASH = "52ed8fba503e8a9d8e235041ef867cd3cdcd7426125a5e322859c1c3e826c876";

const IMAGENS = {
  hero: [
    "https://picsum.photos/seed/sato-hero-games/1000/600",
    "https://picsum.photos/seed/sato-hero-timao/1000/600",
    "https://picsum.photos/seed/sato-hero-arcade/1000/600",
    "https://picsum.photos/seed/sato-hero-galeria/1000/600"
  ],
  games: [
    "https://picsum.photos/seed/sato-arcade/900/500",
    "https://picsum.photos/seed/sato-nintendo/900/500",
    "https://picsum.photos/seed/sato-snes/900/500",
    "https://picsum.photos/seed/sato-megadrive/900/500",
    "https://picsum.photos/seed/sato-emulador/900/500",
    "https://picsum.photos/seed/sato-roms/900/500"
  ],
  galeria: [
    "https://picsum.photos/seed/sato-galeria-1/900/500",
    "https://picsum.photos/seed/sato-galeria-2/900/500",
    "https://picsum.photos/seed/sato-galeria-3/900/500",
    "https://picsum.photos/seed/sato-galeria-4/900/500",
    "https://picsum.photos/seed/sato-galeria-5/900/500"
  ],
  timao: [
    "https://picsum.photos/seed/sato-timao-1/900/500",
    "https://picsum.photos/seed/sato-timao-2/900/500",
    "https://picsum.photos/seed/sato-timao-3/900/500",
    "https://picsum.photos/seed/sato-timao-4/900/500"
  ],
  trabalho: [
    "https://picsum.photos/seed/sato-estoque-1/900/500",
    "https://picsum.photos/seed/sato-estoque-2/900/500",
    "https://picsum.photos/seed/sato-equipamentos/900/500",
    "https://picsum.photos/seed/sato-tivit/900/500"
  ]
};

function embaralhar(arr){
  const a = [...arr];
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}

function montarCarrossel(el){
  const chave = el.dataset.carrossel;
  const lista = embaralhar(IMAGENS[chave] || IMAGENS.galeria);
  const slidesEl = el.querySelector(".slides");
  const dotsEl = el.querySelector(".dots");
  let atual = 0, timer = null;

  lista.forEach((src,i)=>{
    const img = document.createElement("img");
    img.src = src; img.alt = chave + " " + (i+1); img.loading = "lazy";
    if(i===0) img.classList.add("ativo");
    slidesEl.appendChild(img);
    const dot = document.createElement("button");
    dot.setAttribute("aria-label","Ir para imagem "+(i+1));
    if(i===0) dot.classList.add("ativo");
    dot.addEventListener("click",()=>mostrar(i));
    dotsEl.appendChild(dot);
  });

  function mostrar(i){
    atual = (i+lista.length)%lista.length;
    slidesEl.querySelectorAll("img").forEach((img,idx)=>img.classList.toggle("ativo",idx===atual));
    dotsEl.querySelectorAll("button").forEach((d,idx)=>d.classList.toggle("ativo",idx===atual));
  }
  function auto(){ clearInterval(timer); timer=setInterval(()=>mostrar(atual+1),4500); }

  el.querySelector(".prev").addEventListener("click",()=>{mostrar(atual-1);auto();});
  el.querySelector(".next").addEventListener("click",()=>{mostrar(atual+1);auto();});
  el.addEventListener("mouseenter",()=>clearInterval(timer));
  el.addEventListener("mouseleave",auto);
  auto();
}

document.querySelectorAll(".carrossel").forEach(montarCarrossel);

// Menu mobile
const btnMenu = document.getElementById("menuMobile");
const menu = document.querySelector(".menu");
if(btnMenu && menu){
  btnMenu.addEventListener("click",()=>menu.classList.toggle("aberto"));
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>menu.classList.remove("aberto")));
}

// ADM
const formSenha = document.getElementById("formSenha");
const admErro = document.getElementById("admErro");
const admLogin = document.getElementById("admLogin");
const admPainel = document.getElementById("admPainel");
const btnSairAdm = document.getElementById("btnSairAdm");

// Links pessoais da área secreta: guardados codificados e só montados após a senha.
// Atenção: site estático não tem segredo de verdade — quem olhar o código com calma encontra.
const LINKS_SECRETOS_COD = "W3sibm9tZSI6ICJGaWxtZXMgT25saW5lIiwgInVybCI6ICJodHRwczovL21lZ2FmaWxtZXNoZDEuY29tLyIsICJkZXNjIjogIkVudHJldGVuaW1lbnRvIn0sIHsibm9tZSI6ICJNaWRvcmkiLCAidXJsIjogImh0dHBzOi8vcHQuYmlndXoubmV0L3ZpZGVvLXB0LW9qaXVhYmJrL2EtYnJhc2lsZWlyYS1hbm5lLW1pZG9yaS1wb3JyYS1kZS11bS1hbmFvLW5hLXBpc2NpbmEiLCAiZGVzYyI6ICJYWFgifV0=";
function montarLinksSecretos(){
  const caixa = document.getElementById("linksSecretos");
  if(!caixa || caixa.children.length) return;
  try{
    const itens = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(LINKS_SECRETOS_COD), c=>c.charCodeAt(0))));
    itens.forEach(it=>{
      const a = document.createElement("a");
      a.href = it.url; a.target = "_blank"; a.rel = "noopener";
      const strong = document.createElement("strong"); strong.textContent = it.nome;
      const span = document.createElement("span"); span.textContent = it.desc;
      a.append(strong, span); caixa.appendChild(a);
    });
  }catch(e){}
}
function abrirAdm(){
  admLogin.hidden = true;
  admPainel.hidden = false;
  sessionStorage.setItem("sato_adm","1");
  montarLinksSecretos();
}
function fecharAdm(){
  admPainel.hidden = true;
  admLogin.hidden = false;
  sessionStorage.removeItem("sato_adm");
  const input = document.getElementById("senhaAdm");
  if(input) input.value = "";
}
if(sessionStorage.getItem("sato_adm")==="1"){ abrirAdm(); }
if(formSenha){
  formSenha.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const senha = document.getElementById("senhaAdm").value.trim();
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(senha));
    const hash = [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("");
    if(hash === SENHA_ADM_HASH){ admErro.hidden = true; abrirAdm(); }
    else { admErro.hidden = false; }
  });
}
if(btnSairAdm){ btnSairAdm.addEventListener("click",fecharAdm); }

// Contato — abre o app de e-mail com a mensagem pronta
const formContato = document.getElementById("formContato");
if(formContato){
  formContato.addEventListener("submit",(e)=>{
    e.preventDefault();
    const dados = new FormData(formContato);
    const assunto = encodeURIComponent("Contato pelo site — " + dados.get("nome"));
    const corpo = encodeURIComponent("Nome: "+dados.get("nome")+"\nE-mail: "+dados.get("email")+"\n\n"+dados.get("mensagem"));
    document.getElementById("contatoOk").hidden = false;
    window.location.href = "mailto:?subject="+assunto+"&body="+corpo;
  });
}
