// ── Aquarium category lookup tables ──
const CAT_EMOJI = {
  originais:"🐠", naufragios:"⚓", ruinas:"🏛",
  esconderijos:"🏠", difusores:"💨", corais:"🪸",
  plantas:"🌿", pedras:"🪨"
};
const CAT_GLOW = {
  originais:"rgba(56,189,248,.2)",   naufragios:"rgba(14,165,233,.2)",
  ruinas:"rgba(167,139,250,.2)",     esconderijos:"rgba(52,211,153,.2)",
  difusores:"rgba(56,189,248,.2)",   corais:"rgba(255,107,107,.2)",
  plantas:"rgba(52,211,153,.15)",    pedras:"rgba(107,107,107,.2)"
};

// ── FDM category lookup tables ──
const FDM_CAT_EMOJI = {
  "aquario-fdm":"🐟", "decoracao-fdm":"🎨", "vasos":"🪴",
  "vasos-auto":"🌱", "articulados":"🤖", "sensoriais":"🧊",
  "chaveiros":"🔑", "abajures":"💡", "pet":"🐾",
  "animais":"🦁", "brinquedos":"🎲", "castelos":"🏰",
  "esculturas":"🗿", "religiao":"✨", "veiculos":"🚗",
  "rpg":"🐉", "porta-latas":"🥫"
};
const FDM_CAT_GLOW = {
  "aquario-fdm":"rgba(56,189,248,.2)", "decoracao-fdm":"rgba(167,139,250,.2)",
  "vasos":"rgba(52,211,153,.2)", "vasos-auto":"rgba(52,211,153,.15)",
  "articulados":"rgba(167,139,250,.2)", "sensoriais":"rgba(14,165,233,.2)",
  "chaveiros":"rgba(251,191,36,.2)", "abajures":"rgba(251,191,36,.2)",
  "pet":"rgba(255,107,107,.15)", "animais":"rgba(52,211,153,.2)",
  "brinquedos":"rgba(255,107,107,.2)", "castelos":"rgba(107,107,107,.2)",
  "esculturas":"rgba(107,107,107,.2)", "religiao":"rgba(251,191,36,.2)",
  "veiculos":"rgba(14,165,233,.2)", "rpg":"rgba(255,107,107,.2)",
  "porta-latas":"rgba(56,189,248,.15)"
};
const FDM_CAT_LABEL = {
  "aquario-fdm":"Aquário", "decoracao-fdm":"Decoração", "vasos":"Vasos",
  "vasos-auto":"Autoirrigável", "articulados":"Articulados", "sensoriais":"Sensoriais",
  "chaveiros":"Chaveiros", "abajures":"Abajures", "pet":"Pet",
  "animais":"Animais", "brinquedos":"Brinquedos", "castelos":"Castelos",
  "esculturas":"Esculturas", "religiao":"Religião", "veiculos":"Veículos",
  "rpg":"RPG", "porta-latas":"Porta-latas"
};

// ── Aquarium filter nav config ──
const AQUARIO_FILTERS=[
  {slug:"all",label:"Todos"},
  {slug:"originais",label:"Originais"},
  {slug:"naufragios",label:"Naufrágios"},
  {slug:"ruinas",label:"Ruínas"},
  {slug:"esconderijos",label:"Esconderijos"},
  {slug:"difusores",label:"Difusores"},
  {slug:"corais",label:"Corais"},
  {slug:"plantas",label:"Plantas"},
  {slug:"pedras",label:"Pedras"},
];

// ── 243 Aquarium models ──
const MODELS=[
{id:1,name:"Mickey Mouse Pescador",desc:"Mickey Mouse com vara de pesca, fan art imperdivel.",file:"Mickey mouse -Pescador - fan art_part1.zip",size:"18.2 MB",type:"zip",category:"originais",release:"v1"},
{id:2,name:"Batman Aquatico",desc:"Batman mergulhador em 150mm, peca espetacular.",file:"aquatic_batman_150mm.stl",size:"33.5 MB",type:"stl",category:"originais",release:"v1"},
{id:3,name:"Poseidon",desc:"Estatua de Poseidon majestosa em 150mm.",file:"poseidon_150mm.stl",size:"32.6 MB",type:"stl",category:"originais",release:"v1"},
{id:4,name:"Tridente de Poseidon",desc:"Tridente iconico do deus do mar.",file:"poseidon_trident.stl",size:"3.1 MB",type:"stl",category:"originais",release:"v1"},
{id:5,name:"Guaxinim Pescador",desc:"Movie Hoppers, guaxinim charmoso com vara de pesca.",file:"Guaxinim pescador -movie hoppers_part1.zip",size:"18.4 MB",type:"zip",category:"originais",release:"v1"},
{id:6,name:"Coruja Corsaria",desc:"The Swashbuckler da serie Owls Dragons.",file:"The Swashbuckler - Owls & Dragons_part1.zip",size:"20.4 MB",type:"zip",category:"originais",release:"v1"},
{id:7,name:"Coruja Pescadora",desc:"The Fisherman da serie Owls Dragons.",file:"The Fisherman - Owls & Dragons_part1.zip",size:"8.4 MB",type:"zip",category:"originais",release:"v1"},
{id:8,name:"Peixe Dourado",desc:"Peixe dourado elegante e realista para aquario.",file:"gold_fish.stl",size:"26.1 MB",type:"stl",category:"originais",release:"v1"},
{id:9,name:"Peixes Fofos",desc:"Conjunto de peixinhos estilizados e adoraveis.",file:"Cute Fish_part1.zip",size:"10.5 MB",type:"zip",category:"originais",release:"v1"},
{id:10,name:"Ornamento de Peixes",desc:"Ornamento decorativo com peixes em composicao artistica.",file:"Fishes ornament_part1.zip",size:"1.4 MB",type:"zip",category:"originais",release:"v1"},
{id:11,name:"Kraken",desc:"O lendario monstro marinho.",file:"kraken3stl.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:12,name:"Jogo do Tubarao Flexi",desc:"Tubarao articulado flexivel, divertido e funcional!",file:"Longest Flexi Fishing Shark Game_part1.zip",size:"38.1 MB",type:"zip",category:"originais",release:"v1"},
{id:13,name:"Gruta de Concha",desc:"Gruta em formato de concha marinha.",file:"Shell Cave.stl",size:"74.0 MB",type:"stl",category:"originais",release:"v1"},
{id:14,name:"Arco de Gruta Marinha",desc:"Arco de caverna aquatica imponente.",file:"Sea Cave Arch.stl",size:"49.6 MB",type:"stl",category:"originais",release:"v1"},
{id:15,name:"Gruta com Esconderijos",desc:"Rock Cave Animal Hides, tocas para peixes.",file:"Rock Cave Animal Hides.3mf",size:"21.9 MB",type:"3mf",category:"originais",release:"v1"},
{id:16,name:"Ruinas Submersas",desc:"Ruinas de templo antigo submerso.",file:"ruin.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:17,name:"Design de Pedra 1",desc:"Formacao rochosa para aquario.",file:"rockdesign1.3mf",size:"0.6 MB",type:"3mf",category:"originais",release:"v1"},
{id:18,name:"Design de Pedra 2",desc:"Pedra decorativa para aquario.",file:"rockdesignstl.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:19,name:"Design de Pedra 3",desc:"Pedra decorativa formato variado.",file:"rockdesignstl2.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:20,name:"Design de Pedra 4",desc:"Formacao rochosa de aquario.",file:"rockdesignstl3.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:21,name:"Design de Pedra 5",desc:"Pedra arredondada para aquario natural.",file:"rockdesignstl4.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:22,name:"Design de Pedra 6",desc:"Pedra plana decorativa para aquario.",file:"rockdesignstl5.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:23,name:"Design de Pedra 7",desc:"Conjunto rochoso angular, minimalista.",file:"rockdesignstl6.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:24,name:"Submarino + Navio Afundado",desc:"Decoracao 2 em 1, submarino e navio naufragado.",file:"2 in 1 Aquarium decorations -Sunken Submarine - Sunken ship_part1.zip",size:"29.8 MB",type:"zip",category:"originais",release:"v1"},
{id:25,name:"Decoracao Aquatica",desc:"Peca aquadecor estilizada para aquario.",file:"aquadecor3.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:26,name:"Madeira Flutuante 1",desc:"Galho de driftwood simulado em 3D.",file:"driftwood2.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:27,name:"Madeira Flutuante 2",desc:"Formato alternativo de driftwood.",file:"driftwood3.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:28,name:"Madeira Flutuante 3",desc:"Terceira variacao de driftwood.",file:"driftwood5.stl",size:"2.4 MB",type:"stl",category:"originais",release:"v1"},
{id:29,name:"Modelo Premium A",desc:"Modelo 3D exclusivo para aquario, alta qualidade.",file:"3482_9159.3mf",size:"14.6 MB",type:"3mf",category:"originais",release:"v1"},
{id:30,name:"Modelo Premium B",desc:"Peca exclusiva de decoracao aquatica.",file:"3483_9100.3mf",size:"22.4 MB",type:"3mf",category:"originais",release:"v1"},
{id:31,name:"Modelo Especial",desc:"Peca especial para aquario com design unico.",file:"model.3mf",size:"25.2 MB",type:"3mf",category:"originais",release:"v1"},
{id:32,name:"Peca Decorativa",desc:"Enfeite exclusivo para aquario.",file:"d7d07fdf-d086-490d-9ae8-fea197.stl",size:"2.3 MB",type:"stl",category:"originais",release:"v1"},
{id:33,name:"Enfeite Classico",desc:"Decoracao classica de aquario, atemporal e elegante.",file:"1.stl",size:"13.2 MB",type:"stl",category:"originais",release:"v1"},
{id:34,name:"Casco aberto",desc:"Decoracao de fundo com base estavel.",file:"A001_casco_aberto.stl",category:"naufragios",release:"v2"},
{id:35,name:"Ancora afundada",desc:"Decoracao de fundo com base estavel.",file:"A002_ancora_afundada.stl",category:"naufragios",release:"v2"},
{id:36,name:"Escotilha aberta",desc:"Decoracao de fundo com base estavel.",file:"A003_escotilha_aberta.stl",category:"naufragios",release:"v2"},
{id:37,name:"Helice de tres pas",desc:"Decoracao de fundo com base estavel.",file:"A004_helice_de_tres_pas.stl",category:"naufragios",release:"v2"},
{id:38,name:"Mastro quebrado",desc:"Decoracao de fundo com base estavel.",file:"A005_mastro_quebrado.stl",category:"naufragios",release:"v2"},
{id:39,name:"Canhao macico",desc:"Decoracao de fundo com base estavel.",file:"A006_canhao_macico.stl",category:"naufragios",release:"v2"},
{id:40,name:"Cofre aberto sem tampa",desc:"Decoracao de fundo com base estavel.",file:"A007_cofre_aberto_sem_tampa.stl",category:"naufragios",release:"v2"},
{id:41,name:"Lanterna de arcos",desc:"Decoracao de fundo com base estavel.",file:"A008_lanterna_de_arcos.stl",category:"naufragios",release:"v2"},
{id:42,name:"Bussola em relevo",desc:"Decoracao de fundo com base estavel.",file:"A009_bussola_em_relevo.stl",category:"naufragios",release:"v2"},
{id:43,name:"Roda de leme apoiada",desc:"Decoracao de fundo com base estavel.",file:"A010_roda_de_leme_apoiada.stl",category:"naufragios",release:"v2"},
{id:44,name:"Proa seccionada",desc:"Decoracao de fundo com base estavel.",file:"A011_proa_seccionada.stl",category:"naufragios",release:"v2"},
{id:45,name:"Costelas do casco",desc:"Decoracao de fundo com base estavel.",file:"A012_costelas_do_casco.stl",category:"naufragios",release:"v2"},
{id:46,name:"Convés em ponte",desc:"Decoracao de fundo com base estavel.",file:"A013_conves_em_ponte.stl",category:"naufragios",release:"v2"},
{id:47,name:"Cabine atravessavel",desc:"Decoracao de fundo com base estavel.",file:"A014_cabine_atravessavel.stl",category:"naufragios",release:"v2"},
{id:48,name:"Chamine inclinada",desc:"Decoracao de fundo com base estavel.",file:"A015_chamine_inclinada.stl",category:"naufragios",release:"v2"},
{id:49,name:"Balaustre de porto",desc:"Decoracao de fundo com base estavel.",file:"A016_balaustre_de_porto.stl",category:"naufragios",release:"v2"},
{id:50,name:"Amarrador duplo",desc:"Decoracao de fundo com base estavel.",file:"A017_amarrador_duplo.stl",category:"naufragios",release:"v2"},
{id:51,name:"Barril cortado aberto",desc:"Decoracao de fundo com base estavel.",file:"A018_barril_cortado_aberto.stl",category:"naufragios",release:"v2"},
{id:52,name:"Remo partido",desc:"Decoracao de fundo com base estavel.",file:"A019_remo_partido.stl",category:"naufragios",release:"v2"},
{id:53,name:"Sino nautico macico",desc:"Decoracao de fundo com base estavel.",file:"A020_sino_nautico_macico.stl",category:"naufragios",release:"v2"},
{id:54,name:"Cabrestante antigo",desc:"Decoracao de fundo com base estavel.",file:"A021_cabrestante_antigo.stl",category:"naufragios",release:"v2"},
{id:55,name:"Timão tombado",desc:"Decoracao de fundo com base estavel.",file:"A022_timao_tombado.stl",category:"naufragios",release:"v2"},
{id:56,name:"Escada em relevo",desc:"Decoracao de fundo com base estavel.",file:"A023_escada_em_relevo.stl",category:"naufragios",release:"v2"},
{id:57,name:"Chapa rebitada",desc:"Decoracao de fundo com base estavel.",file:"A024_chapa_rebitada.stl",category:"naufragios",release:"v2"},
{id:58,name:"Janela do navio em arco",desc:"Decoracao de fundo com base estavel.",file:"A025_janela_do_navio_em_arco.stl",category:"naufragios",release:"v2"},
{id:59,name:"Vigia de proa",desc:"Decoracao de fundo com base estavel.",file:"A026_vigia_de_proa.stl",category:"naufragios",release:"v2"},
{id:60,name:"Turco de bote",desc:"Decoracao de fundo com base estavel.",file:"A027_turco_de_bote.stl",category:"naufragios",release:"v2"},
{id:61,name:"Painel de instrumentos",desc:"Decoracao de fundo com base estavel.",file:"A028_painel_de_instrumentos.stl",category:"naufragios",release:"v2"},
{id:62,name:"Quilha partida",desc:"Decoracao de fundo com base estavel.",file:"A029_quilha_partida.stl",category:"naufragios",release:"v2"},
{id:63,name:"Portal da casa de maquinas",desc:"Decoracao de fundo com base estavel.",file:"A030_portal_da_casa_de_maquinas.stl",category:"naufragios",release:"v2"},
{id:64,name:"Carga de lingotes",desc:"Decoracao de fundo com base estavel.",file:"A031_carga_de_lingotes.stl",category:"naufragios",release:"v2"},
{id:65,name:"Bote aberto",desc:"Decoracao de fundo com base estavel.",file:"A032_bote_aberto.stl",category:"naufragios",release:"v2"},
{id:66,name:"Mastro com vela macica",desc:"Decoracao de fundo com base estavel.",file:"A033_mastro_com_vela_macica.stl",category:"naufragios",release:"v2"},
{id:67,name:"Roda de palhetas",desc:"Decoracao de fundo com base estavel.",file:"A034_roda_de_palhetas.stl",category:"naufragios",release:"v2"},
{id:68,name:"Destrocos de ponte de comando",desc:"Decoracao de fundo com base estavel.",file:"A035_destrocos_de_ponte_de_comando.stl",category:"naufragios",release:"v2"},
{id:69,name:"Coluna dorica",desc:"Decoracao de fundo com base estavel.",file:"B001_coluna_dorica.stl",category:"ruinas",release:"v2"},
{id:70,name:"Arco romano",desc:"Decoracao de fundo com base estavel.",file:"B002_arco_romano.stl",category:"ruinas",release:"v2"},
{id:71,name:"Piramide escalonada",desc:"Decoracao de fundo com base estavel.",file:"B003_piramide_escalonada.stl",category:"ruinas",release:"v2"},
{id:72,name:"Estatua meditativa estilizada",desc:"Decoracao de fundo com base estavel.",file:"B004_estatua_meditativa_estilizada.stl",category:"ruinas",release:"v2"},
{id:73,name:"Totem geometrico",desc:"Decoracao de fundo com base estavel.",file:"B005_totem_geometrico.stl",category:"ruinas",release:"v2"},
{id:74,name:"Portal quebrado",desc:"Decoracao de fundo com base estavel.",file:"B006_portal_quebrado.stl",category:"ruinas",release:"v2"},
{id:75,name:"Obelisco",desc:"Decoracao de fundo com base estavel.",file:"B007_obelisco.stl",category:"ruinas",release:"v2"},
{id:76,name:"Mural com glifos abstratos",desc:"Decoracao de fundo com base estavel.",file:"B008_mural_com_glifos_abstratos.stl",category:"ruinas",release:"v2"},
{id:77,name:"Fonte macica antiga",desc:"Decoracao de fundo com base estavel.",file:"B009_fonte_macica_antiga.stl",category:"ruinas",release:"v2"},
{id:78,name:"Altar submerso",desc:"Decoracao de fundo com base estavel.",file:"B010_altar_submerso.stl",category:"ruinas",release:"v2"},
{id:79,name:"Colunata dupla",desc:"Decoracao de fundo com base estavel.",file:"B011_colunata_dupla.stl",category:"ruinas",release:"v2"},
{id:80,name:"Templo com passagem",desc:"Decoracao de fundo com base estavel.",file:"B012_templo_com_passagem.stl",category:"ruinas",release:"v2"},
{id:81,name:"Zigurate",desc:"Decoracao de fundo com base estavel.",file:"B013_zigurate.stl",category:"ruinas",release:"v2"},
{id:82,name:"Torii estilizado",desc:"Decoracao de fundo com base estavel.",file:"B014_torii_estilizado.stl",category:"ruinas",release:"v2"},
{id:83,name:"Trilito megalitico",desc:"Decoracao de fundo com base estavel.",file:"B015_trilito_megalitico.stl",category:"ruinas",release:"v2"},
{id:84,name:"Monolito inclinado",desc:"Decoracao de fundo com base estavel.",file:"B016_monolito_inclinado.stl",category:"ruinas",release:"v2"},
{id:85,name:"Estela solar",desc:"Decoracao de fundo com base estavel.",file:"B017_estela_solar.stl",category:"ruinas",release:"v2"},
{id:86,name:"Coluna partida",desc:"Decoracao de fundo com base estavel.",file:"B018_coluna_partida.stl",category:"ruinas",release:"v2"},
{id:87,name:"Ruina de aqueduto",desc:"Decoracao de fundo com base estavel.",file:"B019_ruina_de_aqueduto.stl",category:"ruinas",release:"v2"},
{id:88,name:"Balaustrada antiga",desc:"Decoracao de fundo com base estavel.",file:"B020_balaustrada_antiga.stl",category:"ruinas",release:"v2"},
{id:89,name:"Esfinge abstrata",desc:"Decoracao de fundo com base estavel.",file:"B021_esfinge_abstrata.stl",category:"ruinas",release:"v2"},
{id:90,name:"Esfera sobre pedestal",desc:"Decoracao de fundo com base estavel.",file:"B022_esfera_sobre_pedestal.stl",category:"ruinas",release:"v2"},
{id:91,name:"Trono aberto",desc:"Decoracao de fundo com base estavel.",file:"B023_trono_aberto.stl",category:"ruinas",release:"v2"},
{id:92,name:"Mesa de oferendas",desc:"Decoracao de fundo com base estavel.",file:"B024_mesa_de_oferendas.stl",category:"ruinas",release:"v2"},
{id:93,name:"Santuário circular aberto",desc:"Decoracao de fundo com base estavel.",file:"B025_santuario_circular_aberto.stl",category:"ruinas",release:"v2"},
{id:94,name:"Pilastra canelada",desc:"Decoracao de fundo com base estavel.",file:"B026_pilastra_canelada.stl",category:"ruinas",release:"v2"},
{id:95,name:"Parede em L",desc:"Decoracao de fundo com base estavel.",file:"B027_parede_em_l.stl",category:"ruinas",release:"v2"},
{id:96,name:"Ponte de pedra antiga",desc:"Decoracao de fundo com base estavel.",file:"B028_ponte_de_pedra_antiga.stl",category:"ruinas",release:"v2"},
{id:97,name:"Disco lunar ritual",desc:"Decoracao de fundo com base estavel.",file:"B029_disco_lunar_ritual.stl",category:"ruinas",release:"v2"},
{id:98,name:"Piramide truncada",desc:"Decoracao de fundo com base estavel.",file:"B030_piramide_truncada.stl",category:"ruinas",release:"v2"},
{id:99,name:"Escadaria cerimonial",desc:"Decoracao de fundo com base estavel.",file:"B031_escadaria_cerimonial.stl",category:"ruinas",release:"v2"},
{id:100,name:"Menires triplos",desc:"Decoracao de fundo com base estavel.",file:"B032_menires_triplos.stl",category:"ruinas",release:"v2"},
{id:101,name:"Arco com frontao",desc:"Decoracao de fundo com base estavel.",file:"B033_arco_com_frontao.stl",category:"ruinas",release:"v2"},
{id:102,name:"Mosaico em relevo",desc:"Decoracao de fundo com base estavel.",file:"B034_mosaico_em_relevo.stl",category:"ruinas",release:"v2"},
{id:103,name:"Ruina de torre",desc:"Decoracao de fundo com base estavel.",file:"B035_ruina_de_torre.stl",category:"ruinas",release:"v2"},
{id:104,name:"Tubo ceramico",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C001_tubo_ceramico.stl",category:"esconderijos",release:"v2"},
{id:105,name:"Coco com duas saidas",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C002_coco_com_duas_saidas.stl",category:"esconderijos",release:"v2"},
{id:106,name:"Bambu vazado",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C003_bambu_vazado.stl",category:"esconderijos",release:"v2"},
{id:107,name:"Caverna com arco",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C004_caverna_com_arco.stl",category:"esconderijos",release:"v2"},
{id:108,name:"Piramide com galeria",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C005_piramide_com_galeria.stl",category:"esconderijos",release:"v2"},
{id:109,name:"Cilindro com encaixe amplo",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C006_cilindro_com_encaixe_amplo.stl",category:"esconderijos",release:"v2"},
{id:110,name:"Ninho semiesferico",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C007_ninho_semiesferico.stl",category:"esconderijos",release:"v2"},
{id:111,name:"Folha arqueada sobre galeria",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C008_folha_arqueada_sobre_galeria.stl",category:"esconderijos",release:"v2"},
{id:112,name:"Gruta de duas bocas",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C009_gruta_de_duas_bocas.stl",category:"esconderijos",release:"v2"},
{id:113,name:"Modulo hexagonal",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C010_modulo_hexagonal.stl",category:"esconderijos",release:"v2"},
{id:114,name:"Trio de tubos",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C011_trio_de_tubos.stl",category:"esconderijos",release:"v2"},
{id:115,name:"Dupla com tubo superior",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C012_dupla_com_tubo_superior.stl",category:"esconderijos",release:"v2"},
{id:116,name:"Abrigo sob laje",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C013_abrigo_sob_laje.stl",category:"esconderijos",release:"v2"},
{id:117,name:"Tubo com nervuras",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C014_tubo_com_nervuras.stl",category:"esconderijos",release:"v2"},
{id:118,name:"Galeria oval",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C015_galeria_oval.stl",category:"esconderijos",release:"v2"},
{id:119,name:"Abrigo de seixos",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C016_abrigo_de_seixos.stl",category:"esconderijos",release:"v2"},
{id:120,name:"Tubo com telhado",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C017_tubo_com_telhado.stl",category:"esconderijos",release:"v2"},
{id:121,name:"Tunel com raiz lateral",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C018_tunel_com_raiz_lateral.stl",category:"esconderijos",release:"v2"},
{id:122,name:"Galeria dupla de arcos",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C019_galeria_dupla_de_arcos.stl",category:"esconderijos",release:"v2"},
{id:123,name:"Abrigo com base elevada",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C020_abrigo_com_base_elevada.stl",category:"esconderijos",release:"v2"},
{id:124,name:"Tunel de coral",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C021_tunel_de_coral.stl",category:"esconderijos",release:"v2"},
{id:125,name:"Toca com bambus laterais",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C022_toca_com_bambus_laterais.stl",category:"esconderijos",release:"v2"},
{id:126,name:"Caverna com degraus externos",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C023_caverna_com_degraus_externos.stl",category:"esconderijos",release:"v2"},
{id:127,name:"Tubo curto com colar",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C024_tubo_curto_com_colar.stl",category:"esconderijos",release:"v2"},
{id:128,name:"Galeria longa",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C025_galeria_longa.stl",category:"esconderijos",release:"v2"},
{id:129,name:"Refugio com abobada larga",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C026_refugio_com_abobada_larga.stl",category:"esconderijos",release:"v2"},
{id:130,name:"Toca de duas cupulas",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C027_toca_de_duas_cupulas.stl",category:"esconderijos",release:"v2"},
{id:131,name:"Tunel com crista ondulada",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C028_tunel_com_crista_ondulada.stl",category:"esconderijos",release:"v2"},
{id:132,name:"Refugio com pilar externo",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C029_refugio_com_pilar_externo.stl",category:"esconderijos",release:"v2"},
{id:133,name:"Abrigo com folhas de topo",desc:"Refugio para camaroes; aberturas livres >=15 mm.",file:"C030_abrigo_com_folhas_de_topo.stl",category:"esconderijos",release:"v2"},
{id:134,name:"Cogumelo de bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D001_cogumelo_de_bolhas.stl",category:"difusores",release:"v2"},
{id:135,name:"Pedra central",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D002_pedra_central.stl",category:"difusores",release:"v2"},
{id:136,name:"Coral aerador",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D003_coral_aerador.stl",category:"difusores",release:"v2"},
{id:137,name:"Tronco vertical aerador",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D004_tronco_vertical_aerador.stl",category:"difusores",release:"v2"},
{id:138,name:"Torre de bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D005_torre_de_bolhas.stl",category:"difusores",release:"v2"},
{id:139,name:"Vulcao",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D006_vulcao.stl",category:"difusores",release:"v2"},
{id:140,name:"Concha leque",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D007_concha_leque.stl",category:"difusores",release:"v2"},
{id:141,name:"Flor aeradora",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D008_flor_aeradora.stl",category:"difusores",release:"v2"},
{id:142,name:"Cupula de bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D009_cupula_de_bolhas.stl",category:"difusores",release:"v2"},
{id:143,name:"Obelisco aerador",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D010_obelisco_aerador.stl",category:"difusores",release:"v2"},
{id:144,name:"Pedras empilhadas aeradoras",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D011_pedras_empilhadas_aeradoras.stl",category:"difusores",release:"v2"},
{id:145,name:"Bambu de ar",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D012_bambu_de_ar.stl",category:"difusores",release:"v2"},
{id:146,name:"Anemona de bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D013_anemona_de_bolhas.stl",category:"difusores",release:"v2"},
{id:147,name:"Urna macica aeradora",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D014_urna_macica_aeradora.stl",category:"difusores",release:"v2"},
{id:148,name:"Estrela aeradora",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D015_estrela_aeradora.stl",category:"difusores",release:"v2"},
{id:149,name:"Altar das bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D016_altar_das_bolhas.stl",category:"difusores",release:"v2"},
{id:150,name:"Cristal aerador",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D017_cristal_aerador.stl",category:"difusores",release:"v2"},
{id:151,name:"Tartaruga aeradora estilizada",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D018_tartaruga_aeradora_estilizada.stl",category:"difusores",release:"v2"},
{id:152,name:"Raiz aeradora",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D019_raiz_aeradora.stl",category:"difusores",release:"v2"},
{id:153,name:"Esfera de bolhas",desc:"Aerador decorativo: entrada central inferior de 4 mm.",file:"D020_esfera_de_bolhas.stl",category:"difusores",release:"v2"},
{id:154,name:"Coral ramificado",desc:"Decoracao de fundo com base estavel.",file:"E001_coral_ramificado.stl",category:"corais",release:"v2"},
{id:155,name:"Coral cerebro em relevo",desc:"Decoracao de fundo com base estavel.",file:"E002_coral_cerebro_em_relevo.stl",category:"corais",release:"v2"},
{id:156,name:"Anemona robusta",desc:"Decoracao de fundo com base estavel.",file:"E003_anemona_robusta.stl",category:"corais",release:"v2"},
{id:157,name:"Estrela do mar",desc:"Decoracao de fundo com base estavel.",file:"E004_estrela_do_mar.stl",category:"corais",release:"v2"},
{id:158,name:"Concha espiral macica",desc:"Decoracao de fundo com base estavel.",file:"E005_concha_espiral_macica.stl",category:"corais",release:"v2"},
{id:159,name:"Polvo estilizado",desc:"Decoracao de fundo com base estavel.",file:"E006_polvo_estilizado.stl",category:"corais",release:"v2"},
{id:160,name:"Medusa apoiada",desc:"Decoracao de fundo com base estavel.",file:"E007_medusa_apoiada.stl",category:"corais",release:"v2"},
{id:161,name:"Cavalo marinho em relevo",desc:"Decoracao de fundo com base estavel.",file:"E008_cavalo_marinho_em_relevo.stl",category:"corais",release:"v2"},
{id:162,name:"Coral em leque",desc:"Decoracao de fundo com base estavel.",file:"E009_coral_em_leque.stl",category:"corais",release:"v2"},
{id:163,name:"Coral de placas",desc:"Decoracao de fundo com base estavel.",file:"E010_coral_de_placas.stl",category:"corais",release:"v2"},
{id:164,name:"Coral tubular macico",desc:"Decoracao de fundo com base estavel.",file:"E011_coral_tubular_macico.stl",category:"corais",release:"v2"},
{id:165,name:"Ostra aberta macica",desc:"Decoracao de fundo com base estavel.",file:"E012_ostra_aberta_macica.stl",category:"corais",release:"v2"},
{id:166,name:"Concha vieira",desc:"Decoracao de fundo com base estavel.",file:"E013_concha_vieira.stl",category:"corais",release:"v2"},
{id:167,name:"Ovo de ourico arredondado",desc:"Decoracao de fundo com base estavel.",file:"E014_ovo_de_ourico_arredondado.stl",category:"corais",release:"v2"},
{id:168,name:"Caracol marinho macico",desc:"Decoracao de fundo com base estavel.",file:"E015_caracol_marinho_macico.stl",category:"corais",release:"v2"},
{id:169,name:"Arraia sobre areia",desc:"Decoracao de fundo com base estavel.",file:"E016_arraia_sobre_areia.stl",category:"corais",release:"v2"},
{id:170,name:"Peixe em relevo",desc:"Decoracao de fundo com base estavel.",file:"E017_peixe_em_relevo.stl",category:"corais",release:"v2"},
{id:171,name:"Caranguejo macico",desc:"Decoracao de fundo com base estavel.",file:"E018_caranguejo_macico.stl",category:"corais",release:"v2"},
{id:172,name:"Coral de chifres rombos",desc:"Decoracao de fundo com base estavel.",file:"E019_coral_de_chifres_rombos.stl",category:"corais",release:"v2"},
{id:173,name:"Coral de cogumelos",desc:"Decoracao de fundo com base estavel.",file:"E020_coral_de_cogumelos.stl",category:"corais",release:"v2"},
{id:174,name:"Coral couve",desc:"Decoracao de fundo com base estavel.",file:"E021_coral_couve.stl",category:"corais",release:"v2"},
{id:175,name:"Esponja do mar macica",desc:"Decoracao de fundo com base estavel.",file:"E022_esponja_do_mar_macica.stl",category:"corais",release:"v2"},
{id:176,name:"Coral espiral robusto",desc:"Decoracao de fundo com base estavel.",file:"E023_coral_espiral_robusto.stl",category:"corais",release:"v2"},
{id:177,name:"Concha torre macica",desc:"Decoracao de fundo com base estavel.",file:"E024_concha_torre_macica.stl",category:"corais",release:"v2"},
{id:178,name:"Jardim de corais baixos",desc:"Decoracao de fundo com base estavel.",file:"E025_jardim_de_corais_baixos.stl",category:"corais",release:"v2"},
{id:179,name:"Folha larga curvada",desc:"Decoracao de fundo com base estavel.",file:"F001_folha_larga_curvada.stl",category:"plantas",release:"v2"},
{id:180,name:"Grama em tufos",desc:"Decoracao de fundo com base estavel.",file:"F002_grama_em_tufos.stl",category:"plantas",release:"v2"},
{id:181,name:"Lotus aberto",desc:"Decoracao de fundo com base estavel.",file:"F003_lotus_aberto.stl",category:"plantas",release:"v2"},
{id:182,name:"Nenufar apoiado",desc:"Decoracao de fundo com base estavel.",file:"F004_nenufar_apoiado.stl",category:"plantas",release:"v2"},
{id:183,name:"Bambu aquatico macico",desc:"Decoracao de fundo com base estavel.",file:"F005_bambu_aquatico_macico.stl",category:"plantas",release:"v2"},
{id:184,name:"Vallisneria estilizada",desc:"Decoracao de fundo com base estavel.",file:"F006_vallisneria_estilizada.stl",category:"plantas",release:"v2"},
{id:185,name:"Samambaia robusta",desc:"Decoracao de fundo com base estavel.",file:"F007_samambaia_robusta.stl",category:"plantas",release:"v2"},
{id:186,name:"Musgo em pedra",desc:"Decoracao de fundo com base estavel.",file:"F008_musgo_em_pedra.stl",category:"plantas",release:"v2"},
{id:187,name:"Anubia de tres folhas",desc:"Decoracao de fundo com base estavel.",file:"F009_anubia_de_tres_folhas.stl",category:"plantas",release:"v2"},
{id:188,name:"Echinodorus em roseta",desc:"Decoracao de fundo com base estavel.",file:"F010_echinodorus_em_roseta.stl",category:"plantas",release:"v2"},
{id:189,name:"Elodea geometrica",desc:"Decoracao de fundo com base estavel.",file:"F011_elodea_geometrica.stl",category:"plantas",release:"v2"},
{id:190,name:"Cabomba em leques",desc:"Decoracao de fundo com base estavel.",file:"F012_cabomba_em_leques.stl",category:"plantas",release:"v2"},
{id:191,name:"Higrofila estilizada",desc:"Decoracao de fundo com base estavel.",file:"F013_higrofila_estilizada.stl",category:"plantas",release:"v2"},
{id:192,name:"Cryptocoryne ondulada",desc:"Decoracao de fundo com base estavel.",file:"F014_cryptocoryne_ondulada.stl",category:"plantas",release:"v2"},
{id:193,name:"Espada amazonica",desc:"Decoracao de fundo com base estavel.",file:"F015_espada_amazonica.stl",category:"plantas",release:"v2"},
{id:194,name:"Tapete de musgo",desc:"Decoracao de fundo com base estavel.",file:"F016_tapete_de_musgo.stl",category:"plantas",release:"v2"},
{id:195,name:"Bola de musgo",desc:"Decoracao de fundo com base estavel.",file:"F017_bola_de_musgo.stl",category:"plantas",release:"v2"},
{id:196,name:"Musgo em almofadas",desc:"Decoracao de fundo com base estavel.",file:"F018_musgo_em_almofadas.stl",category:"plantas",release:"v2"},
{id:197,name:"Raiz com broto",desc:"Decoracao de fundo com base estavel.",file:"F019_raiz_com_broto.stl",category:"plantas",release:"v2"},
{id:198,name:"Folha enrolada aberta",desc:"Decoracao de fundo com base estavel.",file:"F020_folha_enrolada_aberta.stl",category:"plantas",release:"v2"},
{id:199,name:"Folhagem em cascata",desc:"Decoracao de fundo com base estavel.",file:"F021_folhagem_em_cascata.stl",category:"plantas",release:"v2"},
{id:200,name:"Junco de hastes",desc:"Decoracao de fundo com base estavel.",file:"F022_junco_de_hastes.stl",category:"plantas",release:"v2"},
{id:201,name:"Trevo aquatico",desc:"Decoracao de fundo com base estavel.",file:"F023_trevo_aquatico.stl",category:"plantas",release:"v2"},
{id:202,name:"Samambaia sobre tronco",desc:"Decoracao de fundo com base estavel.",file:"F024_samambaia_sobre_tronco.stl",category:"plantas",release:"v2"},
{id:203,name:"Jardim de folhas baixas",desc:"Decoracao de fundo com base estavel.",file:"F025_jardim_de_folhas_baixas.stl",category:"plantas",release:"v2"},
{id:204,name:"Pedra zen empilhada",desc:"Decoracao de fundo com base estavel.",file:"G001_pedra_zen_empilhada.stl",category:"pedras",release:"v2"},
{id:205,name:"Tronco com cavidade atravessavel",desc:"Decoracao de fundo com base estavel.",file:"G002_tronco_com_cavidade_atravessavel.stl",category:"pedras",release:"v2"},
{id:206,name:"Raiz entrelacada aberta",desc:"Decoracao de fundo com base estavel.",file:"G003_raiz_entrelacada_aberta.stl",category:"pedras",release:"v2"},
{id:207,name:"Rocha facetada",desc:"Decoracao de fundo com base estavel.",file:"G004_rocha_facetada.stl",category:"pedras",release:"v2"},
{id:208,name:"Laje plana",desc:"Decoracao de fundo com base estavel.",file:"G005_laje_plana.stl",category:"pedras",release:"v2"},
{id:209,name:"Tronco bifurcado",desc:"Decoracao de fundo com base estavel.",file:"G006_tronco_bifurcado.stl",category:"pedras",release:"v2"},
{id:210,name:"Rocha com musgo",desc:"Decoracao de fundo com base estavel.",file:"G007_rocha_com_musgo.stl",category:"pedras",release:"v2"},
{id:211,name:"Pedra com tunel",desc:"Decoracao de fundo com base estavel.",file:"G008_pedra_com_tunel.stl",category:"pedras",release:"v2"},
{id:212,name:"Arco natural",desc:"Decoracao de fundo com base estavel.",file:"G009_arco_natural.stl",category:"pedras",release:"v2"},
{id:213,name:"Raiz de mangue",desc:"Decoracao de fundo com base estavel.",file:"G010_raiz_de_mangue.stl",category:"pedras",release:"v2"},
{id:214,name:"Seixos em trio",desc:"Decoracao de fundo com base estavel.",file:"G011_seixos_em_trio.stl",category:"pedras",release:"v2"},
{id:215,name:"Pedra de rio alongada",desc:"Decoracao de fundo com base estavel.",file:"G012_pedra_de_rio_alongada.stl",category:"pedras",release:"v2"},
{id:216,name:"Monolito de basalto",desc:"Decoracao de fundo com base estavel.",file:"G013_monolito_de_basalto.stl",category:"pedras",release:"v2"},
{id:217,name:"Cristais robustos",desc:"Decoracao de fundo com base estavel.",file:"G014_cristais_robustos.stl",category:"pedras",release:"v2"},
{id:218,name:"Tronco caido macico",desc:"Decoracao de fundo com base estavel.",file:"G015_tronco_caido_macico.stl",category:"pedras",release:"v2"},
{id:219,name:"Toco fechado",desc:"Decoracao de fundo com base estavel.",file:"G016_toco_fechado.stl",category:"pedras",release:"v2"},
{id:220,name:"Raiz em ponte",desc:"Decoracao de fundo com base estavel.",file:"G017_raiz_em_ponte.stl",category:"pedras",release:"v2"},
{id:221,name:"Pedra com estratos",desc:"Decoracao de fundo com base estavel.",file:"G018_pedra_com_estratos.stl",category:"pedras",release:"v2"},
{id:222,name:"Rocha vulcanica macica",desc:"Decoracao de fundo com base estavel.",file:"G019_rocha_vulcanica_macica.stl",category:"pedras",release:"v2"},
{id:223,name:"Laje com coluna",desc:"Decoracao de fundo com base estavel.",file:"G020_laje_com_coluna.stl",category:"pedras",release:"v2"},
{id:224,name:"Dupla de pedras zen",desc:"Decoracao de fundo com base estavel.",file:"G021_dupla_de_pedras_zen.stl",category:"pedras",release:"v2"},
{id:225,name:"Canyon atravessavel",desc:"Decoracao de fundo com base estavel.",file:"G022_canyon_atravessavel.stl",category:"pedras",release:"v2"},
{id:226,name:"Rocha com arco frontal",desc:"Decoracao de fundo com base estavel.",file:"G023_rocha_com_arco_frontal.stl",category:"pedras",release:"v2"},
{id:227,name:"Tronco curto com nos",desc:"Decoracao de fundo com base estavel.",file:"G024_tronco_curto_com_nos.stl",category:"pedras",release:"v2"},
{id:228,name:"Galho em Y",desc:"Decoracao de fundo com base estavel.",file:"G025_galho_em_y.stl",category:"pedras",release:"v2"},
{id:229,name:"Galho em tridente",desc:"Decoracao de fundo com base estavel.",file:"G026_galho_em_tridente.stl",category:"pedras",release:"v2"},
{id:230,name:"Raiz serpenteante",desc:"Decoracao de fundo com base estavel.",file:"G027_raiz_serpenteante.stl",category:"pedras",release:"v2"},
{id:231,name:"Pedra em escudo",desc:"Decoracao de fundo com base estavel.",file:"G028_pedra_em_escudo.stl",category:"pedras",release:"v2"},
{id:232,name:"Pedra com crista",desc:"Decoracao de fundo com base estavel.",file:"G029_pedra_com_crista.stl",category:"pedras",release:"v2"},
{id:233,name:"Tronco com ramos laterais",desc:"Decoracao de fundo com base estavel.",file:"G030_tronco_com_ramos_laterais.stl",category:"pedras",release:"v2"},
{id:234,name:"Rocha mesa",desc:"Decoracao de fundo com base estavel.",file:"G031_rocha_mesa.stl",category:"pedras",release:"v2"},
{id:235,name:"Rocha inclinada",desc:"Decoracao de fundo com base estavel.",file:"G032_rocha_inclinada.stl",category:"pedras",release:"v2"},
{id:236,name:"Campo de seixos baixos",desc:"Decoracao de fundo com base estavel.",file:"G033_campo_de_seixos_baixos.stl",category:"pedras",release:"v2"},
{id:237,name:"Pedestal de rocha",desc:"Decoracao de fundo com base estavel.",file:"G034_pedestal_de_rocha.stl",category:"pedras",release:"v2"},
{id:238,name:"Tunel sob tronco achatado",desc:"Decoracao de fundo com base estavel.",file:"G035_tunel_sob_tronco_achatado.stl",category:"pedras",release:"v2"},
{id:239,name:"Raizes radiais",desc:"Decoracao de fundo com base estavel.",file:"G036_raizes_radiais.stl",category:"pedras",release:"v2"},
{id:240,name:"Rocha com platô",desc:"Decoracao de fundo com base estavel.",file:"G037_rocha_com_plato.stl",category:"pedras",release:"v2"},
{id:241,name:"Troncos cruzados macicos",desc:"Decoracao de fundo com base estavel.",file:"G038_troncos_cruzados_macicos.stl",category:"pedras",release:"v2"},
{id:242,name:"Pedra dupla com galeria",desc:"Decoracao de fundo com base estavel.",file:"G039_pedra_dupla_com_galeria.stl",category:"pedras",release:"v2"},
{id:243,name:"Paisagem de rocha e raiz",desc:"Decoracao de fundo com base estavel.",file:"G040_paisagem_de_rocha_e_raiz.stl",category:"pedras",release:"v2"}
];

// ── 210 FDM models placeholder ──
const FDM_MODELS=[
{id:1,code:"A001",name:"Termometro decorativo com alojamento",desc:"Alojamento para sensor real externo de 6 mm; nao mede temperatura sozinho.",file:"A001_termometro_decorativo_com_alojamento.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"32.0x6.0x110.0 mm",release:"v3"},
{id:2,code:"A002",name:"Alimentador rotativo para motor",desc:"Tambor dosador e tampa separados. Requer motor com eixo 5 mm, temporizador e fixacao; testar dose a seco. Reservatorio fixo; disco inferior motorizado alinha/desalinha portas de 8 mm. Fixar disco no eixo e manter 0.3 mm de folga axial.",file:"A002_alimentador_rotativo_para_motor.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"195.5x28.0x56.0 mm",release:"v3"},
{id:3,code:"A003",name:"Divisoria perfurada",desc:"Painel e dois pes; furos de 7 mm exigem avaliar tamanho da fauna.",file:"A003_divisoria_perfurada.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"130.0x10.0x122.5 mm",release:"v3"},
{id:4,code:"A004",name:"Caverna ceramica estilizada",desc:"Tunel de diametro interno 26 mm aberto nas duas pontas.",file:"A004_caverna_ceramica_estilizada.stl",category:"aquario-fdm",support:"Sim (teto interno do tunel)",infill:20,dims:"80.0x34.0x70.0 mm",release:"v3"},
{id:5,code:"A005",name:"Base niveladora escalonada",desc:"Seis patamares de 3 a 13 mm para apoiar equipamentos.",file:"A005_base_niveladora_escalonada.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"72.0x13.0x50.0 mm",release:"v3"},
{id:6,code:"A006",name:"Porta-filtro de borda",desc:"Borda nominal 10 mm; confira espessura do vidro.",file:"A006_porta_filtro_de_borda.stl",category:"aquario-fdm",support:"Sim (ponte do gancho)",infill:20,dims:"65.0x65.0x69.5 mm",release:"v3"},
{id:7,code:"A007",name:"Suporte para planta aquatica",desc:"Cesto aberto para rizoma, sem cobrir a coroa.",file:"A007_suporte_para_planta_aquatica.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"72.0x30.0x65.0 mm",release:"v3"},
{id:8,code:"A008",name:"Difusor com entrada de ar 4mm",desc:"Entrada axial inferior 4 mm; bolhas grossas. Corpo deve ser estanque.",file:"A008_difusor_com_entrada_de_ar_4mm.stl",category:"aquario-fdm",support:"Não",infill:20,dims:"65.0x28.0x65.0 mm",release:"v3"},
{id:9,code:"A009",name:"Esconderijo cilindrico",desc:"Interior 26 mm; ajustar ao porte adulto dos animais.",file:"A009_esconderijo_cilindrico.stl",category:"aquario-fdm",support:"Sim (teto do tunel)",infill:20,dims:"70.0x34.0x75.0 mm",release:"v3"},
{id:10,code:"A010",name:"Gruta dupla atravessavel",desc:"Duas galerias com duas saidas cada.",file:"A010_gruta_dupla_atravessavel.stl",category:"aquario-fdm",support:"Sim (tetos das galerias)",infill:20,dims:"80.0x38.0x56.0 mm",release:"v3"},
{id:11,code:"B001",name:"Moldura geometrica",desc:"Foto nominal 80x110 mm; fixar por tras com fita ou presilhas.",file:"B001_moldura_geometrica.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"130.0x4.0x125.0 mm",release:"v3"},
{id:12,code:"B002",name:"Porta-vela LED",desc:"Somente vela LED; cavidade 41 mm.",file:"B002_porta_vela_led.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"60.0x32.0x60.0 mm",release:"v3"},
{id:13,code:"B003",name:"Bowl minimalista",desc:"Recipiente decorativo para objetos secos.",file:"B003_bowl_minimalista.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"96.0x35.0x96.0 mm",release:"v3"},
{id:14,code:"B004",name:"Porta-chaves de parede",desc:"Imprimir plano; dois parafusos 4 mm.",file:"B004_porta_chaves_de_parede.stl",category:"decoracao-fdm",support:"Sim (ponta dos ganchos)",infill:20,dims:"120.0x20.0x44.0 mm",release:"v3"},
{id:15,code:"B005",name:"Vasinho mural",desc:"Fixacao por fita adequada; vaso com drenagem.",file:"B005_vasinho_mural.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"60.0x65.0x49.8 mm",release:"v3"},
{id:16,code:"B006",name:"Suporte celular",desc:"Berco livre 15 mm; orientar plano na base.",file:"B006_suporte_celular.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"85.0x66.58x65.0 mm",release:"v3"},
{id:17,code:"B007",name:"Porta-oculos",desc:"Nariz de apoio arredondado.",file:"B007_porta_oculos.stl",category:"decoracao-fdm",support:"Sim (projecao do nariz)",infill:20,dims:"80.0x47.8x55.0 mm",release:"v3"},
{id:18,code:"B008",name:"Bandeja hexagonal",desc:"Paredes 3 mm; imprimir com boca para cima.",file:"B008_bandeja_hexagonal.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"100.0x18.0x86.6 mm",release:"v3"},
{id:19,code:"B009",name:"Porta-controle",desc:"Cavidade aproximada 60x40 mm; conferir controle.",file:"B009_porta_controle.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"85.0x65.0x65.0 mm",release:"v3"},
{id:20,code:"B010",name:"Castical LED alto",desc:"Somente vela LED.",file:"B010_castical_led_alto.stl",category:"decoracao-fdm",support:"Sim (copa)",infill:20,dims:"60.0x63.0x60.0 mm",release:"v3"},
{id:21,code:"B011",name:"Porta-incenso com inserto",desc:"Usar inserto ceramico/metalico; cinza e brasa nao devem tocar o plastico.",file:"B011_porta_incenso_com_inserto.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"120.0x16.0x35.0 mm",release:"v3"},
{id:22,code:"B012",name:"Relogio decorativo",desc:"Requer mecanismo de relogio externo com eixo de 8 mm.",file:"B012_relogio_decorativo.stl",category:"decoracao-fdm",support:"Não",infill:20,dims:"130.0x5.0x130.0 mm",release:"v3"},
{id:23,code:"B013",name:"Objeto abstrato de arcos",desc:"Escultura dupla; remova suportes no arco.",file:"B013_objeto_abstrato_de_arcos.stl",category:"decoracao-fdm",support:"Sim (arcos)",infill:20,dims:"80.0x58.0x60.0 mm",release:"v3"},
{id:24,code:"C001",name:"Vaso facetado",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C001_vaso_facetado.stl",category:"vasos",support:"Não",infill:20,dims:"69.0x65.0x69.0 mm",release:"v3"},
{id:25,code:"C002",name:"Vaso onda",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C002_vaso_onda.stl",category:"vasos",support:"Não",infill:20,dims:"71.92x62.0x71.92 mm",release:"v3"},
{id:26,code:"C003",name:"Vaso cilindrico texturizado",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C003_vaso_cilindrico_texturizado.stl",category:"vasos",support:"Não",infill:20,dims:"69.0x60.0x69.0 mm",release:"v3"},
{id:27,code:"C004",name:"Vaso suspenso",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C004_vaso_suspenso.stl",category:"vasos",support:"Sim (pes/orelhas/celulas)",infill:20,dims:"72.5x60.0x71.82 mm",release:"v3"},
{id:28,code:"C005",name:"Vaso mural",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C005_vaso_mural.stl",category:"vasos",support:"Não",infill:20,dims:"68.0x72.0x54.89 mm",release:"v3"},
{id:29,code:"C006",name:"Vaso empilhavel",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C006_vaso_empilhavel.stl",category:"vasos",support:"Não",infill:20,dims:"76.0x55.0x76.0 mm",release:"v3"},
{id:30,code:"C007",name:"Vaso minimalista alto",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C007_vaso_minimalista_alto.stl",category:"vasos",support:"Não",infill:20,dims:"55.2x90.0x55.2 mm",release:"v3"},
{id:31,code:"C008",name:"Vaso triangular",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C008_vaso_triangular.stl",category:"vasos",support:"Não",infill:20,dims:"65.55x62.0x75.69 mm",release:"v3"},
{id:32,code:"C009",name:"Vaso espiral",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C009_vaso_espiral.stl",category:"vasos",support:"Não",infill:20,dims:"66.18x65.0x66.18 mm",release:"v3"},
{id:33,code:"C010",name:"Vaso com pes",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C010_vaso_com_pes.stl",category:"vasos",support:"Sim (pes/orelhas/celulas)",infill:20,dims:"69.0x68.0x69.0 mm",release:"v3"},
{id:34,code:"C011",name:"Vaso cabeca",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C011_vaso_cabeca.stl",category:"vasos",support:"Não",infill:20,dims:"69.0x65.0x73.45 mm",release:"v3"},
{id:35,code:"C012",name:"Vaso geometrico",desc:"Furo de drenagem axial de 10 mm. Pires separado recomendado; verificar estanqueidade das paredes.",file:"C012_vaso_geometrico.stl",category:"vasos",support:"Não",infill:20,dims:"74.33x70.0x71.55 mm",release:"v3"},
{id:36,code:"C013",name:"Vaso celular Voronoi",desc:"Vaso interno continuo com drenagem axial 10 mm e casca externa em Voronoi esferico de 26 celulas.",file:"C013_vaso_celular_voronoi.stl",category:"vasos",support:"Sim (pes/orelhas/celulas)",infill:20,dims:"85.3x60.0x85.17 mm",release:"v3"},
{id:37,code:"D001",name:"Vaso duplo com camara de agua",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D001_vaso_duplo_com_camara_de_agua.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"156.0x50.0x75.72 mm",release:"v3"},
{id:38,code:"D002",name:"Vaso com passagem de mecha",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D002_vaso_com_passagem_de_mecha.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"168.0x59.0x81.72 mm",release:"v3"},
{id:39,code:"D003",name:"Caixa retangular autoirrigavel",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D003_caixa_retangular_autoirrigavel.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"205.8x68.0x70.6 mm",release:"v3"},
{id:40,code:"D004",name:"Vaso suspenso com reservatorio",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D004_vaso_suspenso_com_reservatorio.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"161.14x77.0x75.72 mm",release:"v3"},
{id:41,code:"D005",name:"Vaso torre",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D005_vaso_torre.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"168.0x140.0x81.72 mm",release:"v3"},
{id:42,code:"D006",name:"Vaso mural autoirrigavel",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D006_vaso_mural_autoirrigavel.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"180.0x70.0x91.86 mm",release:"v3"},
{id:43,code:"D007",name:"Mini estufa",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Arcos sao estrutura para filme transparente externo. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D007_mini_estufa.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"157.14x68.0x176.86 mm",release:"v3"},
{id:44,code:"D008",name:"Vaso com guia de nivel",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Guia para vareta/flutuador externo, nao inclui sensor. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D008_vaso_com_guia_de_nivel.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"182.14x77.0x81.72 mm",release:"v3"},
{id:45,code:"D009",name:"Vaso cascata",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres. Montar os vasos em niveis e interligar ladroes com tubo externo para efeito cascata.",file:"D009_vaso_cascata.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"180.0x50.0x183.98 mm",release:"v3"},
{id:46,code:"D010",name:"Vaso modular",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D010_vaso_modular.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"175.8x59.0x85.6 mm",release:"v3"},
{id:47,code:"D011",name:"Jardineira longa",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D011_jardineira_longa.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"325.8x80.0x73.6 mm",release:"v3"},
{id:48,code:"D012",name:"Vaso para ervas",desc:"Reservatorio + inserto separados; espaco entre paredes 8 mm; mecha textil externa em furo de 6 mm. Montar inserto nos ressaltos; teste de estanqueidade. Fundo do inserto a 20 mm; ladroes de 6 mm centrados a 16 mm limitam a agua abaixo do substrato. Usar pires e manter ladroes livres.",file:"D012_vaso_para_ervas.stl",category:"vasos-auto",support:"Sim (ressaltos internos e acessorios)",infill:20,dims:"180.0x77.0x98.86 mm",release:"v3"},
{id:49,code:"E001",name:"Dragao articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E001_dragao_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"168.46x22.49x62.99 mm",release:"v3"},
{id:50,code:"E002",name:"Serpente articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E002_serpente_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"197.45x11.49x14.0 mm",release:"v3"},
{id:51,code:"E003",name:"Polvo articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E003_polvo_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"141.0x37.0x141.0 mm",release:"v3"},
{id:52,code:"E004",name:"Lagarta articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E004_lagarta_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"141.0x11.49x14.0 mm",release:"v3"},
{id:53,code:"E005",name:"Peixe articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E005_peixe_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"115.0x24.8x46.99 mm",release:"v3"},
{id:54,code:"E006",name:"Cobra articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E006_cobra_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"223.45x11.49x14.0 mm",release:"v3"},
{id:55,code:"E007",name:"Escorpiao articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E007_escorpiao_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"142.46x16.96x31.92 mm",release:"v3"},
{id:56,code:"E008",name:"Centopeia articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E008_centopeia_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"193.0x11.49x31.92 mm",release:"v3"},
{id:57,code:"E009",name:"Gato com cauda movel",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E009_gato_com_cauda_movel.stl",category:"articulados",support:"Não",infill:15,dims:"103.5x52.0x28.0 mm",release:"v3"},
{id:58,code:"E010",name:"Dinossauro articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E010_dinossauro_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"142.46x16.96x21.92 mm",release:"v3"},
{id:59,code:"E011",name:"Tartaruga articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E011_tartaruga_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"103.5x52.0x36.99 mm",release:"v3"},
{id:60,code:"E012",name:"Cavalo articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E012_cavalo_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"129.5x55.0x31.92 mm",release:"v3"},
{id:61,code:"E013",name:"Raposa articulada",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E013_raposa_articulada.stl",category:"articulados",support:"Não",infill:15,dims:"129.5x52.0x28.0 mm",release:"v3"},
{id:62,code:"E014",name:"Axolotl articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E014_axolotl_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"141.0x11.49x46.99 mm",release:"v3"},
{id:63,code:"E015",name:"Camaleao articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E015_camaleao_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"155.5x52.0x28.0 mm",release:"v3"},
{id:64,code:"E016",name:"Tubarao articulado",desc:"Print-in-place: folga radial/axial minima 0.3 mm. Camada 0.16-0.20 mm, sem brim entre juntas, compensacao de pe de elefante. Pontes curtas; liberar juntas suavemente. Forma estilizada.",file:"E016_tubarao_articulado.stl",category:"articulados",support:"Não",infill:15,dims:"115.0x24.8x46.99 mm",release:"v3"},
{id:65,code:"F001",name:"Cubo tatil antiestresse",desc:"Imprimir em TPU 95A para compressibilidade; PLA produz cubo rigido.",file:"F001_cubo_tatil_antiestresse.stl",category:"sensoriais",support:"Não",infill:10,dims:"37.99x36.0x36.0 mm",release:"v3"},
{id:66,code:"F002",name:"Spinner hexagonal",desc:"Spinner, eixo e tampa separados. Eixo 8 mm em furo 8.6 mm; tampa de pressao com furo 7.8 mm, ajustar tolerancia conforme material.",file:"F002_spinner_hexagonal.stl",category:"sensoriais",support:"Não",infill:20,dims:"112.0x11.0x61.77 mm",release:"v3"},
{id:67,code:"F003",name:"Clicker de lamina",desc:"Base e lamina PETG separadas. Encaixar 10 mm da lamina no rasgo 14.6x1.5 mm. Tato/som dependem de ajuste do batente.",file:"F003_clicker_de_lamina.stl",category:"sensoriais",support:"Não",infill:20,dims:"80.0x19.0x74.5 mm",release:"v3"},
{id:68,code:"F004",name:"Bola de pressao com cones",desc:"TPU 95A, 2 perimetros, 5% infill. Base truncada.",file:"F004_bola_de_pressao_com_cones.stl",category:"sensoriais",support:"Sim (ombros da esfera)",infill:5,dims:"50.0x21.89x50.0 mm",release:"v3"},
{id:69,code:"F005",name:"Anel fidget cativo",desc:"Anel giratorio cativo com folga 0.3 mm; sem suporte.",file:"F005_anel_fidget_cativo.stl",category:"sensoriais",support:"Não",infill:20,dims:"14.0x8.0x14.0 mm",release:"v3"},
{id:70,code:"F006",name:"Spinner de dedo triplo",desc:"Spinner, eixo e tampa separados. Eixo 8 mm em furo 8.6 mm; tampa de pressao com furo 7.8 mm, ajustar tolerancia conforme material.",file:"F006_spinner_de_dedo_triplo.stl",category:"sensoriais",support:"Não",infill:20,dims:"109.98x11.0x65.23 mm",release:"v3"},
{id:71,code:"F007",name:"Labirinto com bolinha",desc:"Bola separada; labirinto aberto para inclinacao manual.",file:"F007_labirinto_com_bolinha.stl",category:"sensoriais",support:"Sim (base da bola)",infill:20,dims:"114.98x9.88x70.0 mm",release:"v3"},
{id:72,code:"F008",name:"Painel sensorial",desc:"Texturas de cones rombos e nervuras.",file:"F008_painel_sensorial.stl",category:"sensoriais",support:"Não",infill:20,dims:"120.0x8.0x80.0 mm",release:"v3"},
{id:73,code:"F009",name:"Acordeao flexivel",desc:"TPU; paredes de 1.2 mm; flexao moderada em sanfona.",file:"F009_acordeao_flexivel.stl",category:"sensoriais",support:"Não",infill:20,dims:"96.0x20.0x9.2 mm",release:"v3"},
{id:74,code:"F010",name:"Infinity cube de oito blocos",desc:"Adaptacao do Sturdy Infinity Cube de Jan Pieper (MIT), blocos de 22 mm. Camada inclusive inicial 0.20 mm, sem suporte/brim; remover micro-pontes sacrificiais. Licenca e autoria preservadas no codigo.",file:"F010_infinity_cube_de_oito_blocos.stl",category:"sensoriais",support:"Não",infill:20,dims:"91.0x22.0x45.0 mm",release:"v3"},
{id:75,code:"G001",name:"Coracao",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G001_coracao.stl",category:"chaveiros",support:"Não",infill:50,dims:"34.0x4.0x46.0 mm",release:"v3"},
{id:76,code:"G002",name:"Estrela",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G002_estrela.stl",category:"chaveiros",support:"Não",infill:50,dims:"39.8x4.0x47.92 mm",release:"v3"},
{id:77,code:"G003",name:"Caveira",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G003_caveira.stl",category:"chaveiros",support:"Não",infill:50,dims:"34.0x4.0x45.0 mm",release:"v3"},
{id:78,code:"G004",name:"Cogumelo",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G004_cogumelo.stl",category:"chaveiros",support:"Não",infill:50,dims:"44.0x4.0x47.0 mm",release:"v3"},
{id:79,code:"G005",name:"Pata de animal",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G005_pata_de_animal.stl",category:"chaveiros",support:"Não",infill:50,dims:"37.0x4.0x45.0 mm",release:"v3"},
{id:80,code:"G006",name:"Raposa",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G006_raposa.stl",category:"chaveiros",support:"Não",infill:50,dims:"40.0x4.0x46.0 mm",release:"v3"},
{id:81,code:"G007",name:"Dragao mini",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G007_dragao_mini.stl",category:"chaveiros",support:"Não",infill:50,dims:"47.0x4.0x42.0 mm",release:"v3"},
{id:82,code:"G008",name:"Cactus",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G008_cactus.stl",category:"chaveiros",support:"Não",infill:50,dims:"34.0x4.0x50.0 mm",release:"v3"},
{id:83,code:"G009",name:"Home",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G009_home.stl",category:"chaveiros",support:"Não",infill:50,dims:"70.0x4.0x41.0 mm",release:"v3"},
{id:84,code:"G010",name:"Inicial parametrica",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G010_inicial_parametrica.stl",category:"chaveiros",support:"Não",infill:50,dims:"44.0x4.0x47.0 mm",release:"v3"},
{id:85,code:"G011",name:"Chave multi-tool",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G011_chave_multi_tool.stl",category:"chaveiros",support:"Não",infill:50,dims:"66.0x4.0x37.0 mm",release:"v3"},
{id:86,code:"G012",name:"Carabiner porta-chaves",desc:"Furo de argola 6 mm. PETG para uso diario; carabiner e multi-tool apenas para chaves leves, sem carga de seguranca.",file:"G012_carabiner_porta_chaves.stl",category:"chaveiros",support:"Não",infill:50,dims:"32.0x4.0x55.0 mm",release:"v3"},
{id:87,code:"H001",name:"Abajur celular esferico",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura. Rede de Voronoi esferico de 26 celulas; abertura inferior livre 62 mm.",file:"H001_abajur_celular_esferico.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"85.3x61.0x85.17 mm",release:"v3"},
{id:88,code:"H002",name:"Abajur conico geometrico",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H002_abajur_conico_geometrico.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"92.71x82.0x92.71 mm",release:"v3"},
{id:89,code:"H003",name:"Abajur espiral",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H003_abajur_espiral.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"92.71x84.0x92.71 mm",release:"v3"},
{id:90,code:"H004",name:"Abajur hexagonal",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H004_abajur_hexagonal.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"92.71x86.0x80.92 mm",release:"v3"},
{id:91,code:"H005",name:"Abajur floral",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H005_abajur_floral.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"93.92x72.0x88.0 mm",release:"v3"},
{id:92,code:"H006",name:"Abajur cilindrico com ranhuras",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H006_abajur_cilindrico_com_ranhuras.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"92.0x80.0x92.0 mm",release:"v3"},
{id:93,code:"H007",name:"Abajur lanterna",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H007_abajur_lanterna.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"80.0x88.0x80.0 mm",release:"v3"},
{id:94,code:"H008",name:"Abajur facetado",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H008_abajur_facetado.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"92.71x94.0x92.71 mm",release:"v3"},
{id:95,code:"H009",name:"Abajur pendente",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H009_abajur_pendente.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"96.0x72.0x96.0 mm",release:"v3"},
{id:96,code:"H010",name:"Arandela mural",desc:"Abertura superior nominal 40 mm para anel E27; ventilacao lateral aberta. So LED de baixa potencia. Bocal, cabo e adaptador E14 externos; conferir retencao mecanica e temperatura.",file:"H010_arandela_mural.stl",category:"abajures",support:"Sim (anel superior e ornamentos)",infill:15,dims:"76.0x80.0x83.94 mm",release:"v3"},
{id:97,code:"I001",name:"Tigela antiderrubamento",desc:"Usar como suporte para tigela inox removivel; base larga.",file:"I001_tigela_antiderrubamento.stl",category:"pet",support:"Não",infill:20,dims:"120.0x35.0x120.0 mm",release:"v3"},
{id:98,code:"I002",name:"Suporte duplo de tigelas",desc:"Recebe duas cubas inox de aproximadamente 74 mm.",file:"I002_suporte_duplo_de_tigelas.stl",category:"pet",support:"Não",infill:20,dims:"190.0x36.0x95.0 mm",release:"v3"},
{id:99,code:"I003",name:"Brinquedo interativo para gato",desc:"Bola separada, brincar sob supervisao; dimensionar bola para nao ser engolida.",file:"I003_brinquedo_interativo_para_gato.stl",category:"pet",support:"Sim (bola)",infill:20,dims:"145.97x18.0x90.0 mm",release:"v3"},
{id:100,code:"I004",name:"Mordedor de treino para cao",desc:"Prototipo TPU de pega, nao resistente a mordida intensa; nao deixar partes destacaveis.",file:"I004_mordedor_de_treino_para_cao.stl",category:"pet",support:"Não",infill:20,dims:"99.74x15.91x35.69 mm",release:"v3"},
{id:101,code:"I005",name:"Tag de identificacao",desc:"Edite nome e contato no codigo; furo 6 mm.",file:"I005_tag_de_identificacao.stl",category:"pet",support:"Não",infill:20,dims:"48.0x4.0x28.0 mm",release:"v3"},
{id:102,code:"I006",name:"Gancho para coleira",desc:"Fixacao por dois parafusos; nao usar como ponto de contencao do animal.",file:"I006_gancho_para_coleira.stl",category:"pet",support:"Sim (gancho)",infill:20,dims:"50.0x21.0x85.0 mm",release:"v3"},
{id:103,code:"I007",name:"Porta-saquinho higienico",desc:"Caixa aberta com tampa separada para fita/fecho elastico.",file:"I007_porta_saquinho_higienico.stl",category:"pet",support:"Não",infill:20,dims:"75.0x30.0x100.0 mm",release:"v3"},
{id:104,code:"I008",name:"Caixa para cama de cachorro",desc:"Caixa pequena para almofada; dimensoes uteis 224x184 mm. Aumentar apenas conforme mesa.",file:"I008_caixa_para_cama_de_cachorro.stl",category:"pet",support:"Não",infill:20,dims:"230.0x35.0x190.0 mm",release:"v3"},
{id:105,code:"I009",name:"Escovinha facial",desc:"TPU macio; pontas arredondar e verificar antes de contato com o animal.",file:"I009_escovinha_facial.stl",category:"pet",support:"Não",infill:20,dims:"65.0x16.98x40.0 mm",release:"v3"},
{id:106,code:"I010",name:"Suporte para fonte de agua",desc:"Berco para fonte comercial de diametro 110 mm, com saida de cabo.",file:"I010_suporte_para_fonte_de_agua.stl",category:"pet",support:"Não",infill:20,dims:"140.0x12.0x140.0 mm",release:"v3"},
{id:107,code:"I011",name:"Comedouro lento",desc:"Usar material/processo adequado ao contato previsto; limpar entre usos.",file:"I011_comedouro_lento.stl",category:"pet",support:"Não",infill:20,dims:"140.0x25.0x100.0 mm",release:"v3"},
{id:108,code:"I012",name:"Brinquedo recheavel cônico",desc:"TPU; prototipo recheavel, supervisao. Interior aberto para lavagem.",file:"I012_brinquedo_recheavel_conico.stl",category:"pet",support:"Não",infill:20,dims:"60.0x65.0x60.0 mm",release:"v3"},
{id:109,code:"J001",name:"Urso",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J001_urso.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:110,code:"J002",name:"Lobo",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J002_lobo.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"89.4x56.0x55.0 mm",release:"v3"},
{id:111,code:"J003",name:"Raposa",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J003_raposa.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"89.41x58.0x55.0 mm",release:"v3"},
{id:112,code:"J004",name:"Coruja",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J004_coruja.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"65.0x55.89x50.0 mm",release:"v3"},
{id:113,code:"J005",name:"Veado com chifres",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J005_veado_com_chifres.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x65.45x55.0 mm",release:"v3"},
{id:114,code:"J006",name:"Leao",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J006_leao.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:115,code:"J007",name:"Tigre",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J007_tigre.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:116,code:"J008",name:"Elefante",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J008_elefante.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:117,code:"J009",name:"Macaco",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J009_macaco.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:118,code:"J010",name:"Golfinho",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J010_golfinho.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"89.43x43.49x55.0 mm",release:"v3"},
{id:119,code:"J011",name:"Baleia",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J011_baleia.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.35x43.49x55.0 mm",release:"v3"},
{id:120,code:"J012",name:"Tubarao",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J012_tubarao.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"87.4x43.49x55.0 mm",release:"v3"},
{id:121,code:"J013",name:"Aguia com asas abertas",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J013_aguia_com_asas_abertas.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x52.92x78.99 mm",release:"v3"},
{id:122,code:"J014",name:"Passaro",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J014_passaro.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x52.92x55.0 mm",release:"v3"},
{id:123,code:"J015",name:"Cobra enrolada",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J015_cobra_enrolada.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x30.52x55.17 mm",release:"v3"},
{id:124,code:"J016",name:"Panda",desc:"Escultura de anatomia simplificada em volumes arredondados; nao e digitalizacao realista. Camada 0.12-0.16 mm.",file:"J016_panda.stl",category:"animais",support:"Sim (queixo, cauda, patas, asas/chifres)",infill:15,dims:"85.0x51.96x55.0 mm",release:"v3"},
{id:125,code:"K001",name:"Peao giratorio",desc:"Cone externo de 45 graus; brim externo recomendado na ponta de 2 mm. Lixar a ponta e equilibrar apos imprimir.",file:"K001_peao_giratorio.stl",category:"brinquedos",support:"Não",infill:20,dims:"28.0x35.0x28.0 mm",release:"v3"},
{id:126,code:"K002",name:"Piao com alojamentos magneticos",desc:"Ima externo 6x3 mm deve ficar permanentemente encapsulado, longe de criancas pequenas.",file:"K002_piao_com_alojamentos_magneticos.stl",category:"brinquedos",support:"Não",infill:20,dims:"40.0x41.0x40.0 mm",release:"v3"},
{id:127,code:"K003",name:"Domino conjunto 28 pecas",desc:"28 pecas soltas; relevos superiores indicam valores 0 a 6.",file:"K003_domino_conjunto_28_pecas.stl",category:"brinquedos",support:"Não",infill:20,dims:"170.0x6.0x175.0 mm",release:"v3"},
{id:128,code:"K004",name:"Labirinto 3D de niveis",desc:"Bola separada, pista aberta em alturas progressivas.",file:"K004_labirinto_3d_de_niveis.stl",category:"brinquedos",support:"Sim (bola)",infill:20,dims:"124.98x19.0x80.0 mm",release:"v3"},
{id:129,code:"K005",name:"Boneco articulado",desc:"Boneco segmentado plano; juntas cativas de 0.3 mm.",file:"K005_boneco_articulado.stl",category:"brinquedos",support:"Não",infill:20,dims:"119.45x11.49x31.92 mm",release:"v3"},
{id:130,code:"K006",name:"Helice giratoria",desc:"Helice e eixo separados; montar e girar manualmente.",file:"K006_helice_giratoria.stl",category:"brinquedos",support:"Não",infill:20,dims:"93.45x12.0x67.93 mm",release:"v3"},
{id:131,code:"K007",name:"Boliche mini",desc:"Nove pinos e bola; bola com suporte ou dividir no fatiador.",file:"K007_boliche_mini.stl",category:"brinquedos",support:"Sim (bola e cabeca dos pinos)",infill:20,dims:"96.95x23.98x64.0 mm",release:"v3"},
{id:132,code:"K008",name:"Frisbee modular dobravel",desc:"Quatro setores; unir com fita textil flexivel por baixo. Nao inclui dobradica print-in-place.",file:"K008_frisbee_modular_dobravel.stl",category:"brinquedos",support:"Não",infill:20,dims:"115.0x4.0x115.0 mm",release:"v3"},
{id:133,code:"K009",name:"Catapulta manual de colher",desc:"Conjunto de prototipo; requer elastico externo e eixo. Usar somente projeteis de espuma.",file:"K009_catapulta_manual_de_colher.stl",category:"brinquedos",support:"Sim (alojamentos opcionais)",infill:20,dims:"133.0x45.0x162.5 mm",release:"v3"},
{id:134,code:"K010",name:"Arco e flecha de brinquedo",desc:"Arco PETG para cordao elastico externo; flecha com ponta larga para espuma, baixa energia.",file:"K010_arco_e_flecha_de_brinquedo.stl",category:"brinquedos",support:"Não",infill:20,dims:"78.92x6.0x115.7 mm",release:"v3"},
{id:135,code:"K011",name:"Caracol de pista",desc:"Miniatura deslizante; base plana acompanha pistas largas.",file:"K011_caracol_de_pista.stl",category:"brinquedos",support:"Não",infill:20,dims:"65.0x30.87x35.0 mm",release:"v3"},
{id:136,code:"K012",name:"Matrioska tres tamanhos",desc:"Seis pecas: tres copos e tres tampas, encaixe de sobreposicao por borda externa.",file:"K012_matrioska_tres_tamanhos.stl",category:"brinquedos",support:"Sim (tetos internos das tampas)",infill:20,dims:"198.0x40.0x134.0 mm",release:"v3"},
{id:137,code:"L001",name:"Torre redonda",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L001_torre_redonda.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"40.0x62.0x38.64 mm",release:"v3"},
{id:138,code:"L002",name:"Torre quadrada com ameias",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L002_torre_quadrada_com_ameias.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"40.0x65.0x38.64 mm",release:"v3"},
{id:139,code:"L003",name:"Portao com grade",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L003_portao_com_grade.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"75.0x65.0x20.0 mm",release:"v3"},
{id:140,code:"L004",name:"Muro com escada",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L004_muro_com_escada.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"90.0x50.0x29.0 mm",release:"v3"},
{id:141,code:"L005",name:"Castelo mini completo",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L005_castelo_mini_completo.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"130.0x52.0x100.0 mm",release:"v3"},
{id:142,code:"L006",name:"Catedral gotica",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L006_catedral_gotica.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"118.0x110.0x50.0 mm",release:"v3"},
{id:143,code:"L007",name:"Farol medieval",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L007_farol_medieval.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"54.0x110.0x54.0 mm",release:"v3"},
{id:144,code:"L008",name:"Cabana de pedra",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L008_cabana_de_pedra.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"80.0x80.97x58.0 mm",release:"v3"},
{id:145,code:"L009",name:"Ponte levadica modular",desc:"Tabuleiro separado, unir com cordao externo nas torres.",file:"L009_ponte_levadica_modular.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"120.0x62.0x114.32 mm",release:"v3"},
{id:146,code:"L010",name:"Calabouco",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L010_calabouco.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"90.0x35.0x75.0 mm",release:"v3"},
{id:147,code:"L011",name:"Masmorra com pilares",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L011_masmorra_com_pilares.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"100.0x50.0x90.0 mm",release:"v3"},
{id:148,code:"L012",name:"Fortaleza octogonal",desc:"Miniatura arquitetonica; detalhes robustos para bico 0.4 mm.",file:"L012_fortaleza_octogonal.stl",category:"castelos",support:"Sim (arcos, tetos e pontes)",infill:15,dims:"140.0x80.0x130.0 mm",release:"v3"},
{id:149,code:"M001",name:"Busto abstrato",desc:"Escultura matematica; camada 0.16 mm.",file:"M001_busto_abstrato.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"65.0x65.79x50.0 mm",release:"v3"},
{id:150,code:"M002",name:"Forma organica torcida",desc:"Escultura matematica; camada 0.16 mm.",file:"M002_forma_organica_torcida.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"43.48x80.0x45.31 mm",release:"v3"},
{id:151,code:"M003",name:"Esfera celular",desc:"Escultura matematica; camada 0.16 mm.",file:"M003_esfera_celular.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"95.0x84.13x95.0 mm",release:"v3"},
{id:152,code:"M004",name:"Fita de Mobius solida",desc:"Escultura matematica; camada 0.16 mm.",file:"M004_fita_de_mobius_solida.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"80.0x21.67x80.0 mm",release:"v3"},
{id:153,code:"M005",name:"No torus parametrico",desc:"Escultura matematica; camada 0.16 mm.",file:"M005_no_torus_parametrico.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"80.0x27.94x80.0 mm",release:"v3"},
{id:154,code:"M006",name:"Esponja Menger nivel 2",desc:"Escultura matematica; camada 0.16 mm.",file:"M006_esponja_menger_nivel_2.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"54.0x54.0x54.0 mm",release:"v3"},
{id:155,code:"M007",name:"Hipercubo projetado",desc:"Escultura matematica; camada 0.16 mm.",file:"M007_hipercubo_projetado.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"70.0x56.96x70.0 mm",release:"v3"},
{id:156,code:"M008",name:"Garrafa Klein escultorica",desc:"Garrafa Klein imersa: pescoco retorna atraves da parede lateral. Escultura com auto-intersecao geometrica prevista; nao e recipiente selado.",file:"M008_garrafa_klein_escultorica.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"85.38x83.88x60.0 mm",release:"v3"},
{id:157,code:"M009",name:"Monumento abstrato",desc:"Escultura matematica; camada 0.16 mm.",file:"M009_monumento_abstrato.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"75.0x75.0x55.0 mm",release:"v3"},
{id:158,code:"M010",name:"Face fragmentada",desc:"Escultura matematica; camada 0.16 mm.",file:"M010_face_fragmentada.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"80.0x63.34x50.0 mm",release:"v3"},
{id:159,code:"M011",name:"Espiral dupla helicoidal",desc:"Escultura matematica; camada 0.16 mm.",file:"M011_espiral_dupla_helicoidal.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"65.0x66.94x65.0 mm",release:"v3"},
{id:160,code:"M012",name:"Forma biomorfica",desc:"Escultura matematica; camada 0.16 mm.",file:"M012_forma_biomorfica.stl",category:"esculturas",support:"Sim (curvas, cavidades e travessas)",infill:15,dims:"75.0x71.9x60.0 mm",release:"v3"},
{id:161,code:"N001",name:"Crucifixo de parede",desc:"Peca decorativa; base plana na mesa.",file:"N001_crucifixo_de_parede.stl",category:"religiao",support:"Não",infill:20,dims:"70.0x10.97x100.0 mm",release:"v3"},
{id:162,code:"N002",name:"Cruz de mesa",desc:"Peca decorativa; base plana na mesa.",file:"N002_cruz_de_mesa.stl",category:"religiao",support:"Sim (bracos e teto)",infill:20,dims:"65.0x84.0x45.0 mm",release:"v3"},
{id:163,code:"N003",name:"Nossa Senhora em silhueta",desc:"Peca decorativa; base plana na mesa.",file:"N003_nossa_senhora_em_silhueta.stl",category:"religiao",support:"Não",infill:20,dims:"60.0x9.0x72.5 mm",release:"v3"},
{id:164,code:"N004",name:"Porta-terco",desc:"Peca decorativa; base plana na mesa.",file:"N004_porta_terco.stl",category:"religiao",support:"Sim (bracos e teto)",infill:20,dims:"95.0x20.0x45.0 mm",release:"v3"},
{id:165,code:"N005",name:"Castical religioso LED",desc:"Somente vela LED.",file:"N005_castical_religioso_led.stl",category:"religiao",support:"Sim (bracos e teto)",infill:20,dims:"64.0x52.0x64.0 mm",release:"v3"},
{id:166,code:"N006",name:"Porta-incenso cruz",desc:"Inserto ceramico ou metalico de 8 mm obrigatorio para calor/brasa.",file:"N006_porta_incenso_cruz.stl",category:"religiao",support:"Não",infill:20,dims:"90.0x17.0x115.0 mm",release:"v3"},
{id:167,code:"N007",name:"Oratorio mini",desc:"Peca decorativa; base plana na mesa.",file:"N007_oratorio_mini.stl",category:"religiao",support:"Sim (bracos e teto)",infill:20,dims:"75.0x95.0x40.0 mm",release:"v3"},
{id:168,code:"N008",name:"Medalha inspirada em Sao Bento",desc:"Medalha devocional simplificada; nao reproduz todas as inscricoes canonicas.",file:"N008_medalha_inspirada_em_sao_bento.stl",category:"religiao",support:"Não",infill:20,dims:"64.0x5.0x64.0 mm",release:"v3"},
{id:169,code:"N009",name:"Estrela de Davi",desc:"Peca decorativa; base plana na mesa.",file:"N009_estrela_de_davi.stl",category:"religiao",support:"Não",infill:20,dims:"60.0x5.0x51.96 mm",release:"v3"},
{id:170,code:"N010",name:"Simbolo Om",desc:"Simbolo Om vetorizado no proprio codigo, sem dependencia de fonte Devanagari externa.",file:"N010_simbolo_om.stl",category:"religiao",support:"Não",infill:20,dims:"65.0x5.0x55.0 mm",release:"v3"},
{id:171,code:"O001",name:"Carro de corrida F1",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O001_carro_de_corrida_f1.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"75.0x35.0x43.0 mm",release:"v3"},
{id:172,code:"O002",name:"Caminhao",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O002_caminhao.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"76.5x52.0x43.0 mm",release:"v3"},
{id:173,code:"O003",name:"Moto",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O003_moto.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"74.0x30.94x9.0 mm",release:"v3"},
{id:174,code:"O004",name:"Aviao",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O004_aviao.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"83.28x35.49x86.99 mm",release:"v3"},
{id:175,code:"O005",name:"Helicoptero",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O005_helicoptero.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"76.71x38.84x27.92 mm",release:"v3"},
{id:176,code:"O006",name:"Foguete",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O006_foguete.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"43.3x95.0x50.0 mm",release:"v3"},
{id:177,code:"O007",name:"Barco a vela",desc:"Vela vertical integrada ao mastro. Decorativo; nao garante flutuacao.",file:"O007_barco_a_vela.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"100.0x74.94x60.0 mm",release:"v3"},
{id:178,code:"O008",name:"Van retro",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O008_van_retro.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"75.0x38.0x43.0 mm",release:"v3"},
{id:179,code:"O009",name:"Onibus",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O009_onibus.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"101.25x35.0x43.0 mm",release:"v3"},
{id:180,code:"O010",name:"Trem locomotiva e vagao",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O010_trem_locomotiva_e_vagao.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"75.0x50.0x108.0 mm",release:"v3"},
{id:181,code:"O011",name:"Trator",desc:"Miniatura estatica com rodas fixas; detalhes unidos.",file:"O011_trator.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"77.5x54.0x49.0 mm",release:"v3"},
{id:182,code:"O012",name:"Esportivo italiano simplificado",desc:"Miniatura generica sem marca/licenciamento, inspirada em proporcoes esportivas.",file:"O012_esportivo_italiano_simplificado.stl",category:"veiculos",support:"Sim (rodas, asas, rotores e partes suspensas)",infill:15,dims:"75.0x36.93x43.0 mm",release:"v3"},
{id:183,code:"P001",name:"Guerreiro",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P001_guerreiro.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x54.77x34.0 mm",release:"v3"},
{id:184,code:"P002",name:"Mago",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P002_mago.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x59.0x34.0 mm",release:"v3"},
{id:185,code:"P003",name:"Arqueiro",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P003_arqueiro.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"42.96x51.96x34.0 mm",release:"v3"},
{id:186,code:"P004",name:"Paladino",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P004_paladino.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x54.77x34.0 mm",release:"v3"},
{id:187,code:"P005",name:"Druida",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P005_druida.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x56.77x34.0 mm",release:"v3"},
{id:188,code:"P006",name:"Necromante",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P006_necromante.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.96x59.0x34.0 mm",release:"v3"},
{id:189,code:"P007",name:"Dragao grande",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P007_dragao_grande.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"120.0x72.45x100.0 mm",release:"v3"},
{id:190,code:"P008",name:"Goblin",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P008_goblin.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x39.16x34.0 mm",release:"v3"},
{id:191,code:"P009",name:"Esqueleto",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P009_esqueleto.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.96x48.96x34.0 mm",release:"v3"},
{id:192,code:"P010",name:"Orc guerreiro",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P010_orc_guerreiro.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x54.77x34.0 mm",release:"v3"},
{id:193,code:"P011",name:"Cavaleiro",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P011_cavaleiro.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x50.0x34.0 mm",release:"v3"},
{id:194,code:"P012",name:"Elfo",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P012_elfo.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.96x48.97x34.0 mm",release:"v3"},
{id:195,code:"P013",name:"Anao",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P013_anao.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"34.0x43.81x34.0 mm",release:"v3"},
{id:196,code:"P014",name:"Tiles hex plano e floresta",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P014_tiles_hex_plano_e_floresta.stl",category:"rpg",support:"Sim (personagens, copas e relevos)",infill:15,dims:"125.0x42.0x51.96 mm",release:"v3"},
{id:197,code:"P015",name:"Porta-dados",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P015_porta_dados.stl",category:"rpg",support:"Não",infill:15,dims:"110.0x22.0x75.0 mm",release:"v3"},
{id:198,code:"P016",name:"Caixa de dados decorada",desc:"Miniatura estilizada para mesa; base 34 mm nos personagens. Caixa com tampa separada; conferir folga antes de escalar.",file:"P016_caixa_de_dados_decorada.stl",category:"rpg",support:"Não",infill:15,dims:"105.4x30.0x172.7 mm",release:"v3"},
{id:199,code:"Q001",name:"Porta-lata simples",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q001_porta_lata_simples.stl",category:"porta-latas",support:"Não",infill:20,dims:"75.0x65.0x75.0 mm",release:"v3"},
{id:200,code:"Q002",name:"Porta-lata com alca",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q002_porta_lata_com_alca.stl",category:"porta-latas",support:"Sim (alca, inclinacao e ornamentos)",infill:20,dims:"93.0x65.0x75.0 mm",release:"v3"},
{id:201,code:"Q003",name:"Porta-lata retro",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q003_porta_lata_retro.stl",category:"porta-latas",support:"Não",infill:20,dims:"78.0x65.0x78.0 mm",release:"v3"},
{id:202,code:"Q004",name:"Rack para seis latas",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q004_rack_para_seis_latas.stl",category:"porta-latas",support:"Não",infill:20,dims:"235.0x24.0x155.0 mm",release:"v3"},
{id:203,code:"Q005",name:"Suporte inclinado",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q005_suporte_inclinado.stl",category:"porta-latas",support:"Sim (alca, inclinacao e ornamentos)",infill:20,dims:"103.05x92.49x95.0 mm",release:"v3"},
{id:204,code:"Q006",name:"Porta-lata caveira",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q006_porta_lata_caveira.stl",category:"porta-latas",support:"Sim (alca, inclinacao e ornamentos)",infill:20,dims:"75.0x65.0x76.46 mm",release:"v3"},
{id:205,code:"Q007",name:"Porta-lata dragao",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q007_porta_lata_dragao.stl",category:"porta-latas",support:"Não",infill:20,dims:"83.88x65.0x75.0 mm",release:"v3"},
{id:206,code:"Q008",name:"Rack mural tres latas",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q008_rack_mural_tres_latas.stl",category:"porta-latas",support:"Não",infill:20,dims:"230.0x75.0x79.5 mm",release:"v3"},
{id:207,code:"Q009",name:"Cooler sleeve",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q009_cooler_sleeve.stl",category:"porta-latas",support:"Não",infill:20,dims:"78.0x110.0x78.0 mm",release:"v3"},
{id:208,code:"Q010",name:"Suporte garrafa 500ml",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q010_suporte_garrafa_500ml.stl",category:"porta-latas",support:"Não",infill:20,dims:"95.0x85.0x95.0 mm",release:"v3"},
{id:209,code:"Q011",name:"Porta-lata duplo vertical",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente. Duas cubas em niveis espacados 185 mm, altura impressa 245 mm; conferir altura util da impressora.",file:"Q011_porta_lata_duplo_vertical.stl",category:"porta-latas",support:"Sim (fundo da cuba superior)",infill:20,dims:"100.0x245.0x110.0 mm",release:"v3"},
{id:210,code:"Q012",name:"Suporte mesa duas latas",desc:"Diametro interno nominal 69 mm para lata comum; conferir embalagem real. 350/500 ml variam em altura e diametro. Sleeves de plastico nao refrigeram ativamente.",file:"Q012_suporte_mesa_duas_latas.stl",category:"porta-latas",support:"Não",infill:20,dims:"155.0x65.0x80.0 mm",release:"v3"}
];

const RELEASE_V1="https://github.com/ravenmunin/stl-aquario-br/releases/download/v1.0.0";
const RELEASE_V2="https://github.com/ravenmunin/stl-aquario-br/releases/download/v2.0.0";
const RELEASE_V3="https://github.com/ravenmunin/stl-aquario-br/releases/download/v3.0.0";

// ── State ──
let activeSection="aquario";

// ── Nav rendering ──
function renderNav(section,activeFilter="all"){
  const nav=document.getElementById("filter-nav");
  nav.innerHTML="";
  const filters=section==="fdm"
    ?[{slug:"all",label:"Todos"},...Object.keys(FDM_CAT_LABEL).map(k=>({slug:k,label:FDM_CAT_LABEL[k]}))]
    :AQUARIO_FILTERS;
  filters.forEach(f=>{
    const btn=document.createElement("button");
    btn.className="filter-btn"+(f.slug===activeFilter?" active":"");
    btn.dataset.filter=f.slug;
    btn.textContent=f.label;
    btn.addEventListener("click",()=>{
      nav.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");
      render(f.slug,section);
    });
    nav.appendChild(btn);
  });
}

// ── Section tabs ──
document.querySelectorAll(".section-tab").forEach(tab=>{
  tab.addEventListener("click",()=>{
    document.querySelectorAll(".section-tab").forEach(t=>t.classList.remove("active"));
    tab.classList.add("active");
    activeSection=tab.dataset.section;
    document.getElementById("hero-aquario").style.display=activeSection==="aquario"?"":"none";
    document.getElementById("hero-fdm").style.display=activeSection==="fdm"?"":"none";
    renderNav(activeSection,"all");
    render("all",activeSection);
  });
});

function getTypeClass(t){if(t==="stl")return"badge-stl";if(t==="3mf")return"badge-3mf";return"badge-zip";}

function buildCard(m,section){
  const isFdm=section==="fdm";
  const emoji=m.emoji||(isFdm?FDM_CAT_EMOJI[m.category]:CAT_EMOJI[m.category])||"🔵";
  const glow=m.glowColor||(isFdm?FDM_CAT_GLOW[m.category]:CAT_GLOW[m.category])||"rgba(56,189,248,.2)";
  const base=m.release==="v3"?RELEASE_V3:m.release==="v2"?RELEASE_V2:RELEASE_V1;
  const url=base+"/"+encodeURIComponent(m.file);
  const type=m.type||"stl";
  const card=document.createElement("div");
  card.className="card";
  card.dataset.category=m.category;
  card.style.setProperty("--glow-color",glow);
  let extraMeta="";
  if(isFdm&&m.support){
    extraMeta=`<span class="badge-support ${m.support==="Não"?"no-sup":"yes-sup"}">${m.support==="Não"?"✓ Sem suporte":"⚠ Suporte"}</span>`;
    if(m.dims) extraMeta+=`<span class="file-size">${m.dims}</span>`;
  } else {
    extraMeta=`<span class="badge ${getTypeClass(type)}">.${type}</span><span class="file-size">${m.size||"STL"}</span>`;
  }
  card.innerHTML=`<div class="card-visual" style="--glow-color:${glow}">${emoji}</div><div class="card-body"><div class="card-name">${m.name}</div><div class="card-desc">${m.desc}</div><div class="card-meta">${extraMeta}</div><a class="btn-download" href="${url}" download><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3M2 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Download STL</a></div>`;
  card.addEventListener("click",e=>{if(!e.target.closest(".btn-download"))openModal(m,url,emoji,section);});
  return card;
}

function render(filter="all",section=activeSection){
  const grid=document.getElementById("grid");
  grid.innerHTML="";
  const list=(section==="fdm"?FDM_MODELS:MODELS).filter(m=>filter==="all"||m.category===filter);
  document.getElementById("count").textContent=list.length;
  list.forEach(m=>grid.appendChild(buildCard(m,section)));
}

function openModal(m,url,emoji,section){
  const isFdm=section==="fdm";
  const type=m.type||"stl";
  const modal=document.getElementById("modal");
  let extraInfo=isFdm
    ?`<span class="badge-support ${m.support==="Não"?"no-sup":"yes-sup"}">${m.support==="Não"?"✓ Sem suporte":"⚠ Suporte"}</span>${m.dims?`<span class="file-size">${m.dims}</span>`:""}`
    :`<span class="badge ${getTypeClass(type)}">.${type}</span><span class="file-size" style="color:var(--muted)">${m.size||"STL"}</span>`;
  document.getElementById("modal-content").innerHTML=`<span class="modal-emoji">${emoji}</span><h2>${m.name}</h2><p>${m.desc}</p><div class="modal-info">${extraInfo}</div><a class="btn-download" href="${url}" download><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M5 7l3 3 3-3M2 12h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>Baixar ${m.file}</a>`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
}

document.querySelector(".modal-close").addEventListener("click",closeModal);
document.querySelector(".modal-backdrop").addEventListener("click",closeModal);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});

function closeModal(){
  const modal=document.getElementById("modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
}

renderNav("aquario","all");
render("all","aquario");
