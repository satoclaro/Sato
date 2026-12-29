/* Caixas The Cover Project - Lote 1: PlayStation 1 (31 achadas + 4 faltantes) + piloto Battletoads NES.
   Frente/lombada/verso recortados do insert completo do The Cover Project, arte inteira sem cortar bordas.
   Assets no Drive: site/assets/caixas-coverproject-lote1. Modulo preguicoso, so carrega nessas paginas. */
(function(){
  var DATA = {"nes/battletoads": {"f": "1BhMwv1fFizK5FqCpPyygYfPsnYuf6ozc", "l": "1wBcexqMBh5xTxQh1od-aHqqaA4HuMvWD", "pilot": 1, "v": "1Dc6XcchikgDN3nAsKkR1bO7cTLBifQlr"}, "ps1/ace-combat-2": {"f": "1ZBgRMra-PF_Ip9aPUjZj4rSOT9NGjlWN", "l": "1ENeQDmZkZzM4wdcKeDR3TAFEjYLwFA5r", "src": "playstation_1/ps1_acecombat2.jpg", "v": "1Qi5utBn2pq2AxxEBMFNqZV0XlPd7Rn_e"}, "ps1/castlevania-symphony-of-the-night": {"f": "1Om66y9_C3mAnVVl3QMdcFTAMlDJpctN9", "l": "1Vadl48FAjuO0a31Y3c-sh9wdH4U1RaQu", "src": "playstation_1/ps1_castlevaniasymphonyofthenight.jpg", "v": "1EvdEbM5Isaw6GhY38tIsuV5792E4tWcG"}, "ps1/dino-crisis": {"f": "1l1UsincQUhDEIvW0HjwCJPSzgpwv-kvF", "l": "1PdqYBbFNhr9Wp9q6KTq3LXUCWKd8LGsw", "src": "playstation_1/ps1_dinocrisis.jpg", "v": "17XILSW4Gwo0fjsSPNJ-yM0-jbvgU1ET5"}, "ps1/dino-crisis-2": {"f": "1uPY781IMLPzXdA80rCeyvgiMD1OJ-aL0", "l": "1f3rUuhMOzYzzNvujvV21viQpuNB5gKXu", "src": "playstation_1/ps1_dinocrisis2.jpg", "v": "1UocnSnGjXwSdqqRLHfJnDrSQIQ8NmbK2"}, "ps1/driver": {"f": "1TI3LddZGrGrzOaKpET3E3bMO9WlYvtpk", "l": "1VfUcHylmximX5PLgoSMk1pyLRozVnvE8", "src": "playstation_1/ps1_driver.jpg", "v": "1_vaH2nSyEp1wKTTaZLUbdndFBRNmqB9m"}, "ps1/driver-2": {"f": "132zt7CmfNt8xtiFBl1M8svuxC9FpuWE2", "l": "1Wdyqihwkmiq3s39n5bSVjCOuH4lyTcSh", "src": "playstation_1/ps1_driver2.jpg", "v": "1bmIK6-Pvtpous34USD9YINiVEZAE0Vjk"}, "ps1/einhander": {"f": "1elKy0gpvzNtqH48wih8fj3JSztxfaW9E", "l": "1Nu9pYcLUQ9j1337I_LW73kP8aT3qD0SP", "src": "playstation_1/ps1_einhander.jpg", "v": "1sSc31av41EFbpOn3htJZPdKceY6rLvni"}, "ps1/final-fantasy-tactics": {"f": "1YWoDIgKZd2KhCX7er-z8IM_Z2m0f791N", "l": "11tLP25HBRDzlVt2NLZ-VI0RKhCfjeKoG", "src": "playstation_1/ps1_finalfantasytactics.jpg", "v": "1dsAzzgy3nwSZS12eOOjFzU60EqQqHGfQ"}, "ps1/final-fantasy-vii": {"f": "1WOkgTxh175ZFpnIJrT4EZMnypu8dIW_U", "l": "1UGblfr7QiSKLjB8K9ATlKl6NSmp3Rg6x", "src": "playstation_1/ps1_finalfantasyvii.jpg", "v": "1t_qJD3XV1J256htIVIPNQTubyXKSh_q-"}, "ps1/gran-turismo": {"f": "1aCHYBJwuO2zaC49T8NPiaSD9iiVk2RE3", "l": "1yOTBb-QEeZk3ziemZ_e27gr1RVIq6sTw", "src": "playstation_1/ps1_granturismo.jpg", "v": "1sV34VOMdhJdL0vYI5i7nTUqv5NC9UECo"}, "ps1/gran-turismo-2": {"f": "1o0nlUkgtH-CS-WyrPkl1oFMgO1cuj3FU", "l": "1jyTSC9g7YRB0D5LnWzcvPupNJy8BFUT0", "src": "playstation_1/ps1_granturismo2.jpg", "v": "1iXWAYsiXibYqAj3xui7Hf3OphpMMCOO8"}, "ps1/mega-man-8": {"f": "1_YGTBfxRnmY5VCfs1i58gswIJ96hls4v", "l": "1Xm4T71nBLC4GXBtCUZoHGbYz4-rAITCd", "src": "playstation_1/ps1_megaman8.jpg", "v": "14fIIAtKLR8-0QTziKiJIm50XrvGEndvh"}, "ps1/mega-man-battle-chase": {"miss": 1}, "ps1/mega-man-legends": {"f": "1CmMEQMNUiNuGUJ4emwNju7Q5VxYm8FUM", "l": "1pSym9ANMi9Q_IKixh4yycDgVakXXhGVH", "src": "playstation_1/ps1_megamanlegends.jpg", "v": "10bO22xinzi7gBbakHLLfE-yBfb3QPnCq"}, "ps1/mega-man-legends-2": {"f": "1Mv-mvGgVPh4Pjeg3tgQ2BiXYQeDFwqob", "l": "1p78qND0FDRO9SDINfvll8PU7gng4pYR8", "src": "playstation_1/ps1_megamanlegends2.jpg", "v": "1uc1_GK_ypOmMIwNXCZlzRrJYBflx49T0"}, "ps1/mega-man-x4": {"f": "1bOcv5KivcbP5wdm8Cqrzd4q1H-90M7wn", "l": "1uUKrNaC6LNX2FQ2x-NG7dVDG6fc7GKm5", "src": "playstation_1/ps1_megamanx4.jpg", "v": "12YKbKta9rTzsyn2yarypCVNw6Ft1EeUw"}, "ps1/mega-man-x5": {"f": "14LHGmoQfqk1SCD_FXzDYFCBDIt6Gl8ct", "l": "1bXJkSFYr687pNPW1zXSZqCtRMzrAwh1q", "src": "playstation_1/ps1_megamanx5.jpg", "v": "1PcMyuEpk2F1_uITDDhXCfNYp5pEjdOhd"}, "ps1/mega-man-x6": {"f": "1yNRal_t5s6Z1kC5-RDhxzvqsr4Zmbqoy", "l": "1R4qnqlBYXRE_FiziptOzXTTSTFgqR8MK", "src": "playstation_1/ps1_megamanx6.jpg", "v": "1etxKuxqYOF8b4tPmhMMTZLqdwHDGUcp4"}, "ps1/metal-gear-solid": {"f": "1UkUamB_uv4migbnO6BgTPYY_rjjdkviR", "l": "1ho1Fv8vosUqv2LAhgZZgULwsn7uvWtKx", "src": "playstation_1/ps1_metalgearsolid.jpg", "v": "1M3O8Emd5H9gJc_3eDb0_5rLVNWTvwOia"}, "ps1/need-for-speed-iii-hot-pursuit": {"miss": 1}, "ps1/parasite-eve": {"f": "1FbtMbHO-1klexhEiUa38EAUh1USFZLKa", "l": "1n3D--OLIBDkVeYY7NhwaykfeVtvZgOvN", "src": "playstation_1/ps1_parasiteeve.jpg", "v": "1MWC7l1Meybcd4b2gEFzlrDC1ap3cFd_X"}, "ps1/parasite-eve-ii": {"f": "12CVRaqKVpE0MTRDvMMHj_xkEo179h35Y", "l": "1do13NcXuSav_hOyqza4MunKoqiSMxOwK", "src": "playstation_1/ps1_parasiteeveii.jpg", "v": "1DjIi0YnoIh0Buj6uSDkZKJd5iKAo4rnd"}, "ps1/resident-evil": {"f": "10_qU2v2sweXZhdQTeTP6XwrZEA6H2SrT", "l": "1vFy3I4P77A0IyL-Cw5-11_1g6BysxVcK", "src": "playstation_1/ps1_residentevil.jpg", "v": "1XgkFB1HBLrF4sDmS9Zd9Ari98lWq99R1"}, "ps1/resident-evil-2": {"f": "10TDIBKINjXiDzbYcvdYr4vZORHCFjABw", "l": "1PmrltBFtcxB_SuE0XKLLYQhPVvzIPDH2", "src": "playstation_1/ps1_residentevil2.jpg", "v": "1nNoQU9A3EUcA5HHp5-X_yNNr1aU2Qmpm"}, "ps1/resident-evil-3-nemesis": {"f": "1iQZqaiXxf64lqI7CHhgdOFSP6-ZkI9eF", "l": "1WL0IU9g1ljx6beJvwuFJ7W-fW69Q5BN-", "src": "playstation_1/ps1_residentevil3nemesis.jpg", "v": "1drdBWeBATfXqJjqnBgGEDRLB64X7q7jQ"}, "ps1/resident-evil-survivor": {"f": "1f1E0Gj2mK9g760NYCOha-9ocaq_wLp2y", "l": "16ldoMIl1Ql4zkso1Y2WOZmihsShMrT4Q", "src": "playstation_1/ps1_residentevilsurvivor.jpg", "v": "1ESAyKZ9knz2q5ynkX0YNfkF56tc1Iud3"}, "ps1/silent-hill": {"f": "18XtX136CywmKUIXHtDTdxH4T0iwZvyDU", "l": "18WXRXeMRqpLeyGzu1A4AHqswG0JH3Vpk", "src": "playstation_1/ps1_silenthill.jpg", "v": "1gM4pco6VKiw7JJhBU8MbA87N5iOiQr4M"}, "ps1/super-adventure-rockman": {"miss": 1}, "ps1/tekken": {"miss": 1}, "ps1/tekken-2": {"f": "1mNqTGv1WJlDcUVg1sRqx_HxRyumZn-kV", "l": "1-xhB6uZFS0Y1V3lfwtt5CUTGvqS7lrts", "src": "playstation_1/ps1_tekken2.jpg", "v": "1Upm1UF5QMPJTDX4KlUEMPTwQmAe-Pvk8"}, "ps1/tekken-3": {"f": "1qk11aPP0IiKF2om34agC0_wrJAYNlQ0w", "l": "1cmdSgG9DmcKF4ljcNnpQ2WNNDNJRDWXt", "src": "playstation_1/ps1_tekken3.jpg", "v": "1kQ4Gu_DzMrSdY1GHHqqb8LnxnMGwIY3C"}, "ps1/tenchu-2-birth-of-the-stealth-assassins": {"f": "1jomL-SzbH0JjJMDeCGjmmFAFQ6lO2ALy", "l": "1LFAD3OmRQGEyAidcyu8ZVLwLUUm0-wEY", "src": "playstation_1/ps1_tenchu2.jpg", "v": "103D21rPUFIyrHpfA-4Q6RIQOu2kqnhi8"}, "ps1/tenchu-stealth-assassins": {"f": "1DTxvnymDLv6gAVteChiiQhv7kuHSj6BX", "l": "1yxSukMqRS_OP6xp6eE694FbmcZ4trHsy", "src": "playstation_1/ps1_tenchu.jpg", "v": "1kQIJUUNMmgOh9XHL0GDpCuHG8sBoHjiW"}, "ps1/the-misadventures-of-tron-bonne": {"f": "1pIOM0H-uHXd4J2fACIGsBJcrpJFk8Snp", "l": "19TyGN0RepQWDp0aeHjUw1yywjhtoMG17", "src": "playstation_1/ps1_themisadventuresoftronbonne.jpg", "v": "15OiNqyD_1N-arB_4x_DccN1v9NImbLxL"}, "ps1/time-crisis": {"f": "1kEU46Pg-GmONUYqFfKArFAbcdWdvB3Tj", "l": "14KaHnkDrEVlbekQq7c_JMAAEIVyhykhl", "src": "playstation_1/ps1_timecrisis.jpg", "v": "1EJbCXqIktVfj4pw3JDb6ZbqvIYMIPfC5"}};
  var css = [
    ".cx{width:min(1100px,calc(100% - 28px));margin:26px auto;background:linear-gradient(160deg,rgba(88,28,135,.55),rgba(23,13,51,.92));border:1px solid rgba(168,85,247,.65);border-radius:20px;padding:20px;color:#fff;box-sizing:border-box}",
    ".cx .sec-tag{display:inline-block;background:#ffd34d;color:#1d1430;font-weight:900;border-radius:999px;padding:4px 14px;font-size:.82rem;letter-spacing:.04em;text-transform:uppercase}",
    ".cx h2{margin:10px 0 4px;font-size:1.55rem;color:#ffd34d}",
    ".cx-sub{margin:0 0 14px;color:#e9d5ff;line-height:1.5}",
    ".cx-sub a{color:#ffd34d;font-weight:700}",
    ".cx-flex{display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start}",
    ".cx-stage{flex:0 0 240px;text-align:center}",
    ".cx-scene{width:220px;height:290px;margin:6px auto;perspective:900px}",
    ".cx-box{position:relative;width:170px;height:240px;margin:22px auto;transform-style:preserve-3d;animation:cxspin 16s linear infinite}",
    "@keyframes cxspin{from{transform:rotateY(-22deg)}to{transform:rotateY(338deg)}}",
    ".cx-box.paused{animation-play-state:paused}",
    ".cx-scene:hover .cx-box{animation-play-state:paused}",
    "@media(prefers-reduced-motion:reduce){.cx-box{animation:none;transform:rotateY(-22deg)}}",
    ".cx-face{position:absolute;top:0;left:0;width:170px;height:240px;overflow:hidden;border-radius:4px;background:#170d33;box-shadow:0 14px 34px rgba(0,0,0,.5)}",
    ".cx-face img{width:100%;height:100%;object-fit:contain;display:block}",
    ".cx-front{transform:translateZ(15px)}",
    ".cx-back{transform:rotateY(180deg) translateZ(15px)}",
    ".cx-spine{width:30px;left:70px;transform:rotateY(-90deg) translateZ(85px)}",
    ".cx-spine img{object-fit:cover}",
    ".cx-toggle{background:#ffd34d;color:#1d1430;border:0;border-radius:999px;padding:9px 18px;font-weight:800;cursor:pointer;font-size:.9rem}",
    ".cx-toggle:active{transform:scale(.97)}",
    ".cx-grid{flex:1 1 320px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px}",
    ".cx-item{margin:0;text-align:center}",
    ".cx-item button{width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(168,85,247,.6);border-radius:14px;padding:8px;cursor:pointer}",
    ".cx-item button:active{transform:scale(.98)}",
    ".cx-item img{width:100%;height:230px;object-fit:contain;display:block}",
    ".cx-item figcaption{margin-top:6px;font-weight:800;color:#ffd34d;font-size:.9rem}",
    ".cx-miss{background:rgba(255,255,255,.06);border:1px dashed rgba(255,211,77,.7);border-radius:14px;padding:16px;line-height:1.55}",
    "@media(max-width:560px){.cx{width:calc(100% - 20px);padding:16px}.cx-stage{flex:1 1 100%}.cx-grid{grid-template-columns:repeat(3,1fr);gap:8px}.cx-item img{height:150px}}"
  ].join("");
  var style=document.createElement("style"); style.textContent=css; document.head.appendChild(style);
  function url(id,sz){ return "https://drive.google.com/thumbnail?id="+id+"&sz=w"+(sz||800); }
  function esc(s){ return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"); }
  window.CaixasLote1 = { mount: function(page, game){
    var key = game.plat + "/" + game.id;
    var d = DATA[key];
    if(!d || page.querySelector("[data-caixa-lote1]")) return;
    var sec = document.createElement("section");
    sec.className = "cx"; sec.setAttribute("data-caixa-lote1","1");
    if(d.miss){
      sec.innerHTML = '<span class="sec-tag">Caixa do jogo</span><h2>Caixa de ' + esc(game.t) + '</h2>' +
        '<div class="cx-miss"><strong>Caixa não encontrada no The Cover Project para PlayStation 1</strong> no levantamento de 28/12/2026 (31 de 35 jogos da categoria achados). Sem arte genérica e sem caixa de outra plataforma: quando aparecer uma caixa certa, ela entra aqui com frente, lombada e verso. <a href="https://www.thecoverproject.net/index.php" target="_blank" rel="noopener" style="color:#ffd34d;font-weight:700">Fonte: The Cover Project</a></div>';
    } else {
      var plat = d.pilot ? "Nintendo (NES)" : "PlayStation 1";
      var fonte = d.pilot
        ? "Arte da caixa americana enviada pelo Fernando, recortada em frente, lombada e verso sem cortar as bordas. Piloto da frente de caixas."
        : "Insert completo do The Cover Project (caixa tipo DVD, versão americana/NTSC), recortado em frente, lombada e verso sem cortar as bordas. Toque em cada parte para ampliar.";
      var parts = [["Frente",d.f],["Lombada",d.l],["Verso",d.v]];
      var grid = parts.map(function(p){
        var cap = p[0] + " da caixa de " + game.t + " (" + plat + ")";
        return '<figure class="cx-item"><button class="zoomable" type="button" data-cap="' + esc(cap) + '" aria-label="Ampliar: ' + esc(cap) + '"><img src="' + url(p[1],900) + '" alt="' + esc(cap) + '" loading="lazy" decoding="async" /></button><figcaption>' + p[0] + '</figcaption></figure>';
      }).join("");
      sec.innerHTML = '<span class="sec-tag">Caixa do jogo</span><h2>Caixa de ' + esc(game.t) + ' (' + plat + ')</h2>' +
        '<p class="cx-sub">' + fonte + ' <a href="https://www.thecoverproject.net/index.php" target="_blank" rel="noopener">Fonte: The Cover Project</a></p>' +
        '<div class="cx-flex"><div class="cx-stage"><div class="cx-scene" aria-hidden="true"><div class="cx-box">' +
        '<div class="cx-face cx-front"><img src="' + url(d.f,600) + '" alt="" loading="lazy" decoding="async" /></div>' +
        '<div class="cx-face cx-spine"><img src="' + url(d.l,300) + '" alt="" loading="lazy" decoding="async" /></div>' +
        '<div class="cx-face cx-back"><img src="' + url(d.v,600) + '" alt="" loading="lazy" decoding="async" /></div>' +
        '</div></div><button class="cx-toggle" type="button">Pausar giro</button></div>' +
        '<div class="cx-grid">' + grid + '</div></div>';
      var box = sec.querySelector(".cx-box"), btn = sec.querySelector(".cx-toggle");
      btn.addEventListener("click", function(){
        var paused = box.classList.toggle("paused");
        btn.textContent = paused ? "Girar caixa" : "Pausar giro";
      });
    }
    var gal = page.querySelector('[data-gen="galeria"]');
    if(gal && gal.parentNode){ gal.parentNode.insertBefore(sec, gal); }
    else { page.appendChild(sec); }
  }};
})();
