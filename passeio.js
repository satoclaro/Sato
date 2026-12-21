"use strict";
const OPCOES = [{"slug": "lions-tucuruvi", "nome": "Parque Lions Clube Tucuruvi", "resumo": "O passeio mais perto de casa: quadras, playground, gramado pra piquenique e Bosque da Leitura. Dá pra ir a pé e guardar o dinheiro pro lanche.", "endereco": "Rua Alcindo Bueno de Assis, 500", "bairro": "Tucuruvi", "regiao": "Zona Norte", "distanciaKm": 0.9, "categoria": "Parque", "imagem": "lions-tucuruvi", "sabadoTexto": "6h–18h (horário regular)", "domingoTexto": "6h–18h (horário regular)", "confirmado": false, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Parque municipal — a página oficial não cita ingresso. Bosque da Leitura: horário regular sáb/dom 10h–14h; funcionamento em 26–27/12 não confirmado.", "reserva": "Não precisa reservar.", "idade": "Playground, 3 quadras poliesportivas e piquenique — ótimo pra 8 a 11 anos gastarem energia.", "chuva": "Ao ar livre, sem cobertura. Se chover, troque pelo Sesc Santana (coberto e pertinho).", "comoChegar": "A pé da Vila Nivi ou ônibus curto pelo Tucuruvi. De carro, é rapidinho — use o botão de rota.", "fonteUrl": "https://prefeitura.sp.gov.br/web/meio_ambiente/w/parques/regiao_norte/47108", "fonteNome": "Prefeitura de SP (SVMA)", "mapaQuery": "Parque Lions Clube Tucuruvi, Rua Alcindo Bueno de Assis 500, São Paulo", "destaque": "Pertinho de casa"}, {"slug": "sesc-santana", "nome": "Sesc Santana", "resumo": "Unidade completa e gratuita pra entrar, aberta em 26–27/12 pelo aviso oficial de fim de ano. No sábado tem show gratuito do Coral Harmona, 17h–18h.", "endereco": "Av. Luiz Dumont Villares, 579", "bairro": "Santana", "regiao": "Zona Norte", "distanciaKm": 2.5, "categoria": "Cultura", "imagem": "sesc-santana", "sabadoTexto": "Aberto (fim de ano) + show grátis 17h–18h*", "domingoTexto": "Aberto (fim de ano) — fecha 17h ou 18h*", "confirmado": true, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Entrada na unidade grátis; teatro/cinema podem cobrar. *O aviso oficial confirma aberto em 26–27/12 (fechado 24, 25, 31/12 e 1º/1), mas as descrições divergem no fechamento: 17h ou 18h — confirme antes de sair.", "reserva": "Pra entrar, não. Pro show, não foi confirmado se precisa senha/ingresso — chegue cedo (capacidade de 100 pessoas).", "idade": "Classificação livre no show; espaços de convivência e atividades pra família toda.", "chuva": "Coberto — é o melhor plano B de chuva da Zona Norte.", "comoChegar": "Ônibus pela Av. Luiz Dumont Villares ou metrô Jardim São Paulo–Ayrton Senna (Linha 1-Azul). De carro, rota pelo botão abaixo.", "fonteUrl": "https://www.sescsp.org.br/santana", "fonteNome": "Sesc SP", "mapaQuery": "Sesc Santana, Avenida Luiz Dumont Villares 579, São Paulo", "destaque": "Aberto 26–27/12"}, {"slug": "horto-florestal", "nome": "Horto Florestal", "resumo": "Mata, lagos e muito espaço pra correr na Zona Norte, sem pagar entrada. Passeio de natureza pra manhã inteira, com lanche levado de casa.", "endereco": "Rua do Horto, 931", "bairro": "Horto Florestal / Tremembé", "regiao": "Zona Norte", "distanciaKm": 2.8, "categoria": "Parque", "imagem": "horto-florestal", "sabadoTexto": "5h30–18h (horário regular)", "domingoTexto": "5h30–18h (horário regular)", "confirmado": false, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Entrada gratuita segundo fontes que citam a operadora; sem agendamento. Funcionamento em 26–27/12 não confirmado em aviso oficial. Atrações internas têm horário/preço próprios — não conte com elas na data.", "reserva": "Não precisa reservar.", "idade": "Lagos, mata, quadras e playground — bom pra crianças de 8 a 11 anos explorarem.", "chuva": "Ao ar livre. Com chuva, prefira a Biblioteca de São Paulo ou o Sesc Santana.", "comoChegar": "Ônibus pro Tremembé/Horto Florestal. De carro, rota pelo botão abaixo.", "fonteUrl": "https://urbiaparques.com.br/parques/parque-horto-florestal/", "fonteNome": "Urbia Parques", "mapaQuery": "Horto Florestal, Rua do Horto 931, São Paulo", "destaque": "Natureza na Zona Norte"}, {"slug": "parque-juventude", "nome": "Parque da Juventude + Biblioteca de São Paulo", "resumo": "Parque grande em Santana com a Biblioteca de São Paulo do lado: HQs, jogos de tabuleiro e sala de games. Dá pra combinar rua e lugar coberto no mesmo passeio.", "endereco": "Av. Zaki Narchi, 1309 (biblioteca: Av. Cruzeiro do Sul, 2630)", "bairro": "Santana", "regiao": "Zona Norte", "distanciaKm": 3.6, "categoria": "Parque + biblioteca", "imagem": "parque-juventude", "sabadoTexto": "Parque 6h–18h (regular) · Biblioteca 9h30–18h30", "domingoTexto": "Parque 6h–18h (regular) · Biblioteca 9h30–18h30", "confirmado": false, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Grátis. Biblioteca confirmada aberta em 26–27/12 (fecha só 24, 25, 31/12 e 1º/1); crianças até 10 anos só com adulto. O parque na data não foi confirmado (o horário regular mudou pra 6h–18h). Games e empréstimo pedem carteirinha de sócio.", "reserva": "Não precisa reservar pra visitar.", "idade": "HQs, tabuleiro e games prendem bem os 8 a 11 anos; no parque tem quadras e pista de skate.", "chuva": "Se chover, a biblioteca é o plano B coberto do próprio passeio.", "comoChegar": "Metrô Carandiru (Linha 1-Azul), do lado da biblioteca, ou ônibus pra Santana. De carro, rota pelo botão abaixo.", "fonteUrl": "https://bsp.org.br/orientacoes-gerais-de-uso-do-espaco/", "fonteNome": "Biblioteca de São Paulo", "mapaQuery": "Biblioteca de São Paulo, Avenida Cruzeiro do Sul 2630, Santana, São Paulo", "destaque": "Parque + games e HQs"}, {"slug": "pinacoteca", "nome": "Pinacoteca de São Paulo", "resumo": "Aberta em 26–27/12 pelo aviso oficial (fechada 24–25/12). No sábado a entrada é grátis pra todo mundo nos três prédios (Pina Luz, Estação e Contemporânea). Domingo é pago e passa do teto — vá no sábado.", "endereco": "Praça da Luz, 2", "bairro": "Luz", "regiao": "Centro", "distanciaKm": 7.1, "categoria": "Museu", "imagem": "pinacoteca", "sabadoTexto": "10h–18h (entrada até 17h) — GRÁTIS pra todos", "domingoTexto": "10h–18h — pago (inteira R$ 40)", "confirmado": true, "entradaSabCentavos": 0, "entradaDomCentavos": 4000, "entradaNota": "Sábado grátis pra todos, confirmado. Domingo: crianças até 10 anos grátis; inteira R$ 40/meia R$ 20 segundo fontes secundárias (preço de domingo não confirmado na página oficial nesta reconferência; a conta usa a inteira).", "reserva": "Sábado grátis confirmado; se precisa retirar ingresso na bilheteria, não foi confirmado oficialmente — chegue cedo. Domingo, ingresso na entrada ou online (um vale pros 3 prédios).", "idade": "Acervo, esculturas e o prédio histórico rendem boas fotos e conversa com as crianças.", "chuva": "Coberto — ótimo passeio de sábado mesmo com chuva.", "comoChegar": "Metrô Luz ou Tiradentes (Linha 1-Azul), ou ônibus pro Centro. Sábado de ônibus sai mais barato que integração com metrô. De carro, rota pelo botão abaixo.", "fonteUrl": "https://pinacoteca.org.br/visita/ingresso/", "fonteNome": "Pinacoteca (oficial)", "mapaQuery": "Pinacoteca de São Paulo, Praça da Luz 2, São Paulo", "destaque": "Sábado grátis"}, {"slug": "catavento", "nome": "Museu Catavento", "resumo": "O museu de ciência interativa mais indicado pra 8 a 11 anos, aberto em 26–27/12. Atenção: a meia-entrada pra todo mundo em dezembro NÃO se confirmou no site oficial — vale inteira R$ 20 / meia R$ 10 de estudante. Domingo, com ônibus grátis, é o dia certo.", "endereco": "Av. Mercúrio, s/n, Parque Dom Pedro II", "bairro": "Centro / Sé", "regiao": "Centro", "distanciaKm": 7.8, "categoria": "Museu", "imagem": "catavento", "sabadoTexto": "9h–17h (bilheteria até 16h)", "domingoTexto": "9h–17h (bilheteria até 16h)", "confirmado": true, "entradaSabCentavos": 1500, "entradaDomCentavos": 1500, "entradaNota": "Inteira R$ 20, meia R$ 10 (estudante — levar comprovante), crianças até 7 anos grátis. A conta usa R$ 15 por pessoa, média de inteira e meia: o total real varia conforme quantos pagam meia. No sábado, com transporte pago, passa do teto — prefira o domingo.", "reserva": "Online no site oficial ou na bilheteria; família/grupo com menos de 20 pessoas não precisa agendar. Seções extras podem pedir senha.", "idade": "Feito pra essa idade: experiências de ciência pra mexer, testar e brincar aprendendo.", "chuva": "Coberto — plano B de chuva garantido.", "comoChegar": "Ônibus pro Centro (domingo é grátis) ou metrô Pedro II (Linha 3-Vermelha). De carro, rota pelo botão abaixo.", "fonteUrl": "https://www.museucatavento.org.br/node/1764", "fonteNome": "Museu Catavento (oficial)", "mapaQuery": "Museu Catavento, Avenida Mercúrio, Parque Dom Pedro II, São Paulo", "destaque": "Melhor pras crianças"}, {"slug": "memorial", "nome": "Memorial da América Latina", "resumo": "Praças enormes, arte popular latino-americana e o piso de vidro com o mapa do continente pra andar por cima. Grátis e espaçoso pra família toda.", "endereco": "Av. Mário de Andrade, 664", "bairro": "Barra Funda", "regiao": "Zona Oeste", "distanciaKm": 7.9, "categoria": "Cultura", "imagem": "memorial", "sabadoTexto": "10h–17h (horário regular)", "domingoTexto": "10h–17h (horário regular)", "confirmado": false, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Grátis pra visita comum. Funcionamento em 26–27/12 não confirmado — confira no site antes de sair. Biblioteca Latino-Americana: sábado 10h–15h, domingo fechada (horário regular).", "reserva": "Não precisa reservar pra visita comum.", "idade": "Mapa de vidro no chão e pavilhões de arte prendem bem os 8 a 11 anos.", "chuva": "Misto: praças abertas e pavilhões cobertos pra se abrigar.", "comoChegar": "Metrô Palmeiras–Barra Funda (Linhas 3-Vermelha/7-Rubi) ou ônibus pra Barra Funda. De carro, rota pelo botão abaixo.", "fonteUrl": "http://www.memorial.org.br/", "fonteNome": "Memorial (oficial)", "mapaQuery": "Memorial da América Latina, Avenida Mário de Andrade 664, Barra Funda, São Paulo", "destaque": "Grátis e espaçoso"}, {"slug": "agua-branca", "nome": "Parque da Água Branca", "resumo": "Parque com animais soltos (pavões, galinhas), playground e prédios antigos na Barra Funda. Passeio calmo, com cara de interior no meio da cidade.", "endereco": "Av. Francisco Matarazzo, 455", "bairro": "Água Branca / Barra Funda", "regiao": "Zona Oeste", "distanciaKm": 8.5, "categoria": "Parque", "imagem": "agua-branca", "sabadoTexto": "6h–20h (horário regular)", "domingoTexto": "6h–20h (horário regular)", "confirmado": false, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Entrada grátis segundo fontes do parque (inclusive feriados, pelo horário regular). Funcionamento em 26–27/12 e a feira de orgânicos do fim de semana não foram confirmados pra data.", "reserva": "Não precisa reservar.", "idade": "Animais soltos e playground agradam as crianças menores e os de 8 a 11 anos.", "chuva": "Ao ar livre. Com chuva, troque pelo Memorial, que tem pavilhões cobertos. (O CCSP não serve neste fim de semana: bibliotecas e Gibiteca fechadas em 26–27/12.)", "comoChegar": "Metrô Palmeiras–Barra Funda + caminhada, ou ônibus pela Av. Francisco Matarazzo. De carro, rota pelo botão abaixo.", "fonteUrl": "https://parqueaguabranca.com.br/", "fonteNome": "Parque da Água Branca", "mapaQuery": "Parque da Água Branca, Avenida Francisco Matarazzo 455, São Paulo", "destaque": "Animais soltos"}, {"slug": "paulista-aberta", "nome": "Paulista Aberta + Japan House + Itaú Cultural", "resumo": "Roteiro de domingo: a avenida fechada pra pedestres e ciclistas, com duas paradas culturais gratuitas e confirmadas abertas — pictogramas do Japão na Japan House e arte com IA no Itaú Cultural.", "endereco": "Av. Paulista (Japan House nº 52 · Itaú Cultural nº 149)", "bairro": "Bela Vista", "regiao": "Paulista", "distanciaKm": 11.3, "categoria": "Roteiro", "imagem": "paulista-aberta", "sabadoTexto": "Avenida com carros · Japan House 10h–19h · Itaú Cultural 11h–20h", "domingoTexto": "Paulista Aberta 9h–16h · Japan House 10h–19h · Itaú Cultural 11h–19h", "confirmado": true, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Tudo grátis, com funcionamento de fim de ano confirmado nos sites oficiais da Japan House e do Itaú Cultural (no domingo, chegue ao Itaú antes das 19h). A Paulista Aberta pode ser suspensa por portaria — confirme na véspera.", "reserva": "Japan House: ordem de chegada, sem reserva pra visita comum. Itaú Cultural: exposições sem retirada de ingresso; eventos podem pedir ingresso grátis antecipado.", "idade": "Pictogramas (símbolos e emojis) prendem bem os 8 a 11 anos. No Itaú, a Ocupação Luiz Gonzaga é livre; Entrecódigos/IA tem classificação de 10 ou 12 anos conforme a página — confira na porta pras crianças menores.", "chuva": "Se chover, Japan House e Itaú Cultural são cobertos e salvam o roteiro.", "comoChegar": "Domingo de ônibus municipal grátis até a Paulista, ou metrô Brigadeiro/Trianon-Masp (Linha 2-Verde). De carro, domingo a avenida fecha — estacione nas ruas do entorno.", "fonteUrl": "https://prefeitura.sp.gov.br/web/se/w/noticias/134936", "fonteNome": "Prefeitura de SP (Ruas Abertas)", "mapaQuery": "Japan House São Paulo, Avenida Paulista 52, São Paulo", "destaque": "Roteiro de domingo"}, {"slug": "ibirapuera", "nome": "Parque Ibirapuera + Natal do Ibira", "resumo": "Passeio de fim de tarde e noite: árvore de Natal gigante visitável por dentro e show no lago, grátis até 3 de janeiro. Domingo de ônibus grátis é o dia certo — planeje a volta à noite.", "endereco": "Av. Pedro Álvares Cabral, 5300 (portões 9 e 10)", "bairro": "Vila Mariana", "regiao": "Zona Sul", "distanciaKm": 12.8, "categoria": "Parque", "imagem": "ibirapuera", "sabadoTexto": "Árvore 19h–23h · Show do Lago 19h30, 20h30 e 21h30", "domingoTexto": "Árvore 19h–23h · Show do Lago 19h30, 20h30 e 21h30", "confirmado": true, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Parque e circuito de Natal grátis até 3/1/2027 (atrações internas e gastronomia pagas à parte). Papai Noel e cortejo só até 25/12 — não prometa pras crianças. Horário exato do parque em 26–27/12 não confirmado; a programação noturna está mantida.", "reserva": "Não precisa reservar pro circuito de Natal.", "idade": "Entrar dentro da árvore e ver o show no lago é o tipo de coisa que criança lembra.", "chuva": "Ao ar livre; a marquise serve de refúgio rápido se apertar a chuva.", "comoChegar": "Ônibus pra Av. Pedro Álvares Cabral (domingo grátis na ida; confira o horário da volta) ou metrô AACD-Servidor + caminhada. De carro, rota pelo botão abaixo.", "fonteUrl": "https://www.parquedoibirapuera.org/arvore-de-natal-do-ibirapuera-abre-neste-sabado-em-sp/", "fonteNome": "Parque Ibirapuera (oficial)", "mapaQuery": "Parque Ibirapuera portão 10, Avenida Pedro Álvares Cabral 5300, São Paulo", "destaque": "Natal à noite"}, {"slug": "mam-ibirapuera", "nome": "MAM — Museu de Arte Moderna (Ibirapuera)", "resumo": "Novidade desta atualização: no domingo a entrada é grátis pra todo mundo, sob a marquise do Ibirapuera. Dá pra ver a exposição de dia, curtir o parque e ficar pro Natal do Ibira à noite.", "endereco": "Av. Pedro Álvares Cabral, s/n — Parque Ibirapuera (marquise)", "bairro": "Vila Mariana", "regiao": "Zona Sul", "distanciaKm": 13.4, "categoria": "Museu", "imagem": "mam", "sabadoTexto": "10h–18h (última entrada 17h30) — pago", "domingoTexto": "10h–18h (última entrada 17h30) — GRÁTIS pra todos", "confirmado": false, "entradaSabCentavos": 4000, "entradaDomCentavos": 0, "entradaNota": "Domingo grátis pra todos. Sábado: inteira R$ 40/meia R$ 20 (a conta usa a inteira; crianças menores de 10 anos grátis segundo divulgações). Fechado 24–25/12 e 30/12–1º/1 segundo fonte local que conferiu com o museu em 17/12; o funcionamento em 26–27/12 não foi confirmado em página oficial — confira antes de sair.", "reserva": "Confira antes se o domingo grátis pede ingresso ou reserva antecipada — não foi confirmado.", "idade": "Arte moderna, Jardim de Esculturas e a marquise pra correr; exposição 39º Panorama até 10/1/2027.", "chuva": "Coberto sob a marquise — combina com o Ibirapuera e salva o passeio se chover.", "comoChegar": "Ônibus pra Av. Pedro Álvares Cabral (domingo grátis) ou metrô AACD-Servidor + caminhada. De carro, rota pelo botão abaixo.", "fonteUrl": "https://mam.org.br/visite/", "fonteNome": "MAM (oficial)", "mapaQuery": "MAM Museu de Arte Moderna de São Paulo, Parque Ibirapuera, Avenida Pedro Álvares Cabral, São Paulo", "destaque": "Novo · domingo grátis"}, {"slug": "villa-lobos", "nome": "Parque Villa-Lobos + patinação grátis", "resumo": "Parque enorme com ciclovia, playgrounds e, no fim de ano, árvore de 55 m e pista de patinação gratuita de sexta a domingo — só precisa pegar o ingresso grátis antes.", "endereco": "Av. Prof. Fonseca Rodrigues, 2001", "bairro": "Alto de Pinheiros", "regiao": "Zona Oeste", "distanciaKm": 13.6, "categoria": "Parque", "imagem": "villa-lobos", "sabadoTexto": "Parque 5h30–19h · Patinação 10h–18h", "domingoTexto": "Parque 5h30–19h · Patinação 10h–18h", "confirmado": true, "entradaSabCentavos": 0, "entradaDomCentavos": 0, "entradaNota": "Parque e patinação grátis até 3/1/2027. Patinação pra maiores de 6 anos (menores só com responsável) — os de 8 a 11 anos podem patinar.", "reserva": "Patinação exige ingresso gratuito antecipado (Sympla); as vagas do fim de semana são liberadas às segundas — pra 26–27/12, a partir de segunda 21/12 (horário exato da liberação e retirada no local não confirmados).", "idade": "Patinação, ciclovia e playgrounds: programa cheio pra 8 a 11 anos.", "chuva": "Ao ar livre. Com chuva, prefira um museu ou centro cultural coberto.", "comoChegar": "Trem Villa-Lobos–Jaguaré (Linha 9-Esmeralda) ou ônibus pro Alto de Pinheiros (domingo ônibus grátis). De carro, rota pelo botão abaixo.", "fonteUrl": "https://www.sympla.com.br/evento/lgc/3623487", "fonteNome": "Sympla — ingresso grátis", "mapaQuery": "Parque Villa-Lobos, Avenida Professor Fonseca Rodrigues 2001, São Paulo", "destaque": "Patinação grátis"}];
const IMAGENS = {"lions-tucuruvi": "https://drive.google.com/thumbnail?id=1cgRLv69ce3BjbY3xnIg9jJZTEjL9EYpU&sz=w800", "sesc-santana": "https://drive.google.com/thumbnail?id=1hXUJjaFKcFZOi_xKPYZizckGVOIkw5tn&sz=w800", "horto-florestal": "https://drive.google.com/thumbnail?id=1dmpDY252EiYTpCcviHzmq0YBNo4vkqY6&sz=w800", "parque-juventude": "https://drive.google.com/thumbnail?id=1uBDbkAzgfpjaqge_ibJf9tW8jMWBFBRn&sz=w800", "pinacoteca": "https://drive.google.com/thumbnail?id=1KoVvi8W6gBj41OssifMftJlvvF-VNT8G&sz=w800", "catavento": "https://drive.google.com/thumbnail?id=1PieUDdp3OOJe5h_7dK59zlYzpFSXvD4U&sz=w800", "memorial": "https://drive.google.com/thumbnail?id=1mUU9x_knvtOX4BLcIbfm4nsLecprykuj&sz=w800", "agua-branca": "https://drive.google.com/thumbnail?id=1dPkyINPHpkqc0DAgddJJcoTKv5ekQ9a8&sz=w800", "paulista-aberta": "https://drive.google.com/thumbnail?id=1SFTqEwUEN2vnMBs72FJkgG0GOrYnXReN&sz=w800", "ibirapuera": "https://drive.google.com/thumbnail?id=1skgOPD2kuCNGiDVaNsfSJREuCvBbXk_G&sz=w800", "mam": "https://drive.google.com/thumbnail?id=1vxEYq4Z2G785y_q60R79wM5H8ROdXwd8&sz=w800", "villa-lobos": "https://drive.google.com/thumbnail?id=1VyCtEC51m7QA7OzU7OlpBAfMDkAQ4z-j&sz=w800"};
const TARIFA_ONIBUS = 530;
const TARIFA_METRO = 540;
const CHAVE_MARCAS = "passeio-barato-marcas-v1";

const estado = {
  dia: "domingo", faixaValor: "ate100", faixaKm: "todos", regiao: "Todas",
  busca: "", pessoas: 6, transporte: "onibus", lanche: 0, soFavoritos: false,
};

function lerMarcas() {
  try {
    const bruto = localStorage.getItem(CHAVE_MARCAS);
    const obj = bruto ? JSON.parse(bruto) : {};
    return obj && typeof obj === "object" ? obj : {};
  } catch (e) { return {}; }
}
let marcas = lerMarcas();
function salvarMarcas() {
  try { localStorage.setItem(CHAVE_MARCAS, JSON.stringify(marcas)); } catch (e) {}
}
function marcaDe(slug, campo) {
  return !!(marcas[slug] && marcas[slug][campo]);
}

function reais(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", {
    style: "currency", currency: "BRL",
    minimumFractionDigits: centavos % 100 === 0 ? 0 : 2,
  });
}
function semAcento(s) {
  return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function conta(o) {
  const entradaPessoa = estado.dia === "sabado" ? o.entradaSabCentavos : o.entradaDomCentavos;
  const entrada = entradaPessoa * estado.pessoas;
  let transp;
  if (estado.transporte === "carro") transp = null;
  else if (estado.transporte === "onibus")
    transp = estado.dia === "domingo" ? 0 : TARIFA_ONIBUS * 2 * estado.pessoas;
  else transp = TARIFA_METRO * 2 * estado.pessoas;
  // Pertinho de casa dá pra ir a pé: não cobra transporte.
  if (transp !== null && o.distanciaKm <= 1.2) transp = 0;
  return { entrada, transporte: transp, lanche: estado.lanche,
           total: entrada + (transp ?? 0) + estado.lanche };
}
function passaValor(o, faixa) {
  const total = conta(o).total;
  if (faixa === "todos") return true;
  if (faixa === "gratis") return total === 0;
  if (faixa === "ate50") return total <= 5000;
  return total <= 10000;
}
function passaKm(o, faixa) {
  if (faixa === "todos") return true;
  if (faixa === "ate5") return o.distanciaKm <= 5;
  if (faixa === "ate10") return o.distanciaKm <= 10;
  return o.distanciaKm <= 15;
}
function passaBuscaRegiao(o) {
  if (estado.regiao !== "Todas" && o.regiao !== estado.regiao) return false;
  if (estado.soFavoritos && !marcaDe(o.slug, "favorito")) return false;
  const q = semAcento(estado.busca.trim());
  if (!q) return true;
  return semAcento(o.nome + " " + o.bairro + " " + o.regiao + " " + o.categoria).includes(q);
}
function contaValor(faixa) {
  return OPCOES.filter((o) => passaValor(o, faixa) && passaKm(o, estado.faixaKm) && passaBuscaRegiao(o)).length;
}
function contaKm(faixa) {
  return OPCOES.filter((o) => passaKm(o, faixa) && passaValor(o, estado.faixaValor) && passaBuscaRegiao(o)).length;
}
function contaRegiao(r) {
  return OPCOES.filter((o) =>
    (r === "Todas" || o.regiao === r) && passaValor(o, estado.faixaValor) &&
    passaKm(o, estado.faixaKm) && (!estado.soFavoritos || marcaDe(o.slug, "favorito"))).length;
}

function chipHTML(ativo, acao, valor, rotulo, aria) {
  return '<button type="button" class="chip" data-acao="' + acao + '" data-valor="' + esc(valor) +
    '" aria-label="' + esc(aria) + '" aria-pressed="' + (ativo ? "true" : "false") + '">' +
    esc(rotulo) + "</button>";
}

let desfazerAtual = null;
function mostrarAviso(texto, desfazer) {
  document.getElementById("toast-texto").textContent = texto;
  desfazerAtual = desfazer;
  document.getElementById("toast").classList.add("aberto");
}
function fecharAviso() {
  document.getElementById("toast").classList.remove("aberto");
  desfazerAtual = null;
}
document.getElementById("toast-ok").addEventListener("click", fecharAviso);
document.getElementById("toast-desfazer").addEventListener("click", () => {
  if (desfazerAtual) desfazerAtual();
  fecharAviso();
});

function alternar(o, campo) {
  const atual = marcaDe(o.slug, campo);
  if (!marcas[o.slug]) marcas[o.slug] = { favorito: false, jaFomos: false };
  marcas[o.slug][campo] = !atual;
  salvarMarcas();
  render();
  mostrarAviso(
    !atual
      ? campo === "favorito" ? o.nome + " entrou nos favoritos." : "Marcado: já foram em " + o.nome + "."
      : campo === "favorito" ? o.nome + " saiu dos favoritos." : "Desmarcado o já fomos de " + o.nome + ".",
    () => {
      marcas[o.slug][campo] = atual;
      salvarMarcas();
      render();
    }
  );
}

function cartaoHTML(o) {
  const c = conta(o);
  const passa = c.total > 10000;
  const favorito = marcaDe(o.slug, "favorito");
  const jaFomos = marcaDe(o.slug, "jaFomos");
  const img = IMAGENS[o.imagem] || "";
  const mapaUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(o.mapaQuery);
  const rotaUrl = "https://www.google.com/maps/dir/?api=1&origin=" +
    encodeURIComponent("Vila Nivi, Tucuruvi, São Paulo") +
    "&destination=" + encodeURIComponent(o.mapaQuery);
  const transpRotulo = estado.transporte === "carro" ? "carro"
    : estado.transporte === "onibus" ? "ônibus" : "metrô/trem";
  return "<article>" +
    '<div class="foto"><img decoding="async" src="' + img + '" alt="Foto de ' + esc(o.nome) + '" loading="lazy">' +
      '<div class="selos">' +
        (o.destaque ? '<span class="selo selo-destaque">' + esc(o.destaque) + "</span>" : "") +
        '<span class="selo ' + (o.confirmado ? "selo-confirmado" : "selo-regular") + '">' +
          (o.confirmado ? "Funcionamento confirmado na data" : "Horário regular — conferir") + "</span>" +
      "</div>" +
      (jaFomos ? '<span class="selo selo-fomos">✓ Já fomos</span>' : "") +
    "</div>" +
    '<div class="corpo">' +
      '<div class="topo"><h3>' + esc(o.nome) + "</h3>" +
        '<div class="total"><p class="dia">Total ' + (estado.dia === "sabado" ? "sábado" : "domingo") + "</p>" +
          '<p class="valor' + (passa ? " passa" : "") + '">' +
            (c.total === 0 ? "Grátis" : esc(reais(c.total))) + "</p>" +
          (c.transporte === null ? '<p class="extra">+ carro (não estimado)</p>' : "") +
          (c.entrada === 0 && (c.transporte ?? 0) > 0 && c.lanche === 0
            ? '<p class="extra">entrada grátis — só o transporte</p>' : "") +
          (passa ? '<p class="extra passa">Passa do teto de R$ 100</p>' : "") +
        "</div></div>" +
      '<p class="local">◎ ' + esc(o.bairro) + " · " + esc(o.regiao) + " · ≈ " +
        esc(o.distanciaKm.toLocaleString("pt-BR")) + " km da Vila Nivi</p>" +
      '<p class="resumo">' + esc(o.resumo) + "</p>" +
      "<dl>" +
        "<div><dt>Sábado</dt><dd>" + esc(o.sabadoTexto) + "</dd></div>" +
        "<div><dt>Domingo</dt><dd>" + esc(o.domingoTexto) + "</dd></div>" +
        "<div><dt>Endereço</dt><dd>" + esc(o.endereco) + "</dd></div>" +
        "<div><dt>Entrada e reserva</dt><dd>" + esc(o.entradaNota) + " " + esc(o.reserva) + "</dd></div>" +
        "<div><dt>Pra idade deles (8 a 11 anos)</dt><dd>" + esc(o.idade) + "</dd></div>" +
        "<div><dt>Se chover</dt><dd>" + esc(o.chuva) + "</dd></div>" +
        "<div><dt>Como chegar</dt><dd>" + esc(o.comoChegar) + "</dd></div>" +
      "</dl>" +
      '<div class="conta"><p>Conta estimada (' + estado.pessoas + ' pessoas)</p><ul>' +
        "<li><span>Entrada</span><strong>" + (c.entrada === 0 ? "Grátis" : esc(reais(c.entrada))) + "</strong></li>" +
        "<li><span>Transporte (" + transpRotulo + ")</span><strong>" +
          (c.transporte === null ? "não estimado" : c.transporte === 0 ? "Grátis" : esc(reais(c.transporte))) +
          "</strong></li>" +
        (c.lanche > 0
          ? "<li><span>Lanche (você escolheu)</span><strong>" + esc(reais(c.lanche)) + "</strong></li>" : "") +
        '<li class="soma"><span>Total</span><strong class="' + (passa ? "passa" : "") + '">' +
          (c.total === 0 ? "Grátis" : esc(reais(c.total))) +
          (c.transporte === null ? " + carro" : "") + "</strong></li>" +
      "</ul></div>" +
      '<div class="acoes">' +
        '<button type="button" class="acao fav" data-marca="favorito" data-slug="' + esc(o.slug) +
          '" aria-pressed="' + favorito + '" aria-label="' +
          esc((favorito ? "Desfavoritar " : "Favoritar ") + o.nome) + '">' +
          (favorito ? "♥ Favorito" : "♡ Favoritar") + "</button>" +
        '<button type="button" class="acao fomos" data-marca="jaFomos" data-slug="' + esc(o.slug) +
          '" aria-pressed="' + jaFomos + '" aria-label="' +
          esc((jaFomos ? "Desmarcar já fomos em " : "Marcar já fomos em ") + o.nome) + '">✓ Já fomos</button>' +
        '<a class="acao" href="' + esc(rotaUrl) + '" target="_blank" rel="noreferrer" aria-label="' +
          esc("Ver rota da Vila Nivi até " + o.nome) + '">➤ Rota</a>' +
        '<a class="acao" href="' + esc(mapaUrl) + '" target="_blank" rel="noreferrer" aria-label="' +
          esc("Abrir " + o.nome + " no mapa") + '">◎ Mapa</a>' +
        '<a class="acao" href="' + esc(o.fonteUrl) + '" target="_blank" rel="noreferrer" aria-label="' +
          esc("Fonte oficial de " + o.nome + ": " + o.fonteNome) + '">↗ ' + esc(o.fonteNome) + "</a>" +
      "</div>" +
    "</div></article>";
}

function render() {
  const dentroDoTeto = OPCOES.filter((o) => conta(o).total <= 10000).length;
  document.getElementById("selo-teto").textContent =
    dentroDoTeto + " de " + OPCOES.length + " opções dentro do teto";

  document.getElementById("chips-dia").innerHTML =
    chipHTML(estado.dia === "sabado", "dia", "sabado", "Sábado", "Ver custos de sábado") +
    chipHTML(estado.dia === "domingo", "dia", "domingo", "Domingo (ônibus grátis)", "Ver custos de domingo");

  document.getElementById("num-pessoas").textContent = estado.pessoas;
  document.getElementById("chips-transporte").innerHTML =
    chipHTML(estado.transporte === "onibus", "transporte", "onibus", "Ônibus", "Calcular com ônibus") +
    chipHTML(estado.transporte === "metro", "transporte", "metro", "Metrô", "Calcular com metrô ou trem") +
    chipHTML(estado.transporte === "carro", "transporte", "carro", "Carro", "Calcular indo de carro");

  document.getElementById("rotulo-lanche").textContent =
    "Lanche (opcional): " + (estado.lanche === 0 ? "desligado" : reais(estado.lanche));

  document.getElementById("conta-nota").textContent =
    "Conta: entrada por pessoa × " + estado.pessoas +
    (estado.transporte === "carro"
      ? " (carro: combustível/estacionamento não estimado)"
      : estado.transporte === "onibus"
        ? estado.dia === "domingo"
          ? " + ônibus grátis no domingo"
          : " + ônibus ida e volta (" + reais(TARIFA_ONIBUS) + " por trecho)"
        : " + metrô/trem ida e volta (" + reais(TARIFA_METRO) + " por trecho)") +
    (estado.lanche > 0 ? " + lanche de " + reais(estado.lanche) + " que você escolheu" : "") +
    ". Pertinho de casa (até ~1 km) conta como a pé.";

  document.getElementById("chips-valor").innerHTML =
    chipHTML(estado.faixaValor === "gratis", "valor", "gratis", "Grátis (" + contaValor("gratis") + ")", "Filtrar só passeios grátis no total") +
    chipHTML(estado.faixaValor === "ate50", "valor", "ate50", "Até R$ 50 (" + contaValor("ate50") + ")", "Filtrar até 50 reais no total") +
    chipHTML(estado.faixaValor === "ate100", "valor", "ate100", "Até R$ 100 (" + contaValor("ate100") + ")", "Filtrar até 100 reais no total") +
    chipHTML(estado.faixaValor === "todos", "valor", "todos", "Todos (" + contaValor("todos") + ")", "Mostrar todos os valores");

  document.getElementById("chips-km").innerHTML =
    chipHTML(estado.faixaKm === "ate5", "km", "ate5", "Até 5 km (" + contaKm("ate5") + ")", "Filtrar até 5 quilômetros") +
    chipHTML(estado.faixaKm === "ate10", "km", "ate10", "Até 10 km (" + contaKm("ate10") + ")", "Filtrar até 10 quilômetros") +
    chipHTML(estado.faixaKm === "ate15", "km", "ate15", "Até 15 km (" + contaKm("ate15") + ")", "Filtrar até 15 quilômetros") +
    chipHTML(estado.faixaKm === "todos", "km", "todos", "São Paulo toda (" + contaKm("todos") + ")", "Mostrar São Paulo toda");

  const regioes = ["Todas", ...new Set(OPCOES.map((o) => o.regiao))];
  document.getElementById("chips-regiao").innerHTML =
    regioes.map((r) =>
      chipHTML(estado.regiao === r, "regiao", r, r + " (" + contaRegiao(r) + ")", "Filtrar região " + r)
    ).join("") +
    chipHTML(estado.soFavoritos, "favoritos", "1", "♥ Favoritos", "Mostrar só favoritos");

  const filtradas = OPCOES.filter((o) =>
    passaValor(o, estado.faixaValor) && passaKm(o, estado.faixaKm) && passaBuscaRegiao(o));
  const lista = document.getElementById("lista");
  if (filtradas.length === 0) {
    lista.innerHTML = '<div class="vazio"><p>Nenhuma opção com esses filtros.</p>' +
      '<p class="dim">Tente aumentar a faixa de valor ou de km — no domingo, com ônibus grátis, quase tudo cabe no teto.</p>' +
      '<button type="button" id="limpar" aria-label="Limpar filtros">Limpar filtros</button></div>';
    document.getElementById("limpar").addEventListener("click", () => {
      estado.faixaValor = "todos"; estado.faixaKm = "todos"; estado.regiao = "Todas";
      estado.busca = ""; estado.soFavoritos = false;
      document.getElementById("busca").value = "";
      render();
    });
  } else {
    lista.innerHTML = filtradas.map(cartaoHTML).join("");
    lista.querySelectorAll("[data-marca]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const o = OPCOES.find((x) => x.slug === btn.dataset.slug);
        if (o) alternar(o, btn.dataset.marca);
      });
    });
  }
}

document.addEventListener("click", (ev) => {
  const btn = ev.target.closest("[data-acao]");
  if (!btn) return;
  const acao = btn.dataset.acao, valor = btn.dataset.valor;
  if (acao === "dia") estado.dia = valor;
  else if (acao === "transporte") estado.transporte = valor;
  else if (acao === "valor") estado.faixaValor = valor;
  else if (acao === "km") estado.faixaKm = valor;
  else if (acao === "regiao") estado.regiao = valor;
  else if (acao === "favoritos") estado.soFavoritos = !estado.soFavoritos;
  else return;
  render();
});
document.getElementById("menos").addEventListener("click", () => {
  estado.pessoas = Math.max(1, estado.pessoas - 1); render();
});
document.getElementById("mais").addEventListener("click", () => {
  estado.pessoas = Math.min(12, estado.pessoas + 1); render();
});
document.getElementById("lanche").addEventListener("input", (ev) => {
  estado.lanche = Number(ev.target.value); render();
});
document.getElementById("busca").addEventListener("input", (ev) => {
  estado.busca = ev.target.value; render();
});

render();
