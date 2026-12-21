// Fernando Sato — site v1.5 — 14/12/2026 16:01
// Carrosséis aleatórios: a ordem das imagens é embaralhada a cada carregamento.
// Banners hospedados no Google Drive (pasta "Banners").

// ADM: a senha é conferida por hash (SHA-256), sem o valor escrito no código.
const SENHA_ADM_HASH = "52ed8fba503e8a9d8e235041ef867cd3cdcd7426125a5e322859c1c3e826c876";

// Banners das seções, hospedados na pasta "Banners" do Google Drive do Fernando
// (visualização liberada para quem tem o link). Para trocar uma imagem, basta
// substituir o arquivo no Drive mantendo o mesmo nome, ou trocar o id aqui.
const BANNER = (id)=>"https://drive.google.com/thumbnail?id="+id+"&sz=w1600";
const IMAGENS = {
  hero: [
    BANNER("1OwJ2R0JFXteyam9iphejm-DEzCY1G8QT"),
    BANNER("1E64MCpM2x80tFP2xjggutRrtVjN-Z_1W"),
    BANNER("1X5OYz-qsMYRwu5qjgGppLEVnvO_o947l"),
    BANNER("1cYCeUGvMkXTLpmje_n7sveYAC9dYI-oX")
  ],
  games: [
    BANNER("1OwJ2R0JFXteyam9iphejm-DEzCY1G8QT"),
    BANNER("1X5OYz-qsMYRwu5qjgGppLEVnvO_o947l"),
    BANNER("1y6RG6l0_7lKI4bqQRu9RNqZAu3WvSG4D"),
    BANNER("1DSXisAhD5AeXmWCTepATsswngqw-2g7w"),
    BANNER("1E_PZOmcnZQHOC18lpRATLkCfEQrPLKc7"),
    BANNER("1h6N8Nvg3NXZVU79f9wQyo8ZaNDZaXH2Z")
  ],
  galeria: [
    BANNER("1cYCeUGvMkXTLpmje_n7sveYAC9dYI-oX"),
    BANNER("1X5OYz-qsMYRwu5qjgGppLEVnvO_o947l"),
    BANNER("1E64MCpM2x80tFP2xjggutRrtVjN-Z_1W"),
    BANNER("1ZLMV9CxMcVQWJLJiYDvklOKttBifWE-s"),
    BANNER("1IskyHomB5JLN70d1Ji-kOmrmd-4wJRaP")
  ],
  timao: [
    BANNER("1E64MCpM2x80tFP2xjggutRrtVjN-Z_1W")
  ],
  trabalho: [
    BANNER("1ZLMV9CxMcVQWJLJiYDvklOKttBifWE-s")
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
    img.src = src; img.alt = chave + " " + (i+1);
    img.loading = i===0 ? "eager" : "lazy"; img.decoding = "async";
    if(i===0 && chave==="hero") img.fetchPriority = "high";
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
    dotsEl.querySelectorAll("button").forEach((d,idx)=>{d.classList.toggle("ativo",idx===atual); if(idx===atual)d.setAttribute("aria-current","true"); else d.removeAttribute("aria-current");});
  }
  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function auto(){ clearInterval(timer); if(!semMovimento && !document.hidden) timer=setInterval(()=>mostrar(atual+1),4500); }
  document.addEventListener("visibilitychange",()=>{ if(document.hidden) clearInterval(timer); else auto(); });

  if(lista.length<2){ el.querySelectorAll(".seta,.dots").forEach(n=>n.style.display="none"); }
  el.querySelector(".prev").addEventListener("click",()=>{mostrar(atual-1);auto();});
  el.querySelector(".next").addEventListener("click",()=>{mostrar(atual+1);auto();});
  el.addEventListener("mouseenter",()=>clearInterval(timer));
  el.addEventListener("mouseleave",auto);
  // Arrastar com o dedo: acompanha 1:1 com resistencia, solta e troca (gestures)
  let toqueX = null;
  el.addEventListener("touchstart",e=>{ toqueX = e.changedTouches[0].clientX; clearInterval(timer); el.classList.remove("voltando"); el.classList.add("arrastando"); },{passive:true});
  el.addEventListener("touchmove",e=>{
    if(toqueX===null) return;
    const dx = e.changedTouches[0].clientX - toqueX;
    el.style.transform = "translateX(" + (dx*0.35) + "px)";
  },{passive:true});
  function soltar(e){
    if(toqueX===null) return;
    const dx = e.changedTouches[0].clientX - toqueX; toqueX = null;
    el.classList.remove("arrastando"); el.classList.add("voltando");
    el.style.transform = "";
    if(Math.abs(dx) > 40){ mostrar(atual + (dx<0 ? 1 : -1)); }
    auto();
  }
  el.addEventListener("touchend",soltar,{passive:true});
  el.addEventListener("touchcancel",soltar,{passive:true});
  auto();
}

document.querySelectorAll(".carrossel").forEach(montarCarrossel);

// Menu mobile
const btnMenu = document.getElementById("menuMobile");
const menu = document.querySelector(".menu");
if(btnMenu && menu){
  function fecharMenu(){ menu.classList.remove("aberto"); btnMenu.setAttribute("aria-expanded","false"); btnMenu.setAttribute("aria-label","Abrir menu"); }
  btnMenu.addEventListener("click",()=>{
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", aberto ? "true" : "false");
    btnMenu.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
  });
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",fecharMenu));
  document.addEventListener("keydown",e=>{ if(e.key==="Escape" && menu.classList.contains("aberto")){ fecharMenu(); btnMenu.focus(); } });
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

// Seção XXX da área secreta: cartões codificados, só montados após a senha,
// mesmo padrão dos links secretos. Nenhuma entrada pública (menu/Links/home).
const XXX_COD = "W3sibm9tZSI6ICLwn4+GIFJhbmtpbmdzIFhYWCIsICJ1cmwiOiAieHh4LXJhbmtpbmdzLmh0bWwiLCAiY2F0cyI6IFsiUmFua2luZ3MiXSwgImRlc2MiOiAiVG9wIDUwIExvaXJhcyDCtyBNb3JlbmFzIMK3IE5lZ3JhcyDCtyBSdWl2YXMgwrcgQXNpw6F0aWNhcyDCtyBCcmFzaWxlaXJhcyDCtyBMYXRpbmFzIMK3IFRvcCAxMCBQZWl0b3MgwrcgVG9wIDEwIEJ1bmRhcyArIFRvcCA1MCBkZSB0b2RvcyBvcyB0ZW1wb3MiLCAiZm90byI6ICIxZnRwcWVPbTktV3UwX0wyckNtN3VXQ3JJTXB1RzdRUzEiLCAiYm90YW8iOiAiQWJyaXIgUmFua2luZ3MifSwgeyJub21lIjogIvCfjqcgR2FsZXJpYSBkZSBGdW5rIiwgInVybCI6ICJmdW5rLmh0bWwiLCAiY2F0cyI6IFsiRnVuayJdLCAiZGVzYyI6ICIyNDAgdsOtZGVvcyDCtyAzMCBwb3IgcMOhZ2luYSDCtyBidXNjYSwgb3JkZW5hw6fDo28gZSBmYXZvcml0b3MiLCAiZm90byI6ICIiLCAiYm90YW8iOiAiQWJyaXIgR2FsZXJpYSJ9LCB7Im5vbWUiOiAiVmVsaWNpdHkgVm9uIiwgInVybCI6ICJ2ZWxpY2l0eS12b24uaHRtbCIsICJjYXRzIjogW10sICJkZXNjIjogIkFtZXJpY2FuYSBkZSBEZXRyb2l0IMK3IGF0aXZhIGRlIDIwMDUgYSAyMDEyIMK3IGluZGljYWRhIGFvIEFWTiBBd2FyZHMiLCAiZm90byI6ICIxN09ZWmMxVVp5N1YzNGhTTmhPdXh1WlotXzJlbXJ6RHciLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQ2FtZXJvbiBDYW5hZGEiLCAidXJsIjogImNhbWVyb24tY2FuYWRhLmh0bWwiLCAiY2F0cyI6IFtdLCAiZGVzYyI6ICJDYW5hZGVuc2UgZGUgVG9yb250byDCtyBlc3RyZWlhIGVtIDIwMTIgwrcgaW5kaWNhZGEgYW8gQVZOIEF3YXJkcyAyMDE1IiwgImZvdG8iOiAiMURpN2xpNUNxQ1pMeXdwVzIwb1cxenhwUlI3dHZiT2RZIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkpveWNlIE9saXZlaXJhIiwgInVybCI6ICJqb3ljZS1vbGl2ZWlyYS5odG1sIiwgImNhdHMiOiBbXSwgImRlc2MiOiAiQnJhc2lsZWlyYSDCtyBhdGl2YSBkZSAyMDA3IGEgMjAxMSDCtyBlc3RyZW91IHBvciB2b2x0YSBkb3MgMzUgYW5vcyIsICJmb3RvIjogIjF4NzRDdWpWcVMwRm50cU05bzIwcUFibGFlbldrNWZBdyIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJCZWxsYWRvbm5hIiwgInVybCI6ICJiZWxsYWRvbm5hLmh0bWwiLCAiY2F0cyI6IFsiTW9yZW5hcyIsICJUb3AgNTAiXSwgImRlc2MiOiAiRXN0YWR1bmlkZW5zZSDCtyAxOTk54oCTMjAxMiBuYSBpbmTDunN0cmlhIGFkdWx0YSAoV2lraXDDqWRpYTsgYWxndW1hcyBmaWNoYXMgbWFyY2FtIGVzdHJlaWEgZW0gMjAwMCwgYW9zIDE4KTsgYeKApiIsICJmb3RvIjogIjFiOXc1ZUFPSktUT0RIUlR0aHR4VWFyYjM1Y2FJUXphciIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJNYXJpYSBPemF3YSIsICJ1cmwiOiAibWFyaWEtb3phd2EuaHRtbCIsICJjYXRzIjogWyJNb3JlbmFzIiwgIkFzacOhdGljYXMiXSwgImRlc2MiOiAiSmFwb25lc2EsIGRlIGFzY2VuZMOqbmNpYSBqYXBvbmVzYSAobcOjZSkgZSBmcmFuY28tY2FuYWRlbnNlIChwYWksIG1pc3Npb27DoXJpbywgc2VndW5kbyBhIFdpa2lww6lkaWEpIMK3IE1vZGVsb+KApiIsICJmb3RvIjogIjFnSnEyd3FlN2VVYzJ6YzFoMk9RdTZCa0VUS2xkQnVMUiIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJNaWEgS2hhbGlmYSIsICJ1cmwiOiAibWlhLWtoYWxpZmEuaHRtbCIsICJjYXRzIjogWyJNb3JlbmFzIiwgIlRvcCA1MCJdLCAiZGVzYyI6ICJsaWJhbmVzYS1hbWVyaWNhbmEgwrcgMjAxNOKAk3ByZXNlbnRlIChtw61kaWEpOyBjZW5hcyBhZHVsdGFzIGRlIGVzdMO6ZGlvIGNvbmNlbnRyYWRhcyBlbSBvdXQvMjAxNOKAk2luw61jaW8gZGUgMjAx4oCmIiwgImZvdG8iOiAiMVJScHdXOWg2QUY0RVNVbzdLdFN0eVBKWmJ6OHlQV01rIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIk1vbmljYSBNYXR0b3MiLCAidXJsIjogIm1vbmljYS1tYXR0b3MuaHRtbCIsICJjYXRzIjogWyJNb3JlbmFzIiwgIlRvcCA1MCIsICJCcmFzaWxlaXJhcyIsICJMYXRpbmFzIl0sICJkZXNjIjogImJyYXNpbGVpcmEiLCAiZm90byI6ICIxX2R5WnlQVUpfdERnZEtHUjNhcVNSbi1QTWRtc0V4YU0iLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiTGV4aSBCZWxsZSIsICJ1cmwiOiAibGV4aS1iZWxsZS5odG1sIiwgImNhdHMiOiBbIk1vcmVuYXMiXSwgImRlc2MiOiAiRXN0YWR1bmlkZW5zZSwgZGUgYXNjZW5kw6puY2lhIGlybGFuZGVzYSBwdWJsaWNhZGEgwrcgUHJpbWVpcmEgY2VuYSBlbSBkZXplbWJybyBkZSAyMDA1LCBhb3MgMTggYW5vcywgYWluZGEgY+KApiIsICJmb3RvIjogIjFXRng1clIwakZUQ3NxR3dFeEtUYTZVRVZaTUxwOW9pUyIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJKYWRhIFN0ZXZlbnMiLCAidXJsIjogImphZGEtc3RldmVucy5odG1sIiwgImNhdHMiOiBbIk1vcmVuYXMiLCAiVG9wIDEwIEJ1bmRhcyJdLCAiZGVzYyI6ICJub3J0ZS1hbWVyaWNhbmEgwrcgMjAwOOKAk3ByZXNlbnRlIChjcsOpZGl0b3MgYXTDqSAyMDI1LzIwMjYgZW0gY2F0w6Fsb2dvczsgZGlyZcOnw6NvIDIwMjHigJMyMDIzKSIsICJmb3RvIjogIjFIVTYxUGtiR2M4SFRUWUZxdEFuSUh6eG9fdVpGamVUbSIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJTa2luIERpYW1vbmQiLCAidXJsIjogInNraW4tZGlhbW9uZC5odG1sIiwgImNhdHMiOiBbIk1vcmVuYXMiLCAiTmVncmFzIl0sICJkZXNjIjogIkFtZXJpY2FuYSIsICJmb3RvIjogIjFrSGRUZklLRW5lM0pCQkFXV1pGQ04yQVBWZ2FBeUNUOSIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJCcnVuYSBGZXJyYXoiLCAidXJsIjogImJydW5hLWZlcnJhei5odG1sIiwgImNhdHMiOiBbIk1vcmVuYXMiLCAiQnJhc2lsZWlyYXMiLCAiTGF0aW5hcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhIMK3IDIwMDctMjAxNyBjb21vIGF0cml6IGRhIEJyYXNpbGVpcmluaGFzOyBkaXJlw6fDo28vcHJvZHXDp8OjbyBhIHBhcnRpciBkZSAyMDE3LTIwMTg7IHJldG9ybm8gYSBncmF24oCmIiwgImZvdG8iOiAiMTQ5emhqaUhXR0VKal9JRzZUSXl6UFRQWWdPanFVSE5MIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkVsaXNhIFNhbmNoZXMiLCAidXJsIjogImVsaXNhLXNhbmNoZXMuaHRtbCIsICJjYXRzIjogWyJNb3JlbmFzIiwgIkJyYXNpbGVpcmFzIiwgIkxhdGluYXMiXSwgImRlc2MiOiAiYnJhc2lsZWlyYSDCtyBGaWxtZXMgYWR1bHRvcyBkZXNkZSAyMDE2IGF0w6kgbyBwcmVzZW50ZSAoZGV6LzIwMjYpLiBBIFdpa2lww6lkaWEgY2l0YSBlbnRyYWRhIG5vIHJhbW8gYWR1bHRvIGXigKYiLCAiZm90byI6ICIxc29aWU5zYThKSmlLUmZidkcySmxhYVlEbG94c1lMVGciLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQWJieSBMZWUgQnJhemlsIiwgInVybCI6ICJhYmJ5LWxlZS1icmF6aWwuaHRtbCIsICJjYXRzIjogWyJCcmFzaWxlaXJhcyJdLCAiZGVzYyI6ICJCcmFzaWxlaXJhIChBVk46ICdCcmF6aWxpYW4tYm9ybiBwZXJmb3JtZXInLCBkZXovMjAxNDsgWEJJWjogJ0JyYXppbGlhbiBzdGFybGV0JywgamFuLzIwMTUpIMK3IDIwMTTigJMyMDE2LzE3IOKApiIsICJmb3RvIjogIjExeFlpVkp2Nml4c1JQOGdRSFA5X3U5S1RHek1JcU9jQyIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJBbmdlbCBMaW1hIiwgInVybCI6ICJhbmdlbC1saW1hLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiYnJhc2lsZWlyYSDCtyAyMDEz4oCTcHJlc2VudGUgKGNvbSByZWR1w6fDo28gZGUgcml0bW8gZW0gYWxndW5zIHBlcsOtb2RvczsgcGxhdGFmb3JtYXMgZGlnaXRhaXMgZW0gMjAyNCkiLCAiZm90byI6ICIxV2NjdWR6N2VpMzFBT1NWSFI2WkpVeVNmbTNtYkh5aHkiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQW5uZSBNaWRvcmkiLCAidXJsIjogImFubmUtbWlkb3JpLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiQnJhc2lsZWlyYSwgZGUgYXNjZW5kw6puY2lhIGphcG9uZXNhIChkZXNjZW5kw6puY2lhIG9yaWVudGFsIGNpdGFkYSBuYXMgbWF0w6lyaWFzIGUgbm8gcGVyZmlsICdqYXBhJyBkYXMgcmVkZXPigKYiLCAiZm90byI6ICIxY19obXZReUhBbjR4NndsLUU4blRGanlpc20tbzI0Q3UiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQmFiYWx1IiwgInVybCI6ICJiYWJhbHUuaHRtbCIsICJjYXRzIjogWyJCcmFzaWxlaXJhcyJdLCAiZGVzYyI6ICJCcmFzaWxlaXJhIMK3IDIwMDTigJMyMDExIChJQUZEIHZpYSBXaWtpcMOpZGlhOyB0w610dWxvIGxpc3RhZG8gZW0gMjAwMyBlIGNvbGV0w6JuZWFzIGF0w6kgMjAxMjsgYWxndW1hcyBiYXNlcyBjb27igKYiLCAiZm90byI6ICIxMFc2a2MzNzhUN1FkdjUtdDZ3U0ZnMjdQbmtFZXVERDMiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQ2Fyb2wgTWlyYW5kYSIsICJ1cmwiOiAiY2Fyb2wtbWlyYW5kYS5odG1sIiwgImNhdHMiOiBbIkJyYXNpbGVpcmFzIl0sICJkZXNjIjogIkJyYXNpbGVpcmEiLCAiZm90byI6ICIxNnlRUUo4aVZ2NUk4UDJtWW55NG1GZWlFM1pXMWtCRmwiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiQ2hlcm9rZWUgRCdBc3MiLCAidXJsIjogImNoZXJva2VlLWRhc3MuaHRtbCIsICJjYXRzIjogWyJOZWdyYXMiLCAiVG9wIDEwIEJ1bmRhcyJdLCAiZGVzYyI6ICJBbWVyaWNhbmEgKEVzdGFkb3MgVW5pZG9zKSDCtyBFc3RyZWlhIGVtIDE5OTk7IGZhc2UgaW50ZW5zYSBkZSBlc3TDumRpbyBhdMOpIGNlcmNhIGRlIDIwMTAtMjAxMSAoY29tcGlsYcOnw7Vlcy9h4oCmIiwgImZvdG8iOiAiMVloM2ZCT0NCYm9NNVBVRmVyU0d6SV9tTDY0NDhZS1JCIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkVzcGVyYW56YSBHw7NtZXoiLCAidXJsIjogImVzcGVyYW56YS1nb21lei5odG1sIiwgImNhdHMiOiBbIkxhdGluYXMiXSwgImRlc2MiOiAiY29sb21iaWFuYSDCtyBtb2RlbG8gZGVzZGUgYSBpbmbDom5jaWEvYWRvbGVzY8OqbmNpYTsgY2luZW1hIGFkdWx0byAyMDA54oCTMjAxNiwgcGF1c2EgZGUgY3LDqWRpdG9zIGluZGV4YWRvcyAyMDHigKYiLCAiZm90byI6ICIxYUZ1VV9fY3BjMVZYdy1lSm5JX0I1ZkJTRXdMRVAyUGYiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiR3JldGNoZW4iLCAidXJsIjogImdyZXRjaGVuLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiYnJhc2lsZWlyYSIsICJmb3RvIjogIjFTTmlzcHRyMGl2cHAtVGx1ZHFOczR3ekFobS0xZFBjTCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJJY2UgTGEgRm94IiwgInVybCI6ICJpY2UtbGEtZm94Lmh0bWwiLCAiY2F0cyI6IFsiTGF0aW5hcyJdLCAiZGVzYyI6ICJBbWVyaWNhbmEgKEVzdGFkb3MgVW5pZG9zKSwgZGUgb3JpZ2VtIGxhdGluYS9taXN0YSBzZWd1bmRvIGZpY2hhcyBwcm9maXNzaW9uYWlzIMK3IEVzdHJlaWEgcG9yIHZvbHRhIGRlIDIwMDHigKYiLCAiZm90byI6ICIxYVA4SzJBb1c4TUE1SWtrZ3VjWXFZczNUMG82c0o3a3MiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiSmFkYSBGaXJlIiwgInVybCI6ICJqYWRhLWZpcmUuaHRtbCIsICJjYXRzIjogWyJOZWdyYXMiXSwgImRlc2MiOiAibm9ydGUtYW1lcmljYW5hIMK3IDE5OTjigJMyMDEyIChhcG9zZW50YWRvcmlhIGRvcyBlc3TDumRpb3MgYW51bmNpYWRhIGVtIDIvMi8yMDEyOyBjcsOpZGl0b3MgcG9zdGVyaW9yZXMgZW0gYmFzZeKApiIsICJmb3RvIjogIjFld2FTeE1EU2c3N005bGlnNnlyanljeEF6SlZJUVhRaCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJKZXNzaWUgUm9nZXJzIiwgInVybCI6ICJqZXNzaWUtcm9nZXJzLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiQnJhc2lsZWlyYS1hbWVyaWNhbmEgKG5hc2NpZGEgbm8gQnJhc2lsLCBjcmlhZGEgbm9zIEVzdGFkb3MgVW5pZG9zKSDCtyAyMDExLTIwMTIgKHByaW1laXJhIGZhc2UsIGNvbSBsYW7Dp2FtZeKApiIsICJmb3RvIjogIjFpbVFvMEdRdVpONkZPOWNwakJNZE5qX1RRbGFmb1dxaiIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJKdWVseiBWZW50dXJhIiwgInVybCI6ICJqdWVsei12ZW50dXJhLmh0bWwiLCAiY2F0cyI6IFsiTGF0aW5hcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhLWFtZXJpY2FuYSAobmFzY2lkYSBubyBCcmFzaWwsIGNhcnJlaXJhIG5vcyBFVUEpIMK3IDIwMDjigJMyMDE3IGNvbW8gcGVyw61vZG8gcHJpbmNpcGFsIGRlIGVzdMO6ZGlvOyBj4oCmIiwgImZvdG8iOiAiMXhpaDlQYnY4RjlJZmxuN1RNdlpCX3RKRy1kTnJ1YzUxIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkrDumxpYSBQYWVzIiwgInVybCI6ICJqdWxpYS1wYWVzLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiLCAiTGF0aW5hcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhIiwgImZvdG8iOiAiMXRnblhTRkNuQUN5VkxjX3NJLTJDd3g0el9GcGV6QmxjIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkthcHJpIFN0eWxlcyIsICJ1cmwiOiAia2Fwcmktc3R5bGVzLmh0bWwiLCAiY2F0cyI6IFsiTmVncmFzIl0sICJkZXNjIjogIkFtZXJpY2FuYSAoRVVBKSIsICJmb3RvIjogIjFGOWJoOHNjWmp0Ym5pVEFnVC1fQzBMOW93ZE1XLThueCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJMYWNleSBEdXZhbGxlIiwgInVybCI6ICJsYWNleS1kdXZhbGxlLmh0bWwiLCAiY2F0cyI6IFsiTmVncmFzIl0sICJkZXNjIjogIm5vcnRlLWFtZXJpY2FuYSDCtyAyMDAwLTIwMTIgKGNyw6lkaXRvcyBub3Zvcyk7IHJlbGFuw6dhbWVudG9zIGRlIGFycXVpdm8gYXBhcmVjZW0gZGVwb2lzIiwgImZvdG8iOiAiMVJybF9ZeFMzWVJlZmFvQS02U0VlQW9SbVdON0RLNUJNIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIk1heWFyYSBSb2RyaWd1ZXMiLCAidXJsIjogIm1heWFyYS1yb2RyaWd1ZXMuaHRtbCIsICJjYXRzIjogWyJCcmFzaWxlaXJhcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhIMK3IDE5OTktMjAxMCAoQWxsVGhlQmFiZXMsIGVzdHJlaWEgYW9zIDIwIGFub3MpOyBkaXZlcmfDqm5jaWE6IFhicnVuY2ggcmVnaXN0cmEgMTk5OC0yMDExIGUgaMOhIHJlbOKApiIsICJmb3RvIjogIjFQQ3NqbURlU0pULXRZY2ViU1V2dnlJZDhPSkhmQnZFNiIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJNaXN0eSBTdG9uZSIsICJ1cmwiOiAibWlzdHktc3RvbmUuaHRtbCIsICJjYXRzIjogWyJOZWdyYXMiXSwgImRlc2MiOiAiTm9ydGUtYW1lcmljYW5hIChhZnJvLWFtZXJpY2FuYSkgwrcgMjAwNuKAk3ByZXNlbnRlIChlc3RyZWlhIGFvcyAyMCBhbm9zOyBjcsOpZGl0b3MgcmVjZW50ZXMgZW0gYmFzZXMgY29tbyBUTURC4oCmIiwgImZvdG8iOiAiMUZFVVQ1VndrLV9xb3VQeWg1TF9wOXNERDhxUmtKcHgtIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIk3DoXJjaWEgSW1wZXJhdG9yIiwgInVybCI6ICJtYXJjaWEtaW1wZXJhdG9yLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiYnJhc2lsZWlyYSIsICJmb3RvIjogIjE4dEgzWjdiSzJZRC1rMUVEUkM1eWhEUEY5dW81SndYWCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJNw7RuaWNhIFNhbnRoaWFnbyIsICJ1cmwiOiAibW9uaWNhLXNhbnRoaWFnby5odG1sIiwgImNhdHMiOiBbIkJyYXNpbGVpcmFzIiwgIkxhdGluYXMiXSwgImRlc2MiOiAiQnJhc2lsZWlyYSDCtyBFc3RyZWlhIGVtIDIwMDYsIGFvcyAzMSBhbm9zOyBmYXNlIGludGVuc2EgZGUgZXN0w7pkaW8gMjAwNuKAkzIwMTA7IGFwb3NlbnRhZG9yaWEgYW51bmNpYWRhIGVtIDIw4oCmIiwgImZvdG8iOiAiMXJKWUdJNDlKZGw5ZGZ5N3BscVBrWFpJbmtGR3hQYnluIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIk55b21pIEJhbnh4eCIsICJ1cmwiOiAibnlvbWktYmFueHh4Lmh0bWwiLCAiY2F0cyI6IFsiTmVncmFzIl0sICJkZXNjIjogIkVzdGFkdW5pZGVuc2UgwrcgQXR1YcOnw6NvIGFkdWx0YSBwcmluY2lwYWw6IDIwMDbigJMyMDEzLiBCYXNlcyBkZSBmaWxtb2dyYWZpYSByZWdpc3RyYW0gY3LDqWRpdG9zIGF0w6kgMjAxNCBlIHJldOKApiIsICJmb3RvIjogIjFoYjNUM3NHMDhsSzBneDhVaEFabk5JU1dYak1uV1BEbyIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJPYnNlc3Npb24iLCAidXJsIjogIm9ic2Vzc2lvbi5odG1sIiwgImNhdHMiOiBbIk5lZ3JhcyJdLCAiZGVzYyI6ICJBbWVyaWNhbmEgwrcgMTk5NS0yMDA5IChDb21wbGV4L1dpa2lww6lkaWFzKTsgYmFzZXMgY29tIGNvbXBpbGHDp8O1ZXMvcmVlZGnDp8O1ZXMgZXN0ZW5kZW0gY3LDqWRpdG9zIGEgMjAxMCAoVE1EQinigKYiLCAiZm90byI6ICIxYml1TVpWZGZDSGFManNHX01BWHNYOFlNRzRNdk1YMDkiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiUGF0csOtY2lhIEtpbWJlcmx5IiwgInVybCI6ICJwYXRyaWNpYS1raW1iZXJseS5odG1sIiwgImNhdHMiOiBbIkJyYXNpbGVpcmFzIl0sICJkZXNjIjogIkJyYXNpbGVpcmEgwrcgRmlsbWVzIGFkdWx0b3MgZGVzZGUgMjAwNSBhdMOpIGhvamUgKGNyw6lkaXRvcyBsaXN0YWRvcyBhdMOpIDIwMjQvMjAyNSBubyBUTURCKTsgYW50ZXMsIHNob3dzIGVtIOKApiIsICJmb3RvIjogIjF3NDdGQ2ZmNWpNdkZpdGx2eWVGd2o3UjJ1QTg3V2dONSIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJQw6JtZWxhIEJ1dHQiLCAidXJsIjogInBhbWVsYS1idXR0Lmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiLCAiTGF0aW5hcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhIChkZXNjZW5kw6puY2lhIGl0YWxpYW5hIGNpdGFkYSBuYSBmaWNoYSBkYSBXaWtpcMOpZGlhKSIsICJmb3RvIjogIjF3M2Y5d181dl9xSzdUYml0ZDE1S0FOTEc5cW15a3RQTCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJSaXRhIENhZGlsbGFjIiwgInVybCI6ICJyaXRhLWNhZGlsbGFjLmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiLCAiTGF0aW5hcyJdLCAiZGVzYyI6ICJicmFzaWxlaXJhIMK3IFRWL2RhbsOnYSAxOTc0Lzc1LTE5ODMgKGNoYWNyZXRlKTsgY2luZW1hIDE5ODAtaG9qZTsgbcO6c2ljYSAxOTgzLTE5OTk7IGZpbG1lcyBhZHVsdG9zIDIwMDQtMjAwOOKApiIsICJmb3RvIjogIjE1SndORTlzeE9BcS1ibmZLOUNraVNWZXlkMzdyNDVRZiIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJTYXJhaCBCYW5rcyIsICJ1cmwiOiAic2FyYWgtYmFua3MuaHRtbCIsICJjYXRzIjogWyJOZWdyYXMiXSwgImRlc2MiOiAiQW1lcmljYW5hIChFVUEpIMK3IEVzdHJlaWEgZW0gMjAxNiwgYW9zIDE5IGFub3MuIEZpbSBkYSBmYXNlIGRlIGVzdMO6ZGlvIGRpdmVyZ2VudGU6IDIwMTkgKEFsbFRoZUJhYmVzKSDDlyAyMDLigKYiLCAiZm90byI6ICIxY0J2bmZzcjVUUjZLTzg4ejR4eHJqQTQ0cThYclV6VjkiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiU2lubmFtb24gTG92ZSIsICJ1cmwiOiAic2lubmFtb24tbG92ZS5odG1sIiwgImNhdHMiOiBbIk5lZ3JhcyJdLCAiZGVzYyI6ICJhbWVyaWNhbmEgwrcgZXN0cmVpYSBlbSAxOTkzOyBjYXJyZWlyYSBwcmluY2lwYWwgZGUgYXR1YcOnw6NvIDE5OTPigJMyMDEwIHNlZ3VuZG8gYmlvIG9maWNpYWwsIGNvbSB0w610dWxvcy9jb21waeKApiIsICJmb3RvIjogIjFEX3pyNE5HMlpwN3RTdktvNjZOb3M5ay02X0JIby13ayIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJWYW5lc3NhIEJsdWUiLCAidXJsIjogInZhbmVzc2EtYmx1ZS5odG1sIiwgImNhdHMiOiBbIk5lZ3JhcyJdLCAiZGVzYyI6ICJOb3J0ZS1hbWVyaWNhbmEiLCAiZm90byI6ICIxUk11VkZPalBYbDVjT05PRUtFN2J1NUNROWNvbElFLVAiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiVmFubmEgQmFyZG90IiwgInVybCI6ICJ2YW5uYS1iYXJkb3QuaHRtbCIsICJjYXRzIjogWyJSdWl2YXMiXSwgImRlc2MiOiAiRXN0YWR1bmlkZW5zZS4gTWF0ZXJpYWwgcHJvbW9jaW9uYWwgb2ZpY2lhbCBkYSBGbGVzaGxpZ2h0ICgyMDI0KSBhIGRlc2NyZXZlIGNvbW8gJ21ldGFkZSBmcmFuY2VzYSwgbWV0YWRlIGLigKYiLCAiZm90byI6ICIxbDY3aU5xYW5leHRSQjlmM1ZXZXVTN1U4eGZDODhpbDMiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiVmlvbGV0IE15ZXJzIiwgInVybCI6ICJ2aW9sZXQtbXllcnMuaHRtbCIsICJjYXRzIjogWyJMYXRpbmFzIl0sICJkZXNjIjogIkVzdGFkdW5pZGVuc2UuIFJhw616ZXMgZmFtaWxpYXJlcyBtZXhpY2FuYXMgKG3Do2UsIHRpYSBlIGF2w7MgaW1pZ3JhbnRlcyBkbyBNw6l4aWNvLCBzZWd1bmRvIGVsYSkgZSBhc2NlbmTDqm5jaWHigKYiLCAiZm90byI6ICIxc0d4TnlYelY0TVpJM19xWUw2M1BmZEVzM01qWDU1OEQiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiVml2aSBGZXJuYW5kZXoiLCAidXJsIjogInZpdmktZmVybmFuZGV6Lmh0bWwiLCAiY2F0cyI6IFsiQnJhc2lsZWlyYXMiXSwgImRlc2MiOiAiYnJhc2lsZWlyYSIsICJmb3RvIjogIjFvZy01ZWdjSkQ0T0NIMzVCSVE0cHBQT1hWalpKeUp1NSIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJSZWdpbmEgUml6emkiLCAidXJsIjogInJlZ2luYS1yaXp6aS5odG1sIiwgImNhdHMiOiBbXSwgImRlc2MiOiAiYnJhc2lsZWlyYSDCtyBjcsOpZGl0b3MgZGVzZGUgMjAwNzsgcGljbyBpbnRlcm5hY2lvbmFsIDIwMDktMjAxMTsgcHJvZHXDp8OjbyBwcsOzcHJpYS9jcmlhZG9yYSBpbmRlcGVuZGVudGUgZGVwb+KApiIsICJmb3RvIjogIjFScTl3cjVhS2REOU1NMXNid2U0bFlNSUJ0UUhCS2pwdCIsICJib3RhbyI6ICJBYnJpciBww6FnaW5hIGVzcGVjaWFsIn0sIHsibm9tZSI6ICJJemFoIFZlbnR1cmEiLCAidXJsIjogIml6YWgtdmVudHVyYS5odG1sIiwgImNhdHMiOiBbXSwgImRlc2MiOiAicmVnaXN0cm9zIGRhdGFkb3MgbG9jYWxpemFkb3M6IDIwMjPigJMyMDI2OyBjYW5hbCBjcmlhZG8gZW0gMzAvMDQvMjAxOSAoZGF0YSBkbyBjYW5hbCwgbsOjbyBwcm92YSBlc3RyZWlhIGRlbGEpIiwgImZvdG8iOiAiMUF0MHk5eFZJVzdiaV9ZVkpwTC1BNFdrMGFKMDdlT2xKIiwgImJvdGFvIjogIkFicmlyIHDDoWdpbmEgZXNwZWNpYWwifSwgeyJub21lIjogIkFuaXNzYSBNaWxsZXIiLCAidXJsIjogImFuaXNzYS1taWxsZXIuaHRtbCIsICJjYXRzIjogW10sICJkZXNjIjogIkNvbG9tYmlhbmEgwrcgUmVkZXMgc29jaWFpcyBkZXNkZSBvdXR1YnJvLzIwMjE7IE9ubHlGYW5zIGRlc2RlIGp1bGhvLzIwMjM7IGxhbsOnYW1lbnRvcyBhZHVsdG9zIGluZGV4YWRvcyAyMDLigKYiLCAiZm90byI6ICIxTmRMYlRyS3dURUN6N2V4bWpMZThTQ004eV9LeXVJeUwiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9LCB7Im5vbWUiOiAiU0FSQUgiLCAidXJsIjogInNhcmFoLXNvZC5odG1sIiwgImNhdHMiOiBbXSwgImRlc2MiOiAiMjAxMC0yMDEyIChEVkQgZGUgaW1hZ2VtIGVtIG91dC8yMDEwOyBBViBkZXovMjAxMCBhIG1hci8yMDEyKTsgcmVsYW7Dp2FtZW50b3MgZGlnaXRhaXMgcG9zdGVyaW9yZXMgbsOjbyBzw6NvIGHigKYiLCAiZm90byI6ICIxS0h1UV9hc3NFLW01c3N4UWVNaXpZNWRpRTdpVDFUclQiLCAiYm90YW8iOiAiQWJyaXIgcMOhZ2luYSBlc3BlY2lhbCJ9XQ==";
function montarSecaoXxx(){
  const caixa = document.getElementById("secaoXxx");
  if(!caixa || caixa.children.length) return;
  try{
    const itens = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(XXX_COD), c=>c.charCodeAt(0))));
    const artigo = document.createElement("article");
    artigo.className = "bloco";
    const titulo = document.createElement("h3");
    titulo.textContent = "🔞 XXX — " + itens.length + " páginas";
    const busca = document.createElement("input");
    busca.className = "xxx-busca"; busca.type = "search";
    busca.placeholder = "🔎 Buscar atriz, rankings ou funk...";
    const filtros = document.createElement("div");
    filtros.className = "xxx-filtros";
    const grade = document.createElement("div");
    grade.className = "xxx-grade";
    const contador = document.createElement("p");
    contador.className = "xxx-contador";
    const categorias = ["Todas"];
    itens.forEach(it=>(it.cats||[]).forEach(c=>{if(!categorias.includes(c))categorias.push(c);}));
    let catAtual = "Todas";
    function semAcento(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
    function render(){
      const q = semAcento(busca.value.trim());
      grade.innerHTML = "";
      let n = 0;
      itens.forEach(it=>{
        const okCat = catAtual==="Todas" || (it.cats||[]).includes(catAtual);
        const okQ = !q || semAcento(it.nome+" "+(it.cats||[]).join(" ")).includes(q);
        if(!okCat || !okQ) return;
        n++;
        const a = document.createElement("a");
        a.className = "xxx-cartao"; a.href = it.url;
        if(it.foto){
          const img = document.createElement("img");
          img.src = "https://drive.google.com/thumbnail?id=" + it.foto + "&sz=w400";
          img.alt = it.nome; img.loading = "lazy";
          a.appendChild(img);
        } else {
          const sem = document.createElement("span");
          sem.className = "xxx-sem-foto"; sem.textContent = "🎧";
          a.appendChild(sem);
        }
        const strong = document.createElement("strong"); strong.textContent = it.nome;
        const span = document.createElement("span"); span.textContent = it.desc;
        const botao = document.createElement("em"); botao.textContent = it.botao + " ➜";
        a.append(strong, span, botao);
        grade.appendChild(a);
      });
      contador.textContent = n + " de " + itens.length + " páginas";
    }
    categorias.forEach(c=>{
      const b = document.createElement("button");
      b.className = "xxx-filtro" + (c==="Todas" ? " on" : "");
      b.textContent = c;
      b.onclick = ()=>{
        catAtual = c;
        filtros.querySelectorAll(".xxx-filtro").forEach(x=>x.classList.toggle("on", x===b));
        render();
      };
      filtros.appendChild(b);
    });
    busca.oninput = render;
    artigo.append(titulo, busca, filtros, contador, grade);
    caixa.appendChild(artigo);
    render();
  }catch(e){}
}

function abrirAdm(){
  admLogin.hidden = true;
  admPainel.hidden = false;
  sessionStorage.setItem("sato_adm","1");
  montarLinksSecretos();
  montarSecaoXxx();
  montarAreaReservada2();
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
    window.location.href = "mailto:satoclaro78@gmail.com?subject="+assunto+"&body="+corpo;
  });
}

// Fundo "Neon Glyphs" da seção Links — campo de letras neon em profundidade,
// adaptado do componente NeonGlyphs do React Bits (reactbits.dev/backgrounds/neon-glyphs)
// para JavaScript puro, sem React. Só anima quando a seção está na tela.
(function(){
  const secao = document.getElementById("links");
  const canvas = document.getElementById("neonGlyphs");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const CORES = ["#a6f3fa","#ea6fe0","#6fd6f7","#d351b6","#5aaef0"];
  const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>?!";
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,mouse={x:-9999,y:-9999};
  function hash(a,b,c){ let n = Math.sin(a*127.1+b*311.7+c*74.7)*43758.5453; return n-Math.floor(n); }
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function desenhar(t){
    ctx.clearRect(0,0,W,H);
    const tempo = t*0.001;
    const camadas = 7;
    for(let camada=camadas-1; camada>=0; camada--){
      const prof = camada/(camadas-1);            // 0 perto, 1 longe
      const celula = 34 - prof*20;                 // 34px perto, 14px longe
      const fonte = Math.round(celula*0.78);
      const deriva = (tempo*(7-prof*4)) % celula;  // sobe devagar
      const balanco = Math.sin(tempo*0.35+camada)*10*(1-prof);
      const cols = Math.ceil(W/celula)+2, rows = Math.ceil(H/celula)+2;
      ctx.font = "600 "+fonte+"px ui-monospace, Menlo, Consolas, monospace";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for(let i=0;i<cols;i++){
        for(let j=0;j<rows;j++){
          const semente = hash(i,j,camada*17+3);
          if(semente > 0.42) continue;             // densidade
          const slot = Math.floor(tempo*(0.25+semente*0.5)+semente*20);
          const troca = hash(i+slot*31,j,camada*7+1);
          const ch = CHARS[Math.floor(troca*CHARS.length)%CHARS.length];
          const x = i*celula + balanco + (hash(j,camada,i)-0.5)*6;
          const y = j*celula - deriva;
          let alfa = (0.16 + (1-prof)*0.55) * (0.55+0.45*Math.sin(tempo*1.4+semente*40));
          const dx=x-mouse.x, dy=y-mouse.y, dist=Math.sqrt(dx*dx+dy*dy);
          if(dist<130) alfa = Math.min(1, alfa + (1-dist/130)*0.7);
          if(hash(i,j,Math.floor(tempo*3.5)+camada) > 0.985) alfa = 1; // flicker
          ctx.globalAlpha = Math.max(0.04, Math.min(1,alfa));
          ctx.fillStyle = CORES[Math.floor(hash(i,j,camada*3+9)*CORES.length)%CORES.length];
          if(camada<2){ ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 9; }
          else ctx.shadowBlur = 0;
          ctx.fillText(ch,x,y);
        }
      }
    }
    ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top;
  });
  secao.addEventListener("pointerleave",()=>{ mouse.x=-9999; mouse.y=-9999; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(1200);
})();

// Fundo "Pattern Waves" da seção Timão (instalado primeiro na Galeria; movido a pedido do Fernando) — superfície de pontinhos (halftone)
// ondulando como seda, adaptado do componente PatternWaves do React Bits
// (reactbits.dev/backgrounds/pattern-waves, preset "silk") para JavaScript
// puro, sem React. Só anima quando a seção está na tela.
(function(){
  const secao = document.getElementById("timao");
  const canvas = document.getElementById("patternWaves");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,mouse={x:-9999,y:-9999,forca:0};
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  // altura da "seda": soma de ondas giradas (direção de 20 graus, como no preset)
  function altura(x,y,t){
    const cos = 0.94, sin = 0.342;
    const u = (x*cos + y*sin)/520, v = (-x*sin + y*cos)/520;
    return Math.sin(u*6.28 - t*0.9 + Math.sin(v*4.1 + t*0.35)*1.3)
         + 0.55*Math.sin(v*9.4 + t*0.55 + Math.sin(u*3.2 - t*0.25)*1.1)
         + 0.3*Math.sin((u+v)*14.0 - t*1.25);
  }
  function desenhar(agora){
    const t = agora*0.001*0.9;
    ctx.clearRect(0,0,W,H);
    const espaco = W < 520 ? 13 : 11;
    const cols = Math.ceil(W/espaco), rows = Math.ceil(H/espaco);
    for(let i=0;i<=cols;i++){
      for(let j=0;j<=rows;j++){
        const x = i*espaco, y = j*espaco;
        const h = altura(x,y,t);
        const hx = altura(x+espaco,y,t) - h;   // inclinação = luz na dobra
        let tom = 0.5 + hx*1.15 + h*0.10;
        const dx=x-mouse.x, dy=y-mouse.y, dist=Math.sqrt(dx*dx+dy*dy);
        if(dist<150) tom += (1-dist/150)*0.55*mouse.forca;
        tom = Math.max(0, Math.min(1.25, tom));
        const fadeX = Math.min(x, W-x)/90, fadeY = Math.min(y, H-y)/90;
        const fade = Math.max(0, Math.min(1, Math.min(fadeX,fadeY)));
        const raio = espaco*0.46*Math.pow(Math.min(tom,1),1.35);
        if(raio < 0.35) continue;
        ctx.globalAlpha = (0.10 + Math.min(tom,1)*0.75) * fade;
        ctx.fillStyle = tom > 0.92 ? "#ffffff" : "#e9d5ff";
        ctx.beginPath();
        ctx.arc(x, y + h*2.2, raio, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    mouse.forca *= 0.96;
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top; mouse.forca = 1;
  });
  secao.addEventListener("pointerleave",()=>{ mouse.x=-9999; mouse.y=-9999; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(1400);
})();

// Fundo "Ghost Fibers" da seção Download — fitas de fibras finas brilhantes
// (pontinhos) torcendo e derivando em profundidade, adaptado do componente
// GhostFibers do React Bits (reactbits.dev/backgrounds/ghost-fibers, brilho
// violeta #8b5cf6, 3 camadas) para JavaScript puro, sem React. Só anima
// quando a seção está na tela.
(function(){
  const secao = document.getElementById("download");
  const canvas = document.getElementById("ghostFibers");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,mouse={x:-9999,y:-9999};
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  const fibras = [];
  let semente = 987654321;
  const rnd = ()=>{ semente=(semente*1103515245+12345)%2147483648; return semente/2147483648; };
  for(let camada=0;camada<3;camada++){
    const n = camada===1 ? 34 : 26;
    for(let i=0;i<n;i++){
      fibras.push({camada, base:rnd(), fase:rnd()*6.283, amp:26+rnd()*70,
                   freq:0.9+rnd()*1.6, vel:0.25+rnd()*0.5, brilho:0.45+rnd()*0.55});
    }
  }
  function desenhar(agora){
    const t = agora*0.001;
    ctx.clearRect(0,0,W,H);
    const inclinacao = Math.tan(18*Math.PI/180);
    ctx.globalCompositeOperation = "lighter";
    for(const f of fibras){
      const prof = [0.45,0.75,1][f.camada];
      const yBase = f.base*(H+240)-120 + Math.sin(t*0.07*f.vel+f.fase)*26;
      for(let x=-30;x<=W+30;x+=9){
        const u = x/W;
        const dobra = Math.sin(u*6.283*f.freq + t*f.vel + f.fase)
                    + 0.5*Math.sin(u*12.56*f.freq - t*f.vel*0.7 + f.fase*2);
        const y = yBase + (x-W/2)*inclinacao*0.35 + dobra*f.amp*prof;
        const foco = 0.55 + 0.45*Math.sin(u*6.283 + f.fase + t*0.18);
        const dx=x-mouse.x, dy=y-mouse.y, dist=Math.sqrt(dx*dx+dy*dy);
        const perto = dist<170 ? (1-dist/170)*0.9 : 0;
        const intensidade = f.brilho*prof*foco*(0.35+0.65*Math.abs(dobra)/1.5) + perto;
        const raio = (0.7 + prof*1.5) * (0.6+intensidade);
        ctx.globalAlpha = Math.min(0.85, intensidade*0.75);
        ctx.fillStyle = intensidade>0.85 ? "#e9e2ff" : (f.camada===2 ? "#a78bfa" : "#8b5cf6");
        ctx.beginPath();
        ctx.arc(x, y, raio, 0, 6.2832);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    mouse.x = e.clientX-r.left; mouse.y = e.clientY-r.top;
  });
  secao.addEventListener("pointerleave",()=>{ mouse.x=-9999; mouse.y=-9999; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(1600);
})();

// Fundo "Molten Metal" da seção Contato — filamentos de plasma em redemoinho
// com núcleo branco quente, adaptado do componente MoltenMetal do React Bits
// (reactbits.dev/backgrounds/molten-metal, cores #5227FF / #FF9FFC / branco)
// para JavaScript puro, sem React. Renderiza em resolução reduzida e amplia,
// para ficar leve no celular; só anima quando a seção está na tela.
(function(){
  const secao = document.getElementById("contato");
  const canvas = document.getElementById("moltenMetal");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,mouse={x:-9,y:-9,calor:0},clarão=0;
  const buffer = document.createElement("canvas");
  const bctx = buffer.getContext("2d");
  function dimensionar(){
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = W; canvas.height = H;
    buffer.width = Math.max(90, Math.round(W/4));
    buffer.height = Math.max(70, Math.round(H/4));
  }
  function desenhar(agora){
    const t = agora*0.001*0.55;
    const bw = buffer.width, bh = buffer.height;
    const img = bctx.createImageData(bw,bh);
    const dados = img.data;
    const aspecto = bw/bh;
    for(let j=0;j<bh;j++){
      for(let i=0;i<bw;i++){
        let x = (i/bw-0.5)*aspecto*3.2, y = (j/bh-0.5)*3.2;
        // redemoinho: gira o ponto conforme a distância do centro
        const r = Math.sqrt(x*x+y*y);
        const giro = 0.85/(0.45+r) + t*0.12;
        const cg = Math.cos(giro), sg = Math.sin(giro);
        const xr = x*cg-y*sg, yr = x*sg+y*cg;
        // filamentos cáusticos por deformação de senos
        let v = Math.sin(xr*2.6 + t + Math.sin(yr*3.1 - t*0.8)*1.7)
              + Math.sin(yr*2.9 - t*0.9 + Math.sin(xr*2.2 + t*0.6)*1.7)
              + Math.sin((xr+yr)*1.9 + t*0.5);
        v /= 3;
        let filamento = Math.pow(1-Math.abs(v), 7);
        // calor perto do dedo/mouse + clarão ao tocar
        const mx = (i/bw)-mouse.x, my = (j/bh)-mouse.y;
        const calor = Math.max(0, 1-Math.sqrt(mx*mx+my*my)*3.2) * mouse.calor;
        filamento = Math.min(1.6, filamento*(1+calor*1.6+clarão));
        const brilho = Math.pow(filamento, 2.2);
        const idx = (j*bw+i)*4;
        // paleta do original: violeta -> rosa -> núcleo branco
        dados[idx]   = Math.min(255, 14 + filamento*150 + brilho*255);
        dados[idx+1] = Math.min(255, 8  + filamento*70  + brilho*245);
        dados[idx+2] = Math.min(255, 42 + filamento*205 + brilho*255);
        dados[idx+3] = 255;
      }
    }
    bctx.putImageData(img,0,0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(buffer,0,0,W,H);
    mouse.calor *= 0.97; clarão *= 0.94;
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    mouse.x = (e.clientX-r.left)/r.width; mouse.y = (e.clientY-r.top)/r.height; mouse.calor = 1;
  });
  secao.addEventListener("pointerdown",()=>{ clarão = 1; });
  secao.addEventListener("pointerleave",()=>{ mouse.x=-9; mouse.y=-9; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(1800);
})();

// Fundo "Grid Motion" da seção Galeria — parede inclinada de azulejos com os
// banners do Fernando, fileiras derivando em sentidos alternados e deslizando
// com o dedo/mouse, adaptado do componente GridMotion do React Bits
// (reactbits.dev/backgrounds/grid-motion) para JavaScript puro, sem React.
// Só anima quando a seção está na tela.
(function(){
  const secao = document.getElementById("galeria");
  const parede = document.getElementById("gridMotion");
  if(!secao || !parede) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const banners = [
    "1OwJ2R0JFXteyam9iphejm-DEzCY1G8QT","1X5OYz-qsMYRwu5qjgGppLEVnvO_o947l",
    "1y6RG6l0_7lKI4bqQRu9RNqZAu3WvSG4D","1DSXisAhD5AeXmWCTepATsswngqw-2g7w",
    "1E_PZOmcnZQHOC18lpRATLkCfEQrPLKc7","1h6N8Nvg3NXZVU79f9wQyo8ZaNDZaXH2Z",
    "1cYCeUGvMkXTLpmje_n7sveYAC9dYI-oX","1E64MCpM2x80tFP2xjggutRrtVjN-Z_1W",
    "1ZLMV9CxMcVQWJLJiYDvklOKttBifWE-s","1A1ueHJfCis-HJsKM0S-u7T914M-PK3uH",
    "1IskyHomB5JLN70d1Ji-kOmrmd-4wJRaP","19Ev7H7jD_hrFtcQgobFJVydyIKoReYft",
    "1QYJNmuT5yaZZQrV5s1Ro_TBOK3XCuInT","1Qf0jSV9DCj1ZJPKirfQnQjcnb5jXGofj",
    "1AqwXEtarF9kx1gt-zCgEVDYTptL3SHbN","1jn5Uys7kErY9RkR-DLi15_V9bOE2uLr_",
    "1hrsarXdTI-JUXBOyUbG6ywi-EDOZfArE","1gG0ge3bRa9DFDqXaUYIKlCIP7uIW8lC2",
    "1hELLlQD3GeyD8Pbfj72T_TvzarI8Fhq5","1wKKkGBhfZjs7yh71epL1ZjOJc3yRvdza"
  ];
  const fileiras = [];
  for(let f=0;f<7;f++){
    const fileira = document.createElement("div");
    fileira.className = "grade-fileira";
    for(let rep=0;rep<2;rep++){
      for(let i=0;i<10;i++){
        const img = document.createElement("img");
        img.className = "grade-tile";
        img.loading = "lazy";
        img.alt = "";
        img.src = "https://drive.google.com/thumbnail?id=" + banners[(f*3+i)%banners.length] + "&sz=w400";
        fileira.appendChild(img);
      }
    }
    parede.appendChild(fileira);
    fileiras.push(fileira);
  }
  let rodando=false, raf=0, alvoX=0, atualX=0;
  function desenhar(agora){
    const t = agora*0.001;
    atualX += (alvoX-atualX)*0.045;
    fileiras.forEach((fileira,f)=>{
      const sentido = f%2===0 ? 1 : -1;
      const largura = fileira.scrollWidth/2;
      let x = (t*22*sentido + atualX*(30+f*9)*sentido) % largura;
      if(x>0) x -= largura;
      fileira.style.transform = "translateX(" + x + "px)";
    });
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    alvoX = ((e.clientX-r.left)/r.width - 0.5) * 2;
  });
  secao.addEventListener("pointerleave",()=>{ alvoX = 0; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(2000);
})();

// Fundo "Grid Scan" da seção Games — sala de grade 3D varrida por uma luz de
// escaneamento rosa que segue a vista (dedo/mouse), adaptado do componente
// GridScan do React Bits (reactbits.dev/backgrounds/grid-scan, linhas
// #2F293A e escaneamento #FF9FFC) para JavaScript puro, sem React. Só anima
// quando a seção está na tela.
(function(){
  const canvas = document.getElementById("gridScan");
  const secao = canvas ? canvas.parentElement : null; // v6.9: grade na camada única cabeçalho+Games
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,alvo={x:0.5,y:0.42},vista={x:0.5,y:0.42};
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function desenhar(agora){
    const t = agora*0.001;
    vista.x += (alvo.x-vista.x)*0.05;
    vista.y += (alvo.y-vista.y)*0.05;
    ctx.clearRect(0,0,W,H);
    const cx = W*(0.5+(vista.x-0.5)*0.35), cy = H*(0.42+(vista.y-0.42)*0.30);
    const scan = (t*0.14)%1; // profundidade da faixa de escaneamento
    function linha(x1,y1,x2,y2,prof){
      const dist = Math.abs(prof-scan);
      const luz = Math.max(0, 1-dist*4.5);
      ctx.strokeStyle = luz>0.03
        ? "rgba(255,159,252,"+(0.25+luz*0.75)+")"
        : "rgba(96,84,140,0.55)";
      ctx.lineWidth = luz>0.03 ? 1+luz*1.8 : 1;
      ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2); ctx.stroke();
    }
    // anéis da sala (retângulos cada vez menores rumo ao fundo)
    const aneis = 16;
    for(let i=0;i<=aneis;i++){
      const prof = i/aneis;
      const esc = Math.pow(1-prof, 2.1);
      const hw = (W*0.62)*esc+8, hh = (H*0.62)*esc+8;
      const x1=cx-hw, x2=cx+hw, y1=cy-hh, y2=cy+hh;
      linha(x1,y1,x2,y1,prof); linha(x2,y1,x2,y2,prof);
      linha(x2,y2,x1,y2,prof); linha(x1,y2,x1,y1,prof);
    }
    // linhas longitudinais (chão, teto e paredes) convergindo
    const divisoes = 12;
    for(let i=0;i<=divisoes;i++){
      const f = i/divisoes;
      const xBorda = (f-0.5)*2;
      linha(cx+xBorda*W*0.62, cy-H*0.62, cx+xBorda*8, cy-8, 0.5);
      linha(cx+xBorda*W*0.62, cy+H*0.62, cx+xBorda*8, cy+8, 0.5);
      const yBorda = (f-0.5)*2;
      linha(cx-W*0.62, cy+yBorda*H*0.62, cx-8, cy+yBorda*8, 0.5);
      linha(cx+W*0.62, cy+yBorda*H*0.62, cx+8, cy+yBorda*8, 0.5);
    }
    // brilho central da faixa
    const escScan = Math.pow(1-scan,2.1);
    const grad = ctx.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,H)*0.55*escScan+40);
    grad.addColorStop(0,"rgba(255,159,252,0.20)");
    grad.addColorStop(1,"rgba(255,159,252,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,W,H);
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    alvo.x = (e.clientX-r.left)/r.width; alvo.y = (e.clientY-r.top)/r.height;
  });
  secao.addEventListener("pointerleave",()=>{ alvo.x=0.5; alvo.y=0.42; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(2200);
})();

// Fundo "Hyperspeed" da seção ADM — rodovia noturna com rastros de luz
// (rosa/roxo de um lado, ciano/azul do outro) e postes laterais; segurar o
// dedo/mouse na seção acelera para o hiperespaço. Adaptado do componente
// Hyperspeed do React Bits (reactbits.dev/backgrounds/hyperspeed, cores do
// tema escuro original) para JavaScript puro, sem React. Só anima quando a
// seção está na tela.
(function(){
  const secao = document.getElementById("adm");
  const canvas = document.getElementById("hyperspeed");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,turbo=0,segurando=false,desloc=0,ultimo=0;
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  const esquerda = ["#d856bf","#6750a2","#c247ac"];
  const direita = ["#03b3c3","#0e5ea5","#7fd4e0"];
  const carros = [];
  let semente = 246813579;
  const rnd = ()=>{ semente=(semente*1103515245+12345)%2147483648; return semente/2147483648; };
  for(let i=0;i<70;i++){
    const lado = i%2===0 ? -1 : 1;
    carros.push({lado, faixa:0.18+rnd()*0.72, z:rnd(), vel:0.55+rnd()*0.9,
                 cor:(lado<0?esquerda:direita)[i%3], comp:0.10+rnd()*0.16});
  }
  function projetar(xLateral, z){
    // z: 0 = longe (horizonte), 1 = perto (embaixo da tela)
    const esc = Math.pow(z, 2.4);
    const horizonte = H*0.40;
    return {
      x: W/2 + xLateral*(W*0.52)*esc + Math.sin(desloc*0.15)*10*(1-esc),
      y: horizonte + (H-horizonte)*esc,
      esc
    };
  }
  function desenhar(agora){
    const dt = Math.min(0.05,(agora-ultimo)/1000||0.016); ultimo = agora;
    turbo += ((segurando?1:0)-turbo)*0.04;
    const velocidade = 0.16 + turbo*0.85;
    desloc += dt*velocidade;
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation = "lighter";
    // bordas da pista e faixas centrais
    for(const xLat of [-1,-0.34,0,0.34,1]){
      ctx.strokeStyle = xLat===0 ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.20)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      for(let i=0;i<=24;i++){
        const p = projetar(xLat, i/24);
        i===0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y);
      }
      ctx.stroke();
    }
    // postes de luz laterais
    for(let i=0;i<14;i++){
      const z = ((i/14 + desloc*0.9) % 1);
      for(const lado of [-1,1]){
        const base = projetar(lado*1.12, z);
        const alt = 8 + base.esc*90;
        ctx.strokeStyle = "rgba(3,179,195,"+(0.15+base.esc*0.8)+")";
        ctx.lineWidth = 1+base.esc*3;
        ctx.beginPath(); ctx.moveTo(base.x,base.y); ctx.lineTo(base.x,base.y-alt); ctx.stroke();
      }
    }
    // rastros dos carros
    for(const carro of carros){
      carro.z += dt*velocidade*carro.vel;
      if(carro.z>1.05){ carro.z -= 1.05; carro.faixa = 0.18+rnd()*0.72; }
      const xLat = carro.lado*carro.faixa;
      const frente = projetar(xLat, Math.min(carro.z,1));
      const tras = projetar(xLat, Math.max(carro.z-carro.comp*(1+turbo*1.6),0));
      ctx.strokeStyle = carro.cor;
      ctx.globalAlpha = 0.25 + frente.esc*0.75;
      ctx.lineWidth = 1 + frente.esc*(3.5+turbo*3);
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(tras.x,tras.y); ctx.lineTo(frente.x,frente.y); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointerdown",()=>{ segurando=true; });
  window.addEventListener("pointerup",()=>{ segurando=false; });
  secao.addEventListener("pointerleave",()=>{ segurando=false; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; ultimo=performance.now(); raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido) desenhar(2400);
})();

// Fundo "Lightning" da seção Trabalho — raio azul ramificado estalando,
// inclinando para o dedo/mouse e caindo onde tocar, adaptado do componente
// Lightning do React Bits (reactbits.dev/backgrounds/lightning, cor #4d6bff)
// para JavaScript puro, sem React. Só anima quando a seção está na tela.
(function(){
  const secao = document.getElementById("trabalho");
  const canvas = document.getElementById("lightning");
  if(!secao || !canvas) return;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,mouse={x:0.5,y:0.5},flash=0,proximoRaio=0,raio=null,ambiente=null,quadro=0;
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = secao.clientWidth; H = secao.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function caminho(x0,y0,x1,y1,desvio,prof){
    let pontos = [{x:x0,y:y0},{x:x1,y:y1}];
    for(let nivel=0;nivel<prof;nivel++){
      const novos = [pontos[0]];
      for(let i=1;i<pontos.length;i++){
        const a = pontos[i-1], b = pontos[i];
        novos.push({x:(a.x+b.x)/2 + (Math.random()-0.5)*desvio,
                    y:(a.y+b.y)/2 + (Math.random()-0.5)*desvio*0.35});
        novos.push(b);
      }
      pontos = novos; desvio *= 0.55;
    }
    return pontos;
  }
  function gerarRaio(alvoX, alvoY){
    const inicioX = W*(0.25+Math.random()*0.5);
    const principal = caminho(inicioX,-10, alvoX, alvoY, W*0.22, 6);
    const galhos = [];
    for(let i=0;i<5;i++){
      const base = principal[Math.floor(principal.length*(0.25+Math.random()*0.6))];
      galhos.push(caminho(base.x,base.y,
        base.x+(Math.random()-0.5)*W*0.55, base.y+H*(0.12+Math.random()*0.25), W*0.10, 4));
    }
    return {principal, galhos, vida:1};
  }
  function tracar(pontos,largura,cor,alfa){
    ctx.strokeStyle = cor; ctx.globalAlpha = alfa;
    ctx.lineWidth = largura; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    pontos.forEach((p,i)=> i===0 ? ctx.moveTo(p.x,p.y) : ctx.lineTo(p.x,p.y));
    ctx.stroke();
  }
  function desenhar(agora){
    ctx.clearRect(0,0,W,H);
    // céu de tempestade + raio ambiente permanente estalando
    const ceu = ctx.createLinearGradient(0,0,0,H);
    ceu.addColorStop(0,"rgba(38,52,120,0.35)");
    ceu.addColorStop(1,"rgba(5,7,15,0)");
    ctx.fillStyle = ceu; ctx.fillRect(0,0,W,H);
    quadro++;
    if(!ambiente || quadro%4===0){
      ambiente = caminho(W*(0.3+mouse.x*0.4),-10, W*mouse.x, H*0.92, W*0.20, 6);
    }
    tracar(ambiente,7,"#4d6bff",0.20+Math.random()*0.15);
    tracar(ambiente,2.2,"#a9c2ff",0.45+Math.random()*0.3);
    tracar(ambiente,1,"#ffffff",0.55+Math.random()*0.35);
    ctx.globalAlpha = 1;
    if(flash>0.01){
      ctx.fillStyle = "rgba(120,150,255,"+(flash*0.22)+")";
      ctx.fillRect(0,0,W,H); flash *= 0.85;
    }
    if(!raio && agora>proximoRaio){
      raio = gerarRaio(W*mouse.x, H*(0.55+Math.random()*0.45));
      flash = Math.max(flash,0.7);
    }
    if(raio){
      const tremor = 0.55 + Math.random()*0.45;
      const alfa = raio.vida*tremor;
      for(const galho of raio.galhos){
        tracar(galho,4,"#4d6bff",alfa*0.35);
        tracar(galho,1.4,"#cfe0ff",alfa*0.8);
      }
      tracar(raio.principal,11,"#4d6bff",alfa*0.28);
      tracar(raio.principal,4.5,"#8fb0ff",alfa*0.75);
      tracar(raio.principal,1.8,"#ffffff",alfa);
      ctx.globalAlpha = 1;
      raio.vida -= 0.028;
      if(raio.vida<=0){ raio=null; proximoRaio = agora + 250 + Math.random()*1100; }
    }
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(secao);
  secao.addEventListener("pointermove",(e)=>{
    const r = secao.getBoundingClientRect();
    mouse.x = (e.clientX-r.left)/r.width; mouse.y = (e.clientY-r.top)/r.height;
  });
  secao.addEventListener("pointerdown",(e)=>{
    const r = secao.getBoundingClientRect();
    raio = gerarRaio(e.clientX-r.left, e.clientY-r.top);
    flash = 1;
  });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(secao);
  if(reduzido){ raio = gerarRaio(W*0.5,H*0.85); desenhar(2600); }
})();

// Fundo "Light Rays" do menu do topo e do cabeçalho (hero) — raios de luz
// volumétricos descendo do topo, com brilho na fonte e névoa, inclinando
// para o dedo/mouse. Adaptado do componente LightRays do React Bits
// (reactbits.dev/backgrounds/light-rays) para JavaScript puro, sem React.
// Só anima quando a área está na tela.
document.querySelectorAll(".raios-luz").forEach((canvas)=>{
  const area = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if(!ctx) return;
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let W=0,H=0,rodando=false,raf=0,alvoX=0.5,fonteX=0.5;
  function dimensionar(){
    const dpr = Math.min(window.devicePixelRatio||1, 1.5);
    W = area.clientWidth; H = area.clientHeight;
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function desenhar(agora){
    const t = agora*0.001;
    fonteX += (alvoX-fonteX)*0.04;
    ctx.clearRect(0,0,W,H);
    const ox = W*fonteX, oy = -H*0.25;
    ctx.globalCompositeOperation = "lighter";
    // brilho da fonte
    const brilho = ctx.createRadialGradient(ox,0,0,ox,0,W*0.55);
    brilho.addColorStop(0,"rgba(255,244,214,0.55)");
    brilho.addColorStop(0.35,"rgba(216,180,254,0.20)");
    brilho.addColorStop(1,"rgba(216,180,254,0)");
    ctx.fillStyle = brilho; ctx.fillRect(0,0,W,H);
    // feixes
    const feixes = 14;
    for(let i=0;i<feixes;i++){
      const f = i/(feixes-1)-0.5;
      const balanco = Math.sin(t*0.35 + i*1.7)*0.045;
      const angulo = Math.PI/2 + f*1.25 + balanco + (fonteX-0.5)*0.35;
      const comprimento = H*1.9;
      const largura = (0.028 + 0.02*Math.sin(t*0.7+i*2.3)) * W;
      const pulso = 0.55 + 0.45*Math.sin(t*0.9 + i*1.31);
      const x1 = ox + Math.cos(angulo-Math.PI/2)*largura*0.15;
      const x2 = ox + Math.cos(angulo)*comprimento;
      const y2 = oy + Math.sin(angulo)*comprimento;
      const grad = ctx.createLinearGradient(ox,oy,x2,y2);
      grad.addColorStop(0,"rgba(255,248,224,"+(0.34*pulso)+")");
      grad.addColorStop(0.55,"rgba(216,180,254,"+(0.13*pulso)+")");
      grad.addColorStop(1,"rgba(216,180,254,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(x1-largura*0.12, oy);
      ctx.lineTo(x1+largura*0.12, oy);
      ctx.lineTo(x2+largura, y2);
      ctx.lineTo(x2-largura, y2);
      ctx.closePath(); ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    if(rodando && !reduzido) raf = requestAnimationFrame(desenhar);
  }
  dimensionar();
  new ResizeObserver(()=>{ dimensionar(); if(!rodando) desenhar(performance.now()); }).observe(area);
  area.addEventListener("pointermove",(e)=>{
    const r = area.getBoundingClientRect();
    alvoX = (e.clientX-r.left)/r.width;
  });
  area.addEventListener("pointerleave",()=>{ alvoX = 0.5; });
  new IntersectionObserver((entradas)=>{
    const visivel = entradas[0].isIntersecting;
    if(visivel && !rodando){ rodando=true; raf=requestAnimationFrame(desenhar); }
    else if(!visivel && rodando){ rodando=false; cancelAnimationFrame(raf); }
  },{threshold:0.02}).observe(area);
  if(reduzido) desenhar(2800);
});

// Efeito "Pixel Card" nos cartões (.bloco) do site — o cartão enche de
// pixels cintilantes em onda a partir do dedo/mouse ao passar por cima,
// adaptado do componente PixelCard do React Bits
// (reactbits.dev/components/pixel-card) para JavaScript puro, sem React.
// Só anima o cartão tocado/na mira do mouse.
(function(){
  const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduzido) return;
  const CORES = ["#f8fafc","#e9d5ff","#a855f7","#facc15"];
  document.querySelectorAll(".bloco").forEach((cartao)=>{
    const canvas = document.createElement("canvas");
    canvas.className = "pixel-card";
    canvas.setAttribute("aria-hidden","true");
    cartao.prepend(canvas);
    const ctx = canvas.getContext("2d");
    if(!ctx) return;
    let W=0,H=0,raf=0,ativo=false,inicio=0,origem={x:0.5,y:0.5},pixels=[];
    function dimensionar(){
      W = cartao.clientWidth; H = cartao.clientHeight;
      canvas.width = W; canvas.height = H;
      pixels = [];
      const passo = 7;
      for(let y=passo/2;y<H;y+=passo){
        for(let x=passo/2;x<W;x+=passo){
          pixels.push({x,y,cor:CORES[Math.floor(Math.random()*CORES.length)],
                       fase:Math.random()*6.283, tam:1.6+Math.random()*2.4});
        }
      }
    }
    function desenhar(agora){
      const t = (agora-inicio)*0.001;
      ctx.clearRect(0,0,W,H);
      const ox = origem.x*W, oy = origem.y*H;
      const alcance = Math.max(W,H)*0.75;
      for(const px of pixels){
        const dist = Math.sqrt((px.x-ox)**2 + (px.y-oy)**2);
        const onda = Math.max(0, 1 - Math.abs(dist - t*260)/alcance);
        const cintila = 0.5 + 0.5*Math.sin(agora*0.012 + px.fase);
        const alfa = onda * (0.25 + cintila*0.65) * (ativo ? 1 : Math.max(0,1-t*1.6));
        if(alfa<0.03) continue;
        ctx.globalAlpha = alfa;
        ctx.fillStyle = px.cor;
        const tam = px.tam*(0.6+onda);
        ctx.fillRect(px.x-tam/2, px.y-tam/2, tam, tam);
      }
      ctx.globalAlpha = 1;
      if(ativo || t<0.8) raf = requestAnimationFrame(desenhar);
      else ctx.clearRect(0,0,W,H);
    }
    function entrar(e){
      dimensionar();
      const r = cartao.getBoundingClientRect();
      if(e && e.clientX!==undefined){
        origem.x = (e.clientX-r.left)/r.width;
        origem.y = (e.clientY-r.top)/r.height;
      }
      ativo = true; inicio = performance.now();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(desenhar);
    }
    function sair(){
      ativo = false; inicio = performance.now();
      cancelAnimationFrame(raf); raf = requestAnimationFrame(desenhar);
    }
    cartao.addEventListener("pointerenter",entrar);
    cartao.addEventListener("pointerdown",entrar);
    cartao.addEventListener("pointerleave",sair);
  });
})();


// Área reservada 2 do ADM: índice codificado, decodificado e montado só após a senha.
// Site estático não tem segredo de verdade: quem olhar o código com calma decodifica.
const AREA_RESERVADA2_COD = "eyJ0aXR1bG8iOiAi8J+Xgu+4jyBDb2ZyZSBkZSBkb2N1bWVudG9zIGRhIGZhbcOtbGlhIiwgImNhdGVnb3JpYXMiOiBbIkRvY3VtZW50b3MiLCAiQ29udGFzIGRhIGNhc2EiXSwgInJlZ2lzdHJvcyI6IFtdfQ==";
function montarAreaReservada2(){
  const caixa = document.getElementById("areaReservada2");
  if(!caixa || caixa.children.length) return;
  let dados;
  try{
    dados = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(AREA_RESERVADA2_COD), c=>c.charCodeAt(0))));
  }catch(e){ return; }
  const registros = Array.isArray(dados.registros) ? dados.registros : [];
  const categorias = Array.isArray(dados.categorias) ? dados.categorias : [];
  const norm = s => (s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
  const esc = s => String(s==null?"":s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  function statusDe(r){
    if(!r.vencimento) return ["sem", "Sem vencimento"];
    const hoje = new Date(); hoje.setHours(0,0,0,0);
    const v = new Date(r.vencimento + "T00:00:00");
    const dias = Math.round((v - hoje) / 86400000);
    if(dias < 0) return ["vencido", "Vencido há " + Math.abs(dias) + (Math.abs(dias)===1?" dia":" dias")];
    if(dias <= 30) return ["vencendo", dias === 0 ? "Vence hoje" : "Vence em " + dias + (dias===1?" dia":" dias")];
    return ["emdia", "Em dia"];
  }
  const estado = { busca:"", categoria:"Todas", situacao:"todas" };
  caixa.innerHTML =
    '<article class="bloco cof-caixa">'
    + '<h3>' + esc(dados.titulo || "Documentos") + '</h3>'
    + '<p class="cof-resumo" data-cof-resumo></p>'
    + '<input class="cof-busca" type="search" placeholder="Buscar por nome ou pessoa…" aria-label="Buscar documento">'
    + '<div class="cof-chips" data-cof-categorias></div>'
    + '<div class="cof-chips" data-cof-situacoes></div>'
    + '<div class="cof-lista" data-cof-lista></div>'
    + '</article>';
  const elResumo = caixa.querySelector("[data-cof-resumo]");
  const elCats = caixa.querySelector("[data-cof-categorias]");
  const elSits = caixa.querySelector("[data-cof-situacoes]");
  const elLista = caixa.querySelector("[data-cof-lista]");
  const cont = { vencido:0, vencendo:0, emdia:0, sem:0 };
  registros.forEach(r => cont[statusDe(r)[0]]++);
  elResumo.textContent = registros.length + (registros.length===1 ? " registro" : " registros")
    + " • " + cont.vencido + " vencidos • " + cont.vencendo + " vencendo em 30 dias"
    + " • " + cont.emdia + " em dia • " + cont.sem + " sem vencimento";
  function chips(el, opcoes, atual, aoEscolher){
    el.innerHTML = opcoes.map(([v,rot]) =>
      '<button type="button" class="cof-chip' + (v===atual?" ativo":"") + '" data-v="' + esc(v) + '">' + esc(rot) + '</button>').join("");
    el.querySelectorAll(".cof-chip").forEach(b => b.addEventListener("click", () => aoEscolher(b.dataset.v)));
  }
  function render(){
    chips(elCats,
      [["Todas","Todas (" + registros.length + ")"]].concat(
        categorias.map(c => [c, c + " (" + registros.filter(r => r.categoria===c).length + ")"])),
      estado.categoria, v => { estado.categoria = v; render(); });
    chips(elSits,
      [["todas","Todas situações"],["vencido","Vencidos ("+cont.vencido+")"],
       ["vencendo","Vencendo em 30 dias ("+cont.vencendo+")"],["emdia","Em dia ("+cont.emdia+")"],
       ["sem","Sem vencimento ("+cont.sem+")"]],
      estado.situacao, v => { estado.situacao = v; render(); });
    const lista = registros.filter(r => {
      if(estado.categoria !== "Todas" && r.categoria !== estado.categoria) return false;
      if(estado.situacao !== "todas" && statusDe(r)[0] !== estado.situacao) return false;
      if(estado.busca && !norm((r.nome||"") + " " + (r.pessoa||"") + " " + (r.categoria||"")).includes(norm(estado.busca))) return false;
      return true;
    });
    if(!registros.length){
      elLista.innerHTML = '<p class="cof-vazio">Nenhum documento ainda. Quando um documento ou conta for cadastrado, ele aparece aqui com a foto.</p>';
      return;
    }
    if(!lista.length){
      elLista.innerHTML = '<p class="cof-vazio">Nenhum registro com essa busca/filtro.</p>';
      return;
    }
    elLista.innerHTML = lista.map(r => {
      const [classe, rotulo] = statusDe(r);
      const venc = r.vencimento ? r.vencimento.split("-").reverse().join("/") : "sem vencimento";
      return '<article class="cof-cartao">'
        + '<div class="cof-meta"><span class="cof-selo cof-' + classe + '">' + esc(rotulo) + '</span>'
        + '<span class="cof-cat">' + esc(r.categoria || "") + '</span></div>'
        + '<h4>' + esc(r.nome || "") + '</h4>'
        + (r.pessoa ? '<p><strong>' + esc(r.pessoa) + '</strong></p>' : "")
        + '<p>Vencimento: ' + esc(venc) + '</p>'
        + (r.observacao ? '<p>' + esc(r.observacao) + '</p>' : "")
        + (r.linkFoto
            ? '<div class="cof-acoes"><a class="btn btn-assistir" href="' + esc(r.linkFoto) + '" target="_blank" rel="noopener">Abrir foto</a>'
              + '<button type="button" class="btn cof-copiar" data-link="' + esc(r.linkFoto) + '">Copiar link</button></div>'
            : "")
        + '</article>';
    }).join("");
    elLista.querySelectorAll(".cof-copiar").forEach(b => b.addEventListener("click", async () => {
      try{ await navigator.clipboard.writeText(b.dataset.link); b.textContent = "Link copiado ✓"; }
      catch(e){ b.textContent = "Não consegui copiar"; }
    }));
  }
  caixa.querySelector(".cof-busca").addEventListener("input", e => { estado.busca = e.target.value.trim(); render(); });
  render();
}
if(sessionStorage.getItem("sato_adm")==="1"){ montarAreaReservada2(); }
