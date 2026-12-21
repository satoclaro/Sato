// [fabricante, modelo, foto]
const IMG = "https://assets.qelplatam.com/claro-br/devices/";
const TV = [
["Sagemcom","S4KW1","200x200/93f85306-98a7-4852-b154-3afc2169b7cb.png"],
["Sagemcom","S4KW2","200x200/54553a8d-ef9b-4710-92a6-a5fb028a5e70.png"],
["Sagemcom","S4KW3","200x200/1cac1a0c-5506-41b9-aafd-0286a8d1d45c.png"],
["Sagemcom","S4KCW3","200x200/1c627aa9-ee2b-4621-98d9-f964c241a556.png"],
["Sagemcom","S4KCW4S","200x200/5b01f25a-8a76-4178-9610-a040f02be61f.png"],
["Sagemcom","S4KCW5","200x200/b8ffb1cd-a6eb-4085-a17b-219f7793a798.png"],
["Sagemcom","SAG4KC362","200x200/e3b5d34d-667a-437d-b286-d9d81972c9da.png"],
["Sagemcom","SAG4KC363","200x200/696bf2f9-7bd3-4487-9365-0a74a3386ef5.png"],
["Humax","HHDC2","200x200/c8f13330-0400-496f-aca6-43367618ac8b.png"],
["Humax","HNB100","200x200/79b5ffb1-1e2e-4ea2-99c3-9067d672e0a8.png"],
["Technicolor","DCI738","200x200/d2dfa7b3-a48b-464f-9da8-bc4a7b3c7964.png"],
["Technicolor","THDC4","200x200/636c7f98-e9df-4379-be29-361fc4df8757.png"],
["Pace","DXC5000KNB","200x200/904c4856-adaa-4962-9781-21f6a7cfbdd8.png"],
["Kaon","K4KCW5","256x256/200x200/UeavNGXh7DLzf8u12ZGRsBzV.png"],
["Sagemcom","S4KW5","200x200/Q7RzlfarDlIqtxf2bNGZmxIO.png"],
["ZTE","Z4KCW6","200x200/6vEFjYRPo2pMEqrK4USrdEY-.png"],
["ZTE","Z4KW6","200x200/zI7yLw-5mkH8p1z5uEOd93zW.png"],
["Technicolor","DST722EBT","200x200/c5bc78f8-dc91-4815-a901-2628001fbedf.png"],
["Kaon","KHDS1","200x200/efca7523-3863-40f1-a48e-553d0eea8d5a.png"],
["Pace","DMC7001KNB","200x200/9acac612-a741-45e8-974c-333769d97171.png"],
["Pace","HDC7411","200x200/97d5bc09-d22c-429a-af04-0ad605112538.png"],
["Pace","DCR7121","200x200/3e2944cb-da78-4376-ad34-df8057f35143.png"],
["Sagemcom","DSTI74","200x200/eb0f0ebc-4508-41a4-80be-c8ee5c942ea8.png"],
["Technicolor","DST722EBT2","200x200/cbe39444-5a61-4d4e-82c9-e04b45aaeda1.png"],
["Huawei","DS222","200x200/56580d1f-b726-457d-9112-c7c44e3722b6.png"],
["Claro","Assistente de voz da Claro","200x200/3d071559-e89a-4eee-9cdf-94a7b5bb7399.png"],
["Coship","N8760H","200x200/2e18e6b2-0433-4278-8253-da4e8fcf2532.png"],
["Claro","Claro hdtv","200x200/db0db589-9916-49f3-bcdd-c11b7bc1e355.png"],
["Claro","Voz","200x200/3f19fea8-6c0a-4ec1-95fb-4cec849a724c.png"],
["Coship","N5366S","200x200/0963ace0-4088-473f-8f31-07339db7ecae.png"],
["Claro","Speakers","200x200/beU8mBXiaj2N1lFj8BUl8PJL.png"],
["Technicolor","DCI713","200x200/9e90eecc-4c45-4315-8e06-913ad67c4298.png"],
["Pace","HDS7241/78","200x200/d0e87d0b-cf30-41c1-b2b1-179c9f808354.png"],
["Claro","Voz 2","200x200/5aedf2c8-edf8-420f-9ea6-002b66b4d4c0.png"],
["Humax","HNB200","200x200/87269471-e7d2-4956-8566-225ce8ae838e.png"],
["Claro","NET","200x200/e90e536f-aeb8-401f-8cb2-150ccf06c154.png"],
["Claro","Universal","200x200/f3b2bc74-bba3-4d25-82f1-4077b888d919.png"]
];
const INTERNET = [
["ZTE","ZXHN H3601P","200x200/239a334b-4215-4ad5-babb-99fa65082ed9.png"],
["Motorola","SVG 1202","200x200/39f9e911-a31d-43f1-8a1e-7121db144187.png"],
["Humax","HP610","200x200/64705a31-d2d8-4e4c-97e8-f26121c7af5b.png"],
["ZTE","H6701Q","200x200/g8hSwci9XmqVXePCEQNRZr-k.png"],
["Sagemcom","F@st 3284","200x200/214b9b1b-ae8b-4c81-af27-deff856ef94c.png"],
["CBN","CBN AP5541","200x200/235f8fa5-a408-4357-990d-aabf4ae21495.png"],
["SEI","SG0006D2VA","200x200/qBql-fSLP5MnRnUSPh-jt3lZ.png"],
["Kaon","CG3000","200x200/24f54e9b-2f50-4f9e-ad14-88ed991efecc.png"],
["Technicolor","TC-7300B0","200x200/69c4a220-c383-4d35-96b9-183eaefeaf31.png"],
["Humax","HG100R-L2","200x200/2454b520-3878-43d7-959e-1d633c2515f5.png"],
["Vantiva","TCG2236","200x200/KWeAqCqWU-Gq1NuQxYGlUUUR.png"],
["ZTE","Z1320","200x200/PnygpveDQZcWCPpXSEhVdAcM.png"],
["Kaon","AR2180T","200x200/9182f235-a273-4827-84fc-5389fb722abc.png"],
["ZTE","ZXHN F6645","200x200/fe237869-9a48-420b-8399-f59dcfc8bff9.png"],
["Tellescom","HI3120","200x200/614c06f8-acc4-422a-995d-78bb343714bd.png"],
["Humax","HGJ310","200x200/a8939669-e420-4121-9419-8ad3be90fedf.png"],
["CBN","CH8568","200x200/8fe8963f-c4ee-4fa0-a75b-cc9856bc436d.png"],
["Kaon","CG3600T","200x200/d97ac940-c091-4429-8cde-b37b2d670008.png"],
["Nokia","G-1425G-B","200x200/D7vXMJCf6fM2rcYEw7A7-xmp.png"],
["Motorola","SVG 6582","200x200/ba4c466c-b09b-42a8-b2a5-df91b85de39d.png"],
["ZTE","ZXHN H3621P","200x200/5f43dcc9-fd9b-418a-a826-8fcf3989ccd3.png"],
["Technicolor","TC7337","cover/200x200/73db1fed-b411-4e7a-a71d-7bcbbe45b4bb.png"],
["Pace","C6500","200x200/a4d7c007-8649-4afb-86a9-76f68c06ecba.png"],
["Thomson","DWG874B","200x200/1f3b451a-3811-4559-b3c8-095afc42ceec.png"],
["Sagemcom","F@ST 3896","200x200/06ba9b75-e433-4aba-b6bc-959e7ba76236.png"],
["Technicolor","CGA4233","200x200/734739b8-159a-42bf-8ae8-f1277234d362.png"],
["ZTE","ZXHN F6600P","200x200/5a91bf18-6d3a-4e8c-a3fc-c17ab6171a72.png"],
["Technicolor","TC3102","200x200/2a434fe8-d0c1-49dc-abb0-83dd3c5dad93.png"],
["Sagemcom","F@st 3486","200x200/15cb733c-f337-436d-a673-a064e4da69e9.png"],
["Arris","TG3442","200x200/93890892-4e43-4e1e-a119-56c70621d07a.png"],
["Sagemcom","F@st 3895","200x200/29456a2c-a45b-42d8-bdce-22ced748722a.png"],
["Humax","HGB10R-02","200x200/5c936585-15bf-4f28-b906-f72e873515a4.png"],
["ZTE","F680","200x200/be1e9009-e2f4-4c22-a07e-bf1788dfab1d.png"],
["Technicolor","TC3106","200x200/2e18e6b2-0433-4278-8253-da4e8fcf2532.png"],
["Cisco","DPC3925","200x200/d3a71ab2-e8e8-496c-973c-b7e3b737493f.png"],
["Sagemcom","F@st 5676","200x200/2mo5Uxyk8wG2PuxIxaX7nBrT.png"],
["Huawei","HG8145V5","200x200/38e7bb87-fd24-49d2-94ac-093b03b8a470.png"],
["Technicolor","DWG850","200x200/0955de66-9f05-47f8-b326-95bda08a07e7.png"],
["Technicolor","TCG2232","200x200/dfb934fc-019c-48ee-ba40-781366dfe244.png"],
["MitraStar","MT5006","200x200/B1pHfTbnGDqxkm5TkCtQYfNw.png"],
["ZTE","F689","200x200/09381d31-9ad4-4873-91e2-f71aa0f8cd2a.png"],
["Technicolor","TC7110-B","200x200/2a9fd972-d5b1-4b75-bf8b-783b01f2406a.png"],
["Nokia","G-2425G-A","200x200/80652cb6-3f63-4ef6-b2c3-fbe6ac70a1a7.png"],
["ZTE","H196A","200x200/dc5e6372-f9f7-45a8-ba4b-e31c0eedc0cd.png"],
["Arris","TG862G","200x200/027af3fe-8bef-4839-8238-f213c961d67b.png"],
["Sagemcom","F@st 3890","200x200/17fb344a-dbe0-48d2-83da-cd57dd8bd82d.png"],
["ZTE","F8748Q","200x200/ednrSI9bYo1QHjbR8XMiRVck.png"],
["Kaon","PG2449","200x200/MO-M4YphZGGju3ZqXJj-7ghD.png"],
["Huawei","HG8245Q2","200x200/0510a89d-d9c7-44fc-8409-98307431e91b.png"],
["FiberHome","SR1021F","200x200/LSbUWy1r2Pva94uUr3fSeH9i.png"],
["Technicolor","TC-7300B","200x200/03836054-f1f3-454e-b08b-c339152163b2.png"],
["Sagemcom","F@st 3184","200x200/152b87a0-6535-427a-93c2-046a0c7876b3.png"],
["Humax","HG100R-L4","200x200/5458b4f0-48cb-4ab5-b13a-14a6253313b4.png"],
["Humax","HGA12R-02","200x200/3656570f-34c5-4bc2-b5fc-bcceaefc02dd.png"]
];
// Modelos com aplicativos na TV, por interface da tela
const APPS = {
  "clarotv-plus-v5": ["S4KW1","S4KW2","S4KW3","S4KW5","Z4KCW6","Z4KW6"],
  "clarotv-plus-v4": ["S4KCW3","S4KCW4S","S4KCW5","SAG4KC362","SAG4KC363","K4KCW5"],
  "claro-tv-com-now-e-netflix": ["KHDS1"],
  "claro-tv-plus-hd": ["HHDC2","HNB100","DCI738","THDC4","DXC5000KNB"]
};

function slug(texto){
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
}
function normalizar(texto){
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
}
function card(fabricante, modelo, foto, link, acao){
  const a = document.createElement("a");
  a.className = "aparelho";
  a.href = link; a.target = "_blank"; a.rel = "noopener";
  a.dataset.busca = normalizar(fabricante + " " + modelo);
  a.innerHTML = '<span class="foto"><img decoding="async" loading="lazy" alt="' + fabricante + ' ' + modelo + '" src="' + IMG + foto + '"></span>' +
    '<span class="fabricante">' + fabricante + '</span>' +
    '<span class="modelo">' + modelo + '</span>' +
    '<span class="acao">' + acao + ' ↗</span>';
  return a;
}

const porModelo = {};
TV.forEach(function(item){ porModelo[item[1]] = item; });

const gridApps = document.getElementById("gridApps");
Object.keys(APPS).forEach(function(interfaceTela){
  APPS[interfaceTela].forEach(function(modelo){
    const item = porModelo[modelo];
    if(!item) return;
    gridApps.appendChild(card(item[0], item[1], item[2],
      "https://configuraraparelhos.claro.com.br/sistema-operacional/" + interfaceTela + "/como-ver-os-aplicativos-na-tv",
      "Ver aplicativos"));
  });
});

function preencher(id, lista){
  const grid = document.getElementById(id);
  lista.forEach(function(item){
    grid.appendChild(card(item[0], item[1], item[2],
      "https://configuraraparelhos.claro.com.br/" + slug(item[0]) + "/" + slug(item[1]),
      "Tutoriais"));
  });
}
preencher("gridTv", TV);
preencher("gridInternet", INTERNET);


// ---- Secoes recolhiveis: fechadas ao abrir, toque no titulo ou no botao para expandir ----
const ROTULOS = {apps:"18 aparelhos compatíveis", tv:"37 aparelhos", internet:"54 aparelhos"};
function definirAberta(secao, aberta){
  secao.classList.toggle("aberta", aberta);
  const btn = secao.querySelector(".btn-recolher");
  if(btn){
    btn.setAttribute("aria-expanded", aberta ? "true" : "false");
    btn.querySelector(".rotulo-recolher").textContent =
      (aberta ? "Fechar seção" : "Abrir seção") + " • " + ROTULOS[secao.dataset.secao];
  }
}
document.querySelectorAll("[data-secao]").forEach(function(secao){
  const container = secao.querySelector(".container");
  const cabecalho = container.querySelector(".secao-cabecalho");
  const corpo = document.createElement("div");
  corpo.className = "secao-corpo";
  Array.prototype.slice.call(container.children).forEach(function(filho){
    if(filho !== cabecalho) corpo.appendChild(filho);
  });
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn-recolher";
  btn.innerHTML = '<span class="rotulo-recolher"></span><span class="seta-recolher">▾</span>';
  cabecalho.appendChild(btn);
  container.appendChild(corpo);
  function alternar(){ definirAberta(secao, !secao.classList.contains("aberta")); }
  btn.addEventListener("click", function(e){ e.stopPropagation(); alternar(); });
  cabecalho.addEventListener("click", alternar);
  definirAberta(secao, false);
});
// Botoes do topo abrem a secao antes de rolar ate ela
document.querySelectorAll('a[href^="#"]').forEach(function(link){
  link.addEventListener("click", function(){
    const alvo = document.querySelector(link.getAttribute("href"));
    if(alvo && alvo.hasAttribute("data-secao")) definirAberta(alvo, true);
  });
});

let filtroAtual = "todos";
const busca = document.getElementById("busca");
const contagem = document.getElementById("contagem");

function aplicar(){
  const termo = normalizar(busca.value);
  let total = 0;
  document.querySelectorAll("[data-secao]").forEach(function(secao){
    const nome = secao.dataset.secao;
    const mostrarSecao = (filtroAtual === "todos" || filtroAtual === nome);
    let visiveis = 0;
    secao.querySelectorAll(".aparelho").forEach(function(el){
      const ok = mostrarSecao && (!termo || el.dataset.busca.indexOf(termo) !== -1);
      el.style.display = ok ? "" : "none";
      if(ok) visiveis++;
    });
    secao.style.display = mostrarSecao ? "" : "none";
    if(mostrarSecao && (termo || filtroAtual !== "todos")) definirAberta(secao, visiveis > 0);
    const vazio = secao.querySelector("[data-vazio]");
    if(vazio) vazio.style.display = (mostrarSecao && visiveis === 0) ? "block" : "none";
    total += visiveis;
  });
  contagem.textContent = total + (total === 1 ? " aparelho encontrado" : " aparelhos encontrados") +
    " • " + TV.length + " de TV • " + INTERNET.length + " de internet fixa • 18 com aplicativos na TV";
}
busca.addEventListener("input", aplicar);
document.querySelectorAll(".aba").forEach(function(aba){
  aba.addEventListener("click", function(){
    document.querySelectorAll(".aba").forEach(function(a){ a.classList.remove("ativa"); });
    aba.classList.add("ativa");
    filtroAtual = aba.dataset.filtro;
    aplicar();
  });
});
aplicar();

document.getElementById("menuMobile").addEventListener("click", function(){
  document.querySelector(".menu").classList.toggle("aberto");
});
