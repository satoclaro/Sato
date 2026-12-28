/* Trilhas sonoras da Seção Games — correção v9.2 (23/12/2026), contagem atualizada no Lote 1 SF
   206 de 281 jogos com trilha conferida; 75 sem fonte confiável (os 7 novos do Lote 1 Street Fighter mostram o aviso honesto).
   Causa do defeito: o link uc?export=download do Drive não entrega streaming
   confiável para <audio> no celular. Agora o MP3 vem pelo Worker sato-trilhas
   (Cloudflare do Fernando), que entrega audio/mpeg com Range; reserva direta
   no drive.usercontent e por último o uc?export=open.
   Leve: nenhum áudio carrega na abertura; só o do jogo aberto, após o toque. */
(function(){
  "use strict";
  var TRILHAS = {"nes/battletoads":{"t":"Track 1","u":"19B1LgkU5JJFpQuRmSo64d3YywcPfHR6H"},"nes/ninja-gaiden":{"t":"Ninja Gaiden - 26. Irene Overture of Dawn (Prelude)","u":"19OjOOjjcPdHQC1Qw5rIs8Ed7M0l7YcjG"},"nes/super-mario-bros":{"t":"Running About","u":"1FVsd9HaHXtS5NeTLj6VapetjNZde4iwk"},"nes/super-mario-bros-3":{"t":"Track 1","u":"1m3OrJWd4EaxTFIqSxrjuTCz8a2rv27jk"},"nes/mega-man":{"t":"Cut Man","u":"1NPf56YE7IJAEXi3RvVPfr4nk8kJyoW9e"},"nes/the-simpsons-bart-vs-the-space-mutants":{"t":"Track 1","u":"1sPZOne-RBAJNc6l4d2AooM6OgZUpM4wL"},"nes/ghosts-n-goblins":{"t":"Stage 1","u":"1E9iPL2lKwxlPWNxoSiuJKlXm8qZn4I6D"},"nes/castlevania":{"t":"Vampire Killer (Courtyard)","u":"1jqdk796qSzkTJzq6goVstjKBLVjAoYIY"},"nes/mighty-final-fight":{"t":"Mad Gear Gang's Assault (Prologue)","u":"11d9UJYWD7NMRiil5aVTetxVrOZujLnzt"},"nes/double-dragon":{"t":"Mission 1 [Billy & Jimmy Lee's theme]","u":"1MjXXt63NMt91-EArxI_QoBu-tlI1frFs"},"nes/double-dragon-ii-the-revenge":{"t":"Title Screen","u":"13eyEuNVmwOJDQ2ZWzA9LdcyO4RklKMYO"},"nes/double-dragon-iii-the-sacred-stones":{"t":"Double Dragon 3 - Theme","u":"1b_an5jhPNA4KW8Ag-5GjGHnqb8DAtq22"},"nes/ducktales":{"t":"Opening","u":"1dpQp-EXIPVyuHCSWLtR6BI9RV1NWgAQm"},"nes/predator":{"t":"Track 1","u":"1DRgzNTtdulQ_eRG3Cq3eDaSs_tumtBD0"},"nes/mega-man-2":{"t":"Title Screen","u":"1a2M_yXmrgd1uuWKwBplwmj477e3G_oCH"},"nes/mega-man-3":{"t":"Intro","u":"1ZjSt-loRub0que40gUiGL4YTvRq1WXKf"},"nes/mega-man-4":{"t":"Title Screen","u":"1rHBJtLDvyxUxQ2pKQCw72ysw3kYA2dnZ"},"nes/mega-man-5":{"t":"Main Theme","u":"1e-SM1PdRTIMVq9co0GXoSoX6xLVI1YEp"},"nes/mega-man-6":{"t":"Opening","u":"1yUamtCKU-anN_e-Ylnra1tu_uIxekc5h"},"snes/super-ghouls-n-ghosts":{"t":"Haunted Graveyard","u":"1dLfBxYqhpFVTbkd-mc7ArfZeZumy7bIz"},"snes/chrono-trigger":{"t":"Frog's Theme","u":"1AKBY0uy2sHuntxxLdgfbvtDX-4M8BtCY"},"snes/super-mario-world":{"t":"a Overworld","u":"1HyyfpbbpLulfpvH9YYUJ2kxmWMcbjMTz"},"snes/the-legend-of-zelda-a-link-to-the-past":{"t":"Hyrule Field Main Theme","u":"1XSkzmVrt1JaJOItVJE8sAK_BJGHJt-IE"},"snes/mega-man-x":{"t":"Intro Stage","u":"1xG3IereH2uiU2aYBlXTPPFChjBnaOuoe"},"snes/super-mario-kart":{"t":"Main Theme","u":"1owBx1AkOXzcoaTA6cCXDjXy_4sWj4XFI"},"snes/super-metroid":{"t":"Opening ~ Destruction of the Space Colony","u":"1_Lt64FzClDknJqp0A3oV-FQWtQQsDqlQ"},"snes/donkey-kong-country":{"t":"Theme","u":"1Wtmx26ydB2JVntPhWrZEysdHrIP03hcG"},"snes/flashback":{"t":"Opening","u":"1uvsLX_WDrykzuX0bNuzcFnx8E7NfYCcD"},"snes/battletoads-in-battlemaniacs":{"t":"Main Theme","u":"1gRN4zzaKpAck2AnQf5dl-X1TkvZB_eps"},"snes/desert-strike-return-to-the-gulf":{"t":"Return to the Gulf","u":"16p30TJtKstlXUV0FHQZlCqli_Ny4qjqK"},"snes/urban-strike":{"t":"Urban Strike","u":"1f_QU3tmO1Qi2w73aIE6_DHDAyQQjzt8f"},"snes/krustys-fun-house":{"t":"Main Theme","u":"13AwkIe_6X-50Jwq2gBhT48y1rPQc8AQ9"},"snes/teenage-mutant-ninja-turtles-iv-turtles-in-time":{"t":"Big Apple, 3 A.M.","u":"1JDKTQIDv0DUIRk4kMiQ-agARhGeoNX3Z"},"snes/zombies-ate-my-neighbors":{"t":"Weird Kids on the Block","u":"12KeQiNDOOQtVIZu8aBe8cPhGgAjKN36c"},"snes/rock-n-roll-racing":{"t":"Bad to the Bone","u":"1i4lhtLZ9MQ5dImK53bEQ5fjqkFGsC6qo"},"snes/super-formation-soccer-ii":{"t":"Menu","u":"17JXbmA3fr2kUHVzkJmVoRXFt2eO80YXh"},"snes/super-formation-soccer-94":{"t":"Menu","u":"1dvumkaE71bDUlXeihKhE6HlZs80DaQ8U"},"snes/international-superstar-soccer-deluxe":{"t":"Main Menu","u":"1n89sj7d0JbqkP7BLA-CfCDSlLsPk5Say"},"snes/mega-man-7":{"t":"Opening (part 1)","u":"1yoFO-L9aO_QBntAsUmwaOqNTjvNYQ6DP"},"snes/mega-man-bass":{"t":"Museum","u":"1qwv87SPJZitUsfoALtv1HsbvHBBxGQ1R"},"snes/mega-man-x2":{"t":"The Mavericks' Last Stand","u":"1gLoHJoVHkkyu0GkNEbhSV9IS8SrWH45W"},"snes/mega-man-x3":{"t":"Opening","u":"1IRgubQvs1pNnEJ5mRpk344Wab4-n2emV"},"megadrive/sonic-the-hedgehog":{"t":"Green Hill Zone","u":"1jKa-YjNsQ3NWpHXoyu7ENBEzgdZcmhAl"},"megadrive/comix-zone":{"t":"Episode 1, Page 1-1","u":"1AdpHvGYbVnolLUd2NV3ofltehtQDUzYj"},"megadrive/streets-of-rage-2":{"t":"Go Straight","u":"1_2MkbOuXjO7G04kuo6Gb0NkEs9DPiDhK"},"megadrive/the-revenge-of-shinobi":{"t":"The Shinobi","u":"1KKIJHCP2hvmWslEAVPyKfuFqsMZ1aZkS"},"megadrive/road-rash":{"t":"Main Theme","u":"11em-iEd-ytvlTVegbkZYayeDh0APYqbE"},"megadrive/sonic-the-hedgehog-2":{"t":"Emerald Hill Zone","u":"1G6UN-up4-ylFma06vbmsp-wWrpDDaDHK"},"megadrive/sonic-the-hedgehog-3":{"t":"Angel Island Zone Act 1","u":"1_R5-uUSc0exy2lqu_KBboVV2i9t69nDe"},"megadrive/castlevania-bloodlines":{"t":"Reincarnated Soul, Part 2 (Stage 1) - Michiru Yamane","u":"1JBmc20Ek22DlTlayZbl19ZN4KqJsrBXx"},"megadrive/shinobi-iii-return-of-the-ninja-master":{"t":"He Runs","u":"1edSgOcdC2wxLaSv-Y6CZikxOMerDihnT"},"megadrive/contra-hard-corps":{"t":"Charshoe X","u":"1ZpnaGFcEFUVATKL1efiLv83zSbHrJfaU"},"megadrive/gunstar-heroes":{"t":"Intro","u":"1dZ2i7W0KKg0mn5TeaBV4d5NpDoviFIua"},"megadrive/phantasy-star-iv":{"t":"Motavia Town","u":"1Qk8QrsxSsbKg0rgkj9pm1Ke0WPd-ysUG"},"megadrive/beyond-oasis":{"t":"Introduction","u":"1Pgm37oknTHe348OgDa9t5-PXXnwMOhCT"},"megadrive/castle-of-illusion-starring-mickey-mouse":{"t":"Stage 1 - 1","u":"1fmsV8o5UGKJrnOwepb421GgKdWvAR0QH"},"megadrive/streets-of-rage":{"t":"The Street of Rage","u":"1bh5GTqLlrcU7_ecTfzuJpQgQhL6Si4kI"},"megadrive/streets-of-rage-3":{"t":"Fuze","u":"1lG4qyMIYhCHi78mLyaUwcX2fGKqteue5"},"megadrive/splatterhouse-2":{"t":"Opening Theme","u":"1YJDBfiSIB86Ux7CPDJq7QgFNKOp7inbA"},"megadrive/quackshot":{"t":"Duckburg","u":"1m824S992B7p8pBIC8d0YIm2lhO072Zjd"},"megadrive/fifa-road-to-world-cup-98":{"t":"Menu Song (Mega Drive/Genesis)","u":"18tH6F-o0rJvshU0t-_77AZgwab0hWLn_"},"megadrive/alien-storm":{"t":"Break Out","u":"1XbLDLzCEzmI3Q0aGwQhQvMF5UEZYqUqG"},"megadrive/earthworm-jim":{"t":"New Junk City","u":"1SSt8CFOk2w_bYYBYbmlO-KAXKUV-2nPw"},"megadrive/earthworm-jim-2":{"t":"Anything But Tangerines","u":"1pi8f5-2AvlZJqnGuYCUITKI-wSFrKnGs"},"megadrive/teenage-mutant-ninja-turtles-the-hyperstone-heist":{"t":"Turtle Swing","u":"1pxZtVibsTulZlM0M-w-n1ApO4Ojt2hV8"},"megadrive/road-rash-ii":{"t":"Main Theme","u":"1TwXMOL0ck1zOHR5tpwbGnctbU5fmb5gy"},"megadrive/road-rash-iii":{"t":"Title Screen","u":"1Wk2Ga1wTYqmXTGzAnlQx6CZVcCXdJQtA"},"megadrive/golden-axe-ii":{"t":"Title Theme","u":"1hCK3S28GA_L382d1D4efdY19aO17M8Cz"},"megadrive/golden-axe-iii":{"t":"The Vast Field (Stage 1)","u":"196c2LretPhE7wMu7N3c9xuEut2dy4UbD"},"pc/starcraft":{"t":"(edited remastered OST) StarCraft 1 -- Terran 1 (128kbit AAC)","u":"1QQ5ZksNkjLQYpxs-INcr8twqSARCYOhc"},"pc/age-of-empires":{"t":"Age of Empires Theme (single mix)","u":"1UlYn4yLGc-wNLBydKU85pgs9v_wvmdrZ"},"pc/ufo-enemy-unknown":{"t":"X-COM UFOD 01. Geoscape 1","u":"1Rx3jjCM0dlJa-RFvexSuLgKtFTi56CO8"},"pc/alone-in-the-dark":{"t":"Intro (Adlib)","u":"1cYdZJ68l9dfr9F8kZ9aQpD_O8Wk9VIyk"},"pc/day-of-the-tentacle":{"t":"Introduction & Opening Themes","u":"1jVszGVdf6BxJZY8nxnM0s0HIIeVlJ8Kq"},"pc/full-throttle":{"t":"Full Throttle Opening","u":"1ErJdAObIMgcZ3I_REMgPm8A5-s00EHx5"},"pc/plants-vs-zombies":{"t":"Crazy Dave (Intro Theme)","u":"1OrlKjTX5lfRoxYjMBkdrrLRTAVOekjgi"},"pc/alien-shooter":{"t":"Alien Shooter Soundtrack - Menu Theme","u":"1vPJiiISCQKEvjjiHL-Fnlen5rvtGVzXC"},"pc/the-sims":{"t":"build1","u":"1wXvUACWVTSHG8W2ic-nM72fNC8TMordG"},"arcade/double-dragon":{"t":"City Slum","u":"1KRiHpYxWaehWC9KTaAIBDPae6ITJ9W_P"},"arcade/golden-axe":{"t":"02. Wilderness","u":"1BukhMro7dB5NiVqIz8eYGS0m5RwWrXVU"},"arcade/cadillacs-and-dinosaurs":{"t":"Cadillacs -The Four Heroes- (Stage 1-1, Ending 2)","u":"1gD-albkOT5tP0dC-nQSc3B_HQNafdUQ-"},"arcade/teenage-mutant-ninja-turtles":{"t":"Fire! (Scene 1, Stage 1)","u":"1mCwu3Lf4muI6huh8QsroObd8P9PcAoGn"},"arcade/ghosts-n-goblins":{"t":"Ground music (Stage 1, 2)","u":"1cJXxKee4rtS7ozNZYrtRtuwD0IUCnNIU"},"arcade/xevious":{"t":"Xevious (Xevious)","u":"1t9r4d9s0EwGFH4yIRfHLQvuEguiVI-vI"},"arcade/captain-america-and-the-avengers":{"t":"Title Screen","u":"1i1UbB-J3rpbOFzRtIFNznJZeMjQyi16J"},"arcade/street-fighter-ii":{"t":"Theme of World Warrior (Title Demo)","u":"1R-_feCaw9qaXv_Q7bYy4EVY6j2wGU4Ok"},"arcade/double-dragon-ii-the-revenge":{"t":"Mission 1","u":"1bnbklJ-OwvFkdzMa0AobD1It2cbEB9d5"},"arcade/x-men":{"t":"04 - Here Comes The Hero (1 Stage BGM)","u":"1ADCJKqC6EOdy6XDwbDUQvl8PzW6oF3PG"},"arcade/final-fight":{"t":"Final Fight (Arcade) - Opening Theme","u":"1ryOri4qoWKHeLLeZFphLDJcuhVihyZAs"},"arcade/metal-slug":{"t":"07. Assault Theme","u":"1h1NSArUnMNm2JFNYK_8dzf7uys2r6SaY"},"arcade/fatal-fury":{"t":"Fatal Fury King of Fighters - 13. Downtown Hooligan (Duck King Stage)","u":"1hMsHVnrNDqXTn-DCZrAaoUQVdsd-29BP"},"arcade/the-simpsons":{"t":"Downtown Springfield","u":"1Zoo1GmpPEAL6HxgDmaQ3Mls2tkbOoiFK"},"arcade/tekken":{"t":"Tekken - 03. Marine Stadium, Japan","u":"1d_MNcx0O0CQeYLHZg3-LZQI_t5AihB7K"},"arcade/battletoads-arcade":{"t":"arcade-battletoads","u":"1b-bWpUVrI0uMcmBpndZJW8_s4dQRpoTu"},"arcade/captain-commando":{"t":"Stage 5 (Sea Port) - Captain Commando (CP System) - Soundtrack - Arcade","u":"1Gqp_YnMFkkqnhD5s0fjnIdZzFwPXI3oa"},"arcade/vendetta":{"t":"The Bridge and The Warehouse (1st.BGM)","u":"12n3ARmQcyzXYPDTeMkkOoY8j63CcSnWS"},"arcade/the-combatribes":{"t":"The Motorcycle Nuclear Warheads","u":"1thii8GxQ97V3RjDxfkviKMgxEPZKKvE-"},"arcade/teenage-mutant-ninja-turtles-turtles-in-time":{"t":"Turtle Swing (Scene 1)","u":"15toYktuycFnwvUZ71zDjun2jgixXbSNk"},"arcade/golden-axe-the-revenge-of-death-adder":{"t":"Main Theme 1","u":"1FIMXWILtt8Ue2t95quGkMO93jgQ60hvp"},"arcade/daytona-usa":{"t":"Let's Go Away (Adv)","u":"1gXP0AOPiPX1asHgjuFf6AS6S3HKuYTi-"},"arcade/daytona-usa-2-battle-on-the-edge":{"t":"Battle on the Edge","u":"1MYq4iH98i4YR0J-eXzSJ5ZseBNnwoJ4O"},"arcade/terminator-2-judgment-day":{"t":"Mission Human Hideout","u":"1g8iAkYrII2oDe5Zql8wrn3VPJ_1EcR8L"},"arcade/street-fighter":{"t":"Retsu Stage","u":"1oW2hDLr-CKpl0wg9xX_5U871AXLGopp9"},"arcade/street-fighter-ii-champion-edition":{"t":"Ryu Stage (CPS-1)","u":"1Td7-DaIX8IKEHd7vX9OgPT1qOKGR8kzk"},"arcade/street-fighter-ii-turbo-hyper-fighting":{"t":"Ken Stage (CPS-1)","u":"1GohX2pg5OAWezcjwfuSpI-bt-K9e4-gK"},"arcade/super-street-fighter-ii":{"t":"Ryu Stage (CPS-2)","u":"1aiOb6S7_x02-EcVsz5gcbbsVY7CKqxWs"},"arcade/super-street-fighter-ii-turbo":{"t":"Akuma Stage (CPS-2)","u":"1A8aqgomqe0fPcBTTE2oG0CkoDX9eR7yE"},"arcade/street-fighter-alpha":{"t":"Ryu Stage","u":"1TGkkUP2jNBYk_J6t0ZsncvHb90jXPxsK"},"arcade/street-fighter-alpha-2":{"t":"Ryu Stage","u":"1Q70zdrXIgI6bYFQa1M8eHh30-ikFgG5l"},"arcade/street-fighter-alpha-3":{"t":"Gimmick (Rolento's Theme)","u":"11Jrb4LIAfiIFn6G0O4YtEq8JHa7HhFxX"},"arcade/street-fighter-iii-new-generation":{"t":"Jazzy-NYC (underground edit)  Stage New York 1","u":"1NK1s-gWUASCV9IA8Pw5-3h3fKq1Bv5Qm"},"arcade/street-fighter-iii-2nd-impact":{"t":"Bottoms Up (Hugo Stage)","u":"1ptyPCtVukpZ6lhNiuJT4nto-2e7pGEJd"},"arcade/street-fighter-iii-3rd-strike":{"t":"Jazz NYC '99 (Alex & Ken Stage)","u":"19d8_dCUq9rAREFUtUIaHsvarpA-RlmQq"},"arcade/mortal-kombat-ii":{"t":"The Dead Pool","u":"1HiVcUc9grP8kk2U1qSwyHjGIDJxHtZdZ"},"ps1/resident-evil-2":{"t":"Raccoon City","u":"1BVKMUqxTU8LOa2XWH71KXSW7DCfb9G9U"},"ps1/resident-evil-3-nemesis":{"t":"The City of Ruin","u":"1gSODpsrii_1VHzHGCE0_-6WpKs4H1ZRP"},"ps1/driver":{"t":"Driver","u":"19XV_2G_DR9KTslDcMaNOTMpudzccT8La"},"ps1/metal-gear-solid":{"t":"Metal Gear Solid Main Theme","u":"13YP3ueequZZvlL7RL_weKTDmEjkAFgqy"},"ps1/silent-hill":{"t":"Silent Hill","u":"1h6YdmMwD0lGQA4MEaU8wNoSTNvNXC3dt"},"ps1/final-fantasy-tactics":{"t":"106 Prologue Movie","u":"1nM49GF3WX6nZxMY-k_ibZOkgOVhrqt6I"},"ps1/castlevania-symphony-of-the-night":{"t":"SLUS-00067_02 - Michiru Yamane - Prologue [1]","u":"1qYN-NMkrKPQfLPVK0j_GttP7OSVHN1zY"},"ps1/final-fantasy-vii":{"t":"106 Barret's Theme","u":"1cVwRDPumaLNALu76evbIsonujQaTh_Ga"},"ps1/tekken":{"t":"SLUS-00006_OPENING","u":"1TSRy_GbTZSWM1CzLItwFGhmhqEmkijY6"},"ps1/tekken-2":{"t":"SLUS-00213_Tekken2","u":"1nccjMdDQHkQJwW8XLgvBU-jwZg4Rfuky"},"ps1/tekken-3":{"t":"SLUS-00402_201 - Keiichi Okabe - Opening Movie","u":"1SzIz9Pgl-xqjDBktCWozjlPp2iUx0Mkv"},"ps1/gran-turismo":{"t":"arcade","u":"1MXhANybB-73wS-Zu51syTQShqswHD45I"},"ps1/gran-turismo-2":{"t":"SCUS-94455_MUSIC_038ae85c","u":"1ibkI4lNIvgDJnC9i7h5sK-hXk6xJz4KN"},"ps1/einhander":{"t":"SCUS-94243_01 - Assault (Movie - Opening)","u":"1jlt-z1xV5O7MwsGdPz5ULGk9QPh7ZvW9"},"ps1/need-for-speed-iii-hot-pursuit":{"t":"SLUS-00620_TITLEAV","u":"1kBWhpmVfXd5x87Ah5Vf9FMGWJqPUalrb"},"ps1/tenchu-stealth-assassins":{"t":"SLUS-00706_01 - Add'ua (Opening Theme)","u":"1gpbutxUCEqxRBU-6vnXg7C95-0PJs9u6"},"ps1/tenchu-2-birth-of-the-stealth-assassins":{"t":"SLUS-00939_01","u":"1M7-g3nBoBqtGms196EgS5dR-chMXYCXi"},"ps1/dino-crisis-2":{"t":"Search for Survivors","u":"1PekuoZVYOmlIHcdt2YZyaBqa3nB8yMX9"},"ps1/ace-combat-2":{"t":"SLUS-00404_02 Lightning Speed","u":"1GiUcET7ct4UB3duKrX4FxUforl1ai73s"},"ps1/parasite-eve":{"t":"110 Main Theme (Piano Solo Version)","u":"1O-IucFT36fqufWj2QQxSeECwXNpQXTqr"},"ps1/parasite-eve-ii":{"t":"Parasite Eve II OST - Forbidden Power (Theme for Aya)   Title Theme","u":"1F3O70eZ9yHGPGJK0rxsx-hQz0UkB7wBq"},"ps1/time-crisis":{"t":"SLUS-00405_02","u":"1qaz1VysPD0X6CRk0Fb6yoEQ5rWzG-J2L"},"ps1/mega-man-x5":{"t":"SLUS-01334_BGM_0000003c","u":"1JV2hVXMC_La-RTX8dbrzgfpx3NoGC7xX"},"ps1/mega-man-x6":{"t":"503 Stage Select [ROCK_X6_0004]","u":"1e1T12tVgEBYVoy7byeUB4M0m7yLi-7n4"},"ps1/mega-man-8":{"t":"22 Wily stage 1","u":"1NDcnZyKGhQEzYliA82os2SdiCRopReao"},"ps1/mega-man-x4":{"t":"SLUS-00561_31 Final Weapon Stage 1","u":"1czTd5QChkjWADUMxmtSkRkKbiJv2y8-r"},"ps1/resident-evil-survivor":{"t":"Prologue","u":"1LUVg6-e12-XpFGuLiEoRgt4xa02tvajh"},"ps2/grand-theft-auto-iii":{"t":"GAME","u":"1othYbBeqtglyhhv7jnGRNotyKP2calI-"},"ps2/grand-theft-auto-vice-city":{"t":"THEME","u":"1jeyUTTzE83RuzBUYwRuHJrpp3__uE4yJ"},"ps2/grand-theft-auto-san-andreas":{"t":"San Andreas Theme Song","u":"1wZduYT_D96UFY58pItW9P13cC6QFjZXr"},"ps2/resident-evil-4":{"t":"st001a","u":"1IsIFEYpXJAas-eUQFyKNBpEbr-9Tym6K"},"ps2/metal-gear-solid-2-sons-of-liberty":{"t":"Metal Gear Solid Main Theme","u":"16tAiXkXQFmkcguJfhWyMzsRlKhKdWB0w"},"ps2/metal-gear-solid-3-snake-eater":{"t":"BGM_00002_0011","u":"1L-N3ZjU0j4msNTAViLJCD3ti09CKVBkH"},"ps2/gran-turismo-3-a-spec":{"t":"Race_a02 - 8 Stops 7 - Staisfied","u":"1Hj-atj5h9pdPT9POQ7vkKRWBU0eMFTOh"},"ps2/burnout-3-takedown":{"t":"00 Intro","u":"1ksYR8pfTY0LTym9-P5QkWz05vQD01-sU"},"ps2/tekken-4":{"t":"103 - Jet","u":"1GAYk0sL9QnXqDdkxPEnZIXpvyKPurAHU"},"ps2/tekken-5":{"t":"02 - Who's Afraid of ... (Akitaka Tohyama)","u":"1VAGnlAz9B7lCKLxMVlp_LPEtEvl_PSrF"},"ps2/silent-hill-2":{"t":"(mov) MOVIE_02","u":"1sUtnlI_GKpRATrRk6WxxX7oExoo2CBzb"},"ps2/mega-man-x7":{"t":"B01","u":"1foVIo3QmDShH_aTAArfnczMMaXc5146c"},"ps2/mega-man-x8":{"t":"b01","u":"1K2lYQXJlvYYnYD9C4s5gRuMbYn2tGq95"},"ps2/resident-evil-outbreak":{"t":"aseri_01","u":"1DAIn4wmlj0Z2zmKJiRUYAK2xtT7LNcUm"},"ps2/resident-evil-outbreak-file-2":{"t":"aseri_00","u":"1VCP_D-18H3GLzIXM4yOPvKyZs8wNbuay"},"ps2/resident-evil-dead-aim":{"t":"bg02","u":"16EQxrKocPgxG_rYcdu0VuHw7TNFlFzbv"},"ps2/tekken-tag-tournament":{"t":"01 - Akitaka Tohyama - Opening Movie","u":"1602jgceBlwElpu66tYTIjDnZexFz1Or3"},"ps2/mortal-kombat-shaolin-monks":{"t":"GAMEDATA.WAE_001_0002_mus_st_med_intro_1","u":"1hpCvj-5334QiVIHWSU7swRVM8ibJIdx5"},"xbox360/dead-rising":{"t":"Mall Music 3","u":"1r83sQIH3SiM2VW0MMqBm0e5Q32H7c7pV"},"xbox360/dead-rising-2":{"t":"Fortune's Delight","u":"1ZmDWNIE_F35xpynGkEeoFfz0Sl3_TYZQ"},"xbox360/gears-of-war":{"t":"Music_GOWTheme","u":"1lm-ogvikIBMLi_l0izYCosfDun5wswwh"},"ps3/grand-theft-auto-iv":{"t":"Soviet Connection (Theme from Grand Theft Auto IV)","u":"1q3_AxeK2iICPYj4pV4FG1GD8LTQ5DKfx"},"ps3/grand-theft-auto-v":{"t":"01 Welcome To Los Santos","u":"1TfEcbZZb1qkC4n2Lz4hAcQeKvcpkgBDk"},"ps3/red-dead-redemption":{"t":"(Theme From) Red Dead Redemption","u":"1PRqKNxjhXdfsHcZ8rL0bDQDayPbwuFxn"},"ps3/resident-evil-5":{"t":"02 Opening -Chris's Arrival-(Original Version)","u":"1iW34sHPDrKlW1sGG9S3s6omyzQjM_YGB"},"ps3/resident-evil-6":{"t":"01 Main Theme of Resident Evil 6","u":"1J9jswTfOu5KBrrijzxGCMOW5SYE8B1IF"},"ps3/assassins-creed":{"t":"City of Jerusalem","u":"1s4_lCx2r3Qpvp1-PZ_DSYiYQzlBvfSRV"},"ps3/assassins-creed-ii":{"t":"01 Earth","u":"1NrO-R1CbhCZUefSmsrW34kHyxVMOORW8"},"ps3/assassins-creed-iii":{"t":"Assassin's Creed 3 OST - 25-25 Assassin's Creed III Main Theme V","u":"1wexUz89sPeo_6cWvETNOXEotnCU6b5Eh"},"ps3/mega-man-9":{"t":"OPENING 2","u":"11lG2jOqxFRpxg6J74iGeCw9MaAuF1sUe"},"ps3/mega-man-10":{"t":"rm10_bgm 00001","u":"1QY4EegC-91Xq6R8nzN6X2kKMG4MCZ3pi"},"ps3/resident-evil-zero":{"t":"Resident Evil Zero - 05. Invitation","u":"1cSEA7UURhFubKQqtNE-ANefEw3f1GYuI"},"ps3/resident-evil-the-umbrella-chronicles":{"t":"02 The Theme of Umbrella Chronicles","u":"1iZfxgONYBVB1aG4jSSawXz45Hk-yFZ1X"},"ps3/resident-evil-revelations":{"t":"01 Revelations -Previous Story-","u":"190LC0wnC1cUZOPku6OR1ySI6AQEBaysM"},"ps3/tekken-6":{"t":"Two Against The Darkness (Opening)","u":"109-c__AHDra3C0_D6KG8eUIyJsiwk62v"},"ps3/street-fighter-iv":{"t":"Theme of Street Fighter IV","u":"1iWijFXf8DMjeiCQs1ACw54wj1sCE4R5y"},"ps3/super-street-fighter-iv":{"t":"Theme of Super Street Fighter IV","u":"1HHTAT2UnOxIHdU9n8vosHCTNN4YJmW6U"},"ps5/grand-theft-auto-vi":{"t":"Justice - Prologue","u":"1063IB7baI-wVHWQlMEiLtCRQi2CiCXW_"},"ps5/resident-evil-requiem":{"t":"Foreboding","u":"1RhWQJQPVb3NBJ1UzqLfQUmAZ2wdBquL6"},"n64/super-mario-64":{"t":"Main Theme","u":"1l2YQvPkZrrXsgTsZAGyx93Mdz1pRfyf5"},"n64/the-legend-of-zelda-ocarina-of-time":{"t":"Title Theme","u":"1U08RwLLUVmOdYDkGDRSXosnFjfMvmtBU"},"n64/the-legend-of-zelda-majoras-mask":{"t":"Clock Town - Day 1","u":"184vc6V3FYHA1AbLGZY6HUrCnXkc2qE1r"},"n64/mario-kart-64":{"t":"a Mario Kart 64 Theme","u":"1W3JO3fGGDgJQq_JNdRr9_tO22pNry4_X"},"dreamcast/jet-set-radio":{"t":"LET_M","u":"1nYl1VoJcDQCwpaEKEKIqAEc96L_JmW8v"},"dreamcast/resident-evil-code-veronica":{"t":"The Opening- Claire Version","u":"14H_1X8ZHr0jdCgi4CJ9HQGA9aBtvpIqf"},"ps4/red-dead-redemption-2":{"t":"Country Pursuits","u":"1wLsFtBJJFExXt5vB2Hz-D_AhK0bHC38n"},"ps4/resident-evil-7-biohazard":{"t":"17 Main Menu","u":"109igPPI4LOaIiGk-eC2TuMDI1ivjMJxd"},"ps4/resident-evil-village":{"t":"Ripples in the Calm","u":"1pbi-WyiLl2JaiZqTWYosNPFVBLPB3DuH"},"ps4/cuphead":{"t":"Introduction","u":"1JEAHH5WwuLKmLUvFEbE3KWrzlrSTzrOc"},"ps4/hollow-knight":{"t":"Enter Hallownest","u":"1YiNFDN7uOQ98S8SNhmyvb0xS2gS9pd0o"},"ps4/assassins-creed-iv-black-flag":{"t":"Assassin's Creed IV: Black Flag (Main Theme)","u":"1yc48SF9TM93C4_y1nwPFubXVb1shpYQu"},"ps4/assassins-creed-odyssey":{"t":"01 Legend of the Eagle Bearer (Main Theme)","u":"1zaDuCef6WEVAcEogKzMRXoVbBa2AxPIj"},"ps4/mega-man-11":{"t":"TITLE","u":"1NU79l88wQZwDCFB3mzWb7eXad5lbLsfF"},"ps4/resident-evil-revelations-2":{"t":"26 Main Theme Pattern B","u":"1KCgS7n7gnVETM9LddY5DDI-8sTQ9iEM8"},"ps4/tekken-7":{"t":"Beginning of the End","u":"1yMANljQomGWkBdz4FP_GZCN88myr9fVk"},"gba/mega-man-zero":{"t":"Area of ZERO ~ Main Theme of ZERO","u":"1wmaLT9qNOCjgwVF0CNT2KwJqGYm6JBbB"},"gba/mega-man-zero-2":{"t":"Departure (Intro Stage)","u":"1EjbeYDj2XPldFCMyDsvyrDX6reOPrLJx"},"gba/mega-man-zero-3":{"t":"Break Out (Crashed Ship Intro Stage)","u":"1YfBChOj5wn1HsPORfunyyriETBlBRAkZ"},"gba/mega-man-zero-4":{"t":"Caravan - Hope for Freedom (Opening Stage)","u":"1ZZdw_tBI46EyqHYig_I00jC7yGMHjlyE"},"gba/mega-man-battle-network":{"t":"Theme of Rockman EXE","u":"186n4nvYppxV2qUnN0roVJ2s5DGWeBG8F"},"gba/mega-man-battle-network-2":{"t":"Title Screen","u":"1Ec5QgFmWD00pdBhCAVaNjqITr_vLxT-s"},"gba/mega-man-battle-network-3":{"t":"Title Screen","u":"1gZgkgy67ckNyTvJJ3zXGD4je3TWiWPar"},"gba/mega-man-battle-network-4":{"t":"Title Screen","u":"1xFGBNmBpJDH9-q1K4k4xNVaxO8zdgBcZ"},"gba/mega-man-battle-network-5":{"t":"Title Screen","u":"1fFun2_UQWrLZH6dnaqFHrmjE0S687tc9"},"gba/mega-man-battle-network-6":{"t":"Mega Man Battle Network 6 OST - T34 - Decisive Battle, Cybeasts! (Vs. Gregar   Falzar - Final Battle)","u":"1BVsRaU40S10LOrpuiDTIuGLVCAhCRgVc"}};
  var audio = null, atual = null, atualBox = null, fonteIdx = 0, aguardandoToque = false;
  function fontes(info){
    return [
      "https://sato-trilhas.satoclaro78.workers.dev/" + info.u + ".mp3",
      "https://drive.usercontent.google.com/download?id=" + info.u + "&export=download&confirm=t",
      "https://drive.google.com/uc?export=open&id=" + info.u
    ];
  }
  var css = [
    ".trilha-player{margin:14px auto 4px;max-width:1180px;width:calc(100% - 32px);box-sizing:border-box;background:linear-gradient(150deg,#2a1454,#170d33 85%);border:1px solid #a855f7;border-radius:16px;padding:14px 16px;color:#fff;box-shadow:0 10px 28px rgba(0,0,0,.35)}",
    ".trilha-player .tp-tag{display:inline-block;background:#ffd34d;color:#1d1430;font-weight:800;font-size:.72rem;letter-spacing:.06em;border-radius:999px;padding:3px 10px;text-transform:uppercase}",
    ".trilha-player h3{margin:8px 0 2px;font-size:1.05rem;color:#ffd34d}",
    ".trilha-player p{margin:2px 0 10px;opacity:.92;font-size:.92rem}",
    ".trilha-player .tp-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}",
    ".trilha-player button{background:#ffd34d;color:#1d1430;border:0;border-radius:999px;padding:10px 18px;font-weight:800;cursor:pointer;font-size:.95rem}",
    ".trilha-player button.tp-ghost{background:transparent;color:#ffd34d;border:1px solid #ffd34d}",
    ".trilha-player button:active{transform:scale(.97)}",
    ".trilha-player label{font-size:.85rem;display:flex;gap:8px;align-items:center}",
    ".trilha-player input[type=range]{accent-color:#a855f7;width:110px}",
    ".trilha-player .tp-status{font-size:.85rem;opacity:.85}",
    "@media(max-width:560px){.trilha-player{width:calc(100% - 20px);padding:12px}.trilha-player button{padding:10px 14px}}"
  ].join("");
  var style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);

  function pararAudio(){
    aguardandoToque = false;
    if(audio){ try{ audio.pause(); audio.removeAttribute("src"); audio.load(); }catch(e){} }
    audio = null; atual = null; atualBox = null; fonteIdx = 0;
  }
  function volumeSalvo(){
    var v = parseFloat(localStorage.getItem("sato_trilha_volume"));
    return (isNaN(v) || v < 0 || v > 1) ? 0.8 : v;
  }
  function tocar(box, info){
    var status = box.querySelector(".tp-status");
    var btn = box.querySelector("[data-tp-play]");
    if(!audio){
      audio = new Audio();
      audio.preload = "none";
      audio.loop = true;
      audio.volume = volumeSalvo();
      audio.addEventListener("playing", function(){ status.textContent = "Tocando agora ♪"; btn.textContent = "⏸ Pausar"; });
      audio.addEventListener("pause", function(){ if(atual && !audio.dataset.parado){ status.textContent = "Pausado"; btn.textContent = "▶ Tocar"; } });
      audio.addEventListener("error", function(){
        if(atual && fonteIdx < fontes(atual).length - 1){
          fonteIdx++;
          status.textContent = "Tentando outra fonte da trilha…";
          audio.src = fontes(atual)[fonteIdx];
          audio.play().catch(function(){});
        } else {
          status.textContent = "Não consegui carregar a trilha agora — confira a conexão e toque em Tocar de novo.";
          btn.textContent = "▶ Tocar";
        }
      });
    }
    if(!audio.src){
      fonteIdx = 0;
      audio.src = fontes(info)[0];
    }
    if(audio.dataset){ delete audio.dataset.parado; }
    status.textContent = "Carregando a trilha…";
    var p = audio.play();
    if(p && p.catch){ p.catch(function(err){
      if(err && err.name === "NotAllowedError"){ status.textContent = "Toque em Tocar para ouvir a trilha."; }
      /* erro de fonte cai no listener de error, que tenta a próxima fonte */
    }); }
  }
  function montar(){
    var parts = (location.hash || "").replace(/^#\/?/, "").split("/");
    var antigo = document.getElementById("trilhaPlayer");
    if(antigo){ antigo.remove(); }
    pararAudio();
    if(parts[0] !== "jogo" || !parts[1] || !parts[2]){ return; }
    var chave = parts[1] + "/" + parts[2];
    var info = TRILHAS[chave];
    var view = document.getElementById("view-game");
    if(!view){ return; }
    var box = document.createElement("section");
    box.id = "trilhaPlayer";
    box.className = "trilha-player";
    box.setAttribute("aria-label", "Trilha sonora do jogo");
    if(!info){
      box.innerHTML = '<span class="tp-tag">🎵 Trilha sonora</span>' +
        '<h3>Trilha sonora não encontrada para este jogo</h3>' +
        '<p>Não achei uma fonte confiável da trilha desta versão/plataforma, então não coloquei música genérica nem de outro jogo.</p>';
    } else {
      atual = info;
      var faixa = document.createElement("h3");
      box.innerHTML = '<span class="tp-tag">🎵 Trilha sonora</span>' +
        '<div class="tp-row">' +
        '<button type="button" data-tp-play>▶ Tocar</button>' +
        '<button type="button" class="tp-ghost" data-tp-stop>⏹ Parar</button>' +
        '<label>Volume <input type="range" min="0" max="1" step="0.05" data-tp-volume></label>' +
        '<span class="tp-status">Toque na tela ou em Tocar para ouvir.</span></div>';
      faixa.textContent = info.t || "Tema principal";
      box.insertBefore(faixa, box.children[1]);
      var nota = document.createElement("p");
      nota.textContent = "Tema principal do jogo, em repetição. Só este áudio carrega, e só depois do toque.";
      box.insertBefore(nota, box.children[2]);
      var vol = box.querySelector("[data-tp-volume]");
      vol.value = volumeSalvo();
      vol.addEventListener("input", function(){
        localStorage.setItem("sato_trilha_volume", vol.value);
        if(audio){ audio.volume = parseFloat(vol.value); }
      });
      box.querySelector("[data-tp-play]").addEventListener("click", function(){
        aguardandoToque = false;
        if(audio && !audio.paused){ audio.pause(); }
        else { tocar(box, info); }
      });
      box.querySelector("[data-tp-stop]").addEventListener("click", function(){
        aguardandoToque = false;
        if(audio){ audio.dataset.parado = "1"; audio.pause(); audio.currentTime = 0; }
        box.querySelector(".tp-status").textContent = "Parado";
        box.querySelector("[data-tp-play]").textContent = "▶ Tocar";
      });
      atualBox = box;
      aguardandoToque = true;
    }
    var backbar = view.querySelector(".backbar");
    if(backbar && backbar.nextSibling){ view.insertBefore(box, backbar.nextSibling); }
    else { view.insertBefore(box, view.firstChild); }
  }
  document.addEventListener("pointerdown", function(e){
    if(!aguardandoToque || !atual || !atualBox){ return; }
    if(e.target.closest && e.target.closest("#trilhaPlayer")){ return; }
    aguardandoToque = false;
    tocar(atualBox, atual);
  });
  window.addEventListener("hashchange", function(){ setTimeout(montar, 0); });
  montar();
})();
