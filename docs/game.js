/* Crônicas de Pedravale — código do jogo. Arte: Ninja Adventure (Pixel-boy e AAA, CC0) e Kenney (CC0). Motor: Phaser (MIT). */
const ATLAS = {"cols":64,"tile":16,"count":5394,"offsets":{"T":0,"D":132,"F":264,"B":396,"U":594,"NF":755,"NN":830,"NW":1334,"NL":1810,"NH":2382,"ND":3141,"NR":3189,"NS":3429,"NV":3669,"NT":4213,"NA":4513,"NX":4753,"NE":4897,"C":5137},"custom":{"algodao":5137,"algodao_planta":5138,"amuleto_azul":5139,"amuleto_ouro":5140,"amuleto_roxo":5141,"amuleto_rubi":5142,"amuleto_verde":5143,"anel_azul":5144,"anel_ouro":5145,"anel_roxo":5146,"anel_rubi":5147,"anel_verde":5148,"aranha_mae":5149,"asa":5150,"banquete":5151,"botas_algodao":5152,"botas_cobre":5153,"botas_couro":5154,"botas_escama":5155,"botas_ferro":5156,"botas_lendario":5157,"botas_linho":5158,"botas_lobo":5159,"botas_prata":5160,"botas_runico":5161,"botas_seda":5162,"botas_sombra":5163,"botas_sombrio":5164,"brasa":5165,"bruxa":5166,"caldo":5167,"capuz_couro":5168,"capuz_escama":5169,"capuz_lobo":5170,"capuz_sombra":5171,"carne":5172,"cera":5173,"cha":5174,"chapeu_algodao":5175,"chapeu_linho":5176,"chapeu_seda":5177,"chapeu_sombrio":5178,"cogumelo":5179,"coracao_brasa":5180,"coracao_golem":5181,"coroa":5182,"couro":5183,"couro_cru":5184,"couro_escama":5185,"couro_lobo":5186,"cristal_lodo":5187,"croc":5188,"duende":5189,"ectoplasma":5190,"elmo_cobre":5191,"elmo_ferro":5192,"elmo_lendario":5193,"elmo_prata":5194,"elmo_runico":5195,"ensopado":5196,"erva_doce":5197,"escama":5198,"espectro":5199,"espeto":5200,"esporo":5201,"esq_arco":5202,"esq_escudo":5203,"esqueleto":5204,"essencia_antiga":5205,"essencia_sombria":5206,"faca":5207,"farinha":5208,"ferrao":5209,"filacterio":5210,"flor_lunar":5211,"fogueira":5212,"gel":5213,"glandula":5214,"golem":5215,"golem_antigo":5216,"gororoba":5217,"gosma_cristal":5218,"gosma_grande":5219,"gosma_rei":5220,"i_Anvil":5221,"i_Axe":5222,"i_Bag":5223,"i_BarCopper":5224,"i_BarGold":5225,"i_BarIron":5226,"i_BarMithril":5227,"i_BarPurple":5228,"i_BarSilver":5229,"i_Beaf":5230,"i_BigTreasureChest":5231,"i_Book":5232,"i_Branch":5233,"i_Calamari":5234,"i_Coin2":5235,"i_CrateEmpty":5236,"i_Dice20":5237,"i_Dice4":5238,"i_Dice6":5239,"i_Dice8":5240,"i_EmptyPot":5241,"i_Fish":5242,"i_FortuneCookie":5243,"i_GemGreen":5244,"i_GemPurple":5245,"i_GemRed":5246,"i_GemYellow":5247,"i_GoldCoin":5248,"i_GoldCup":5249,"i_GoldKey":5250,"i_Gourd":5251,"i_Grass":5252,"i_Hammer":5253,"i_Heart":5254,"i_Hoe":5255,"i_Honey":5256,"i_Hourglass":5257,"i_LifePot":5258,"i_LittleTreasureChest":5259,"i_Meat":5260,"i_Medipack":5261,"i_MilkPot":5262,"i_MoneyBag":5263,"i_Noodle":5264,"i_Nut":5265,"i_Nut2":5266,"i_Octopus":5267,"i_Onigiri":5268,"i_PanFlute":5269,"i_Pickaxe":5270,"i_Rock":5271,"i_Scroll":5272,"i_ScrollEmpty":5273,"i_ScrollFire":5274,"i_ScrollIce":5275,"i_ScrollPlant":5276,"i_ScrollRock":5277,"i_ScrollThunder":5278,"i_Seed1":5279,"i_Seed2":5280,"i_Seed3":5281,"i_SeedBig1":5282,"i_SeedBig2":5283,"i_SeedBig3":5284,"i_SeedLarge":5285,"i_SeedLargeWhite":5286,"i_Shovel":5287,"i_Shrimp":5288,"i_Sickle":5289,"i_SilverCoin":5290,"i_SilverCup":5291,"i_SilverKey":5292,"i_Sushi":5293,"i_Sushi2":5294,"i_TeaLeaf":5295,"i_WAxe":5296,"i_WBigSword":5297,"i_WBook":5298,"i_WBow":5299,"i_WBow2":5300,"i_WHammer":5301,"i_WKatana":5302,"i_WMagicWand":5303,"i_WRapier":5304,"i_WStick":5305,"i_WSword":5306,"i_WSword2":5307,"i_Water":5308,"i_WaterPot":5309,"i_WateringCan":5310,"i_Yakitori":5311,"i_feather":5312,"infusao":5313,"javali":5314,"junco":5315,"lich":5316,"lingote_cobre":5317,"lingote_ferro":5318,"lingote_ouro":5319,"lingote_prata":5320,"lingote_runico":5321,"linho":5322,"linho_planta":5323,"lobo":5324,"lobo_alfa":5325,"mel":5326,"min_cobre":5327,"min_cristal":5328,"min_ferro":5329,"min_ouro":5330,"min_pedra":5331,"min_prata":5332,"min_runico":5333,"mingau":5334,"ninho":5335,"no_cobre":5336,"no_cristal":5337,"no_ferro":5338,"no_pedra":5339,"no_prata":5340,"no_runico":5341,"nucleo":5342,"obsidiana":5343,"olho_bruxa":5344,"olho_ciclope":5345,"omelete":5346,"ondas":5347,"pao":5348,"pedra_guia":5349,"peito_cobre":5350,"peito_couro":5351,"peito_escama":5352,"peito_ferro":5353,"peito_lendario":5354,"peito_lobo":5355,"peito_prata":5356,"peito_runico":5357,"peito_sombra":5358,"peixe":5359,"peixe_assado":5360,"peixe_bagre":5361,"peixe_cego":5362,"perna_sapo":5363,"pimenta":5364,"pimenta_planta":5365,"po_osso":5366,"presa":5367,"raiz":5368,"raiz_planta":5369,"sal":5370,"sapo":5371,"seiva":5372,"sopa_cogumelo":5373,"sopa_pantano":5374,"suco":5375,"tabua":5376,"tabua_antiga":5377,"tabua_carvalho":5378,"tecido_algodao":5379,"tecido_linho":5380,"tecido_seda":5381,"tecido_sombrio":5382,"teia":5383,"toco":5384,"torta":5385,"tunica_algodao":5386,"tunica_linho":5387,"tunica_seda":5388,"tunica_sombrio":5389,"vara":5390,"veneno":5391,"vespa":5392,"wisp":5393},"auto":{"dirt":{"t":[2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1969,1973,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2036,1971,1988,1969,1995,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1970,1973,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2036,1971,1988,1970,1992,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1969,1995,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2036,1971,1988,1969,1995,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1965,2013,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2036,1971,1988,1965,2014,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1969,1973,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2009,1971,1988,1969,1991,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1970,1973,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2009,1971,1988,1970,1992,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1969,1991,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2009,1971,1988,1969,1991,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2035,1971,1988,1965,2013,2033,2011,2030,2034,1967,1989,1968,1986,2032,2037,2031,2009,1971,1988,1965,1987],"full":[1987,1994,2016,2017,2018,2039,2040,2057,2058,2060]},"cave":{"t":[2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2132,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2160,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2132,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2195,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2132,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2160,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2132,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2133,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2138,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2176,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2138,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2157,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2197,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2156,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2136,2129,2151,2129,2151,2129,2151,2129,2151,2130,2153,2130,2174,2130,2153,2130,2137],"full":[2137,2152,2154,2159,2181,2182,2183,2196,2199,2203,2204,2205,2217,2220,2221,2222,2223,2224,2225]},"sand":{"t":[1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1815,1819,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1882,1817,1834,1815,1841,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1816,1819,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1882,1817,1834,1816,1838,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1815,1841,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1882,1817,1834,1815,1841,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1811,1859,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1882,1817,1834,1811,1860,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1815,1819,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1855,1817,1834,1815,1837,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1816,1819,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1855,1817,1834,1816,1838,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1815,1837,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1855,1817,1834,1815,1837,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1881,1817,1834,1811,1859,1879,1857,1876,1880,1813,1835,1814,1832,1878,1883,1877,1855,1817,1834,1811,1833],"full":[1833,1840,1862,1863,1885,1898,1899,1903,1904,1906]},"rock":{"t":[3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211,3229,3209,3190,3210,3209,3209,3190,3210,3192,3212,3191,3211,3192,3212,3191,3211],"full":[3211,3249,3250,3269,3270]},"lava":{"t":[4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,3992,4122,4122,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,3992,4122,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,3992,4120,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,3992,4120,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,3992,4124,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,3992,4124,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,3992,3991,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,3992,3991,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,4155,4122,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,4155,4122,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,4155,4120,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,4155,4120,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,4155,4124,3925,4058,4150,3989,4153,4058,4150,3989,4186,3992,4155,4119,4090,3992,4155,4124,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,4155,3991,3925,4058,4150,3989,4153,4058,4150,3989,4123,3992,4155,4119,4090,3992,4155,3991,3925],"full":[3925,3926,3927,3928,3929,3957,3958,3959,3960,3961,3990,3993,3994,3995,4021,4022,4023,4024,4025,4026,4027,4053,4054,4056,4086,4087,4118,4121]}},"na":{"actors":{"knight":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"mage":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"hunter":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"princess":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"smith":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"oldwoman":{"kind":"char","fw":16,"fh":16,"w":64,"h":32},"herbal":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"lumber":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"samurai":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"sultan":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"oldman":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"farmer":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"ranger":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"skeleton":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"skeldemon":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"vampire":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"shaman":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"slime_g":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"slime_e":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"slime_b":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"mouse":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"bug":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"mushroom":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"spider":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"spider_y":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"bamboo":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"racoon":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"bat":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"mole":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"frog2":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"lizard":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"flam2":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"spirit":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"cyclope":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"beast":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"statue":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"goldstatue":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"sorcerer":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"knight_gold":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"sorc_orange":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"ninja_green":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"boar":{"kind":"animal","fw":17,"fh":16,"w":34,"h":16},"wolf":{"kind":"animal","fw":18,"fh":17,"w":36,"h":17},"giantslime":{"kind":"boss","fw":62,"fh":52,"w":310,"h":52,"alt":{"jump":"giantslime_jump"}},"giantfrog":{"kind":"boss","fw":40,"fh":40,"w":200,"h":40,"alt":{"jump":"giantfrog_jump","atk":"giantfrog_atk","charge":"giantfrog_charge"}},"w_sword":{"kind":"img","fw":6,"fh":11},"w_wand":{"kind":"img","fw":5,"fh":10},"w_bow":{"kind":"img","fw":15,"fh":7},"w_arrow":{"kind":"img","fw":13,"fh":5},"fx_slash":{"kind":"fx","fw":32,"fh":32,"n":4,"w":128,"h":32},"fx_cut":{"kind":"fx","fw":32,"fh":32,"n":4,"w":128,"h":32},"fx_circ":{"kind":"fx","fw":32,"fh":32,"n":4,"w":128,"h":32},"fx_claw":{"kind":"fx","fw":32,"fh":32,"n":4,"w":128,"h":32},"fx_spark":{"kind":"fx","fw":30,"fh":35,"n":9,"w":270,"h":35},"fx_explo":{"kind":"fx","fw":40,"fh":40,"n":9,"w":360,"h":40},"fx_flam":{"kind":"fx","fw":25,"fh":30,"n":8,"w":200,"h":30},"fx_ice":{"kind":"fx","fw":32,"fh":32,"n":10,"w":320,"h":32},"fx_thunder":{"kind":"fx","fw":20,"fh":28,"n":8,"w":160,"h":28},"fx_rock":{"kind":"fx","fw":30,"fh":30,"n":14,"w":420,"h":30},"fx_spike":{"kind":"fx","fw":45,"fh":48,"n":12,"w":540,"h":48},"fx_plant":{"kind":"fx","fw":24,"fh":28,"n":10,"w":240,"h":28},"fx_smoke":{"kind":"fx","fw":32,"fh":32,"n":6,"w":192,"h":32},"fx_boost":{"kind":"fx","fw":53,"fh":35,"n":8,"w":424,"h":35},"fx_shieldfx":{"kind":"fx","fw":24,"fh":26,"n":6,"w":144,"h":26},"fx_aura":{"kind":"fx","fw":25,"fh":24,"n":5,"w":125,"h":24},"fx_circle":{"kind":"fx","fw":32,"fh":32,"n":6,"w":192,"h":32},"fx_spirit":{"kind":"fx","fw":32,"fh":32,"n":5,"w":160,"h":32},"fx_p_fire":{"kind":"fx","fw":16,"fh":16,"n":4,"w":64,"h":16},"fx_p_energy":{"kind":"fx","fw":16,"fh":16,"n":4,"w":64,"h":16},"fx_p_icespike":{"kind":"fx","fw":16,"fh":10,"n":9,"w":144,"h":10},"fx_p_arrow":{"kind":"fx","fw":13,"fh":5,"n":1,"w":13,"h":5},"fx_p_shuriken":{"kind":"fx","fw":16,"fh":16,"n":2,"w":32,"h":16},"fx_p_bigenergy":{"kind":"fx","fw":24,"fh":24,"n":4,"w":96,"h":24},"fx_p_plant":{"kind":"fx","fw":16,"fh":20,"n":6,"w":96,"h":20},"snake":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"snake3":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"reptile":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"skull":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"trex_g":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"trex":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"ybat":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"mole2":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"flam":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"lizard2":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"beast2":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"larva":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"dragon":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"dragon_y":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"eye":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"goldracoon":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"octo":{"kind":"mon","fw":16,"fh":16,"w":64,"h":64},"tengu_s":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"samurai_r":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"inspector":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"camo_red":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"noble":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"child":{"kind":"char","fw":16,"fh":16,"w":64,"h":32},"woman":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"monk":{"kind":"char","fw":16,"fh":16,"w":64,"h":112},"b_cyclop":{"kind":"boss","fw":50,"fh":50,"w":250,"h":50,"alt":{"walk":"b_cyclop_walk","hit":"b_cyclop_hit"}},"b_cyclop_walk":{"kind":"bossx","fw":50,"fh":50,"w":300,"h":50},"b_cyclop_hit":{"kind":"bossx","fw":50,"fh":50,"w":150,"h":50},"b_flam":{"kind":"boss","fw":50,"fh":50,"w":250,"h":50,"alt":{"hit":"b_flam_hit"}},"b_flam_hit":{"kind":"bossx","fw":50,"fh":50,"w":150,"h":50},"b_racoon":{"kind":"boss","fw":60,"fh":60,"w":360,"h":60,"alt":{"atk":"b_racoon_atk","charge":"b_racoon_charge","jump":"b_racoon_jump"}},"b_racoon_atk":{"kind":"bossx","fw":60,"fh":60,"w":240,"h":60},"b_racoon_charge":{"kind":"bossx","fw":60,"fh":60,"w":120,"h":60},"b_racoon_jump":{"kind":"bossx","fw":60,"fh":60,"w":300,"h":60},"b_samr":{"kind":"boss","fw":48,"fh":48,"w":576,"h":48,"alt":{"walk":"b_samr_walk","hit":"b_samr_hit","atkl":"b_samr_atkl","atkr":"b_samr_atkr","chl":"b_samr_chl","chr":"b_samr_chr"}},"b_samr_walk":{"kind":"bossx","fw":48,"fh":48,"w":576,"h":48},"b_samr_hit":{"kind":"bossx","fw":48,"fh":48,"w":384,"h":48},"b_samr_atkl":{"kind":"bossx","fw":96,"fh":96,"w":384,"h":96},"b_samr_atkr":{"kind":"bossx","fw":96,"fh":96,"w":384,"h":96},"b_samr_chl":{"kind":"bossx","fw":96,"fh":96,"w":288,"h":96},"b_samr_chr":{"kind":"bossx","fw":96,"fh":96,"w":288,"h":96},"b_samb":{"kind":"boss","fw":48,"fh":48,"w":576,"h":48,"alt":{"walk":"b_samb_walk","hit":"b_samb_hit","atkl":"b_samb_atkl","atkr":"b_samb_atkr","chl":"b_samb_chl","chr":"b_samb_chr"}},"b_samb_walk":{"kind":"bossx","fw":48,"fh":48,"w":576,"h":48},"b_samb_hit":{"kind":"bossx","fw":48,"fh":48,"w":384,"h":48},"b_samb_atkl":{"kind":"bossx","fw":96,"fh":96,"w":384,"h":96},"b_samb_atkr":{"kind":"bossx","fw":96,"fh":96,"w":384,"h":96},"b_samb_chl":{"kind":"bossx","fw":96,"fh":96,"w":288,"h":96},"b_samb_chr":{"kind":"bossx","fw":96,"fh":96,"w":288,"h":96},"b_tengu":{"kind":"boss","fw":82,"fh":82,"w":492,"h":82,"alt":{"walk":"b_tengu_walk","atk":"b_tengu_atk","trans":"b_tengu_trans","hit":"b_tengu_hit"}},"b_tengu_walk":{"kind":"bossx","fw":82,"fh":82,"w":820,"h":82},"b_tengu_atk":{"kind":"bossx","fw":82,"fh":82,"w":1230,"h":82},"b_tengu_trans":{"kind":"bossx","fw":82,"fh":82,"w":902,"h":82},"b_tengu_hit":{"kind":"bossx","fw":82,"fh":82,"w":656,"h":82},"b_tengub":{"kind":"boss","fw":68,"fh":68,"w":408,"h":68,"alt":{"hit":"b_tengub_hit"}},"b_tengub_hit":{"kind":"bossx","fw":68,"fh":68,"w":544,"h":68},"b_spirit":{"kind":"boss","fw":50,"fh":50,"w":250,"h":50,"alt":{"hit":"b_spirit_hit"}},"b_spirit_hit":{"kind":"bossx","fw":50,"fh":50,"w":150,"h":50},"giantfrog_jump":{"kind":"bossx","fw":40,"fh":40,"w":240,"h":40},"giantfrog_atk":{"kind":"bossx","fw":40,"fh":40,"w":120,"h":40},"giantfrog_charge":{"kind":"bossx","fw":40,"fh":40,"w":280,"h":40},"b_slime2":{"kind":"boss","fw":62,"fh":52,"w":310,"h":52,"alt":{"jump":"b_slime2_jump"}},"b_slime2_jump":{"kind":"bossx","fw":62,"fh":52,"w":806,"h":52},"giantslime_jump":{"kind":"bossx","fw":62,"fh":52,"w":806,"h":52},"horse":{"kind":"animal","fw":23,"fh":16,"w":46,"h":16}},"faces":{"bamboo":0,"bat":1,"beast":2,"boar":3,"bug":4,"cyclope":5,"farmer":6,"flam2":7,"frog2":8,"giantfrog":9,"giantslime":10,"goldstatue":11,"herbal":12,"hunter":13,"knight":14,"knight_gold":15,"lizard":16,"lumber":17,"mage":18,"mole":19,"mouse":20,"mushroom":21,"ninja_green":22,"oldman":23,"oldwoman":24,"princess":25,"racoon":26,"ranger":27,"samurai":28,"shaman":29,"skeldemon":30,"skeleton":31,"slime_b":32,"slime_e":33,"slime_g":34,"smith":35,"sorc_orange":36,"sorcerer":37,"spider":38,"spider_y":39,"spirit":40,"statue":41,"sultan":42,"vampire":43,"wolf":44,"snake":45,"snake3":46,"reptile":47,"skull":48,"trex_g":49,"trex":50,"ybat":51,"mole2":52,"flam":53,"lizard2":54,"beast2":55,"larva":56,"dragon":57,"dragon_y":58,"eye":59,"goldracoon":60,"octo":61,"tengu_s":62,"samurai_r":63,"inspector":64,"camo_red":65,"noble":66,"child":67,"woman":68,"monk":69,"b_cyclop":70,"b_flam":71,"b_racoon":72,"b_samr":73,"b_samb":74,"b_tengu":75,"b_tengub":76,"b_spirit":77,"b_slime2":78},"faceCols":8,"skills":{"Alchemy":0,"Amulet":1,"Armor":2,"Arrow":3,"AttackUpgrade":4,"BookDarkness":5,"BookDeath":6,"BookFire":7,"BookIce":8,"BookLight":9,"BookPlant":10,"BookRock":11,"BookThunder":12,"BookWind":13,"Boot":14,"Camouflage":15,"Cook":16,"Counter":17,"Cut":18,"Death":19,"DefenseUpgrade":20,"Dish":21,"Downgrade":22,"Explosion":23,"Fireball":24,"Guard":25,"Harvest":26,"Heal":27,"Helmet":28,"Hook":29,"Interact":30,"Kunai":31,"LuckUpgrade":32,"MagicWeapon":33,"Mine":34,"Mist":35,"Money":36,"Moon":37,"Necromancy":38,"OrbDarkness":39,"OrbFire":40,"OrbLight":41,"OrbPlant":42,"OrbWater":43,"Permutation":44,"Plant":45,"Potion":46,"Punch":47,"Rain":48,"Repair":49,"Ring":50,"RockSpike":51,"Scroll":52,"Shuriken":53,"Sing":54,"Snow":55,"Sun":56,"Talk":57,"Upgrade":58,"Vision":59,"Water":60,"WaterCanon":61},"skillCols":12,"equip":{"Anvil":0,"ArmorCopper":1,"ArmorDark":2,"ArmorGold":3,"ArmorIron":4,"ArmorNinja":5,"ArmorNinjaCopper":6,"ArmorNinjaDark":7,"ArmorNinjaGold":8,"ArmorNinjaIron":9,"ArmorSamuraiBlack":10,"ArmorSamuraiBlue":11,"ArmorSamuraiIron":12,"ArmorSamuraiRed":13,"Arrow2":14,"Axe":15,"Bandage":16,"BandageBlood":17,"BandageGray":18,"BandageOld":19,"Belt":20,"BeltBlue":21,"BeltDark":22,"BeltLeather":23,"BeltPouch":24,"BeltPouchDark":25,"BeltPouchLeather":26,"BookDarkness":27,"BookDeath":28,"BookFire":29,"BookIce":30,"BookLight":31,"BookPlant":32,"BookRock":33,"BookThunder":34,"BookWind":35,"Boots":36,"BootsIron":37,"BootsLeather":38,"BootsWinged":39,"BraceletCopper":40,"BraceletDark":41,"BraceletGold":42,"BraceletIron":43,"BraceletPurple":44,"CapeDamaged":45,"CapeDark":46,"CapeGreen":47,"CapePatched":48,"CapeRed":49,"CapeYellow":50,"EarringPearlBlue":51,"EarringPearlBlueDouble":52,"EarringPearlRed":53,"EarringPearlRedDouble":54,"Fez":55,"FezBlue":56,"FezDark":57,"GauntletKnightCopper":58,"GauntletKnightDark":59,"GauntletKnightGold":60,"GauntletKnightIron":61,"GauntletSpikeCopper":62,"GauntletSpikeDark":63,"GauntletSpikeGold":64,"GauntletSpikeIron":65,"GemGreen":66,"GemPurple":67,"GemRed":68,"GemYellow":69,"GetaDark":70,"GetaWood":71,"GetaWoodClear":72,"GetaWood_ouro":73,"Glasses":74,"Gloves":75,"GlovesIron":76,"GlovesLeather":77,"GlovesYellow":78,"Hammer":79,"HatBrown":80,"HatDark":81,"HatDouli":82,"HatDouliBlue":83,"HatDouliBrown":84,"HatDouliDotted":85,"HatElfBlue":86,"HatElfDark":87,"HatElfGreen":88,"HatElfRed":89,"HatElfYellow":90,"HatRoundCopper":91,"HatRoundDark":92,"HatRoundGold":93,"HatRoundIron":94,"HatRoundRed":95,"HatTopDark":96,"HatTopGray":97,"HatTopWhite":98,"HatWitch":99,"HatWitchBlue":100,"HatWitchGray":101,"HatWitchRed":102,"HatWitch_areia":103,"HatWitch_fogo":104,"HeadbandBlue":105,"HeadbandDark":106,"HeadbandRed":107,"HeadbandWhite":108,"HelmetGladiatorCopper":109,"HelmetGladiatorDark":110,"HelmetGladiatorGold":111,"HelmetGladiatorIron":112,"HelmetHornCopper":113,"HelmetHornDark":114,"HelmetHornGold":115,"HelmetHornIron":116,"HelmetKnightCopper":117,"HelmetKnightDark":118,"HelmetKnightGold":119,"HelmetKnightIron":120,"HelmetRoundCopper":121,"HelmetRoundDark":122,"HelmetRoundGold":123,"HelmetRoundIron":124,"HelmetSamuraiBlue":125,"HelmetSamuraiDark":126,"HelmetSamuraiIron":127,"HelmetSamuraiRed":128,"HelmetSolidCopper":129,"HelmetSolidDark":130,"HelmetSolidGold":131,"HelmetSolidIron":132,"HelmetSpikeCopper":133,"HelmetSpikeDark":134,"HelmetSpikeGold":135,"HelmetSpikeIron":136,"Hoe":137,"HoodBlue":138,"HoodDark":139,"HoodGreen":140,"HoodLeather":141,"HoodNinjaBlue":142,"HoodNinjaDark":143,"HoodNinjaGreen":144,"HoodNinjaLeather":145,"HoodNinjaRed":146,"HoodNinjaWhite":147,"HoodNinjaYellow":148,"HoodRed":149,"HoodShinobiBlue":150,"HoodShinobiBrown":151,"HoodShinobiDark":152,"HoodShinobiGreen":153,"HoodShinobiRed":154,"HoodShinobiYellow":155,"HoodSnowBlue":156,"HoodSnowDark":157,"HoodSnowGreen":158,"HoodSnowLeather":159,"HoodSnowRed":160,"HoodSnowYellow":161,"HoodWhite":162,"HoodYellow":163,"Hook":164,"KimonoBlue":165,"KimonoDark":166,"KimonoGreen":167,"KimonoPurple":168,"KimonoWhite":169,"KimonoYellow":170,"Kunai":171,"MagicSword":172,"MagicSword_sombrio":173,"MaskFrog":174,"MaskFrogBlue":175,"MaskFrogDark":176,"MaskRaccoon":177,"MaskRaccoonDark":178,"MaskWolfRed":179,"MaskWolfWhite":180,"Mitten":181,"MittenBlue":182,"MittenGray":183,"MittenLeather":184,"PendantBlue":185,"PendantJewelCopper":186,"PendantJewelDark":187,"PendantJewelGold":188,"PendantJewelIron":189,"PendantJewelIron_areia":190,"PendantJewelIron_fogo":191,"PendantJewelPurple":192,"PendantKunai":193,"PendantWater":194,"Pickaxe":195,"PinCopper":196,"PinDark":197,"PinGold":198,"PinIron":199,"PinPurple":200,"PonchoBlue":201,"PonchoDamaged":202,"PonchoDark":203,"PonchoGreen":204,"PonchoRed":205,"Repair":206,"RingJewelCopper":207,"RingJewelDark":208,"RingJewelGold":209,"RingJewelIron":210,"RingJewelPurple":211,"RingPearlCopper":212,"RingPearlGold":213,"RingPearlIron":214,"RingPearlPurple":215,"RingShurikenCopper":216,"RingShurikenDark":217,"RingShurikenGold":218,"RingShurinkenIron":219,"RingSkullDark":220,"RingSkullGold":221,"RingSkullGreen":222,"RingSkullPurple":223,"RingSpikeBramble":224,"RingSpikeGold":225,"RingSpikeIron":226,"RingSpikeIron_cristal":227,"RingSpikeIron_fogo":228,"RingSpikeRed":229,"ScarfBlue":230,"ScarfDark":231,"ScarfGreen":232,"ScarfRed":233,"ScarfYellow":234,"Scythe":235,"Scythe_verde":236,"Shield":237,"ShoesBlack":238,"ShoesCopper":239,"ShoesGold":240,"ShoesIron":241,"ShoesNinja":242,"ShoesNinjaBlue":243,"ShoesNinjaGreen":244,"ShoesNinjaLeather":245,"ShoesNinjaRed":246,"ShoesNinjaYellow":247,"Shovel":248,"Shuriken2":249,"Sickle":250,"Sunglasses":251,"Sword":252,"Sword2":253,"TiaraCopper":254,"TiaraDark":255,"TiaraGold":256,"TiaraIron":257,"TiaraJewelCopper":258,"TiaraJewelDark":259,"TiaraJewelGold":260,"TiaraJewelIron":261,"TiaraJewelPurple":262,"TiaraPurple":263,"Tunic":264,"TunicDamaged":265,"TunicPurple":266,"TunicRed":267,"TunicYellow":268,"TurbanBlue":269,"TurbanDark":270,"TurbanWhite":271,"TurbanYellow":272,"WAxe":273,"WAxeTool":274,"WAxe_areia":275,"WAxe_fogo":276,"WBigSword":277,"WBigSword_fogo":278,"WBigSword_runico":279,"WBone":280,"WBook":281,"WBow":282,"WBow2":283,"WBow2_areia":284,"WBow2_cobre":285,"WBow2_ferro":286,"WBow2_fogo":287,"WBow2_ouro":288,"WBow2_runico":289,"WBow2_sombrio":290,"WBow2_verde":291,"WBow_cobre":292,"WBow_cristal":293,"WBow_ferro":294,"WBow_fogo":295,"WBow_prata":296,"WBow_sombrio":297,"WBow_verde":298,"WClub":299,"WClub_cobre":300,"WFishingRod":301,"WFork":302,"WHammer":303,"WHammer_ouro":304,"WKatana":305,"WKatana_areia":306,"WKatana_ferro":307,"WKatana_fogo":308,"WLance":309,"WLance2":310,"WLance2_sombrio":311,"WLance_prata":312,"WMagicWand":313,"WMagicWand_areia":314,"WMagicWand_cobre":315,"WMagicWand_cristal":316,"WMagicWand_fogo":317,"WMagicWand_ouro":318,"WMagicWand_sombrio":319,"WMagicWand_verde":320,"WNinjaku":321,"WNinjaku_verde":322,"WPickaxe":323,"WRapier":324,"WRapier_prata":325,"WSai":326,"WSai_sombrio":327,"WStick":328,"WStick_areia":329,"WStick_ferro":330,"WStick_osso":331,"WStick_verde":332,"WSword":333,"WSword2":334,"WSword2_cobre":335,"WSword2_sombrio":336,"WWhip":337,"WateringCan":338,"gem_ametista_0":339,"gem_ametista_1":340,"gem_ametista_2":341,"gem_esmeralda_0":342,"gem_esmeralda_1":343,"gem_esmeralda_2":344,"gem_rubi_0":345,"gem_rubi_1":346,"gem_rubi_2":347,"gem_safira_0":348,"gem_safira_1":349,"gem_safira_2":350,"gem_topazio_0":351,"gem_topazio_1":352,"gem_topazio_2":353},"equipCols":16}};

/* ---- 00_core.js ---- */
'use strict';
const BUILD = '554cee3a';
/* ===== Núcleo: utilidades, armazenamento, eventos, atlas ===== */
const G = window.G = {};
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a, b) => a + Math.random() * (b - a);
const randi = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const chance = p => Math.random() < p;
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const ang = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const fmt = n => Math.round(n).toLocaleString('pt-BR');
const pct = v => Math.round(v * 100) + '%';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const TILE = 16;
function mulberry(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return lerp(lerp(hash2(xi, yi, s), hash2(xi + 1, yi, s), u), lerp(hash2(xi, yi + 1, s), hash2(xi + 1, yi + 1, s), u), v);
}
function fbm(x, y, s = 0) { let t = 0, a = .5, f = 1; for (let i = 0; i < 4; i++) { t += a * vnoise(x * f, y * f, s + i * 7); f *= 2; a *= .5; } return t / .9375; }

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { } }
};
const bus = { h: {}, on(e, f) { (this.h[e] = this.h[e] || []).push(f); }, emit(e, d) { (this.h[e] || []).forEach(f => { try { f(d); } catch (err) { console.error(err); } }); } };

/* atlas: 'T:16' (Tiny Town), 'D:96' (Dungeon), 'F:8' (Farm), 'B:3' (Battle), 'U:10' (UI), ou nome de sprite próprio */
function fr(name) {
  if (typeof name === 'number') return name;
  const i = name.indexOf(':');
  if (i > 0) return ATLAS.offsets[name.slice(0, i)] + (+name.slice(i + 1));
  const c = ATLAS.custom[name];
  if (c === undefined) { console.warn('frame?', name); return 0; }
  return c;
}
const iconCache = {};
let atlasImg = null;
function iconURL(name, scale = 3) {
  if (typeof name === 'string' && name.indexOf(':') > 1) { // retratos e ícones de habilidade do Ninja Adventure
    if (name.startsWith('face:')) return faceURL(name.slice(5), 1);
    if (name.startsWith('sk:')) return skillURL(name.slice(3), 2);
    if (name.startsWith('eq:')) return equipURL(name.slice(3), 2);
  }
  const k = name + '@' + scale;
  if (iconCache[k]) return iconCache[k];
  if (!atlasImg) return '';
  const f = fr(name), c = document.createElement('canvas');
  c.width = c.height = 16 * scale;
  const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(atlasImg, (f % ATLAS.cols) * 16, Math.floor(f / ATLAS.cols) * 16, 16, 16, 0, 0, 16 * scale, 16 * scale);
  return (iconCache[k] = c.toDataURL());
}
const ic = (name, cls = '') => `<img class="ico ${cls}" src="${iconURL(name)}" alt="">`;

/* a fonte pixelada junta "fi"/"fl" num glifo errado ("undeAned"); no canvas separamos com um caractere invisível (ZWNJ) */
const noLig = t => String(t).replace(/f(?=[ilf])/g, 'f\u200c');

/* ---- 01_data.js ---- */
/* ===== Dados do jogo (tudo que é conteúdo fica aqui) ===== */
const ATTRS = {
  FOR: ['Força', 'Aumenta o ATK (dano físico) e um pouco a DEF.'],
  INT: ['Inteligência', 'Aumenta o ATKM (dano mágico), a energia máxima e a regeneração de energia (+0,25/s a cada 10).'],
  DES: ['Destreza', 'Por ponto: +0,25% de crítico, +0,3% de velocidade de ataque e +0,2% de esquiva. ATK do Arqueiro (+2 por ponto).'],
  VIT: ['Vitalidade', 'Aumenta a vida máxima e a DEF.'],
  ESP: ['Espírito', 'Aumenta a RES (defesa mágica) e a energia máxima.']
};
const EL = { fogo: ['Fogo', '#ff8a3a'], gelo: ['Gelo (água)', '#9fe2ff'], raio: ['Raio', '#ffe45c'], arcano: ['Arcano', '#b9a7ff'], veneno: ['Veneno', '#9be15d'], sombra: ['Sombra', '#b07ad8'] };

const CLASSES = {
  esp: { name: 'Guerreiro', sprite: 'D:96', res: 'Vigor', css: '#e0634c', passive: ['Vigor de Batalha', '+20% de vida. Recupera 0,6% da vida por segundo, mesmo em combate, e 2% a cada abate. Recebe 15% menos dano, e mais 6% para cada inimigo colado além do primeiro (até 18%). +25% de dano em chefes. Vigor: +4 por golpe que acerta e +2 por golpe recebido.', 'vida volta em combate'], desc: 'Linha de frente. Muita vida e defesa, golpes em área e investidas. Dano físico.',
    base: { FOR: 8, INT: 2, DES: 4, VIT: 7, ESP: 3 }, grow: { FOR: 1, VIT: 1 }, atkW: { FOR: 2.3, DES: .5 } /* FOR 2 → 2,3: 2º passo do item 3 (Guerreiro com 63% da melhor classe no Deserto; ajuste 11/12/2026) */, armor: 'placas',
    basic: { name: 'Golpe', icon: 'D:104', kind: 'melee', range: 22, cd: .5, mult: 1, dmg: 'fis' },
    slots: ['investida', 'giro', 'grito', 'sismo'], cp: 'vigor', branches: ['Cavaleiro', 'Berserker', 'Comandante'] },
  mag: { name: 'Mago', sprite: 'D:84', res: 'Mana', css: '#8b8cf5', passive: ['Fluxo Arcano', '+30% de regeneração de mana. Barreira Arcana: absorve dano igual a 25% da vida e volta cheia após 5 s sem levar golpe. −15% de dano mágico em chefes.', '+30% de mana e barreira arcana'], desc: 'Magia à distância com fogo, gelo e raio. Pouca vida, muito controle. Dano mágico (ATKM).',
    base: { FOR: 2, INT: 9, DES: 4, VIT: 4, ESP: 6 }, grow: { INT: 1, VIT: 1 } /* VIT no lugar de ESP: vida 300 → 588 no nível 25 (ajuste 11/12/2026, item 2) */, atkW: { FOR: 1, DES: .3 }, armor: 'tecido',
    basic: { name: 'Projétil Arcano', icon: 'D:130', kind: 'bolt', range: 150, cd: .6, mult: .95, dmg: 'mag', el: 'arcano', speed: 220 },
    slots: ['fogo', 'gelo', 'raio', 'meteoro'], cp: 'fluxo', branches: ['Piromante', 'Criomante', 'Arcanista'] },
  arq: { name: 'Arqueiro', sprite: 'D:112', res: 'Foco', css: '#77c25e', passive: ['Olho de Caçador', '+10% de dano em alvos a mais de 6 m.', '+10% de dano de longe'], desc: 'Ágil e preciso. Críticos altos, chuva de flechas e esquivas. Dano físico.',
    base: { FOR: 5, INT: 3, DES: 9, VIT: 5, ESP: 3 }, grow: { DES: 1, VIT: 1 }, atkW: { FOR: 1, DES: 2 }, armor: 'couro',
    basic: { name: 'Flecha', icon: 'T:119', kind: 'arrow', range: 175, cd: .45, mult: .85, dmg: 'fis', speed: 300 },
    slots: ['multi', 'rolar', 'perfura', 'chuva'], cp: 'olho', branches: ['Caçador', 'Patrulheiro', 'Atirador'] }
};

const SK = {
  investida: { name: 'Investida', icon: 'D:105', cost: 12, cd: 4, /* recarga 6 → 4 s (ajuste 11/12/2026, item 3) */ dmg: 'fis', heavy: 2, mult: r => 1.4 + .25 * (r - 1), desc: r => `Avança 7 m atingindo tudo no caminho com ${pct(SK.investida.mult(r))} do ATK. Imune a dano durante o avanço. Quebra guarda.` },
  giro: { name: 'Giro de Lâmina', icon: 'D:106', cost: 18, cd: 7, dmg: 'fis', mult: r => 1.5 + .3 * (r - 1), desc: r => `Gira a lâmina e atinge todos ao redor com ${pct(SK.giro.mult(r))} do ATK.` },
  grito: { name: 'Grito de Guerra', icon: 'T:95', cost: 22, cd: 18, buff: r => .2 + .06 * (r - 1), desc: r => `Por 8 s: +${pct(SK.grito.buff(r))} de ATK e +30% de DEF. Recupera 15% da vida. Provoca por 3 s os monstros comuns a até 8 m: os de corpo a corpo vêm até você (chefes e mini-chefes não).` },
  sismo: { name: 'Golpe Sísmico', icon: 'T:128', cost: 30, cd: 11, dmg: 'fis', heavy: 3, mult: r => 2.6 + .5 * (r - 1), stun: r => 1.2 + .2 * r, desc: r => `Golpe no chão à frente: ${pct(SK.sismo.mult(r))} do ATK em área e atordoa por ${SK.sismo.stun(r).toFixed(1)} s. Quebra postura e guarda.` },
  ferro: { name: 'Pele de Ferro', icon: 'D:101', passive: 1, desc: r => `+${8 * r}% de vida máxima e +${3 * r} de DEF.` },
  sangue: { name: 'Sede de Sangue', icon: 'D:115', passive: 1, desc: r => `Recupera ${2 * r}% do dano causado como vida.` },
  afiada: { name: 'Lâmina Afiada', icon: 'D:107', passive: 1, desc: r => `+${3 * r}% de crítico e +${10 * r}% de dano crítico.` },
  fogo: { name: 'Bola de Fogo', icon: 'fogueira', cost: 14, cd: 4, dmg: 'mag', el: 'fogo', mult: r => 1.8 + .35 * (r - 1), desc: r => `Explode em área com ${pct(SK.fogo.mult(r))} do ATKM (fogo) e queima por 3 s.` },
  gelo: { name: 'Nevasca', icon: 'cristal_lodo', cost: 20, cd: 9, dmg: 'mag', el: 'gelo', mult: r => .3 + .06 * (r - 1), slow: () => 1.5, desc: r => `Conjura uma nevasca de ${(3.25 * mArea('gelo')).toFixed(1).replace('.', ',')} m de raio no inimigo mais próximo por 4 s: ${pct(SK.gelo.mult(r))} do ATKM a cada 0,5 s (${pct(SK.gelo.mult(r) * 8)} no total) e deixa lento (−50%) quem estiver dentro, até 1,5 s depois de sair.` },
  raio: { name: 'Raio em Cadeia', icon: 'D:129', cost: 18, cd: 5, dmg: 'mag', el: 'raio', mult: r => 1.4 + .25 * (r - 1), jumps: r => 3 + Math.floor((r - 1) / 2), desc: r => `Atinge o inimigo mais próximo e salta para mais ${SK.raio.jumps(r)}, com ${pct(SK.raio.mult(r))} do ATKM.` },
  meteoro: { name: 'Meteoro', icon: 'min_runico', cost: 40, cd: 14, dmg: 'mag', el: 'fogo', heavy: 2, mult: r => 3.5 + .6 * (r - 1), desc: r => `Após 0,9 s cai um meteoro no alvo: ${pct(SK.meteoro.mult(r))} do ATKM em área.` },
  mente: { name: 'Mente Clara', icon: 'D:116', passive: 1, desc: r => `+${25 * r}% de regeneração de mana e +${10 * r} de mana máxima.` },
  foco: { name: 'Foco Arcano', icon: 'anel_roxo', passive: 1, desc: r => `+${6 * r}% de dano das habilidades.` },
  escudo: { name: 'Escudo de Mana', icon: 'D:102', passive: 1, desc: r => `${8 * r}% do dano recebido é absorvido pela mana.` },
  multi: { name: 'Tiro Múltiplo', icon: 'T:119', cost: 12, cd: 5, dmg: 'fis', mult: r => .8 + .12 * (r - 1), n: r => 5 + Math.floor((r - 1) / 2), desc: r => `Dispara ${SK.multi.n(r)} flechas em leque, cada uma com ${pct(SK.multi.mult(r))} do ATK.` },
  rolar: { name: 'Rolamento', icon: 'botas_couro', cost: 8, cd: 4, bonus: r => .5 + .15 * (r - 1), desc: r => `Rola para longe, imune a dano. A próxima flecha é crítico garantido com +${pct(SK.rolar.bonus(r))} de dano.` },
  perfura: { name: 'Flecha Perfurante', icon: 'D:131', cost: 18, cd: 6, dmg: 'fis', heavy: 1, mult: r => 2 + .4 * (r - 1), desc: r => `Flecha que atravessa todos os inimigos em linha com ${pct(SK.perfura.mult(r))} do ATK.` },
  chuva: { name: 'Chuva de Flechas', icon: 'T:118', cost: 36, cd: 13, dmg: 'fis', mult: r => .7 + .12 * (r - 1), desc: r => `6 ondas de flechas em 3 s numa área, cada uma com ${pct(SK.chuva.mult(r))} do ATK.` },
  aguia: { name: 'Olho de Águia', icon: 'olho_bruxa', passive: 1, desc: r => `+${4 * r}% de crítico e +${8 * r}% de alcance.` },
  leve: { name: 'Pés Leves', icon: 'botas_lobo', passive: 1, desc: r => `+${5 * r}% de velocidade, +${3 * r}% de esquiva e esquiva recarrega ${5 * r}% mais rápido.` },
  veneno: { name: 'Pontas Envenenadas', icon: 'veneno', passive: 1, desc: r => `${20 + 6 * r}% de chance de envenenar: ${pct(.12 * r)} do ATK por segundo durante 4 s.` },
  // passivas de classe (ajuste 6/12/2026, item 5): começam no nível 1 de graça e sobem com pontos
  vigor: { name: 'Vigor de Batalha', icon: 'coracao_golem', passive: 1, cp: 1, desc: r => `+20% de vida. Recupera ${(.6 + .1 * (r - 1)).toFixed(1).replace('.', ',')}% da vida por segundo, mesmo em combate, e 2% a cada abate. Recebe 15% menos dano, e mais 6% para cada inimigo colado além do primeiro (até 18%). +25% de dano em chefes. Vigor: +4 por golpe que acerta e +2 por golpe recebido.` },
  fluxo: { name: 'Fluxo Arcano', icon: 'pocao_energia', passive: 1, cp: 1, desc: r => `+${30 + 5 * (r - 1)}% de regeneração de mana. Barreira Arcana: absorve dano igual a 25% da vida e volta cheia após 5 s sem levar golpe (faixa azul na barra de vida). −15% de dano mágico em chefes.` },
  olho: { name: 'Olho de Caçador', icon: 'ferrao', passive: 1, cp: 1, desc: r => `+${10 + 3 * (r - 1)}% de dano em alvos a mais de 6 m.` },
  // novas (ajuste 6/12/2026, item 4): três ramos por classe
  brasa: { name: 'Brasa Viva', icon: 'kit_fogueira', passive: 1, desc: r => `Suas queimaduras causam +${15 * r}% de dano e duram +${(.5 * r).toFixed(1).replace('.', ',')} s.` },
  coracao: { name: 'Coração Gélido', icon: 'min_cristal', passive: 1, desc: r => `+${4 * r}% de dano de gelo. A lentidão das suas magias sobe de 50% para 65% e a Nevasca dura +1 s.` },
  tempestade: { name: 'Tempestade Arcana', icon: 'raio', cost: 40, cd: 16, dmg: 'mag', el: 'raio', mult: r => 1.3 + .15 * (r - 1), desc: r => `5 raios caem em 3 s numa área de 3 m em volta do inimigo mais próximo, cada um com ${pct(SK.tempestade.mult(r))} do ATKM.` },
  presenca: { name: 'Presença', icon: 'coroa', passive: 1, desc: r => `Inimigos a até 4 m de você causam −${3 * r}% de dano.` },
  bandeira: { name: 'Bandeira de Batalha', icon: 'grito', cost: 25, cd: 20, buff: r => .1 + .03 * (r - 1), desc: r => `Crava uma bandeira por 8 s. Dentro da área (3 m): +${pct(SK.bandeira.buff(r))} de ATK e recupera 1% da vida por segundo.` },
  inabalavel: { name: 'Inabalável', icon: 'nucleo', passive: 1, desc: r => `Imune a atordoar, prender, silenciar, puxar e empurrar. +${3 * r}% de vida máxima.` },
  predador: { name: 'Predador', icon: 'lobo', passive: 1, desc: r => `+${5 * r}% de dano em elites, mini-chefes e chefes.` },
  vento: { name: 'Vento Veloz', icon: 'asa', passive: 1, desc: r => `+${3 * r}% de velocidade e a esquiva recarrega ${6 * r}% mais rápido.` },
  certeiro: { name: 'Tiro Certeiro', icon: 'perfura', cost: 30, cd: 14, dmg: 'fis', heavy: 2, mult: r => 4 + .5 * (r - 1), desc: r => `Carrega 1,2 s (dá para andar) e dispara uma flecha de ${pct(SK.certeiro.mult(r))} do ATK que ignora metade da DEF.` },
  // antigas habilidades de especialização: agora são a habilidade-chave (nível 15) de um ramo
  egide: { name: 'Égide', icon: 'D:101', cost: 20, cd: 16, desc: r => `Por ${3 + .5 * r} s recebe 60% menos dano e reflete ${15 + 5 * r}% do dano ao atacante.` },
  furia: { name: 'Fúria Sangrenta', icon: 'D:107', cost: 15, cd: 20, desc: r => `Por 8 s: +${30 + 5 * r}% de ATK e +20% de velocidade de ataque. Perde 2% da vida por segundo.` },
  inferno: { name: 'Inferno', icon: 'fogueira', cost: 35, cd: 15, dmg: 'mag', el: 'fogo', mult: r => .5 + .1 * r, desc: r => `Campo de fogo por 5 s; a cada 0,5 s causa ${pct(SK.inferno.mult(r))} do ATKM a quem estiver nele.` },
  prisao: { name: 'Prisão de Gelo', icon: 'cristal_lodo', cost: 25, cd: 12, dmg: 'mag', el: 'gelo', mult: r => 2 + .3 * r, desc: r => `Congela o alvo por ${2.5 + .2 * r} s e causa ${pct(SK.prisao.mult(r))} do ATKM.` },
  armadilha: { name: 'Armadilha', icon: 'T:117', cost: 15, cd: 10, dmg: 'fis', mult: r => 2 + .3 * r, desc: r => `Arma uma armadilha: o primeiro inimigo que pisar fica preso 3 s e recebe ${pct(SK.armadilha.mult(r))} do ATK.` },
  arcana: { name: 'Flecha Arcana', icon: 'D:129', cost: 22, cd: 7, dmg: 'mista', el: 'arcano', mult: r => 1.4 + .2 * r, desc: r => `Flecha perfurante de dano misto: ${pct(SK.arcana.mult(r))} do ATK + ${pct(SK.arcana.mult(r) * .5)} do ATKM.` }
};
/* Efeito de Mestre: maestria 10 (ajuste 6/12/2026, item 3) */
const M10 = {
  investida: 'atordoa por 1 s quem atingir', giro: 'puxa os inimigos para perto antes do golpe', grito: 'inimigos a até 5 m ficam com −20% de ATK por 6 s',
  sismo: 'um tremor 1 s depois causa mais 50% do dano', egide: 'ao terminar, explode com 50% do dano que absorveu', furia: 'cada abate prolonga a fúria em 1 s (até +4 s)',
  bandeira: 'inimigos dentro da área ficam 30% mais lentos',
  fogo: 'quem morrer queimando explode (60% do dano em 2 m)', gelo: '8% de chance por acerto de congelar 1,5 s; o congelado fica Encharcado (vira Água) por 4 s',
  raio: '+2 saltos e atordoa por 0,4 s quem estiver Encharcado', meteoro: 'deixa o chão em chamas por 3 s', inferno: 'puxa os inimigos devagar para o centro',
  prisao: 'ao terminar, estilhaça (80% do dano em 2 m) e encharca', tempestade: 'cada raio tem 20% de chance de saltar para outro alvo',
  multi: 'as flechas atravessam 1 inimigo', rolar: 'deixa fumaça por 2 s que deixa os inimigos 40% mais lentos', perfura: '+15% de dano para cada inimigo atravessado',
  chuva: 'a última onda atordoa por 0,8 s', armadilha: 'arma 2 armadilhas de uma vez', arcana: 'explode no fim do caminho (50% do dano em 2 m)', certeiro: 'se matar o alvo, a recarga cai pela metade'
};
const MAXR = 5;
/* três ramos por classe (b = coluna), nós nos níveis 1, 4, 8 e 15; key = habilidade-chave (só 1 por personagem) */
const TREE_LV = [1, 4, 8, 15];
const mkTree = (cp, ...br) => [{ id: cp, b: 1, r: -1, lvl: 1, cp: 1 }].concat(...br.map((ids, b) => ids.map((id, r) => ({ id, b, r, lvl: TREE_LV[r], req: r ? [ids[r - 1]] : null, key: r === 3 ? 1 : 0 }))));
const TREES = {
  esp: mkTree('vigor', ['investida', 'ferro', 'sismo', 'egide'], ['giro', 'sangue', 'afiada', 'furia'], ['grito', 'presenca', 'bandeira', 'inabalavel']),
  mag: mkTree('fluxo', ['fogo', 'brasa', 'meteoro', 'inferno'], ['gelo', 'escudo', 'prisao', 'coracao'], ['raio', 'mente', 'foco', 'tempestade']),
  arq: mkTree('olho', ['multi', 'veneno', 'armadilha', 'predador'], ['rolar', 'leve', 'arcana', 'vento'], ['perfura', 'aguia', 'chuva', 'certeiro'])
};

const DIFFS = {
  facil: { name: 'Fácil', hp: .75, dmg: .65, regen: 1.5, wind: 1.15, tok: 2, killXp: .9, xp: .8, gold: .8, drop: .9, elite: .6, desc: 'Monstros mais fracos. XP de abates −10%, recompensas de missões menores.' },
  normal: { name: 'Normal', hp: 1, dmg: 1, regen: 1, wind: 1, tok: 3, killXp: 1, xp: 1, gold: 1, drop: 1, elite: 1, desc: 'A experiência pensada para o jogo.' },
  dificil: { name: 'Difícil', hp: 1.45, dmg: 1.4, regen: .7, wind: .9, tok: 3, xpLoss: .05, killXp: 1.1, xp: 1.5, gold: 1.5, drop: 1.35, elite: 1.6, desc: 'Monstros bem mais fortes e ataques mais rápidos; vida volta mais devagar; cair custa 5% do XP do nível. XP de abates +10%; missões +25% de XP e ouro; +35% de drops.' },
  pesadelo: { name: 'Pesadelo', hp: 1.9, dmg: 1.75, regen: .45, wind: .75, tok: 4, xpLoss: .1, noKnock: 1, killXp: 1.2, xp: 2.2, gold: 2.2, drop: 1.7, elite: 2.4, desc: 'Ataques bem mais rápidos, até 4 monstros atacando juntos, eles não recuam ao apanhar e cair custa 10% do XP do nível. XP de abates +20%; missões +60% de XP e ouro; +70% de drops.' }
};
const QUALITY = [['Comum', 1, 'q0'], ['Bom', 1.15, 'q1'], ['Excelente', 1.3, 'q2'], ['Obra-prima', 1.5, 'q3']];
const FOODQ = [['Comum', 1, 1], ['Saborosa', 1.25, 1.2], ['Deliciosa', 1.5, 1.4], ['Divina', 2, 1.7]];

/* ---------- itens ---------- */
const ITEMS = {};
function itm(id, name, icon, cat, value, extra) { ITEMS[id] = Object.assign({ id, name, icon, cat, value }, extra || {}); }
[
  ['madeira', 'Madeira', 'T:106', 2], ['carvalho', 'Madeira de Carvalho', 'T:106', 5], ['madeira_escura', 'Madeira Escura', 'T:106', 9], ['madeira_antiga', 'Madeira Antiga', 'T:106', 15],
  ['tabua', 'Tábua', 'tabua', 6], ['tabua_carvalho', 'Tábua de Carvalho', 'tabua_carvalho', 14], ['tabua_escura', 'Tábua Escura', 'tabua_antiga', 24], ['tabua_antiga', 'Tábua Antiga', 'tabua_antiga', 36],
  ['pedra', 'Pedra', 'min_pedra', 1], ['cobre', 'Minério de Cobre', 'min_cobre', 4], ['ferro', 'Minério de Ferro', 'min_ferro', 8], ['prata', 'Minério de Prata', 'min_prata', 14], ['cristal', 'Cristal Bruto', 'min_cristal', 20], ['runico', 'Minério Rúnico', 'min_runico', 30],
  ['lingote_cobre', 'Lingote de Cobre', 'lingote_cobre', 10], ['lingote_ferro', 'Lingote de Ferro', 'lingote_ferro', 20], ['lingote_prata', 'Lingote de Prata', 'lingote_prata', 34], ['lingote_runico', 'Lingote Rúnico', 'lingote_runico', 75],
  ['algodao', 'Algodão', 'algodao', 3], ['linho', 'Linho', 'linho', 6], ['teia', 'Fio de Teia', 'teia', 8],
  ['tecido_algodao', 'Tecido de Algodão', 'tecido_algodao', 11], ['tecido_linho', 'Tecido de Linho', 'tecido_linho', 22], ['tecido_seda', 'Seda de Aranha', 'tecido_seda', 40], ['tecido_sombrio', 'Tecido Sombrio', 'tecido_sombrio', 80],
  ['couro_cru', 'Couro Cru', 'couro_cru', 3], ['pele_lobo', 'Pele de Lobo', 'couro_lobo', 6], ['escama', 'Escama de Crocodilo', 'escama', 12],
  ['couro', 'Couro Curtido', 'couro', 9], ['couro_lobo', 'Couro de Lobo', 'couro_lobo', 18], ['couro_escama', 'Couro de Escama', 'couro_escama', 36], ['couro_sombra', 'Couro Sombrio', 'peito_sombra', 85],
  ['gel', 'Gel de Gosma', 'gel', 2], ['presa', 'Presa', 'presa', 5], ['ferrao', 'Ferrão de Vespa', 'ferrao', 4], ['cera', 'Favo de Cera', 'cera', 5],
  ['esporo', 'Esporo Brilhante', 'esporo', 7], ['seiva', 'Seiva Viva', 'seiva', 9], ['asa', 'Asa de Morcego', 'asa', 8],
  ['nucleo', 'Núcleo de Pedra', 'nucleo', 15], ['cristal_lodo', 'Cristal de Lodo', 'cristal_lodo', 14], ['olho_bruxa', 'Olho de Bruxa', 'olho_bruxa', 20], ['po_osso', 'Pó de Osso', 'po_osso', 8],
  ['essencia_sombria', 'Essência Sombria', 'essencia_sombria', 30], ['cristal_mana', 'Cristal de Mana', 'gema_azul', 25],
  ['coroa_gosma', 'Coroa da Gosma', 'coroa', 120], ['glandula', 'Glândula da Mãe-Aranha', 'glandula', 150], ['coracao_golem', 'Coração de Golem', 'coracao_golem', 220], ['olho_mae', 'Olho da Bruxa-Mãe', 'olho_bruxa', 260], ['filacterio', 'Filactério', 'filacterio', 400], ['essencia_antiga', 'Essência Antiga', 'essencia_antiga', 300]
].forEach(a => itm(a[0], a[1], a[2], 'mat', a[3]));
ITEMS.cristal_mana.icon = 'cristal_lodo';
/* Deserto Rubro e Cratera Vulcânica (ajuste 10/12/2026, fase B) */
[
  ['ouro', 'Minério de Ouro', 'min_ouro', 22], ['lingote_ouro', 'Lingote de Ouro', 'lingote_ouro', 55], ['obsidiana', 'Obsidiana', 'obsidiana', 28], ['brasa_ardente', 'Brasa Ardente', 'brasa', 16],
  ['olho_ciclope', 'Olho do Ciclope', 'olho_ciclope', 450], ['coracao_brasa', 'Coração de Brasa', 'coracao_brasa', 500]
].forEach(a => itm(a[0], a[1], a[2], 'mat', a[3]));
[
  ['carne_javali', 'Carne de Javali', 'carne', 5], ['carne_lobo', 'Carne de Lobo', 'carne', 7], ['perna_sapo', 'Perna de Sapo', 'perna_sapo', 8],
  ['peixe', 'Peixe-do-lago', 'peixe', 6], ['bagre', 'Bagre do Brejo', 'peixe_bagre', 12], ['peixe_cego', 'Peixe-cego', 'peixe_cego', 18],
  ['erva_doce', 'Erva-doce', 'NN:264', 3], ['cogumelo', 'Cogumelo', 'T:29', 4], ['fruta', 'Frutas Silvestres', 'F:78', 4], ['pimenta', 'Pimenta-do-brejo', 'pimenta', 7],
  ['raiz', 'Raiz-amarga', 'raiz', 7], ['flor_lunar', 'Flor Lunar', 'flor_lunar', 15], ['junco', 'Junco', 'junco', 5], ['mel', 'Mel', 'mel', 6],
  ['ovo', 'Ovo', 'F:125', 3], ['leite', 'Leite', 'F:123', 4], ['farinha', 'Farinha', 'farinha', 3], ['sal', 'Sal', 'sal', 2],
  ['cenoura', 'Cenoura', 'F:8', 3], ['trigo', 'Trigo', 'F:68', 2], ['tomate', 'Tomate', 'F:44', 4], ['repolho', 'Repolho', 'F:56', 4], ['milho', 'Milho', 'F:32', 4], ['nabo', 'Nabo', 'F:20', 3]
].forEach(a => itm(a[0], a[1], a[2], 'ing', a[3]));
const CROPS = {
  sem_cenoura: { name: 'Sementes de Cenoura', icon: 'F:9', crop: 'cenoura', time: 180, yield: [2, 4], price: 6 },
  sem_trigo: { name: 'Sementes de Trigo', icon: 'F:69', crop: 'trigo', time: 150, yield: [3, 5], price: 5 },
  sem_tomate: { name: 'Sementes de Tomate', icon: 'F:45', crop: 'tomate', time: 300, yield: [2, 4], price: 9 },
  sem_repolho: { name: 'Sementes de Repolho', icon: 'F:57', crop: 'repolho', time: 360, yield: [1, 3], price: 10 },
  sem_milho: { name: 'Sementes de Milho', icon: 'F:33', crop: 'milho', time: 420, yield: [2, 4], price: 12 },
  sem_nabo: { name: 'Sementes de Nabo', icon: 'F:21', crop: 'nabo', time: 240, yield: [2, 3], price: 8 }
};
Object.entries(CROPS).forEach(([k, c]) => itm(k, c.name, c.icon, 'seed', Math.ceil(c.price / 2)));
itm('pocao_vida', 'Poção de Vida', 'i_LifePot', 'pot', 8, { heal: .35, desc: 'Recupera 35% da vida. Recarga compartilhada de 12 s.' });
itm('pocao_energia', 'Poção de Energia', 'i_WaterPot', 'pot', 8, { mana: .4, desc: 'Recupera 40% da energia. Recarga compartilhada de 12 s.' });
itm('pocao_maior', 'Poção Maior', 'i_Medipack', 'pot', 30, { heal: .6, mana: .6, desc: 'Recupera 60% da vida e da energia. Recarga compartilhada de 12 s.' });
itm('antidoto', 'Antídoto', 'D:126', 'pot', 10, { cure: 1, desc: 'Remove veneno, queimadura, lentidão e enraizamento.' });
itm('kit_fogueira', 'Kit de Fogueira', 'fogueira', 'misc', 8, { desc: 'Monta uma fogueira onde você estiver: cozinha pratos simples e ilumina a noite.' });

/* ---------- comidas e bebidas ---------- */
const DISHES = {
  espetinho: { name: 'Espetinho de Javali', icon: 'espeto', slot: 'food', ing: { carne_javali: 2, erva_doce: 1 }, dur: 600, fx: { atkP: .12 }, txt: '+12% de ATK', simple: 1 },
  sopa_cogumelo: { name: 'Sopa de Cogumelo', icon: 'sopa_cogumelo', slot: 'food', ing: { cogumelo: 2, leite: 1 }, dur: 600, fx: { atkmP: .12, mprP: .2 }, txt: '+12% de ATKM e +20% de regeneração de energia' },
  ensopado_picante: { name: 'Ensopado Picante', icon: 'ensopado', slot: 'food', ing: { carne_lobo: 1, pimenta: 1, nabo: 1 }, dur: 600, fx: { burn: .12 }, txt: '12% de chance de queimar o alvo a cada golpe' },
  peixe_ervas: { name: 'Peixe Assado com Ervas', icon: 'peixe_assado', slot: 'food', ing: { peixe: 1, erva_doce: 1, sal: 1 }, dur: 600, fx: { defP: .15, regen: .002 }, txt: '+15% de DEF e regeneração de vida' },
  torta_frutas: { name: 'Torta de Frutas', icon: 'torta', slot: 'food', ing: { fruta: 2, farinha: 1, ovo: 1 }, dur: 600, fx: { spdP: .08, gatherX: .1 }, txt: '+8% de velocidade e +10% de chance de coleta extra' },
  pao_cacador: { name: 'Pão do Caçador', icon: 'pao', slot: 'food', ing: { farinha: 2, mel: 1 }, dur: 900, fx: { xpP: .1 }, txt: '+10% de XP' },
  omelete: { name: 'Omelete do Ferreiro', icon: 'omelete', slot: 'food', ing: { ovo: 2, leite: 1, cenoura: 1 }, dur: 900, fx: { gatherS: .2, profX: .2 }, txt: '+20% de velocidade de coleta e de XP de profissão' },
  ensopado_pantano: { name: 'Ensopado do Pântano', icon: 'sopa_pantano', slot: 'food', ing: { perna_sapo: 2, junco: 1, raiz: 1 }, dur: 600, fx: { hpP: .15, regen: .0015 }, txt: '+15% de vida máxima e regeneração' },
  mingau_cristal: { name: 'Mingau de Cristal', icon: 'mingau', slot: 'food', ing: { cristal_lodo: 1, leite: 1, trigo: 2 }, dur: 600, fx: { resP: .2 }, txt: '+20% de RES (defesa mágica)' },
  banquete: { name: 'Banquete de Pedravale', icon: 'banquete', slot: 'food', ing: { carne_javali: 1, peixe: 1, fruta: 1, farinha: 1, mel: 1, flor_lunar: 1 }, dur: 1200, fx: { allP: .06, xpP: .1 }, txt: '+6% em todos os atributos e +10% de XP' },
  cha_ervas: { name: 'Chá de Erva-doce', icon: 'cha', slot: 'drink', ing: { erva_doce: 2 }, dur: 480, fx: { regen: .001 }, txt: 'Regeneração de vida leve', simple: 1 },
  cha_raiz: { name: 'Chá de Raiz-amarga', icon: 'cha', slot: 'drink', ing: { raiz: 1, mel: 1 }, dur: 600, fx: { immPoison: 1, resP: .05 }, txt: 'Imunidade a veneno e +5% de RES' },
  caldo_osso: { name: 'Caldo de Osso', icon: 'caldo', slot: 'drink', ing: { po_osso: 1, cenoura: 1, sal: 1 }, dur: 600, fx: { immSlow: 1, hpP: .08 }, txt: 'Imunidade a lentidão e congelamento, +8% de vida' },
  suco_frutas: { name: 'Suco de Frutas', icon: 'suco', slot: 'drink', ing: { fruta: 3 }, dur: 600, fx: { mprP: .25 }, txt: '+25% de regeneração de energia', simple: 1 },
  infusao_lunar: { name: 'Infusão Lunar', icon: 'infusao', slot: 'drink', ing: { flor_lunar: 1, mel: 1 }, dur: 600, fx: { crit: .08 }, txt: '+8% de crítico' },
  moqueca_brejo: { name: 'Moqueca do Brejo', icon: 'sopa_pantano', slot: 'food', ing: { bagre: 1, pimenta: 1, junco: 1 }, dur: 600, fx: { resP: .12, immPoison: 1 }, txt: '+12% de RES e imunidade a veneno' },
  peixe_cego_brasa: { name: 'Peixe-cego na Brasa', icon: 'peixe_assado', slot: 'food', ing: { peixe_cego: 1, sal: 1, raiz: 1 }, dur: 600, fx: { crit: .06, defP: .1 }, txt: '+6% de crítico e +10% de DEF' },
  hidromel: { name: 'Hidromel', icon: 'infusao', slot: 'drink', ing: { cera: 1, mel: 1 }, dur: 600, fx: { mprP: .2, regen: .001 }, txt: '+20% de regeneração de energia e regeneração de vida leve' },
  tonico_seiva: { name: 'Tônico de Seiva', icon: 'cha', slot: 'drink', ing: { seiva: 2, erva_doce: 1 }, dur: 600, fx: { hpP: .1, regen: .0015 }, txt: '+10% de vida máxima e regeneração' },
  gororoba: { name: 'Gororoba', icon: 'gororoba', slot: 'food', ing: {}, dur: 120, fx: { regen: .0005 }, txt: 'Regeneração mínima. Pelo menos enche a barriga.' }
};
Object.entries(DISHES).forEach(([k, d]) => itm(k, d.name, d.icon, 'dish', 10 + Object.values(d.ing).reduce((a, b) => a + b, 0) * 6, { dish: k }));

/* ---------- equipamentos ---------- */
const SLOTS = [['arma', 'Arma'], ['cabeca', 'Cabeça'], ['corpo', 'Corpo'], ['pes', 'Pés'], ['anel', 'Anel'], ['amuleto', 'Amuleto']];
const GEAR = {};
const TIERLV = [1, 3, 8, 14, 20, 25];
const WNAMES = {
  esp: ['Espada Velha', 'Espada de Cobre', 'Espada de Ferro', 'Espada de Prata', 'Montante Rúnico', 'Lâmina do Lich'],
  mag: ['Cajado de Aprendiz', 'Cajado de Cobre', 'Cajado Druídico', 'Cajado de Cristal', 'Cajado Sombrio', 'Cetro do Lich'],
  arq: ['Arco Simples', 'Arco de Freixo', 'Arco de Caça', 'Arco de Escamas', 'Arco Sombrio', 'Arco do Lich']
};
/* ícones 24x24 do pacote completo, um por tier, com a cor do material (ajuste 10/12/2026, item 6) */
const WICON = {
  esp: ['eq:WSword', 'eq:WSword2_cobre', 'eq:WSword2', 'eq:WRapier_prata', 'eq:WBigSword_runico', 'eq:MagicSword_sombrio'],
  mag: ['eq:WStick', 'eq:WMagicWand_cobre', 'eq:WStick_verde', 'eq:WMagicWand_cristal', 'eq:WMagicWand_sombrio', 'eq:WMagicWand_ouro'],
  arq: ['eq:WBow', 'eq:WBow2', 'eq:WBow_ferro', 'eq:WBow2_verde', 'eq:WBow2_sombrio', 'eq:WBow2_runico']
};
const WCOST = {
  esp: [null, { lingote_cobre: 3, tabua: 1 }, { lingote_ferro: 4, tabua_carvalho: 1, couro: 1 }, { lingote_prata: 4, tabua_carvalho: 2, presa: 3 }, { lingote_runico: 4, tabua_escura: 2, nucleo: 3 }, { lingote_runico: 6, essencia_antiga: 2, filacterio: 1 }],
  mag: [null, { tabua: 2, lingote_cobre: 1, gel: 4 }, { tabua_carvalho: 2, esporo: 5, lingote_cobre: 1 }, { tabua_carvalho: 2, cristal_lodo: 4, lingote_prata: 1 }, { tabua_escura: 2, essencia_sombria: 3, cristal: 3 }, { tabua_antiga: 3, essencia_antiga: 2, filacterio: 1 }],
  arq: [null, { tabua: 2, couro: 1, algodao: 3 }, { tabua_carvalho: 2, couro_lobo: 1, teia: 3 }, { tabua_carvalho: 3, couro_escama: 2, lingote_ferro: 1 }, { tabua_escura: 3, couro_escama: 2, lingote_prata: 2 }, { tabua_antiga: 3, essencia_antiga: 2, filacterio: 1 }]
};
const WGOLD = [0, 15, 60, 150, 320, 600];
const WATK = [4, 9, 18, 30, 46, 66];
for (const c of ['esp', 'mag', 'arq']) {
  for (let t = 0; t < 6; t++) {
    const st = c === 'mag' ? { atkm: WATK[t], mp: [5, 12, 25, 45, 70, 100][t] } : c === 'esp' ? { atk: WATK[t], hp: [0, 10, 25, 45, 80, 120][t] } : { atk: Math.round(WATK[t] * .95), crit: [0, .02, .03, .04, .05, .07][t] };
    GEAR[`w${t}_${c}`] = { name: WNAMES[c][t], icon: WICON[c][t], slot: 'arma', cls: c, tier: t, lvl: TIERLV[t], st, cost: WCOST[c][t], gold: WGOLD[t], station: c === 'esp' ? 'forja' : 'bancada', mat: Object.keys(WCOST[c][t] || { madeira: 1 })[0] };
  }
}
const ARMOR = {
  placas: { cls: 'esp', st: (t, w) => ({ def: [0, 6, 12, 20, 30, 42][t] * w, hp: [0, 20, 45, 80, 130, 200][t] * w, res: [0, 2, 4, 7, 10, 14][t] * w }),
    mats: [null, 'lingote_cobre', 'lingote_ferro', 'lingote_prata', 'lingote_runico', 'coracao_golem'], names: ['', 'de Cobre', 'de Ferro', 'de Prata', 'Rúnico', 'Lendário'], icon: ['', 'cobre', 'ferro', 'prata', 'runico', 'lendario'],
    pieces: { cabeca: ['Elmo', 'elmo_', .3], corpo: ['Peitoral', 'peito_', .5], pes: ['Grevas', 'botas_', .2] }, station: 'forja', extra: 'couro' },
  couro: { cls: 'arq', st: (t, w) => ({ def: [0, 4, 8, 13, 19, 27][t] * w, res: [0, 3, 6, 10, 15, 21][t] * w, hp: [0, 12, 28, 50, 80, 120][t] * w, crit: [0, .02, .03, .04, .05, .06][t] * w * 1.5, spd: w === .2 ? [0, .04, .05, .06, .07, .08][t] : 0 }),
    mats: [null, 'couro', 'couro_lobo', 'couro_escama', 'couro_sombra', 'glandula'], names: ['', 'de Couro', 'de Lobo', 'de Escamas', 'Sombrio', 'Lendário'], icon: ['', 'couro', 'lobo', 'escama', 'sombra', 'sombra'],
    pieces: { cabeca: ['Capuz', 'capuz_', .3], corpo: ['Gibão', 'peito_', .5], pes: ['Botas', 'botas_', .2] }, station: 'bancada', extra: 'tecido_algodao' },
  tecido: { cls: 'mag', st: (t, w) => ({ res: [0, 6, 12, 20, 30, 42][t] * w, def: [0, 2, 4, 6, 9, 13][t] * w, atkm: [0, 3, 6, 10, 15, 22][t] * w * 2, mp: [0, 15, 30, 50, 80, 120][t] * w }),
    mats: [null, 'tecido_algodao', 'tecido_linho', 'tecido_seda', 'tecido_sombrio', 'olho_mae'], names: ['', 'de Algodão', 'de Linho', 'de Seda', 'Sombrio', 'Lendário'], icon: ['', 'algodao', 'linho', 'seda', 'sombrio', 'sombrio'],
    pieces: { cabeca: ['Chapéu', 'chapeu_', .3], corpo: ['Túnica', 'tunica_', .5], pes: ['Sapatos', 'botas_', .2] }, station: 'bancada', extra: 'linho' }
};
/* ícone por família, peça e tier: cada tier com desenho ou cor própria */
const ARMOR_ICON = {
  placas: { cabeca: ['', 'HelmetKnightCopper', 'HelmetKnightIron', 'HelmetSolidIron', 'HelmetHornDark', 'HelmetHornGold'], corpo: ['', 'ArmorCopper', 'ArmorIron', 'ArmorSamuraiIron', 'ArmorDark', 'ArmorGold'], pes: ['', 'ShoesCopper', 'ShoesIron', 'BootsIron', 'ShoesBlack', 'ShoesGold'] },
  couro: { cabeca: ['', 'HoodLeather', 'HoodShinobiBrown', 'HoodShinobiGreen', 'HoodShinobiDark', 'HoodNinjaYellow'], corpo: ['', 'ArmorNinja', 'ArmorNinjaCopper', 'ArmorNinjaIron', 'ArmorNinjaDark', 'ArmorNinjaGold'], pes: ['', 'BootsLeather', 'ShoesNinjaLeather', 'ShoesNinjaGreen', 'ShoesNinja', 'BootsWinged'] },
  tecido: { cabeca: ['', 'HatBrown', 'HatWitch', 'HatWitchBlue', 'HatDark', 'HatWitchRed'], corpo: ['', 'KimonoWhite', 'KimonoYellow', 'KimonoBlue', 'KimonoDark', 'KimonoPurple'], pes: ['', 'GetaWood', 'GetaWoodClear', 'ShoesNinjaBlue', 'GetaDark', 'GetaWood_ouro'] }
};
for (const [ak, A] of Object.entries(ARMOR)) {
  for (let t = 1; t <= 5; t++) {
    for (const [slot, [pn, ipre, w]] of Object.entries(A.pieces)) {
      const st = {}; for (const [k, v] of Object.entries(A.st(t, w))) if (v) st[k] = k === 'crit' || k === 'spd' ? +v.toFixed(3) : Math.round(v);
      const main = A.mats[t], n = slot === 'corpo' ? 5 : slot === 'cabeca' ? 3 : 2;
      const cost = t === 5 ? { [main]: 1, lingote_runico: n, essencia_antiga: 1 } : { [main]: n };
      if (t < 5 && slot !== 'cabeca') cost[A.extra] = slot === 'corpo' ? 2 : 1;
      const icon = 'eq:' + ARMOR_ICON[ak][slot][t];
      GEAR[`${ak}_${slot}_${t}`] = { name: `${pn} ${A.names[t]}`, icon, slot, cls: A.cls, tier: t, lvl: TIERLV[t], st, cost, gold: Math.round(WGOLD[t] * w * 1.4), station: A.station, mat: main };
    }
  }
}
[
  ['anel_gosma', 'Anel do Aprendiz', 'eq:RingPearlCopper', 'anel', 1, { hp: 15, mpr: .3 }, { gel: 6, lingote_cobre: 1 }, 15],
  ['amu_javali', 'Amuleto do Javali', 'eq:PendantJewelCopper', 'amuleto', 4, { atk: 4, crit: .02 }, { presa: 4, lingote_cobre: 1 }, 30],
  ['anel_esporo', 'Anel de Esporo', 'eq:RingSpikeBramble', 'anel', 8, { atkm: 6, mp: 20 }, { esporo: 5, lingote_ferro: 1 }, 60],
  ['amu_lupino', 'Amuleto da Alcateia', 'eq:PendantJewelIron', 'amuleto', 10, { atk: 8, crit: .03, spd: .03 }, { presa: 5, lingote_ferro: 2 }, 90],
  ['anel_cristal', 'Anel de Cristal', 'eq:RingSpikeIron_cristal', 'anel', 14, { res: 10, atkm: 10 }, { cristal: 3, lingote_prata: 2 }, 150],
  ['amu_brejo', 'Amuleto do Brejo', 'eq:PendantWater', 'amuleto', 18, { hp: 60, res: 8, def: 6 }, { olho_bruxa: 2, lingote_prata: 2 }, 220],
  ['anel_runico', 'Anel Rúnico', 'eq:RingJewelPurple', 'anel', 22, { atk: 12, atkm: 12 }, { lingote_runico: 2, essencia_sombria: 2 }, 320],
  ['amu_antigo', 'Amuleto Antigo', 'eq:PendantJewelGold', 'amuleto', 25, { atk: 10, atkm: 10, hp: 80, crit: .04 }, { essencia_antiga: 2, filacterio: 1, lingote_runico: 2 }, 500],
  ['anel_ouro', 'Anel do Sol', 'eq:RingJewelGold', 'anel', 26, { atk: 14, atkm: 14, crit: .03 }, { lingote_ouro: 3, essencia_antiga: 1 }, 420],
  ['amu_obsidiana', 'Amuleto de Obsidiana', 'eq:PendantJewelDark', 'amuleto', 28, { hp: 120, def: 10, res: 10 }, { obsidiana: 4, lingote_ouro: 2, brasa_ardente: 3 }, 520]
].forEach(([k, name, icon, slot, lvl, st, cost, gold]) => { GEAR[k] = { name, icon, slot, tier: Math.min(5, Math.ceil(lvl / 5)), lvl, st, cost, gold, station: 'forja', mat: Object.keys(cost)[0] }; });

/* ---------- ferramentas ---------- */
const TOOLS = {
  machado: { name: 'Machado', icon: 'i_Axe', prof: 'lenhador', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  picareta: { name: 'Picareta', icon: 'i_Pickaxe', prof: 'mineracao', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  foice: { name: 'Foice', icon: 'i_Sickle', prof: 'coleta', tiers: ['Simples', 'de Ferro', 'de Prata'] },
  vara: { name: 'Vara de Pesca', icon: 'vara', prof: 'pesca', tiers: ['Simples', 'Reforçada', 'de Prata'] }
};
const TOOL_COST = { 2: { lingote_ferro: 3, tabua: 2 }, 3: { lingote_prata: 3, tabua_carvalho: 2 } };
/* Esfolar no corpo (ajuste 6/12/2026, item 8): couro principal e o extra do nível 10 */
const HIDE = { rato: ['couro_cru'], javali: ['couro_cru', 'presa'], toupeira: ['couro_cru'], lobo: ['pele_lobo', 'presa'], lobo_alfa: ['pele_lobo', 'presa'], croc: ['escama'] };
const PROFS = { lenhador: 'Lenhador', mineracao: 'Mineração', coleta: 'Coleta', pesca: 'Pesca', esfolar: 'Esfolar', forja: 'Ferreiro', culinaria: 'Culinária' };
/* marcos das profissões (níveis 5, 10, 15 e 20) — ajuste 6/12/2026, item 5 */
const PROF_MS = {
  lenhador: { 5: '+25% de chance de achado raro', 10: 'cada árvore aguenta +1 corte', 15: '10% de chance de cortar sem gastar a árvore', 20: '+1 madeira em toda coleta' },
  mineracao: { 5: '+25% de chance de achado raro', 10: '+50% de chance de achar gemas', 15: 'cada rocha aguenta +1 golpe', 20: '+1 minério em toda coleta' },
  coleta: { 5: '+25% de chance de achado raro', 10: 'a horta cresce 20% mais rápido', 15: 'as plantas renascem 25% mais rápido', 20: '+1 item em toda colheita' },
  pesca: { 5: 'pesca 15% mais rápida', 10: 'cada cardume aguenta +1 peixe', 15: 'chance de tesouro dobrada', 20: '+1 peixe em toda pesca' },
  esfolar: { 10: 'pode tirar também a presa (javali e lobos)', 20: 'o material extra vem em dobro' },
  forja: {}, culinaria: {}
};
const profMs = (k, l) => (P.prof[k] ? P.prof[k].l : 1) >= l; // marco atingido?

/* ---------- estações e receitas ---------- */
const STATIONS = {
  forja: { name: 'Forja', desc: 'Espadas, armaduras de placas, acessórios, ferramentas e reforço de equipamentos.' },
  bancada: { name: 'Bancada do Artesão', desc: 'Arcos, cajados, armaduras de couro e de tecido, varas de pesca e kits de fogueira.' },
  serraria: { name: 'Serraria', desc: 'Transforma madeira em tábuas.' },
  fornalha: { name: 'Fornalha', desc: 'Funde minérios em lingotes.' },
  tear: { name: 'Tear', desc: 'Tece fibras em tecidos.' },
  curtume: { name: 'Curtume', desc: 'Curte peles e escamas em couro.' },
  alquimia: { name: 'Mesa de Alquimia', desc: 'Poções e antídotos.' },
  cozinha: { name: 'Cozinha', desc: 'Pratos e bebidas que dão bônus. Experimente combinações na panela.' },
  joalheria: { name: 'Joalheria', desc: 'Encaixa, retira e funde gemas.' }
};
const RECIPES = {};
function rec(id, station, out, cost, o) { RECIPES[id] = Object.assign({ id, station, out, qty: 1, cost, gold: 0, lvl: 1 }, o || {}); }
rec('tabua', 'serraria', 'tabua', { madeira: 2 }); rec('tabua_carvalho', 'serraria', 'tabua_carvalho', { carvalho: 2 }, { lvl: 5 });
rec('tabua_escura', 'serraria', 'tabua_escura', { madeira_escura: 2 }, { lvl: 12 }); rec('tabua_antiga', 'serraria', 'tabua_antiga', { madeira_antiga: 2 }, { lvl: 18 });
rec('lingote_cobre', 'fornalha', 'lingote_cobre', { cobre: 2 }); rec('lingote_ferro', 'fornalha', 'lingote_ferro', { ferro: 2, pedra: 1 }, { lvl: 6 });
rec('lingote_prata', 'fornalha', 'lingote_prata', { prata: 2 }, { lvl: 10 }); rec('lingote_runico', 'fornalha', 'lingote_runico', { runico: 2, cristal: 1 }, { lvl: 18 });
rec('lingote_ouro', 'fornalha', 'lingote_ouro', { ouro: 2 }, { lvl: 24 });
rec('tecido_algodao', 'tear', 'tecido_algodao', { algodao: 3 }); rec('tecido_linho', 'tear', 'tecido_linho', { linho: 3 }, { lvl: 5 });
rec('tecido_seda', 'tear', 'tecido_seda', { teia: 4 }, { lvl: 9 }); rec('tecido_sombrio', 'tear', 'tecido_sombrio', { essencia_sombria: 2, tecido_seda: 1 }, { lvl: 16 });
rec('couro', 'curtume', 'couro', { couro_cru: 2 }); rec('couro_lobo', 'curtume', 'couro_lobo', { pele_lobo: 2 }, { lvl: 5 });
rec('couro_escama', 'curtume', 'couro_escama', { escama: 2 }, { lvl: 12 }); rec('couro_sombra', 'curtume', 'couro_sombra', { couro_escama: 1, essencia_sombria: 1 }, { lvl: 18 });
rec('pocao_vida', 'alquimia', 'pocao_vida', { gel: 2, erva_doce: 1 }); rec('pocao_energia', 'alquimia', 'pocao_energia', { gel: 2, fruta: 1 });
rec('antidoto', 'alquimia', 'antidoto', { raiz: 1, gel: 1 }, { lvl: 6 }); rec('pocao_maior', 'alquimia', 'pocao_maior', { cristal_lodo: 1, erva_doce: 2, flor_lunar: 1 }, { lvl: 14 });
rec('kit_fogueira', 'bancada', 'kit_fogueira', { madeira: 3, pedra: 1 });
/* receitas alternativas que dão uso a restos de monstro (antes não serviam para nada) */
rec('antidoto_ferrao', 'alquimia', 'antidoto', { ferrao: 2, erva_doce: 1 }, { lvl: 6 }); rec('energia_asa', 'alquimia', 'pocao_energia', { asa: 2, fruta: 1 });
rec('energia_cristal', 'alquimia', 'pocao_energia', { cristal_mana: 1, gel: 1 }, { qty: 3 }); rec('maior_coroa', 'alquimia', 'pocao_maior', { coroa_gosma: 1, gel: 2 }, { qty: 3 });
rec('maior_brasa', 'alquimia', 'pocao_maior', { brasa_ardente: 1, flor_lunar: 1, mel: 1 }, { lvl: 24, qty: 2 });
for (const [k, g] of Object.entries(GEAR)) if (g.cost) rec(k, g.station, k, g.cost, { gold: g.gold, lvl: g.lvl, gear: 1 });
for (const [tk, T] of Object.entries(TOOLS)) for (const t of [2, 3]) rec(`${tk}_${t}`, tk === 'vara' ? 'bancada' : 'forja', `${tk}_${t}`, tk === 'vara' ? (t === 2 ? { tabua_carvalho: 2, teia: 3 } : { tabua_antiga: 2, lingote_prata: 1 }) : TOOL_COST[t], { gold: t * 40, lvl: t === 2 ? 6 : 12, tool: tk, tier: t });

/* ---------- monstros ---------- */
const MOBS = {
  gosma: { name: 'Gosma', spr: 'D:108', hp: 30, atk: 6, def: 1, res: 2, spd: 30, rng: 12, aggro: 70, cd: 1.4, wind: .45, xp: .8, gold: 1, ai: 'hopper', weak: ['fogo'], drops: [['gel', .85, 1, 2], ['cristal_mana', .01, 1, 1]], tip: 'Pula em direção ao alvo. Fraca contra fogo.' },
  gosma_grande: { name: 'Gosma Grande', spr: 'gosma_grande', scale: 1.4, hp: 70, atk: 9, def: 2, res: 3, spd: 26, rng: 14, aggro: 70, cd: 1.6, wind: .5, xp: 1.6, gold: 1.5, ai: 'hopper', split: 3, weak: ['fogo'], drops: [['gel', .9, 2, 3]], tip: 'Divide-se em gosmas menores ao morrer.' },
  rato: { name: 'Rato-do-campo', spr: 'D:123', hp: 22, atk: 5, def: 1, res: 1, spd: 50, rng: 12, aggro: 80, cd: 1.1, wind: .3, xp: .7, gold: .8, ai: 'melee', beast: 1, drops: [['couro_cru', .35, 1, 1]], tip: 'Rápido e fraco. Morde e recua.' },
  javali: { name: 'Javali', spr: 'javali', hp: 45, atk: 9, def: 3, res: 1, spd: 38, rng: 14, aggro: 90, cd: 1.6, wind: .5, xp: 1.3, gold: 1.2, ai: 'charge', beast: 1, enrage: 1, drops: [['couro_cru', .7, 1, 2], ['presa', .5, 1, 1], ['carne_javali', .6, 1, 2]], tip: 'Investida em linha. Se bater numa árvore ou pedra, fica atordoado.' },
  vespa: { name: 'Vespa-do-campo', spr: 'vespa', hp: 18, atk: 5, def: 1, res: 1, spd: 68, fly: 1, rng: 12, aggro: 100, cd: 1.3, wind: .3, xp: .8, gold: .8, ai: 'swarm', poison: 1, drops: [['ferrao', .6, 1, 1], ['mel', .08, 1, 1]], tip: 'Ferroadas acumulam veneno. Destrua o ninho primeiro.' },
  ninho: { name: 'Ninho de Vespas', spr: 'ninho', hp: 90, atk: 0, def: 4, res: 4, spd: 0, rng: 0, aggro: 0, cd: 6, wind: 0, xp: 2, gold: 2, ai: 'nest', static: 1, drops: [['cera', .9, 1, 2], ['mel', .7, 1, 2]], tip: 'Gera vespas sem parar enquanto existir.' },
  lobo: { name: 'Lobo Cinzento', spr: 'lobo', hp: 40, atk: 9, def: 3, res: 2, spd: 58, rng: 14, aggro: 110, cd: 1.2, wind: .35, xp: 1.2, gold: 1, ai: 'pack', beast: 1, enrage: 1, drops: [['pele_lobo', .7, 1, 2], ['presa', .45, 1, 1], ['carne_lobo', .6, 1, 1]], tip: 'Caça em matilha. O Alfa uiva para fortalecer os outros.' },
  lobo_alfa: { name: 'Lobo Alfa', spr: 'lobo_alfa', scale: 1.25, hp: 80, atk: 12, def: 4, res: 3, spd: 60, rng: 16, aggro: 120, cd: 1.3, wind: .4, xp: 2.2, gold: 2, ai: 'pack', alpha: 1, beast: 1, enrage: 1, drops: [['pele_lobo', .9, 2, 3], ['presa', .7, 1, 2], ['carne_lobo', .8, 1, 2]], tip: 'Uiva para fortalecer a matilha. Interrompa o uivo com golpes.' },
  cogumelo: { name: 'Cogumelo Esporento', spr: 'cogumelo', hp: 38, atk: 8, dmg: 'mag', def: 2, res: 4, spd: 22, rng: 90, aggro: 120, cd: 2.4, wind: .6, xp: 1.2, gold: 1, ai: 'spore', ranged: 1, weak: ['fogo'], drops: [['esporo', .8, 1, 2], ['cogumelo', .5, 1, 2]], tip: 'Esporos deixam uma nuvem de lentidão. Explode ao morrer.' },
  aranha: { name: 'Aranha do Bosque', spr: 'D:122', hp: 36, atk: 8, def: 2, res: 2, spd: 48, rng: 12, aggro: 110, cd: 1.4, wind: .4, xp: 1.2, gold: 1, ai: 'spider', poison: 1, beast: 1, drops: [['teia', .8, 1, 2]], tip: 'Lança teia que prende. Esquive para escapar.' },
  toco: { name: 'Bambu Vivo', spr: 'toco', hp: 70, atk: 11, def: 6, res: 2, spd: 24, rng: 16, aggro: 24, cd: 2, wind: .8, xp: 1.6, gold: 1.4, ai: 'ambush', weak: ['fogo'], drops: [['seiva', .8, 1, 1], ['carvalho', .6, 1, 2]], tip: 'Disfarça-se de bambu no Bosque. Desconfie de um bambu solto no meio da mata.' },
  duende: { name: 'Guaxinim Ladrão', spr: 'duende', hp: 30, atk: 5, def: 2, res: 2, spd: 66, rng: 12, aggro: 120, cd: 1, wind: .25, xp: 1.5, gold: 3, ai: 'thief', drops: [['cristal_mana', .05, 1, 1]], tip: 'Rouba ouro e foge. Derrote-o para recuperar.' },
  morcego: { name: 'Morcego', spr: 'D:120', hp: 22, atk: 7, def: 1, res: 1, spd: 78, fly: 1, rng: 10, aggro: 110, cd: 1.1, wind: .25, xp: .9, gold: .8, ai: 'bat', beast: 1, drops: [['asa', .7, 1, 1]], tip: 'Voa em rasantes rápidos.' },
  golem: { name: 'Golem de Pedra', spr: 'golem', scale: 1.2, hp: 90, atk: 14, def: 14, res: 2, spd: 22, rng: 18, aggro: 90, cd: 2.2, wind: .9, xp: 1.8, gold: 1.6, ai: 'posture', posture: 60, enrage: 1, drops: [['nucleo', .45, 1, 1], ['pedra', .8, 2, 3], ['ferro', .4, 1, 2]], tip: 'Postura: quase imune a dano físico até a guarda quebrar. Magia funciona bem.' },
  lodo: { name: 'Lodo de Cristal', spr: 'gosma_cristal', hp: 45, atk: 9, dmg: 'mag', def: 4, res: 14, spd: 28, rng: 12, aggro: 80, cd: 1.5, wind: .45, xp: 1.4, gold: 1.2, ai: 'reflect', weak: ['raio'], drops: [['cristal_lodo', .7, 1, 1], ['cristal', .2, 1, 1]], tip: 'Quando brilha, reflete projéteis mágicos. Ataque de perto ou espere.' },
  toupeira: { name: 'Toupeira-broca', spr: 'D:124', hp: 40, atk: 10, def: 5, res: 2, spd: 40, rng: 14, aggro: 110, cd: 1.6, wind: .4, xp: 1.4, gold: 1.2, ai: 'burrow', beast: 1, drops: [['couro_cru', .5, 1, 1], ['ferro', .3, 1, 1]], tip: 'Cava e emerge embaixo de você. Saia do círculo de terra.' },
  sapo: { name: 'Sapo-língua', spr: 'sapo', hp: 45, atk: 10, def: 3, res: 3, spd: 32, rng: 14, aggro: 110, cd: 2.2, wind: .6, xp: 1.4, gold: 1.2, ai: 'pull', beast: 1, drops: [['perna_sapo', .7, 1, 2]], tip: 'Puxa você com a língua para o meio do grupo.' },
  bruxa: { name: 'Bruxa do Brejo', spr: 'bruxa', hp: 50, atk: 10, dmg: 'mag', def: 2, res: 8, spd: 36, rng: 100, aggro: 130, cd: 2.4, wind: .6, xp: 1.8, gold: 1.8, ai: 'healer', ranged: 1, drops: [['olho_bruxa', .5, 1, 1], ['essencia_sombria', .1, 1, 1]], tip: 'Cura os aliados. Interrompa ou derrote primeiro.' },
  croc: { name: 'Crocodilo', spr: 'croc', scale: 1.15, hp: 70, atk: 13, def: 7, res: 2, spd: 34, rng: 16, aggro: 100, cd: 1.8, wind: .5, xp: 1.6, gold: 1.4, ai: 'submerge', beast: 1, drops: [['escama', .7, 1, 2]], tip: 'Submerge (fica invulnerável) e dá o bote.' },
  wisp: { name: 'Fogo-fátuo', spr: 'wisp', hp: 30, atk: 10, dmg: 'mag', def: 2, res: 10, spd: 50, fly: 1, rng: 100, aggro: 130, cd: 2, wind: .5, xp: 1.4, gold: 1.2, ai: 'wisp', ranged: 1, physRes: .5, weak: ['gelo'], night: 1, drops: [['essencia_sombria', .6, 1, 1]], tip: 'Teleporta e dispara magia. Etéreo: dano físico pela metade. Mais forte à noite.' },
  esq_escudo: { name: 'Esqueleto Escudeiro', spr: 'esq_escudo', hp: 60, atk: 12, def: 10, res: 4, spd: 32, rng: 14, aggro: 110, cd: 1.6, wind: .5, xp: 1.6, gold: 1.4, ai: 'shield', drops: [['po_osso', .7, 1, 2], ['ferro', .3, 1, 1]], tip: 'Bloqueia ataques de frente. Ataque pelas costas ou quebre a guarda.' },
  esq_arco: { name: 'Esqueleto Arqueiro', spr: 'esq_arco', hp: 40, atk: 11, def: 4, res: 3, spd: 38, rng: 120, aggro: 140, cd: 2, wind: .5, xp: 1.4, gold: 1.2, ai: 'archer', ranged: 1, drops: [['po_osso', .7, 1, 1], ['madeira_antiga', .3, 1, 1]], tip: 'Mantém distância e mira antes de atirar.' },
  espectro: { name: 'Espectro', spr: 'espectro', hp: 45, atk: 11, dmg: 'mag', def: 2, res: 8, spd: 44, fly: 1, rng: 14, aggro: 120, cd: 1.5, wind: .4, xp: 1.6, gold: 1.4, ai: 'phase', drops: [['essencia_sombria', .7, 1, 2]], tip: 'Fica intangível de tempos em tempos: só dano mágico o atinge.' },
  necro: { name: 'Necromante', spr: 'D:111', hp: 55, atk: 12, dmg: 'mag', def: 3, res: 10, spd: 32, rng: 110, aggro: 140, cd: 2.6, wind: .6, xp: 2, gold: 2, ai: 'necro', ranged: 1, drops: [['essencia_sombria', .5, 1, 1], ['po_osso', .5, 1, 2]], tip: 'Revive esqueletos caídos. Prioridade máxima.' },
  ciclope: { name: 'Ciclope Errante', spr: 'D:109', scale: 1.6, hp: 200, atk: 16, def: 8, res: 4, spd: 34, rng: 18, aggro: 120, cd: 1.8, wind: .7, xp: 8, gold: 10, ai: 'charge', rare: 1, enrage: 1, drops: [['cristal_mana', 1, 1, 2], ['essencia_antiga', .15, 1, 1], ['nucleo', .6, 1, 2]], tip: 'Raro. Investidas poderosas.' },
  demonio: { name: 'Demônio Rubro', spr: 'D:110', scale: 1.5, hp: 260, atk: 20, dmg: 'mag', def: 8, res: 12, spd: 40, rng: 16, aggro: 120, cd: 1.6, wind: .6, xp: 10, gold: 14, ai: 'melee', burnHit: 1, rare: 1, enrage: 1, drops: [['essencia_sombria', 1, 2, 3], ['essencia_antiga', .3, 1, 1]], tip: 'Raro. Golpes que queimam.' },
  /* Deserto Rubro, Cratera Vulcânica e a cobra da Campina (ajuste 10/12/2026, itens 8 a 11) */
  cobra: { name: 'Cobra-cuspideira', spr: 'D:123', hp: 26, atk: 6, def: 1, res: 1, spd: 34, rng: 100, aggro: 110, cd: 2.4, wind: .55, xp: .9, gold: .8, ai: 'fan', fan: 1, fanFx: { fx: 'p_energy', tint: 0x9be15d, scale: .55, col: 0x9be15d }, ranged: 1, poison: 1, beast: 1, drops: [['couro_cru', .35, 1, 1]], tip: 'Cospe veneno de longe. De perto ela é frágil.' },
  serpente: { name: 'Serpente das Dunas', spr: 'D:123', hp: 50, atk: 12, def: 5, res: 4, spd: 42, rng: 14, aggro: 120, cd: 1.5, wind: .4, xp: 1.5, gold: 1.2, ai: 'burrow', emergeT: .8, digCol: 0xe8c890, poison: 1, beast: 1, drops: [['escama', .6, 1, 1], ['ouro', .12, 1, 1]], tip: 'Nada sob a areia e surge embaixo de você com uma mordida venenosa. Saia do círculo.' },
  cuspidor: { name: 'Cuspidor de Areia', spr: 'D:123', hp: 42, atk: 11, def: 3, res: 3, spd: 34, rng: 110, aggro: 130, cd: 2.4, wind: .6, xp: 1.4, gold: 1.2, ai: 'fan', fan: 3, fanFx: { fx: 'p_energy', tint: 0xf0c890, scale: .6, col: 0xe8b060 }, ranged: 1, beast: 1, drops: [['escama', .5, 1, 1], ['cristal', .12, 1, 1]], tip: 'Mantém distância e cospe 3 bolas de areia em leque. Ande para o lado.' },
  caveira: { name: 'Caveira Errante', spr: 'D:121', hp: 28, atk: 16, dmg: 'mag', def: 2, res: 6, spd: 56, fly: 1, rng: 12, aggro: 130, cd: .6, wind: .3, xp: 1.3, gold: 1, ai: 'kamikaze', drops: [['po_osso', .7, 1, 1], ['essencia_sombria', .12, 1, 1]], tip: 'Voa até você, acende e explode. Derrube antes ou saia do círculo.' },
  rex: { name: 'Rex Cinzento', spr: 'D:109', scale: 1.2, hp: 75, atk: 15, def: 7, res: 3, spd: 36, rng: 16, aggro: 110, cd: 1.8, wind: .55, xp: 1.8, gold: 1.5, ai: 'charge', beast: 1, enrage: 1, drops: [['presa', .55, 1, 2], ['escama', .4, 1, 1]], tip: 'Investidas em linha. Faça-o bater numa palmeira ou rocha.' },
  morcego_ouro: { name: 'Morcego Dourado', spr: 'D:120', hp: 30, atk: 11, def: 2, res: 2, spd: 80, fly: 1, rng: 10, aggro: 120, cd: 1.1, wind: .25, xp: 1.1, gold: 1, ai: 'bat', beast: 1, drops: [['asa', .6, 1, 1], ['ouro', .15, 1, 1]], tip: 'Rasantes rápidos. Às vezes carrega pepitas de ouro.' },
  toupeira_areia: { name: 'Toupeira de Areia', spr: 'D:124', hp: 55, atk: 13, def: 6, res: 3, spd: 42, rng: 14, aggro: 110, cd: 1.6, wind: .4, xp: 1.5, gold: 1.2, ai: 'burrow', digCol: 0xe8c890, beast: 1, drops: [['ouro', .35, 1, 1], ['runico', .15, 1, 1]], tip: 'Cava e emerge embaixo de você. Costuma trazer ouro.' },
  chama: { name: 'Chama Viva', spr: 'D:110', hp: 40, atk: 13, dmg: 'mag', def: 3, res: 8, spd: 44, rng: 14, aggro: 120, cd: 1.4, wind: .4, xp: 1.4, gold: 1.2, ai: 'flame', burnHit: 1, weak: ['gelo'], drops: [['brasa_ardente', .6, 1, 1]], tip: 'Queima ao tocar e deixa rastro de fogo. Gelo funciona muito bem.' },
  lagarto_magma: { name: 'Lagarto de Magma', spr: 'D:123', hp: 70, atk: 14, dmg: 'mag', def: 6, res: 6, spd: 34, rng: 16, aggro: 110, cd: 3.2, wind: .6, xp: 1.8, gold: 1.5, ai: 'breath', beast: 1, drops: [['brasa_ardente', .5, 1, 1], ['escama', .4, 1, 1]], tip: 'Para e sopra fogo em cone por 1,5 s, e o chão fica queimando. Saia da frente dele.' },
  fera_brasa: { name: 'Fera de Brasa', spr: 'D:110', hp: 90, atk: 16, def: 8, res: 5, spd: 38, rng: 16, aggro: 110, cd: 1.8, wind: .55, xp: 2, gold: 1.6, ai: 'charge', burnHit: 1, beast: 1, enrage: 1, drops: [['brasa_ardente', .5, 1, 1], ['nucleo', .25, 1, 1]], tip: 'Investidas que queimam. Faça-a bater nos espinhos de rocha.' },
  larva: { name: 'Larva Ígnea', spr: 'D:123', hp: 45, atk: 12, def: 4, res: 4, spd: 30, rng: 12, aggro: 100, cd: 1.5, wind: .45, xp: 1.4, gold: 1.1, ai: 'melee', split: 2, splitInto: 'larva', burnHit: 1, drops: [['brasa_ardente', .45, 1, 1]], tip: 'Ao morrer se divide em 2 larvas menores, que não se dividem de novo.' },
  dragaozinho: { name: 'Dragãozinho', spr: 'D:110', hp: 55, atk: 13, dmg: 'mag', def: 4, res: 6, spd: 44, fly: 1, rng: 120, aggro: 140, cd: 2.6, wind: .6, xp: 1.8, gold: 1.5, ai: 'fan', fan: 3, fanFx: { fx: 'p_fire', scale: .7, glow: 1, col: 0xff7a3a }, ranged: 1, burnHit: 1, drops: [['brasa_ardente', .5, 1, 1], ['escama', .3, 1, 1]], tip: 'Voa longe e cospe bolas de fogo em leque.' },
  olho_chama: { name: 'Olho Flamejante', spr: 'D:110', hp: 60, atk: 8, dmg: 'mag', def: 3, res: 8, spd: 26, fly: 1, rng: 140, aggro: 140, cd: 2.8, wind: .6, xp: 2, gold: 1.6, ai: 'totem', ranged: 1, drops: [['brasa_ardente', .5, 1, 1], ['cristal_mana', .08, 1, 1]], tip: 'Dá escudo aos monstros por perto (aura laranja). Derrube-o primeiro.' },
  ciclope_areias: { name: 'Ciclope das Areias', spr: 'D:109', scale: 2.6, hp: 19500, /* ×3 (robô: lutas de 19 a 65 s; meta 1,5 a 4 min) */ atk: 38, def: 16, res: 14, spd: 30, rng: 30, aggro: 170, cd: 1.6, wind: .8, xp: 70, gold: 90, ai: 'boss_ciclope', boss: 1, music: 'boss2', drops: [['olho_ciclope', 1, 1, 1], ['ouro', 1, 3, 5], ['essencia_antiga', 1, 1, 2]], tip: 'Chefe do Deserto. Raio do olho que gira, pisão, serpentes e redemoinhos de areia.' },
  senhor_chamas: { name: 'Senhor das Chamas', spr: 'D:110', scale: 2.6, hp: 21000, /* ×3 (robô: lutas de 21 a 40 s) */ atk: 40, dmg: 'mag', def: 50 /* 12 até a decisão P6 (11/12/2026): com o cone de 3 bolas o Guerreiro vencia em menos de 1 min; só o dano físico sente a mudança */, res: 24, spd: 34, rng: 140, aggro: 180, cd: 1.8, wind: .7, xp: 80, gold: 100, ai: 'boss_chamas', boss: 1, music: 'boss2', burnHit: 1, weak: ['gelo'], drops: [['coracao_brasa', 1, 1, 1], ['obsidiana', 1, 3, 5], ['essencia_antiga', 1, 1, 2]], tip: 'Chefe da Cratera. Meteoros, ondas de fogo, lava que cresce e, no fim, se divide em 3 chamas.' },
  rei_gosma: { name: 'Rei Gosma', spr: 'gosma_rei', scale: 3, crown: 1, hp: 900, atk: 12, def: 4, res: 6, spd: 30, rng: 26, aggro: 160, cd: 1.6, wind: .7, xp: 30, gold: 30, ai: 'boss_gosma', boss: 1, weak: ['fogo'], drops: [['coroa_gosma', 1, 1, 1], ['gel', 1, 6, 10], ['cristal_mana', 1, 1, 2]], tip: 'Chefe da Campina. Saltos em área e chuva de gosma. Divide-se a cada fase.' },
  mae_aranha: { name: 'Mãe-Aranha', spr: 'aranha_mae', scale: 2.6, hp: 1800, atk: 18, def: 8, res: 8, spd: 44, rng: 26, aggro: 160, cd: 1.5, wind: .6, xp: 35, gold: 35, ai: 'boss_aranha', boss: 1, weak: ['fogo'], drops: [['glandula', 1, 1, 1], ['teia', 1, 6, 10], ['cristal_mana', 1, 1, 2]], tip: 'Chefe do Bosque. Rajadas de teia, veneno no chão e filhotes.' },
  golem_antigo: { name: 'Golem Ancestral', spr: 'golem_antigo', scale: 2.6, hp: 3200, atk: 26, def: 24, res: 6, spd: 24, rng: 30, aggro: 160, cd: 2, wind: .9, xp: 40, gold: 45, ai: 'boss_golem', boss: 1, posture: 400, drops: [['coracao_golem', 1, 1, 1], ['nucleo', 1, 3, 5], ['cristal', 1, 2, 4]], tip: 'Chefe da Mina. Postura altíssima, desabamentos e ondas de choque.' },
  bruxa_mae: { name: 'Bruxa-Mãe do Brejo', spr: 'bruxa', scale: 2.2, hp: 4200, atk: 30, dmg: 'mag', def: 10, res: 20, spd: 40, rng: 120, aggro: 170, cd: 2, wind: .7, xp: 45, gold: 55, ai: 'boss_bruxa', boss: 1, drops: [['olho_mae', 1, 1, 1], ['essencia_sombria', 1, 3, 5]], tip: 'Chefe do Pântano. Teleporta, chuva venenosa e invoca sapos.' },
  lich: { name: 'Lich das Ruínas', spr: 'lich', scale: 2.3, crown: 1, hp: 6000, atk: 36, dmg: 'mag', def: 14, res: 26, spd: 36, rng: 130, aggro: 180, cd: 1.8, wind: .7, xp: 60, gold: 80, ai: 'boss_lich', boss: 1, drops: [['filacterio', 1, 1, 1], ['essencia_antiga', 1, 2, 3], ['essencia_sombria', 1, 3, 5]], tip: 'Chefe final. Invoca esqueletos e fica invulnerável enquanto seus filactérios existirem.' },
  /* masmorras (ajuste 10/12/2026, itens 12 e 13): chefes só aparecem na sala final da instância */
  tengu_menor: { name: 'Tengu Discípulo', spr: 'D:110', hp: 80, atk: 15, def: 7, res: 6, spd: 46, rng: 16, aggro: 130, cd: 1.6, wind: .45, xp: 1.9, gold: 1.5, ai: 'charge', enrage: 1, drops: [['brasa_ardente', .4, 1, 1], ['obsidiana', .2, 1, 1]], tip: 'Discípulo do Tengu Rubro: investe em linha reta. Faça-o bater na parede.' },
  tengu_clone: { name: 'Ilusão do Tengu', spr: 'D:110', scale: 3, hp: 60, atk: 20, def: 4, res: 4, spd: 40, rng: 130, aggro: 220, cd: 2.4, wind: .6, xp: 0, gold: 0, ai: 'clone', fan: 3, fanFx: { fx: 'p_energy', tint: 0xffb4a0, col: 0xff7a3a }, ranged: 1, drops: [], tip: 'Ilusão do Tengu Rubro: frágil e some sozinha.' },
  guaxinim_rei: { name: 'Guaxinim-Rei', spr: 'duende', scale: 2.6, hp: 6000, atk: 20, def: 10, res: 8, spd: 46, rng: 22, aggro: 220, cd: 1.4, wind: .6, xp: 20, gold: 0, ai: 'boss_guaxinim', boss: 1, dgBoss: 1, music: 'boss', drops: [], tip: 'Chefe da Toca dos Guaxinins. Pula, investe e rouba 1 poção (acerte-o para recuperar). Na fase 2 chama capangas e joga bombas.' },
  samurai_rubro: { name: 'Samurai Rubro', spr: 'D:110', scale: 2.4, hp: 12000, atk: 30, def: 16, res: 12, spd: 40, rng: 24, aggro: 220, cd: 1.6, wind: .6, xp: 55, gold: 0, ai: 'boss_samurai', boss: 1, dgBoss: 1, music: 'boss', drops: [], tip: 'Chefe do Templo Esquecido. Combo de 3 golpes em leque e investida longa; na fase 3 o Samurai Azul entra na luta.' },
  samurai_azul: { name: 'Samurai Azul', spr: 'D:110', scale: 2.4, hp: 4000, atk: 28, def: 14, res: 16, spd: 44, rng: 24, aggro: 220, cd: 1.5, wind: .6, xp: 30, gold: 0, ai: 'boss_samurai', boss: 1, partner: 1, dgBoss: 1, reg: 'dg_templo', drops: [], tip: 'Entra na fase final do Samurai Rubro, com metade da vida que restava a ele.' },
  tengu_rubro: { name: 'Tengu Rubro', spr: 'D:110', scale: 3, hp: 28000, atk: 40, def: 14, res: 16, spd: 42, rng: 140, aggro: 220, cd: 1.8, wind: .7, xp: 80, gold: 0, ai: 'boss_tengu', boss: 1, dgBoss: 1, music: 'boss2', fan: 5, fanFx: { fx: 'p_energy', tint: 0xff9a7a, col: 0xff5a4a }, ranged: 1, drops: [], tip: 'Chefe do Ninho do Tengu. Mergulho em linha e leque de penas; transforma-se, solta tornados e cria ilusões.' }
};
/* evento de mapa (Fase D): foge do herói; cada acerto conta 1 (hits) */
MOBS.guaxinim_dourado = { name: 'Guaxinim Dourado', spr: 'D:123', hp: 5, atk: 1, def: 0, res: 0, spd: 60, rng: 10, aggro: 120, cd: 9, wind: 1, xp: 2, gold: 0, ai: 'ouro_foge', hits: 1, drops: [], tip: 'Aparece nos eventos de mapa. Acerte 5 vezes antes que ele fuja.' };
const AFFIX = {
  rapido: ['Rápido', '#9fe2ff'], blindado: ['Blindado', '#c0cbdc'], vampirico: ['Vampírico', '#ff706d'], explosivo: ['Explosivo', '#feae34'],
  regenerante: ['Regenerante', '#7bd389'], gelido: ['Gélido', '#75e3ff'], venenoso: ['Venenoso', '#9be15d'],
  protetor: ['Protetor', '#ffd98a'], teleportador: ['Teleportador', '#d176d0'], invocador: ['Invocador', '#b9b2ff'], espinhoso: ['Espinhoso', '#c9a26a'] // ajuste 10/12/2026, item 10
};

/* ---------- tipos elementais dos monstros (ajuste 6/12/2026, item 1) ---------- */
const MTYPE = { fera: ['Fera', '#d9b48a'], natureza: ['Natureza', '#7bd389'], pedra: ['Pedra', '#a9a9bb'], agua: ['Água', '#5fb3ff'], fogo: ['Fogo', '#ff8a3a'], sombra: ['Sombra', '#b07ad8'] };
/* multiplicador do elemento do ataque contra o tipo do monstro; o que não está aqui é ×1 (o dano físico é sempre neutro) */
const ELX = { fogo: { natureza: 1.5, fogo: .5, agua: .5 }, gelo: { fogo: 1.5, agua: .5 }, raio: { agua: 1.5, pedra: .5 }, arcano: { sombra: 1.25 } };
const MOB_TYPE = {
  fera: ['rato', 'javali', 'lobo', 'lobo_alfa', 'duende', 'morcego', 'ciclope', 'guaxinim_rei', 'guaxinim_dourado'],
  natureza: ['gosma', 'gosma_grande', 'rei_gosma', 'vespa', 'ninho', 'cogumelo', 'toco', 'aranha', 'mae_aranha', 'bruxa', 'bruxa_mae'],
  pedra: ['golem', 'golem_antigo', 'toupeira', 'toupeira_areia', 'ciclope_areias'], agua: ['lodo', 'sapo', 'croc', 'samurai_azul'],
  fogo: ['wisp', 'demonio', 'chama', 'lagarto_magma', 'fera_brasa', 'larva', 'dragaozinho', 'olho_chama', 'senhor_chamas', 'samurai_rubro', 'tengu_rubro', 'tengu_menor', 'tengu_clone'],
  sombra: ['esq_escudo', 'esq_arco', 'espectro', 'necro', 'lich', 'caveira']
};
for (const [tp, l] of Object.entries(MOB_TYPE)) for (const k of l) MOBS[k].tp = tp;
for (const k in MOBS) if (!MOBS[k].tp) MOBS[k].tp = 'fera';
/* texto "forte contra / fraco contra" de um elemento, para descrições */
const elText = el => { const t = ELX[el]; if (!t) return ''; const f = Object.keys(t).filter(k => t[k] > 1), w = Object.keys(t).filter(k => t[k] < 1); return (f.length ? `forte contra ${f.map(k => MTYPE[k][0]).join(' e ')}` : '') + (f.length && w.length ? '; ' : '') + (w.length ? `fraco contra ${w.map(k => MTYPE[k][0]).join(' e ')}` : ''); };
/* o que um tipo de monstro sofre a mais ou a menos */
const typeText = tp => { const f = [], w = []; for (const [el, t] of Object.entries(ELX)) { if ((t[tp] || 1) > 1) f.push(EL[el][0]); else if ((t[tp] || 1) < 1) w.push(EL[el][0]); } return (f.length ? 'fraco a ' + f.join(', ') : '') + (f.length && w.length ? ' · ' : '') + (w.length ? 'resiste a ' + w.join(', ') : ''); };

/* ---------- regiões ---------- */
const REGIONS = {
  vila: { name: 'Vila de Pedravale', sub: 'Zona segura', lv: [1, 1], w: 52, h: 40, safe: 1, music: 0 },
  campina: { name: 'Campina dos Ventos', sub: 'Nível 1 a 6', lv: [1, 6], w: 84, h: 60, biome: 'campina', boss: 'rei_gosma',
    camps: [['gosma', 4, 1, 3, 5], ['gosma', 3, 2, 4, 3, 'gosma_grande'], ['rato', 3, 1, 3, 3], ['javali', 3, 3, 6, 4], ['vespa', 3, 3, 6, 3, 'ninho'], ['cobra', 2, 3, 6, 3]],
    nodes: { arvore: 40, pedra: 14, cobre: 8, erva_doce: 14, algodao: 12, frutas: 8, cogumelo_n: 6, pesca_lago: 3 } },
  bosque: { name: 'Bosque Sombrio', sub: 'Nível 7 a 12', lv: [7, 12], w: 84, h: 64, biome: 'bosque', boss: 'mae_aranha',
    camps: [['lobo', 3, 7, 10, 4, 'lobo_alfa'], ['cogumelo', 3, 7, 11, 3], ['aranha', 4, 7, 12, 4], ['duende', 1, 7, 12, 2], ['lobo', 4, 8, 12, 3]],
    nodes: { carvalho: 60, cobre: 10, erva_doce: 8, linho: 14, frutas: 12, cogumelo_n: 14, toco: 7 }, dark: .25 },
  mina: { name: 'Mina Abandonada', sub: 'Nível 10 a 16', lv: [10, 16], w: 72, h: 56, biome: 'mina', boss: 'golem_antigo',
    camps: [['morcego', 4, 10, 15, 4], ['golem', 2, 11, 16, 3], ['lodo', 3, 10, 15, 4], ['toupeira', 2, 11, 16, 3]],
    nodes: { pedra: 14, ferro: 18, prata: 10, cristal: 8, pesca_mina: 2 }, dark: .82 },
  pantano: { name: 'Pântano Sussurrante', sub: 'Nível 14 a 20', lv: [14, 20], w: 84, h: 64, biome: 'pantano', boss: 'bruxa_mae',
    camps: [['sapo', 3, 14, 19, 4], ['bruxa', 1, 15, 20, 3, 'sapo'], ['croc', 2, 14, 20, 3], ['wisp', 3, 15, 20, 3]],
    nodes: { arvore_escura: 34, junco: 16, raiz: 12, pimenta: 10, pesca_brejo: 4 }, dark: .2 },
  ruinas: { name: 'Ruínas de Pedra', sub: 'Nível 18 a 25', lv: [18, 25], w: 84, h: 64, biome: 'ruinas', boss: 'lich',
    camps: [['esq_escudo', 2, 18, 24, 4, 'esq_arco'], ['espectro', 3, 19, 25, 3], ['necro', 1, 20, 25, 3, 'esq_escudo'], ['esq_arco', 3, 18, 24, 3]],
    nodes: { arvore_antiga: 24, runico: 12, flor_lunar: 10, pedra: 10 }, dark: .3 },
  /* ajuste 10/12/2026, itens 8 e 9 */
  deserto: { name: 'Deserto Rubro', sub: 'Nível 24 a 28', lv: [24, 28], w: 84, h: 64, biome: 'deserto', boss: 'ciclope_areias',
    camps: [['serpente', 3, 24, 28, 4], ['cuspidor', 3, 24, 27, 3], ['caveira', 3, 25, 28, 3], ['rex', 2, 25, 28, 3], ['morcego_ouro', 3, 24, 27, 3], ['toupeira_areia', 2, 24, 28, 3]],
    nodes: { palmeira: 26, ouro: 12, pedra: 10, runico: 6 } },
  vulcao: { name: 'Cratera Vulcânica', sub: 'Nível 27 a 30', lv: [27, 30], w: 80, h: 64, biome: 'vulcao', boss: 'senhor_chamas',
    camps: [['chama', 3, 27, 30, 4], ['lagarto_magma', 2, 27, 30, 3], ['fera_brasa', 2, 28, 30, 3], ['larva', 3, 27, 29, 3], ['dragaozinho', 2, 28, 30, 3], ['olho_chama', 1, 28, 30, 3, 'chama']],
    nodes: { obsidiana: 12, runico: 8, pedra: 8, arvore_antiga: 10 }, dark: .35 }
};
const EXITS = { vila: { e: 'campina' }, campina: { w: 'vila', n: 'bosque' }, bosque: { s: 'campina', w: 'mina', e: 'pantano' }, mina: { e: 'bosque' }, pantano: { w: 'bosque', n: 'ruinas' }, ruinas: { s: 'pantano', e: 'deserto' }, deserto: { w: 'ruinas', n: 'vulcao' }, vulcao: { s: 'deserto' } };
const NODES = {
  arvore: { name: 'Árvore', spr: 'T:16', prof: 'lenhador', tool: 'machado', tier: 1, item: 'madeira', n: [1, 2], hits: 3, regrow: 90, rare: ['ovo', .06], solid: 1 },
  carvalho: { name: 'Carvalho', spr: 'T:28', prof: 'lenhador', tool: 'machado', tier: 1, item: 'carvalho', n: [1, 2], hits: 3, regrow: 100, rare: ['seiva', .05], solid: 1 },
  arvore_escura: { name: 'Árvore Escura', spr: 'T:4', tint: 0x7a8a6a, prof: 'lenhador', tool: 'machado', tier: 2, item: 'madeira_escura', n: [1, 2], hits: 3, regrow: 110, rare: ['seiva', .06], solid: 1 },
  arvore_antiga: { name: 'Árvore Antiga', spr: 'T:15', prof: 'lenhador', tool: 'machado', tier: 3, item: 'madeira_antiga', n: [1, 2], hits: 3, regrow: 130, rare: ['essencia_antiga', .01], solid: 1 },
  pedra: { name: 'Rocha', spr: 'no_pedra', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'pedra', n: [1, 3], hits: 3, regrow: 80, rare: ['cobre', .2], solid: 1 },
  cobre: { name: 'Veio de Cobre', spr: 'no_cobre', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'cobre', n: [1, 2], hits: 3, regrow: 100, rare: ['cristal_mana', .02], solid: 1 },
  ferro: { name: 'Veio de Ferro', spr: 'no_ferro', prof: 'mineracao', tool: 'picareta', tier: 1, item: 'ferro', n: [1, 2], hits: 4, regrow: 110, rare: ['cristal_mana', .03], solid: 1 },
  prata: { name: 'Veio de Prata', spr: 'no_prata', prof: 'mineracao', tool: 'picareta', tier: 2, item: 'prata', n: [1, 2], hits: 4, regrow: 130, rare: ['cristal_mana', .04], solid: 1 },
  cristal: { name: 'Cristal Bruto', spr: 'no_cristal', prof: 'mineracao', tool: 'picareta', tier: 2, item: 'cristal', n: [1, 1], hits: 4, regrow: 150, rare: ['cristal_mana', .08], solid: 1 },
  runico: { name: 'Veio Rúnico', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'runico', n: [1, 2], hits: 5, regrow: 160, rare: ['essencia_antiga', .02], solid: 1 },
  erva_doce: { name: 'Erva-doce', spr: 'erva_doce', prof: 'coleta', tool: 'foice', tier: 1, item: 'erva_doce', n: [1, 2], hits: 1, regrow: 70, rare: ['sem_cenoura', .05] },
  algodao: { name: 'Algodoeiro', spr: 'algodao_planta', prof: 'coleta', tool: 'foice', tier: 1, item: 'algodao', n: [2, 3], hits: 1, regrow: 80, rare: ['sem_trigo', .05] },
  frutas: { name: 'Arbusto de Frutas', spr: 'F:78', prof: 'coleta', tool: 'foice', tier: 1, item: 'fruta', n: [1, 3], hits: 1, regrow: 90, rare: ['sem_tomate', .05] },
  cogumelo_n: { name: 'Cogumelos', spr: 'T:29', prof: 'coleta', tool: 'foice', tier: 1, item: 'cogumelo', n: [1, 2], hits: 1, regrow: 90, rare: ['esporo', .1] },
  linho: { name: 'Linho', spr: 'linho_planta', prof: 'coleta', tool: 'foice', tier: 1, item: 'linho', n: [2, 3], hits: 1, regrow: 90, rare: ['sem_repolho', .05] },
  junco: { name: 'Junco', spr: 'junco', prof: 'coleta', tool: 'foice', tier: 2, item: 'junco', n: [1, 3], hits: 1, regrow: 90 },
  raiz: { name: 'Raiz-amarga', spr: 'raiz_planta', prof: 'coleta', tool: 'foice', tier: 2, item: 'raiz', n: [1, 2], hits: 1, regrow: 100, rare: ['sem_nabo', .06] },
  pimenta: { name: 'Pimenteira', spr: 'pimenta_planta', prof: 'coleta', tool: 'foice', tier: 2, item: 'pimenta', n: [1, 2], hits: 1, regrow: 100, rare: ['sem_milho', .05] },
  flor_lunar: { name: 'Flor Lunar', spr: 'flor_lunar', prof: 'coleta', tool: 'foice', tier: 3, item: 'flor_lunar', n: [1, 1], hits: 1, regrow: 140, glow: 1 },
  pesca_lago: { name: 'Cardume', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 1, item: 'peixe', n: [1, 1], hits: 3, regrow: 40, rare: ['gema_safira_0', .02], water: 1 },
  pesca_brejo: { name: 'Cardume do Brejo', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 2, item: 'bagre', n: [1, 1], hits: 3, regrow: 40, water: 1 },
  pesca_mina: { name: 'Lago Subterrâneo', spr: 'ondas', prof: 'pesca', tool: 'vara', tier: 3, item: 'peixe_cego', n: [1, 1], hits: 3, regrow: 50, water: 1 },
  toco: { name: 'Bambuzal', spr: 'T:28', fake: 1, solid: 1 },
  palmeira: { name: 'Palmeira', spr: 'T:15', prof: 'lenhador', tool: 'machado', tier: 3, item: 'madeira_antiga', n: [1, 2], hits: 3, regrow: 130, rare: ['fruta', .08], solid: 1 },
  ouro: { name: 'Veio de Ouro', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'ouro', n: [1, 2], hits: 5, regrow: 160, rare: ['gema_topazio_0', .03], solid: 1 },
  obsidiana: { name: 'Veio de Obsidiana', spr: 'no_runico', prof: 'mineracao', tool: 'picareta', tier: 3, item: 'obsidiana', n: [1, 2], hits: 5, regrow: 170, rare: ['brasa_ardente', .1], solid: 1 }
};

/* ---------- NPCs ---------- */
const NPCS = {
  lucia: { name: 'Prefeita Lúcia', spr: 'D:99', role: 'História', at: [24, 15] },
  bruno: { name: 'Ferreiro Bruno', spr: 'D:87', role: 'Forja e mineração', at: [11, 12] },
  rosa: { name: 'Dona Rosa', spr: 'D:100', role: 'Culinária', at: [38, 12] },
  iris: { name: 'Herbalista Íris', spr: 'D:85', role: 'Coleta e alquimia', at: [40, 26] },
  tiao: { name: 'Lenhador Tião', spr: 'D:86', role: 'Lenhador', at: [8, 27] },
  rui: { name: 'Guarda Rui', spr: 'D:97', role: 'Quadro de Contratos', at: [31, 20] },
  otto: { name: 'Mercador Otto', spr: 'D:98', role: 'Loja', at: [20, 24] },
  ze: { name: 'Pescador Zé', spr: 'F:108', role: 'Pesca', at: [45, 33] },
  ana: { name: 'Fazendeira Ana', spr: 'F:109', role: 'Horta', at: [17, 33] },
  vera: { name: 'Caçadora Vera', spr: 'D:88', role: 'Bestiário e Quadro de Caçadas', at: [28, 8] },
  lia: { name: 'Arqueóloga Lia', spr: 'D:88', role: 'Masmorras e relíquias', at: [35, 22] } // ajuste 10/12/2026 (Fase D)
};

/* ---------- quests ---------- */
const QUESTS = [
  // Capítulo 1
  { id: 'c1_chegada', ch: 1, giver: 'lucia', title: 'Boas-vindas a Pedravale', obj: [{ t: 'talk', npc: 'bruno', n: 1, label: 'Fale com o Ferreiro Bruno' }, { t: 'talk', npc: 'rosa', n: 1, label: 'Fale com Dona Rosa' }], rew: { xp: 30, gold: 20 },
    offer: ['Que bom que chegou! As gosmas estão invadindo a Campina e a vila precisa de alguém como você.', 'Antes de sair, conheça o Bruno da forja e a Dona Rosa da cozinha.'], done: 'Agora você conhece quem mantém esta vila de pé. Vamos ao trabalho.' },
  { id: 'c1_gosmas', ch: 1, giver: 'lucia', req: ['c1_chegada'], title: 'Gosmas na Campina', obj: [{ t: 'kill', mob: 'gosma', n: 8, label: 'Derrote gosmas' }], rew: { xp: 80, gold: 30, items: { pocao_vida: 3 } },
    offer: ['A saída leste leva à Campina dos Ventos.', 'Derrote 8 gosmas para aliviar a pressão sobre as plantações.'], done: 'Excelente! Os fazendeiros já respiram melhor.' },
  { id: 'c1_ferramentas', ch: 1, giver: 'bruno', req: ['c1_chegada'], title: 'Mãos à obra', obj: [{ t: 'gather', item: 'madeira', n: 6, label: 'Corte madeira' }, { t: 'gather', item: 'pedra', n: 4, label: 'Minere pedra' }], rew: { xp: 60, gold: 20, items: { kit_fogueira: 1 } },
    offer: ['Toda aventura começa com material. Você já tem machado, picareta e foice básicos.', 'Traga madeira e pedra da Campina: chegue perto de uma árvore ou rocha e use o botão de coletar.'], done: 'Bom braço! Leve este kit de fogueira, serve para cozinhar no campo.' },
  { id: 'c1_espetinho', ch: 1, giver: 'rosa', req: ['c1_chegada'], title: 'Cheiro de churrasco', obj: [{ t: 'gather', item: 'carne_javali', n: 2, label: 'Consiga carne de javali' }, { t: 'cook', dish: 'espetinho', n: 1, label: 'Prepare um Espetinho de Javali' }], rew: { xp: 70, gold: 20, items: { mel: 2 } },
    offer: ['Comida boa dá força para lutar! Os javalis da Campina dão uma carne ótima.', 'Junte 2 carnes e 1 erva-doce e prepare um espetinho na cozinha ou numa fogueira.'], done: 'Que aroma! Coma antes de lutar e sinta a diferença.' },
  { id: 'c1_rei', ch: 1, giver: 'lucia', req: ['c1_gosmas'], lvl: 4, title: 'O Rei Gosma', obj: [{ t: 'kill', mob: 'rei_gosma', n: 1, label: 'Derrote o Rei Gosma' }], rew: { xp: 300, gold: 120, rep: 20 },
    offer: ['As gosmas têm um rei! Ele se esconde no extremo leste da Campina.', 'Cuidado com os saltos: a área vermelha mostra onde ele vai cair.'], done: 'Você derrotou o Rei Gosma! Pedravale não vai esquecer.' },
  // Capítulo 2
  { id: 'c2_bosque', ch: 2, giver: 'lucia', req: ['c1_rei'], title: 'Sombras no Bosque', obj: [{ t: 'reach', region: 'bosque', n: 1, label: 'Entre no Bosque Sombrio (norte da Campina)' }, { t: 'kill', mob: 'lobo', n: 10, label: 'Derrote lobos' }], rew: { xp: 400, gold: 80 },
    offer: ['Caçadores sumiram no Bosque Sombrio, ao norte da Campina.', 'Os lobos estão agressivos. Descubra o que está acontecendo.'], done: 'Lobos tão agressivos... algo os está assustando.' },
  { id: 'c2_teia', ch: 2, giver: 'vera', req: ['c2_bosque'], title: 'Fios suspeitos', obj: [{ t: 'gather', item: 'teia', n: 8, label: 'Recolha fio de teia' }, { t: 'kill', mob: 'aranha', n: 8, label: 'Derrote aranhas' }], rew: { xp: 450, gold: 90 },
    offer: ['Encontrei teias enormes no Bosque. Aranhas assim só aparecem perto de uma Mãe-Aranha.', 'Traga 8 fios de teia e derrote as aranhas que encontrar.'], done: 'É pior do que eu pensava. A Mãe-Aranha está no norte do Bosque.' },
  { id: 'c2_mae', ch: 2, giver: 'vera', req: ['c2_teia'], lvl: 9, title: 'A Mãe-Aranha', obj: [{ t: 'kill', mob: 'mae_aranha', n: 1, label: 'Derrote a Mãe-Aranha' }], rew: { xp: 900, gold: 220, rep: 25 },
    offer: ['A Mãe-Aranha prende presas com rajadas de teia e chama filhotes.', 'Leve antídotos ou Chá de Raiz-amarga se puder.'], done: 'O Bosque voltou a respirar. Os caçadores te devem a vida.' },
  // Capítulo 3
  { id: 'c3_mina', ch: 3, giver: 'bruno', req: ['c2_mae'], title: 'A Mina Abandonada', obj: [{ t: 'reach', region: 'mina', n: 1, label: 'Entre na Mina (oeste do Bosque)' }, { t: 'gather', item: 'ferro', n: 10, label: 'Minere ferro' }], rew: { xp: 1200, gold: 150 },
    offer: ['A forja precisa de ferro, e o único lugar é a Mina Abandonada a oeste do Bosque.', 'Lá é escuro. Golems de pedra resistem a golpes físicos: quebre a guarda deles.'], done: 'Ferro de primeira! Agora dá para forjar coisa séria.' },
  { id: 'c3_golem', ch: 3, giver: 'bruno', req: ['c3_mina'], lvl: 13, title: 'O coração da montanha', obj: [{ t: 'kill', mob: 'golem_antigo', n: 1, label: 'Derrote o Golem Ancestral' }], rew: { xp: 2200, gold: 350, rep: 30 },
    offer: ['Dizem que um Golem Ancestral guarda o fundo da mina.', 'Quando a postura dele quebra, o núcleo fica exposto. Aproveite.'], done: 'Um Coração de Golem! Com isso dá para forjar armaduras lendárias.' },
  // Capítulo 4
  { id: 'c4_pantano', ch: 4, giver: 'iris', req: ['c3_golem'], title: 'Sussurros do Pântano', obj: [{ t: 'reach', region: 'pantano', n: 1, label: 'Entre no Pântano (leste do Bosque)' }, { t: 'gather', item: 'raiz', n: 6, label: 'Colete raiz-amarga' }, { t: 'kill', mob: 'bruxa', n: 3, label: 'Derrote bruxas do brejo' }], rew: { xp: 3200, gold: 260 },
    offer: ['O Pântano Sussurrante fica a leste do Bosque. Bruxas curam os monstros de lá.', 'Traga raiz-amarga: o chá dela protege contra veneno.'], done: 'Você voltou inteiro do Pântano. Isso já é uma vitória.' },
  { id: 'c4_bruxa', ch: 4, giver: 'iris', req: ['c4_pantano'], lvl: 18, title: 'A Bruxa-Mãe', obj: [{ t: 'kill', mob: 'bruxa_mae', n: 1, label: 'Derrote a Bruxa-Mãe do Brejo' }], rew: { xp: 5200, gold: 500, rep: 35 },
    offer: ['A Bruxa-Mãe controla o Pântano. Ela se teleporta e invoca sapos.', 'Derrote os sapos rápido e não fique parado na chuva venenosa.'], done: 'O Pântano está livre. Só restam as Ruínas.' },
  // Capítulo 5
  { id: 'c5_ruinas', ch: 5, giver: 'lucia', req: ['c4_bruxa'], title: 'As Ruínas de Pedra', obj: [{ t: 'reach', region: 'ruinas', n: 1, label: 'Entre nas Ruínas (norte do Pântano)' }, { t: 'kill', mob: 'necro', n: 3, label: 'Derrote necromantes' }, { t: 'kill', mob: 'espectro', n: 6, label: 'Derrote espectros' }], rew: { xp: 7000, gold: 600 },
    offer: ['Tudo começou nas Ruínas, ao norte do Pântano. Um Lich desperta os mortos.', 'Os necromantes revivem esqueletos. Derrote-os primeiro.'], done: 'O Lich sabe que você está chegando.' },
  { id: 'c5_lich', ch: 5, giver: 'lucia', req: ['c5_ruinas'], lvl: 23, title: 'O Lich das Ruínas', obj: [{ t: 'kill', mob: 'lich', n: 1, label: 'Derrote o Lich' }], rew: { xp: 14000, gold: 1500, rep: 60 },
    offer: ['Enquanto os filactérios existirem, o Lich não pode ser ferido.', 'Destrua os filactérios e então acabe com ele. Pedravale conta com você.'], done: 'Você salvou Pedravale. Seu nome vai ser cantado por gerações.' },
  // Capítulo 6 (ajuste 10/12/2026)
  { id: 'c6_deserto', ch: 6, giver: 'lucia', req: ['c5_lich'], lvl: 24, title: 'O Deserto Rubro', obj: [{ t: 'reach', region: 'deserto', n: 1, label: 'Entre no Deserto Rubro (leste das Ruínas)' }, { t: 'kill', mob: 'serpente', n: 8, label: 'Derrote serpentes das dunas' }], rew: { xp: 16000, gold: 900 },
    offer: ['Com o Lich derrotado, as caravanas voltaram a falar de um deserto a leste das Ruínas.', 'Dizem que um Ciclope domina as areias. Vá ver com os próprios olhos e cuidado com as serpentes que nadam na areia.'], done: 'Então é verdade... as areias estão vivas.' },
  { id: 'c6_ouro', ch: 6, giver: 'bruno', req: ['c6_deserto'], lvl: 24, title: 'Ouro nas dunas', obj: [{ t: 'gather', item: 'ouro', n: 8, label: 'Minere ouro no Deserto' }, { t: 'craft', item: 'lingote_ouro', n: 2, label: 'Funda lingotes de ouro' }], rew: { xp: 14000, gold: 700 },
    offer: ['Ouro! Os veios do Deserto têm ouro de verdade.', 'Traga minério e funda 2 lingotes na fornalha. Com ouro dá para forjar o Anel do Sol.'], done: 'Que brilho! Agora a forja aceita ouro.' },
  { id: 'c6_ciclope', ch: 6, giver: 'lucia', req: ['c6_deserto'], lvl: 27, title: 'O Ciclope das Areias', obj: [{ t: 'kill', mob: 'ciclope_areias', n: 1, label: 'Derrote o Ciclope das Areias' }], rew: { xp: 26000, gold: 1900, rep: 50 },
    offer: ['O Ciclope das Areias vigia o leste do Deserto.', 'O olho dele dispara um raio que gira: ande para o lado, na mesma direção do giro.'], done: 'O olho do Ciclope se fechou. O caminho para o norte está livre.' },
  // Capítulo 7
  { id: 'c7_cratera', ch: 7, giver: 'vera', req: ['c6_ciclope'], lvl: 27, title: 'A Cratera Vulcânica', obj: [{ t: 'reach', region: 'vulcao', n: 1, label: 'Entre na Cratera (norte do Deserto)' }, { t: 'kill', mob: 'chama', n: 10, label: 'Derrote chamas vivas' }, { t: 'gather', item: 'obsidiana', n: 6, label: 'Minere obsidiana' }], rew: { xp: 22000, gold: 1000 },
    offer: ['Ao norte do Deserto a terra ferve: é a Cratera Vulcânica.', 'Fuja dos círculos laranja no chão: são gêiseres de fogo.'], done: 'Você voltou chamuscado, mas voltou.' },
  { id: 'c7_olho', ch: 7, giver: 'vera', req: ['c7_cratera'], lvl: 28, title: 'Olhos que protegem', obj: [{ t: 'kill', mob: 'olho_chama', n: 3, label: 'Derrote olhos flamejantes' }, { t: 'kill', mob: 'lagarto_magma', n: 6, label: 'Derrote lagartos de magma' }], rew: { xp: 20000, gold: 900 },
    offer: ['Os Olhos Flamejantes dão escudo aos outros monstros. Derrube-os primeiro.', 'E não fique na frente dos lagartos de magma quando eles param: é sopro de fogo.'], done: 'Sem os olhos, a Cratera fica bem menos perigosa.' },
  { id: 'c7_senhor', ch: 7, giver: 'lucia', req: ['c7_cratera'], lvl: 29, title: 'O Senhor das Chamas', obj: [{ t: 'kill', mob: 'senhor_chamas', n: 1, label: 'Derrote o Senhor das Chamas' }], rew: { xp: 36000, gold: 2600, rep: 70 },
    offer: ['O Senhor das Chamas desperta no coração da Cratera.', 'Quando ele se dividir em três chamas, apague as três depressa, senão ele se recompõe.'], done: 'O fogo da Cratera se acalmou. Pedravale está a salvo, de verdade desta vez.' },
  // NPCs
  { id: 's_tiao1', giver: 'tiao', req: ['c1_chegada'], title: 'Lenha para o inverno', obj: [{ t: 'gather', item: 'madeira', n: 15, label: 'Corte madeira' }, { t: 'craft', item: 'tabua', n: 4, label: 'Faça tábuas na serraria' }], rew: { xp: 120, gold: 40, items: { tabua: 2 } },
    offer: ['O inverno vem aí. Corta 15 de madeira e transforma algumas em tábuas na serraria?'], done: 'Isso vai aquecer muitas casas. Obrigado!' },
  { id: 's_tiao2', giver: 'tiao', req: ['s_tiao1'], lvl: 7, title: 'Carvalho velho', obj: [{ t: 'gather', item: 'carvalho', n: 12, label: 'Corte carvalho no Bosque' }], rew: { xp: 500, gold: 90 },
    offer: ['Carvalho do Bosque faz as melhores tábuas. Cuidado: alguns "carvalhos" mordem!'], done: 'Madeira de lei. Você leva jeito.' },
  { id: 's_bruno1', giver: 'bruno', req: ['c1_ferramentas'], lvl: 3, title: 'Primeira forja', obj: [{ t: 'craft', item: 'lingote_cobre', n: 3, label: 'Funda lingotes de cobre' }, { t: 'craftgear', n: 1, label: 'Forje qualquer equipamento' }], rew: { xp: 180, gold: 40 },
    offer: ['Minério de cobre aparece nas rochas da Campina. Funde na fornalha e forja algo.', 'Na forja você também pode reforçar equipamentos de +1 a +5.'], done: 'Sua primeira peça! Cada forjada melhora sua mão de ferreiro.' },
  { id: 's_bruno2', giver: 'bruno', req: ['s_bruno1'], lvl: 8, title: 'Ferramentas de ferro', obj: [{ t: 'craft', item: 'picareta_2', n: 1, label: 'Forje uma Picareta de Ferro' }], rew: { xp: 600, gold: 120 },
    offer: ['Prata e cristal exigem picareta de ferro. Forje uma.'], done: 'Agora a mina inteira é sua.' },
  { id: 's_rosa2', giver: 'rosa', req: ['c1_espetinho'], lvl: 5, title: 'Panela experimental', obj: [{ t: 'discover', n: 2, label: 'Descubra receitas novas na panela' }], rew: { xp: 300, gold: 60, items: { leite: 3, ovo: 3 } },
    offer: ['Na cozinha tem uma panela: misture ingredientes e veja o que sai.', 'Descubra 2 receitas novas. Se der errado, sai gororoba!'], done: 'É assim que se aprende a cozinhar!' },
  { id: 's_rosa3', giver: 'rosa', req: ['s_rosa2'], lvl: 12, title: 'Banquete', obj: [{ t: 'cook', dish: 'pao_cacador', n: 2, label: 'Prepare Pão do Caçador' }, { t: 'cook', dish: 'suco_frutas', n: 2, label: 'Prepare Suco de Frutas' }], rew: { xp: 1200, gold: 150 },
    offer: ['Vai ter festa na vila! Preciso de 2 pães do caçador e 2 sucos de frutas.'], done: 'A festa está salva!' },
  { id: 's_iris1', giver: 'iris', req: ['c1_chegada'], title: 'Ervas e algodão', obj: [{ t: 'gather', item: 'erva_doce', n: 6, label: 'Colete erva-doce' }, { t: 'gather', item: 'algodao', n: 6, label: 'Colete algodão' }], rew: { xp: 100, gold: 30, items: { pocao_vida: 2 } },
    offer: ['A Campina tem erva-doce e algodoeiros. Com ervas faço poções; com algodão, tecido.'], done: 'Perfeito. Na mesa de alquimia você pode fazer suas próprias poções.' },
  { id: 's_iris2', giver: 'iris', req: ['s_iris1'], lvl: 6, title: 'Alquimista aprendiz', obj: [{ t: 'craft', item: 'pocao_vida', n: 3, label: 'Faça poções de vida' }, { t: 'craft', item: 'pocao_energia', n: 2, label: 'Faça poções de energia' }], rew: { xp: 350, gold: 70 },
    offer: ['Use a mesa de alquimia: gel de gosma, erva-doce e frutas.'], done: 'Suas poções têm boa cor!' },
  { id: 's_ze1', giver: 'ze', req: ['c1_chegada'], title: 'Linha na água', obj: [{ t: 'gather', item: 'peixe', n: 5, label: 'Pesque peixes no lago da Campina' }], rew: { xp: 150, gold: 30, tool: ['vara', 1] }, giveTool: ['vara', 1],
    offer: ['Toma esta vara simples. Tem um lago na Campina com bons peixes.', 'Procure as ondinhas na água e use o botão de coletar.'], done: 'Belos peixes! Leve-os para a Dona Rosa.' },
  { id: 's_ana1', giver: 'ana', req: ['c1_chegada'], title: 'Mãos na terra', obj: [{ t: 'harvest', n: 3, label: 'Colha 3 vezes na horta' }], rew: { xp: 200, gold: 40, items: { sem_tomate: 3, sem_repolho: 2 } }, giveItems: { sem_cenoura: 3, sem_trigo: 3 },
    offer: ['Os canteiros perto de mim são seus. Toma estas sementes.', 'Plante, espere crescer (continua crescendo mesmo com o jogo fechado) e colha.'], done: 'Você tem mão boa pra plantar!' },
  { id: 's_vera1', giver: 'vera', req: ['c1_chegada'], lvl: 3, title: 'Caçada ao javali', obj: [{ t: 'kill', mob: 'javali', n: 6, label: 'Derrote javalis' }], rew: { xp: 220, gold: 50 },
    offer: ['Javalis dão investidas em linha. Se você ficar perto de uma árvore e esquivar, ele bate e fica tonto.'], done: 'Isso aí! Use o cenário a seu favor.' },
  { id: 's_vera2', giver: 'vera', req: ['s_vera1'], lvl: 10, title: 'Caçadora de elites', obj: [{ t: 'elite', n: 3, label: 'Derrote monstros de elite' }], rew: { xp: 1500, gold: 200 },
    offer: ['Monstros de elite têm nome dourado e poderes extras. Derrote 3.'], done: 'Você está ficando perigoso.' },
  { id: 's_rui1', giver: 'rui', req: ['c1_chegada'], lvl: 2, title: 'O Quadro de Contratos', obj: [{ t: 'contract', n: 1, label: 'Conclua um contrato do quadro' }], rew: { xp: 150, gold: 50 },
    offer: ['No quadro ao meu lado sempre há contratos da vila. Eles se renovam com o tempo.', 'Conclua um para eu ver do que você é capaz.'], done: 'Ótimo trabalho. Volte sempre ao quadro.' },
  { id: 's_spec', giver: 'vera', req: ['c1_chegada'], lvl: 15, title: 'Caminho do mestre', obj: [{ t: 'elite', n: 2, label: 'Derrote elites' }, { t: 'kill', mob: 'any', n: 40, label: 'Derrote monstros' }], rew: { xp: 3000, gold: 300, pts: 2 },
    offer: ['Você chegou longe. Prove seu valor e ganhe 2 pontos de habilidade.'], done: 'Ganhou 2 pontos de habilidade. Abra a Árvore e fortaleça seu ramo.' },
  // Fase D (ajuste 10/12/2026, item 15): uma mecânica nova em cada missão — escolta, caçada, resgate, braseiros e defesa
  { id: 's_otto1', giver: 'otto', req: ['c1_gosmas'], lvl: 3, title: 'O cavalo de carga do Otto', obj: [{ t: 'enc', k: 'escolta', region: 'campina', n: 1, label: 'Escolte o cavalo de carga pela Campina' }], rew: { xp: 260, gold: 60 },
    offer: ['Meu cavalo de carga está parado na entrada da Campina e as gosmas não deixam ninguém passar.', 'Acompanhe o meu ajudante até o outro lado. Se ele parar, é emboscada: proteja o cavalo!'], done: 'Mercadoria entregue! Agora a loja vai ter mais coisa.' },
  { id: 's_tiao3', giver: 'tiao', req: ['c2_bosque'], lvl: 8, title: 'Rastros no Bosque', obj: [{ t: 'enc', k: 'cacada', region: 'bosque', n: 1, label: 'Siga os rastros e cace a fera do Bosque' }], rew: { xp: 700, gold: 110 },
    offer: ['Alguma coisa grande anda derrubando as árvores que eu marco no Bosque.', 'Siga as pegadas que brilham: são 3 rastros até a fera.'], done: 'Então era isso! Agora dá para trabalhar em paz.' },
  { id: 's_ana2', giver: 'ana', req: ['c2_bosque'], lvl: 10, title: 'Pedrinho sumiu', obj: [{ t: 'enc', k: 'resgate', region: 'bosque', n: 1, label: 'Ache o Pedrinho no Bosque e leve-o até a pedra-guia' }], rew: { xp: 900, gold: 130 },
    offer: ['Meu filho Pedrinho foi atrás de cogumelos no Bosque e não voltou!', 'Ache o menino e leve-o até a pedra-guia da entrada. Ele vai seguir você.'], done: 'Pedrinho! Obrigada, obrigada! Nunca mais vai sozinho.' },
  { id: 's_bruno3', giver: 'bruno', req: ['c3_mina'], lvl: 13, title: 'Luz na mina', obj: [{ t: 'enc', k: 'ativar', region: 'mina', n: 1, label: 'Acenda os braseiros rúnicos da Mina' }], rew: { xp: 1700, gold: 200 },
    offer: ['Os antigos mineiros deixaram braseiros rúnicos no fundo da Mina. Acesos, eles espantam os golems.', 'Toque na pedra rúnica e acenda todos em até 90 segundos. Há monstros guardando cada um.'], done: 'Dá para ver a luz daqui! Os mineiros vão voltar.' },
  { id: 's_iris3', giver: 'iris', req: ['c4_pantano'], lvl: 17, title: 'O totem da Íris', obj: [{ t: 'enc', k: 'defesa', region: 'pantano', n: 1, label: 'Proteja o totem purificador no Pântano' }], rew: { xp: 3000, gold: 260 },
    offer: ['Preparei um totem que purifica a água do Pântano, mas ele leva um tempo para fazer efeito.', 'Proteja o totem por 75 segundos. Três ondas de monstros vão tentar quebrá-lo.'], done: 'A água já está mais clara. Você foi incrível.' },
  { id: 's_vera3', giver: 'vera', req: ['c5_ruinas'], lvl: 21, title: 'O Profanador', obj: [{ t: 'enc', k: 'cacada', region: 'ruinas', n: 1, label: 'Siga os rastros e cace a fera das Ruínas' }], rew: { xp: 6000, gold: 380 },
    offer: ['Uma criatura está profanando os túmulos das Ruínas.', 'Siga os 3 rastros. Ela tem dois poderes de elite: cuidado.'], done: 'Os túmulos estão em paz. Bom trabalho, caçador.' },
  { id: 's_otto2', giver: 'otto', req: ['c6_deserto'], lvl: 25, title: 'Caravana das dunas', obj: [{ t: 'enc', k: 'escolta', region: 'deserto', n: 1, label: 'Escolte a caravana pelo Deserto' }], rew: { xp: 11000, gold: 650 },
    offer: ['Uma caravana com especiarias precisa atravessar o Deserto Rubro.', 'Fique perto do cavalo de carga: as serpentes atacam pela areia.'], done: 'Especiarias do deserto! A Dona Rosa vai adorar.' },
  { id: 's_lia4', giver: 'lia', req: ['c7_cratera'], lvl: 28, title: 'Selos da Cratera', obj: [{ t: 'enc', k: 'ativar', region: 'vulcao', n: 1, label: 'Acenda os braseiros rúnicos da Cratera' }], rew: { xp: 16000, gold: 900 },
    offer: ['Na Cratera há braseiros rúnicos antigos: selos que acalmam o fogo.', 'Acenda todos em até 90 segundos. Os monstros de fogo vão tentar impedir.'], done: 'Os selos brilham de novo. A Cratera vai ficar mais calma.' },
  // apresentação das masmorras (Arqueóloga Lia)
  { id: 'dg1_toca', giver: 'lia', req: ['c2_bosque'], lvl: 8, title: 'A Toca dos Guaxinins', obj: [{ t: 'dg', dg: 'dg_toca', n: 1, label: 'Vença a Toca dos Guaxinins (entrada no Bosque)' }], rew: { xp: 1300, gold: 150 },
    offer: ['Sou arqueóloga e estudo as relíquias antigas de Pedravale.', 'Guaxinins ladrões fizeram uma toca no Bosque e levaram peças da minha escavação. Entre na toca e vença o rei deles.'], done: 'Minhas relíquias! E o rei guardava até peças de armadura. Fique com elas.' },
  { id: 'dg2_templo', giver: 'lia', req: ['dg1_toca', 'c5_ruinas'], lvl: 18, title: 'O Templo Esquecido', obj: [{ t: 'dg', dg: 'dg_templo', n: 1, label: 'Vença o Templo Esquecido (entrada nas Ruínas)' }], rew: { xp: 5500, gold: 420 },
    offer: ['Achei a entrada de um templo nas Ruínas. Dois samurais ainda guardam o salão principal.', 'Lá dentro há um desafio de lanternas e colunas que disparam dardos. Vá com cuidado.'], done: 'Um templo inteiro! Vou passar meses estudando o que você descreveu.' },
  { id: 'dg3_tengu', giver: 'lia', req: ['dg2_templo', 'c7_cratera'], lvl: 27, title: 'O Ninho do Tengu', obj: [{ t: 'dg', dg: 'dg_tengu', n: 1, label: 'Vença o Ninho do Tengu (entrada na Cratera)' }], rew: { xp: 15000, gold: 950 },
    offer: ['No alto da Cratera, o Tengu Rubro treina discípulos no meio do fogo.', 'Ele se transforma, solta tornados e se divide em cópias. Só os mais fortes voltam de lá.'], done: 'Você venceu o Tengu Rubro! Pedravale nunca teve um herói assim.' }
];

/* contratos: modelos */
const CONTRACTS = [
  { t: 'kill', label: m => `Derrote ${m}`, n: [8, 14] },
  { t: 'gather', label: m => `Colete ${m}`, n: [8, 16] },
  { t: 'craft', label: m => `Produza ${m}`, n: [3, 6] },
  { t: 'cook', label: m => `Prepare ${m}`, n: [1, 3] },
  { t: 'elite', label: () => 'Derrote monstros de elite', n: [1, 3] }
];
const REP = [[0, 'Desconhecido'], [50, 'Conhecido'], [150, 'Respeitado'], [350, 'Honrado'], [700, 'Herói de Pedravale']];
const SHOP = [
  ['pocao_vida', 20, 0], ['pocao_energia', 20, 0], ['antidoto', 25, 1], ['pocao_maior', 70, 3],
  ['farinha', 4, 0], ['leite', 5, 0], ['ovo', 4, 0], ['sal', 2, 0], ['mel', 12, 1],
  ['sem_cenoura', 6, 0], ['sem_trigo', 5, 0], ['sem_nabo', 8, 1], ['sem_tomate', 9, 1], ['sem_repolho', 10, 2], ['sem_milho', 12, 2],
  ['kit_fogueira', 15, 0], ['vara_1', 40, 0], ['tabua', 14, 1], ['lingote_cobre', 22, 1], ['lingote_ferro', 45, 2]
];
const RECIPE_SCROLLS = { torta_frutas: [60, 1], peixe_ervas: [60, 1], mingau_cristal: [120, 2], ensopado_pantano: [150, 3], infusao_lunar: [180, 3], banquete: [400, 4] };

/* ---- 01b_art.js ---- */
/* ===== Arte: pacote Ninja Adventure (pixel-boy, CC0) — atores animados, efeitos e cenários ===== */
const NAJ = ATLAS.na;
const ART = {
  cls: { esp: 'knight', mag: 'mage', arq: 'hunter' },
  npc: { lucia: 'princess', bruno: 'smith', rosa: 'oldwoman', iris: 'herbal', tiao: 'lumber', rui: 'samurai', otto: 'sultan', ze: 'oldman', ana: 'farmer', vera: 'ranger', lia: 'inspector' },
  mob: {
    gosma: 'slime_g', gosma_grande: 'slime_e', lodo: 'slime_b', rato: 'mouse', javali: 'boar', vespa: 'bug', lobo: 'wolf', lobo_alfa: 'wolf',
    cogumelo: 'mushroom', aranha: 'spider', toco: 'bamboo', duende: 'racoon', morcego: 'bat', golem: 'statue', toupeira: 'mole', sapo: 'frog2',
    bruxa: 'shaman', croc: 'lizard', wisp: 'flam2', esq_escudo: 'skeleton', esq_arco: 'skeldemon', espectro: 'spirit', necro: 'vampire',
    ciclope: 'cyclope', demonio: 'beast', rei_gosma: 'giantslime', mae_aranha: 'spider_y', golem_antigo: 'goldstatue', bruxa_mae: 'giantfrog', lich: 'sorcerer',
    /* Deserto, Cratera e a cobra da Campina (ajuste 10/12/2026) */
    cobra: 'snake3', serpente: 'snake', cuspidor: 'reptile', caveira: 'skull', rex: 'trex_g', morcego_ouro: 'ybat', toupeira_areia: 'mole2',
    chama: 'flam', lagarto_magma: 'lizard2', fera_brasa: 'beast2', larva: 'larva', dragaozinho: 'dragon', olho_chama: 'eye',
    ciclope_areias: 'b_cyclop', senhor_chamas: 'b_flam',
    /* masmorras */ guaxinim_rei: 'b_racoon', samurai_rubro: 'b_samr', samurai_azul: 'b_samb', tengu_rubro: 'b_tengu', tengu_clone: 'b_tengu', tengu_menor: 'tengu_s', guaxinim_dourado: 'goldracoon'
  },
  mobTint: { lobo_alfa: 0xd9b8ff, lagarto_magma: 0xffb8a0, fera_brasa: 0xff9a7a, larva: 0xffb080 },
  mobScale: { rei_gosma: .34, bruxa_mae: .46, ciclope_areias: .385, senhor_chamas: .385, guaxinim_rei: .385, samurai_rubro: .42, samurai_azul: .42, tengu_rubro: .334, tengu_clone: .334 }, // chefes com folhas grandes (62 e 40 px): ficam em escala 1
  crownY: { rei_gosma: 22, lich: 15 }, // altura da cabeça para apoiar a coroa
  // árvores 2x2 do TilesetNature: [topo-esq, topo-dir, base-esq, base-dir]
  tree: { round: [0, 1, 24, 25], pine: [2, 3, 26, 27], dead: [4, 5, 28, 29], twisted: [6, 7, 30, 31], oak: [16, 17, 40, 41], moss: [18, 19, 42, 43],
    palm: ['NS:210', 'NS:211', 'NS:230', 'NS:231'], palm2: ['NS:212', 'NS:213', 'NS:232', 'NS:233'] }, // número = TilesetNature; texto = quadro de outra folha (palmeiras do Deserto)
  node: {
    arvore: { tree: 'round' }, carvalho: { tree: 'oak' }, arvore_escura: { tree: 'twisted' }, arvore_antiga: { tree: 'dead' },
    pedra: { t: 'NN:342', dep: 'NN:448' }, cobre: { t: 'NN:365', dep: 'NN:366' }, ferro: { t: 'NN:340', dep: 'NN:448' }, prata: { t: 'NN:341', dep: 'NN:448' },
    cristal: { t: 'NN:337', dep: 'NN:449' }, runico: { t: 'NN:388', dep: 'NN:390' }, palmeira: { tree: 'palm' }, ouro: { t: 'NN:412', dep: 'NN:414' }, obsidiana: { t: 'NN:338', dep: 'NN:449', tint: 0x8a78b0 }, erva_doce: { t: 'NN:264', dep: 'NN:242' } /* antes NN:249, igual ao mato decorativo (ajuste 6/12/2026) */, toco: { t: 'NN:227' }
  }
};
const DIRA = [Math.PI / 2, -Math.PI / 2, Math.PI, 0]; // baixo, cima, esquerda, direita (colunas das folhas)
function dirOf(a, cur) {
  if (cur !== undefined && cur !== null) { const d = Math.abs(Math.atan2(Math.sin(a - DIRA[cur]), Math.cos(a - DIRA[cur]))); if (d < .98) return cur; }
  const c = Math.cos(a), s = Math.sin(a);
  return Math.abs(c) >= Math.abs(s) ? (c > 0 ? 3 : 2) : (s > 0 ? 0 : 1);
}
function loadArt(scene) {
  for (const [k, a] of Object.entries(NAJ.actors)) {
    const path = a.kind === 'fx' ? `assets/fx/${k.slice(3)}.png` : `assets/actors/${k}.png`;
    if (a.kind === 'img') scene.load.image(k, path); else scene.load.spritesheet(k, path, { frameWidth: a.fw, frameHeight: a.fh });
  }
  scene.load.spritesheet('faces', 'assets/faces.png', { frameWidth: 38, frameHeight: 38 });
  scene.load.image('skills', 'assets/skills.png');
  scene.load.image('equip', 'assets/equip.png'); // ícones 24x24 de equipamento e gemas (pacote completo, dez/2026)
}
function makeAnims(scene) {
  const A = scene.anims;
  for (const [k, a] of Object.entries(NAJ.actors)) {
    if (a.kind === 'char' || a.kind === 'mon') {
      const rows = Math.min(4, a.h / a.fh);
      for (let d = 0; d < 4; d++) if (!A.exists(k + '_w' + d)) A.create({ key: k + '_w' + d, frames: [...Array(rows)].map((_, r) => ({ key: k, frame: r * 4 + d })), frameRate: 8, repeat: -1 });
    } else if (a.kind === 'animal') { if (!A.exists(k + '_w')) A.create({ key: k + '_w', frames: A.generateFrameNumbers(k, { start: 0, end: 1 }), frameRate: 7, repeat: -1 }); }
    else if (a.kind === 'boss') { if (!A.exists(k + '_i')) A.create({ key: k + '_i', frames: A.generateFrameNumbers(k, { start: 0, end: Math.round(a.w / a.fw) - 1 }), frameRate: 7, repeat: -1 }); }
    else if (a.kind === 'bossx') { if (!A.exists(k + '_a')) A.create({ key: k + '_a', frames: A.generateFrameNumbers(k, { start: 0, end: Math.max(0, Math.round(a.w / a.fw) - 1) }), frameRate: /_walk$/.test(k) ? 8 : 10, repeat: /_walk$/.test(k) ? -1 : 0 }); }
    else if (a.kind === 'fx' && !A.exists(k)) {
      A.create({ key: k, frames: A.generateFrameNumbers(k, { start: 0, end: a.n - 1 }), frameRate: 18, repeat: 0 });
      if (a.n > 1) A.create({ key: k + '_loop', frames: A.generateFrameNumbers(k, { start: 0, end: a.n - 1 }), frameRate: 12, repeat: -1 });
    }
  }
}
/* sprite de personagem/monstro com animação em 4 direções */
function actor(scene, key, x, y) {
  const a = NAJ.actors[key], s = scene.add.sprite(x, y, key, 0).setOrigin(.5, 1);
  s.akey = key; s.akind = a.kind; s.amode = ''; s.adir = 0;
  if (a.kind === 'boss') s.play(key + '_i');
  return s;
}
function animate(s, dir, moving, pose) {
  const k = s.akey, kind = s.akind; s.adir = dir;
  if (kind === 'char' || kind === 'mon') {
    const rows = NAJ.actors[k].h / 16;
    if (pose && kind === 'char' && rows >= 6) { const f = (pose === 'atk' ? 16 : 20) + dir, m = 'p' + f; if (s.amode !== m) { s.stop(); s.setFrame(f); s.amode = m; } return; }
    if (moving || kind === 'mon') { // monstros mantêm a animação (respiração), mais lenta parados
      const an = k + '_w' + dir; if (s.amode !== an) { s.play(an, true); s.amode = an; }
      s.anims.timeScale = moving ? 1 : .45;
    } else if (s.amode !== 'i' + dir) { s.stop(); s.setFrame(dir); s.amode = 'i' + dir; }
  } else if (kind === 'animal') {
    if (s.amode !== 'w') { s.play(k + '_w'); s.amode = 'w'; }
    s.anims.timeScale = moving ? 1.4 : .35;
    if (dir === 2) s.setFlipX(true); else if (dir === 3) s.setFlipX(false);
  } else if (kind === 'boss') {
    if (s.bpose) return; // pose especial em andamento (ataque, pulo, golpe)
    const alt = NAJ.actors[k].alt || {}, an = moving && alt.walk ? alt.walk + '_a' : k + '_i';
    if (s.amode !== an) { s.play(an, true); s.amode = an; }
    s.anims.timeScale = moving && !alt.walk ? 1.3 : 1; if (dir === 3) s.setFlipX(true); else if (dir === 2) s.setFlipX(false);
  }
}
/* pose de chefe com folha própria (atk, jump, charge, hit, trans...). Folhas com lado (atkl/atkr) escolhem pelo rumo.
   ms: duração mínima (para poses que devem segurar o último quadro, como o pulo). Ao terminar volta ao normal. */
function bossPose(s, pose, ms) {
  if (!s || !s.active || s.akind !== 'boss') return false;
  const alt = NAJ.actors[s.akey].alt || {}; let key = alt[pose], flip = null;
  if (!key && (alt[pose + 'l'] || alt[pose + 'r'])) { const right = s.adir === 3; key = alt[pose + (right ? 'r' : 'l')] || alt[pose + 'l']; flip = !alt[pose + (right ? 'r' : 'l')] && right; }
  if (!key || !s.scene || !s.scene.anims.exists(key + '_a')) return false;
  s.bpose = pose; s.amode = 'x' + pose; if (flip !== null) s.setFlipX(flip);
  s.play(key + '_a', true);
  const end = () => { if (!s.active || s.bpose !== pose) return; s.bpose = null; s.amode = ''; animate(s, s.adir, false); };
  if (ms) s.scene.time.delayedCall(ms, end); else s.once('animationcomplete', end);
  return true;
}
/* ícone 24x24 de equipamento (folha 'equip' do pacote completo) */
const eqCache = {};
function equipURL(name, scale = 2) {
  const k = name + scale; if (eqCache[k]) return eqCache[k];
  const [base, tint] = name.split('~'); // 'BootsIron~azul': o mesmo desenho, recolorido (peças de conjunto)
  const i = NAJ.equip && NAJ.equip[base]; if (i === undefined || !G.equipImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 24 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.equipImg, (i % NAJ.equipCols) * 24, Math.floor(i / NAJ.equipCols) * 24, 24, 24, 0, 0, 24 * scale, 24 * scale);
  if (tint) eqTint(x, 24 * scale, tint);
  return (eqCache[k] = c.toDataURL());
}
const EQ_RAMP = { azul: ['d8f0ff', '75b8ff', '3a6ad8', '1f2f6a'], areia: ['fff3c8', 'f7c282', 'cf8254', '8a5a35'], fogo: ['fff0a0', 'ffae34', 'e84537', '763b36'], verde: ['d8ffb0', '8fcf7a', '4f8f4a', '2f5a35'], sombrio: ['c9a8ff', '8a6aa8', '5a3f78', '33224a'], ouro: ['fff3b0', 'ffe27a', 'd9a62e', '8a5a12'] };
function eqTint(x, S, mat) { // mesma regra do tools/na_extra.py: o contorno fica, o resto segue a rampa do material
  const r = (EQ_RAMP[mat] || []).map(h => [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]); if (!r.length) return;
  const img = x.getImageData(0, 0, S, S), d = img.data;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 10) continue; const L = (d[i] * 299 + d[i + 1] * 587 + d[i + 2] * 114) / 255000; if (L < .16) continue; const c = r[L > .78 ? 0 : L > .55 ? 1 : L > .33 ? 2 : 3]; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; }
  x.putImageData(img, 0, 0);
}
/* efeito animado que se destrói ao terminar */
function fxPlay(key, x, y, o = {}) {
  const sc = G.scene, k = 'fx_' + key; if (!sc || !NAJ.actors[k]) return null;
  const s = sc.add.sprite(x, y, k, 0).setDepth(o.depth || 4e5);
  if (o.scale) s.setScale(o.scale); if (o.rot !== undefined) s.setRotation(o.rot); if (o.tint) s.setTint(o.tint); if (o.flipX) s.setFlipX(true);
  if (o.alpha) s.setAlpha(o.alpha); if (o.origin) s.setOrigin(o.origin[0], o.origin[1]); if (o.add) s.setBlendMode(Phaser.BlendModes.ADD);
  s.play({ key: k, frameRate: o.fps || 18 });
  s.once('animationcomplete', () => s.destroy());
  if (o.follow) G.fx.push({ upd: () => { if (!s.active) return false; s.setPosition(o.follow.x + (o.dx || 0), o.follow.y + (o.dy || 0)); return true; } });
  return s;
}
/* retrato 38x38 como imagem para a interface */
const faceCache = {};
function faceURL(key, scale = 2) {
  const c0 = faceCache[key + scale]; if (c0) return c0;
  const i = NAJ.faces[key]; if (i === undefined || !G.faceImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 38 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.faceImg, (i % NAJ.faceCols) * 38, Math.floor(i / NAJ.faceCols) * 38, 38, 38, 0, 0, 38 * scale, 38 * scale);
  return (faceCache[key + scale] = c.toDataURL());
}
/* ícone 24x24 de habilidade */
const skCache = {};
function skillURL(name, scale = 2) {
  const k = name + scale; if (skCache[k]) return skCache[k];
  const i = NAJ.skills[name]; if (i === undefined || !G.skillImg) return '';
  const c = document.createElement('canvas'); c.width = c.height = 24 * scale; const x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  x.drawImage(G.skillImg, (i % NAJ.skillCols) * 24, Math.floor(i / NAJ.skillCols) * 24, 24, 24, 0, 0, 24 * scale, 24 * scale);
  return (skCache[k] = c.toDataURL());
}
const SKICON = {
  basic_esp: 'Cut', basic_mag: 'OrbLight', basic_arq: 'Arrow', investida: 'Counter', giro: 'Permutation', grito: 'AttackUpgrade', sismo: 'RockSpike',
  fogo: 'Fireball', gelo: 'BookIce', raio: 'BookThunder', meteoro: 'Explosion', multi: 'Shuriken', rolar: 'Camouflage', perfura: 'Kunai', chuva: 'BookWind',
  egide: 'DefenseUpgrade', furia: 'Death', inferno: 'OrbFire', prisao: 'OrbWater', armadilha: 'Hook', arcana: 'MagicWeapon',
  ferro: 'Armor', sangue: 'Heal', afiada: 'Upgrade', mente: 'Mist', foco: 'BookLight', escudo: 'Guard', aguia: 'Vision', leve: 'Boot', veneno: 'Alchemy',
  vigor: 'Sun', fluxo: 'Moon', olho: 'LuckUpgrade', brasa: 'BookFire', coracao: 'Snow', tempestade: 'Rain', presenca: 'Helmet', bandeira: 'Sing',
  inabalavel: 'BookRock', predador: 'Amulet', vento: 'OrbPlant', certeiro: 'BookDarkness'
};

/* retratos e ícones novos na interface */
for (const k in NPCS) if (ART.npc[k]) NPCS[k].spr = 'face:' + ART.npc[k];
for (const k in CLASSES) { CLASSES[k].sprite = 'face:' + ART.cls[k]; if (SKICON['basic_' + k]) CLASSES[k].basic.icon = 'sk:' + SKICON['basic_' + k]; }
for (const k in SK) if (SKICON[k]) SK[k].icon = 'sk:' + SKICON[k];
for (const k in MOBS) if (ART.mob[k] && NAJ.faces[ART.mob[k]] !== undefined) MOBS[k].ico = 'face:' + ART.mob[k];

/* ---------- visual do herói conforme o equipamento ----------
   Cada classe tem poucas cores de roupa. Elas são trocadas pela cor do material equipado, por faixa do corpo:
   cabeça (linhas 0–7 de cada quadro), corpo (8–12) e pés (13–15). Conjunto lendário completo troca o personagem. */
const HERO_PAL = {
  knight: { '8d977f': 0, '5f7160': 1, '4e484a': 2, '3b3643': 2 },
  mage: { '5f7160': 0, '4e484a': 1 },
  hunter: { 'd14b34': 0, '8f3e56': 1, '4a5270': 2, '548789': 1 }
};
const MAT_RAMP = {
  placas: [null, ['e0a060', 'b06a35', '6e3f22'], ['b8bec8', '7d8592', '4a505c'], ['eef4fb', 'a9b8cc', '6b7a90'], ['7fe0c8', '3a9d8f', '1f5a5a'], ['ffe27a', 'd9a62e', '8a5a12']],
  couro: [null, ['c08a5a', '8a5a35', '5a3a22'], ['b0b0b8', '6d6d78', '44444c'], ['8fcf7a', '4f8f4a', '2f5a35'], ['8a6aa8', '5a3f78', '33224a'], ['ffd27a', 'c8862e', '7a4a12']],
  tecido: [null, ['f4ecd8', 'cfc3a8', '8f8370'], ['b8dcf0', '7aa8c8', '4a6a88'], ['f0a8d8', 'c068a8', '7a3a6a'], ['9a7ad0', '5f45a0', '352560'], ['ffe27a', 'e0a030', '9a6010']]
};
const HERO_GOLD = { esp: 'knight_gold', mag: 'sorc_orange', arq: 'ninja_green' };
function heroLook() { // { base, sig, parts: {cabeca: [fam, t], ...} }
  const base = ART.cls[P.cls], parts = {};
  for (const s of ['cabeca', 'corpo', 'pes']) { const it = itemByUid(P.eq[s]); const m = it && /^(placas|couro|tecido)_\w+_(\d)$/.exec(it.key); if (m) parts[s] = [m[1], +m[2]]; else if (it && GEAR[it.key] && GEAR[it.key].sx) parts[s] = SETX[GEAR[it.key].sx].look.slice(); }
  const full5 = ['cabeca', 'corpo', 'pes'].every(s => parts[s] && parts[s][1] === 5);
  if (full5) return { base: HERO_GOLD[P.cls], sig: HERO_GOLD[P.cls], parts: {} };
  const sig = base + ':' + ['cabeca', 'corpo', 'pes'].map(s => parts[s] ? parts[s].join('') : '-').join(',');
  return { base, sig, parts };
}
function heroTexture(scene) {
  const L = heroLook(); if (!Object.keys(L.parts).length) return L.base;
  const key = 'hero_' + L.sig.replace(/[^\w]/g, '_'); if (scene.textures.exists(key)) return key;
  const src = scene.textures.get(L.base).getSourceImage(), c = document.createElement('canvas'); c.width = src.width; c.height = src.height;
  const x = c.getContext('2d'); x.drawImage(src, 0, 0); const img = x.getImageData(0, 0, c.width, c.height), d = img.data, pal = HERO_PAL[L.base];
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue;
    const hex = ((1 << 24) | (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]).toString(16).slice(1), tone = pal[hex]; if (tone === undefined) continue;
    const ly = ((i / 4) / c.width | 0) % 16, part = ly <= 7 ? 'cabeca' : ly <= 12 ? 'corpo' : 'pes', p = L.parts[part]; if (!p) continue;
    const col = MAT_RAMP[p[0]][p[1]][tone]; d[i] = parseInt(col.slice(0, 2), 16); d[i + 1] = parseInt(col.slice(2, 4), 16); d[i + 2] = parseInt(col.slice(4, 6), 16);
  }
  x.putImageData(img, 0, 0);
  scene.textures.addSpriteSheet(key, c, { frameWidth: 16, frameHeight: 16 });
  NAJ.actors[key] = Object.assign({}, NAJ.actors[L.base]);
  const rows = Math.min(4, NAJ.actors[key].h / 16);
  for (let dd = 0; dd < 4; dd++) scene.anims.create({ key: key + '_w' + dd, frames: [...Array(rows)].map((_, r) => ({ key, frame: r * 4 + dd })), frameRate: 8, repeat: -1 });
  return key;
}
function refreshHero() { const sc = G.scene; if (!sc || !P || !P.sprite || !P.sprite.active) return; const k = heroTexture(sc); if (P.sprite.akey !== k) { P.sprite.setTexture(k, 0); P.sprite.akey = k; P.sprite.amode = ''; } }

/* ---- 01c_loot.js ---- */
/* ===== Itens avançados: gemas, aprimoramento, conjuntos, únicos de chefe e mini-chefes ===== */

/* ---------- gemas: 5 tipos × 3 níveis; efeito muda se está na arma ou na armadura ---------- */
const GEMS = {
  rubi: { name: 'Rubi', icon: 'i_GemRed', arma: [{ atk: 4, atkm: 4 }, { atk: 9, atkm: 9 }, { atk: 16, atkm: 16 }], arm: [{ hp: 20 }, { hp: 45 }, { hp: 80 }] },
  safira: { name: 'Safira', icon: 'cristal_lodo', arma: [{ mp: 10, mpr: .1 }, { mp: 25, mpr: .25 }, { mp: 45, mpr: .45 }], arm: [{ res: 4 }, { res: 9 }, { res: 16 }] },
  esmeralda: { name: 'Esmeralda', icon: 'i_GemGreen', arma: [{ ls: .01 }, { ls: .02 }, { ls: .035 }], arm: [{ def: 4 }, { def: 9 }, { def: 16 }] },
  topazio: { name: 'Topázio', icon: 'i_GemYellow', arma: [{ crit: .02 }, { crit: .04 }, { crit: .07 }], arm: [{ dodge: .01 }, { dodge: .02 }, { dodge: .035 }] },
  ametista: { name: 'Ametista', icon: 'i_GemPurple', arma: [{ skill: .03 }, { skill: .06 }, { skill: .1 }], arm: [{ cdr: .02 }, { cdr: .04 }, { cdr: .07 }] }
};
const GEM_TIER = ['Lascado', '', 'Perfeito'];
const gemId = (type, t) => `gema_${type}_${t}`;
for (const [k, g] of Object.entries(GEMS)) for (let t = 0; t < 3; t++)
  itm(gemId(k, t), `${g.name}${GEM_TIER[t] ? ' ' + (t === 0 ? (k === 'esmeralda' || k === 'safira' || k === 'ametista' ? 'Lascada' : 'Lascado') : (k === 'esmeralda' || k === 'safira' || k === 'ametista' ? 'Perfeita' : 'Perfeito')) : ''}`, `eq:gem_${k}_${t}`, 'gem', [30, 90, 260][t], { gem: k, gt: t, desc: 'Encaixe numa arma ou armadura na Joalheria.' });
itm('pedra_protecao', 'Pedra de Proteção', 'i_Rock', 'mat', 120, { desc: 'Garante o sucesso de um aprimoramento (e evita perder nível do +8 em diante).' });
rec('pedra_protecao', 'forja', 'pedra_protecao', { obsidiana: 3, lingote_ouro: 1, essencia_antiga: 1 }, { lvl: 27, gold: 60 }); // ajuste 10/12/2026
itm('fragmento_reliquia', 'Fragmento de Relíquia', 'essencia_antiga', 'mat', 60, { desc: 'Caído de chefes. Aprimora equipamentos únicos.' });
/* encaixes: arma 1 a 3 pela qualidade; armadura de corpo/cabeça/pés 1; acessórios nenhum */
function socketCount(it) { const g = GEAR[it.key]; if (g.slot === 'arma') return g.unique ? 2 : [1, 1, 2, 3][it.q || 0]; if (['cabeca', 'corpo', 'pes'].includes(g.slot)) return 1; return 0; }
function gemStats(it) { const out = {}, isW = GEAR[it.key].slot === 'arma'; for (const id of it.gems || []) { if (!id) continue; const d = ITEMS[id]; for (const [k, v] of Object.entries(GEMS[d.gem][isW ? 'arma' : 'arm'][d.gt])) out[k] = (out[k] || 0) + v; } return out; }

/* ---------- aprimoramento: +1 a +10; escolhas de bônus em +3, +6 e +9 (armas) ---------- */
const UP_MAX = 10, UP_CHANCE = [.95, .9, .85, .75, .65, .55, .45, .35, .25, .18]; // chance de ir para +n (índice n-1); ajuste 6/12/2026
const UP_FLAT = [2, 2, 3, 4, 5, 6]; // armas: ATK/ATKM fixo a mais por nível de aprimoramento, pelo tier
const UP_DROP = 8; // falhar ao tentar +8 ou mais faz o item cair 1 nível
const PERKS = {
  fogo: { name: 'Lâmina Ardente', desc: '+8% de chance de queimar o alvo', st: { burn: .08 } },
  vamp: { name: 'Sede', desc: '+3% de roubo de vida', st: { ls: .03 } },
  vel: { name: 'Leveza', desc: '+8% de velocidade de ataque', st: { aspd: .08 } },
  cdr: { name: 'Ritmo', desc: '−8% de recarga das habilidades', st: { cdr: .08 } },
  chefe: { name: 'Caçador de Reis', desc: '+12% de dano em chefes e mini-chefes', st: { bossP: .12 } },
  crit: { name: 'Precisão', desc: '+5% de crítico', st: { crit: .05 } },
  furia: { name: 'Fúria', desc: '+15% de dano crítico', st: { critDmg: .15 } },
  foco: { name: 'Foco', desc: '+10% de energia máxima', st: { mpP: .1 } }
};
const PERK_KEYS = Object.keys(PERKS);
function perkChoices(it, lvl) { // duas opções fixas por item e por marco (+3, +6, +9)
  const r = mulberry(it.uid * 131 + lvl * 17 + it.key.length), a = PERK_KEYS[Math.floor(r() * PERK_KEYS.length)];
  let b = a; while (b === a) b = PERK_KEYS[Math.floor(r() * PERK_KEYS.length)];
  return [a, b];
}

/* ---------- conjuntos: cada trio de armadura forjada do mesmo material é um conjunto ---------- */
const SET_FAM = {
  placas: { b2: t => ({ defP: .05 + .02 * t }), b3: t => ({ hpP: .05 + .02 * t, setPerk: 'muralha' }), perk: 'Muralha: golpes básicos que acertam curam +0,4% da vida' },
  couro: { b2: t => ({ crit: .02 + .01 * t }), b3: t => ({ spdP: .05, setPerk: 'sombra' }), perk: 'Sombra: depois de esquivar, o próximo ataque em 2 s é crítico' },
  tecido: { b2: t => ({ mpP: .06 + .02 * t }), b3: t => ({ atkmP: .04 + .02 * t, setPerk: 'brasa' }), perk: 'Brasa: o Meteoro deixa o chão em chamas por 3 s' }
};
function setOf(it) { const g = GEAR[it.key]; return g.set ? { id: g.set, fam: g.setFam, tier: g.tier } : null; }
function setInfo() { // conjuntos equipados: { id: { fam, tier, n } }
  const out = {};
  for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; const S = setOf(it); if (!S) continue; (out[S.id] = out[S.id] || { fam: S.fam, tier: S.tier, n: 0 }).n++; }
  return out;
}
function setName(id) { const [fam, t] = id.split('_'); return `Conjunto ${ARMOR[fam].names[+t]}`; }
/* marca cada peça de armadura forjada com o conjunto dela */
for (const [k, g] of Object.entries(GEAR)) { const m = /^(placas|couro|tecido)_(cabeca|corpo|pes)_(\d)$/.exec(k); if (m) { g.set = `${m[1]}_${m[3]}`; g.setFam = m[1]; } }

/* ---------- únicos de chefe: 1 arma por classe + 1 acessório, com efeito próprio ---------- */
const UNIQ = {
  rei_gosma: { t: 2, w: { esp: 'Lâmina Corrosiva', mag: 'Cetro do Rei Gosma', arq: 'Arco Corrosivo' }, acc: ['amuleto', 'Coroa do Rei Gosma', { hp: 40, VIT: 3 }],
    wi: ['WNinjaku_verde', 'WMagicWand_verde', 'WBow_verde', 'TiaraJewelGold'],
    wfx: ['u_gosma', 'Golpes têm 15% de chance de corroer o alvo, deixando-o lento.'], afx: ['u_coroa', 'Cada abate cura 3% da vida.'] },
  mae_aranha: { t: 3, w: { esp: 'Presa da Mãe-Aranha', mag: 'Cajado da Teia', arq: 'Arco de Seda Negra' }, acc: ['anel', 'Olho da Mãe-Aranha', { crit: .06, DES: 3 }], wi: ['WSai_sombrio', 'WStick_osso', 'WBow_sombrio', 'RingPearlPurple'],
    wfx: ['u_teia', 'Golpes têm 12% de chance de prender o alvo por 1,2 s.'], afx: ['u_olho', 'Críticos envenenam o alvo.'] },
  golem_antigo: { t: 4, w: { esp: 'Martelo Ancestral', mag: 'Bastão de Geodo', arq: 'Arco de Basalto' }, acc: ['amuleto', 'Coração do Golem', { def: 18, hp: 80 }], wi: ['WHammer_ouro', 'WStick_areia', 'WBow2_ferro', 'PendantJewelIron_areia'],
    wfx: ['u_sismo', 'A cada 6 golpes, uma onda de choque atinge tudo em volta.'], afx: ['u_coracao', 'Absorve o primeiro golpe a cada 8 s.'] },
  bruxa_mae: { t: 4, w: { esp: 'Foice do Brejo', mag: 'Grimório da Bruxa-Mãe', arq: 'Arco Espinhoso' }, acc: ['anel', 'Cálice da Bruxa', { res: 16, ESP: 4 }], wi: ['Scythe_verde', 'BookPlant', 'WBow2_cobre', 'RingSkullGreen'],
    wfx: ['u_maldicao', '+25% de dano em alvos lentos, presos ou congelados.'], afx: ['u_calice', 'Poções curam 50% a mais.'] },
  lich: { t: 5, w: { esp: 'Gládio do Lich', mag: 'Filactério Desperto', arq: 'Arco das Almas' }, acc: ['amuleto', 'Filactério Partido', { atk: 12, atkm: 12, hp: 60 }], wi: ['WSword2_sombrio', 'BookDeath', 'WBow_cristal', 'PendantJewelPurple'],
    wfx: ['u_almas', 'Cada abate devolve 6% da energia.'], afx: ['u_fenix', 'Ao cair, volta com 30% da vida (uma vez a cada 5 min).'] },
  /* ajuste 10/12/2026, item 11 */
  ciclope_areias: { t: 5, m: 1.32, w: { esp: 'Cimitarra do Ciclope', mag: 'Cetro das Areias', arq: 'Arco do Olho Rubro' }, acc: ['anel', 'Olho das Dunas', { crit: .05, atk: 10, atkm: 10 }], wi: ['WKatana_areia', 'WMagicWand_areia', 'WBow2_areia', 'RingSpikeRed'],
    wfx: ['u_areia', 'Críticos cegam o alvo por 3 s: ele erra metade dos golpes.'], afx: ['u_sol', '+20% de dano em alvos com mais de 80% da vida.'] },
  senhor_chamas: { t: 5, m: 1.4, w: { esp: 'Lâmina Ígnea', mag: 'Cajado do Vulcão', arq: 'Arco de Magma' }, acc: ['amuleto', 'Coração do Vulcão', { hp: 100, atk: 10, atkm: 10 }], wi: ['WBigSword_fogo', 'WMagicWand_fogo', 'WBow2_fogo', 'PendantJewelIron_fogo'],
    wfx: ['u_magma', 'Golpes têm 20% de chance de queimar; +10% de dano em alvos queimando.'], afx: ['u_cinzas', 'Abaixo de 30% da vida, uma explosão de fogo atinge tudo em volta (a cada 60 s).'] },
  /* masmorras (ajuste 10/12/2026, item 13): caem do baú do chefe */
  guaxinim_rei: { t: 3, w: { esp: 'Clava do Rei Guaxinim', mag: 'Varinha do Tesouro', arq: 'Arco Dourado do Saque' }, acc: ['anel', 'Anel do Rei Guaxinim', { crit: .04, DES: 4 }], wi: ['WClub_cobre', 'WMagicWand', 'WBow2_ouro', 'RingPearlGold'], /* WMagicWand_ouro já é a varinha lendária (w5) */
    wfx: ['u_saque', 'Abates têm 10% de chance de dar 1 material a mais.'], afx: ['u_bolsa', '30% de chance de a poção não ser gasta.'] },
  samurai_rubro: { t: 4, m: 1.3, w: { esp: 'Katana Rubra', mag: 'Grimório do Samurai', arq: 'Arco Rúnico do Samurai' }, acc: ['amuleto', 'Talismã do Samurai', { def: 14, res: 14, hp: 60 }], wi: ['WKatana_fogo', 'BookFire', 'WBow2~azul', 'PendantKunai'], /* WBow2_runico já é o arco de tier 4 forjado */
    wfx: ['u_iai', 'O primeiro golpe em cada inimigo causa +50% de dano.'], afx: ['u_kabuto', '−15% de dano recebido de chefes e mini-chefes.'] },
  tengu_rubro: { t: 5, m: 1.45, w: { esp: 'Lança do Tengu', mag: 'Grimório dos Ventos', arq: 'Arco da Pena Rubra' }, acc: ['anel', 'Anel da Fúria Rubra', { atk: 12, atkm: 12, crit: .03 }], wi: ['WLance2_sombrio', 'BookWind', 'WBow_fogo', 'RingShurikenGold'],
    wfx: ['u_vento', 'A esquiva recarrega 40% mais rápido.'], afx: ['u_furia', '+15% de dano com menos de 50% da vida.'] }
};
const UNIQ_FX = {};
for (const [boss, U] of Object.entries(UNIQ)) {
  const L = { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25, ciclope_areias: 28, senhor_chamas: 30, guaxinim_rei: 12, samurai_rubro: 22, tengu_rubro: 30 }[boss]; // pode usar já no nível do chefe
  for (const c of ['esp', 'mag', 'arq']) {
    const base = WATK[U.t] * (U.m || 1.25), st = c === 'mag' ? { atkm: Math.round(base), mp: 20 + 15 * U.t } : c === 'esp' ? { atk: Math.round(base), hp: 20 + 20 * U.t } : { atk: Math.round(base * .95), crit: .02 + .01 * U.t };
    GEAR[`u_${boss}_${c}`] = { name: U.w[c], icon: 'eq:' + U.wi[['esp', 'mag', 'arq'].indexOf(c)], slot: 'arma', cls: c, tier: U.t, lvl: L, st, gold: WGOLD[U.t] * 2, mat: 'fragmento_reliquia', unique: boss, fx: U.wfx[0] };
    UNIQ_FX[U.wfx[0]] = U.wfx[1];
  }
  const [slot, name, st] = U.acc;
  GEAR[`u_${boss}_acc`] = { name, icon: 'eq:' + U.wi[3], slot, tier: U.t, lvl: L, st, gold: WGOLD[U.t] * 2, mat: 'fragmento_reliquia', unique: boss, fx: U.afx[0] };
  UNIQ_FX[U.afx[0]] = U.afx[1];
}

/* ---------- mini-chefes: um por região, nascem de tempos em tempos e dão peças de conjunto ---------- */
const MINIS = {
  campina: { base: 'javali', name: 'Presa-de-Ferro', lvl: 6, hp: 7, atk: 1.5, scale: 2 },
  bosque: { base: 'ciclope', name: 'Ciclope Errante', lvl: 12, hp: 2.2, atk: 1.2, scale: 2 },
  mina: { base: 'golem', name: 'Golem Rachado', lvl: 16, hp: 5, atk: 1.4, scale: 2 },
  pantano: { base: 'croc', name: 'Bocarra', lvl: 20, hp: 6, atk: 1.4, scale: 2 },
  ruinas: { base: 'demonio', name: 'Demônio Rubro', lvl: 25, hp: 2.4, atk: 1.2, scale: 2 },
  /* ajuste 10/12/2026: desenho e comportamento próprios (art, ai) */
  deserto: { base: 'rex', name: 'Rex das Dunas', lvl: 28, hp: 6, atk: 1.4, scale: 2, art: 'trex', ai: 'rex_mini' },
  vulcao: { base: 'dragaozinho', name: 'Dragão Jovem', lvl: 30, hp: 6, atk: 1.4, scale: 2, art: 'dragon_y', ai: 'dragon_mini', fan: 5 }
};
const REGION_TIER = { campina: 1, bosque: 2, mina: 3, pantano: 4, ruinas: 5, deserto: 5, vulcao: 5 };
/* peça do conjunto da região para a classe do jogador, com qualidade boa e um encaixe */
function setPieceFor(region) {
  const t = REGION_TIER[region] || 1, fam = { esp: 'placas', arq: 'couro', mag: 'tecido' }[P.cls];
  return `${fam}_${pick(['cabeca', 'corpo', 'pes'])}_${t}`;
}

/* ---- 01d_conjuntos.js ---- */
/* ===== Conjuntos de 5 peças que se combinam (ajuste 10/12/2026, item 14) =====
   Cabeça, corpo, pés, anel e amuleto, para qualquer classe. Os atributos acompanham o nível do herói (D8): 90% de uma peça
   forjada do mesmo nível da família da classe (placas, couro ou tecido); anel e amuleto dão o atributo principal da classe.
   Bônus com 2, 3 e 5 peças; 2 ou mais peças de cada um de dois conjuntos formam uma sinergia. */
const SETX = {
  larapio: { name: 'Larápio', lvl: 10, src: 'baú do chefe da Toca dos Guaxinins', look: ['couro', 2], mat: 'lingote_ferro',
    pieces: { cabeca: ['Máscara do Larápio', 'MaskRaccoon'], corpo: ['Poncho do Larápio', 'PonchoDark'], pes: ['Sapatilhas do Larápio', 'ShoesNinjaYellow'], anel: ['Anel do Larápio', 'RingShurikenCopper'], amuleto: ['Broche do Larápio', 'PinCopper'] },
    b2: { spdP: .06 }, b3: { fx: 'sx_lar3' }, b5: { fx: 'sx_lar5' },
    t2: '+6% de velocidade', t3: '+10% de chance de 1 material a mais por abate', t5: 'Esquiva recarrega 30% mais rápido; depois de esquivar, +20% de dano por 2 s' },
  cacador: { name: 'Caçador', lvl: 15, src: 'alvos do Quadro de Caçadas', look: ['couro', 3], mat: 'lingote_prata',
    pieces: { cabeca: ['Capuz do Caçador', 'HoodNinjaGreen'], corpo: ['Capa do Caçador', 'CapeGreen'], pes: ['Botas do Caçador', 'Boots'], anel: ['Anel do Caçador', 'RingSpikeIron'], amuleto: ['Broche do Caçador', 'PinIron'] },
    b2: { fx: 'sx_cac2' }, b3: { crit: .05 }, b5: { fx: 'sx_cac5' },
    t2: '+8% de dano em elites, mini-chefes e chefes', t3: '+5% de crítico', t5: 'Marca o alvo: +15% de dano de todos os seus golpes nele por 5 s (a cada 8 s)' },
  guardiao: { name: 'Guardião', lvl: 20, src: 'baú do chefe do Templo Esquecido', look: ['placas', 3], mat: 'lingote_runico',
    pieces: { cabeca: ['Elmo do Guardião', 'HelmetSamuraiBlue'], corpo: ['Armadura do Guardião', 'ArmorSamuraiBlue'], pes: ['Grevas do Guardião', 'BootsIron~azul'], anel: ['Anel do Guardião', 'RingJewelIron'], amuleto: ['Pingente do Guardião', 'PendantBlue'] },
    b2: { defP: .1 }, b3: { fx: 'sx_gua3' }, b5: { fx: 'sx_gua5' },
    t2: '+10% de DEF', t3: 'A cada 6 s, o próximo golpe recebido vem pela metade', t5: 'Ao bloquear assim, devolve 50% do dano a quem bateu' },
  dunas: { name: 'Dunas', lvl: 26, src: 'Rex das Dunas, Ciclope das Areias e Forja (Olho do Ciclope)', look: ['tecido', 1], mat: 'lingote_ouro', craft: 'olho_ciclope',
    pieces: { cabeca: ['Turbante das Dunas', 'TurbanWhite'], corpo: ['Túnica das Dunas', 'TunicYellow'], pes: ['Botas das Dunas', 'BootsLeather~areia'], anel: ['Anel das Dunas', 'RingSkullGold'], amuleto: ['Broche das Dunas', 'PinGold'] },
    b2: { crit: .05 }, b3: { critDmg: .15 }, b5: { fx: 'sx_dun5' },
    t2: '+5% de crítico', t3: '+15% de dano crítico', t5: 'Ao esquivar, deixa uma miragem que atrai os monstros por 2 s' },
  brasa: { name: 'Brasa', lvl: 28, src: 'Dragão Jovem, Senhor das Chamas e Forja (Coração de Brasa)', look: ['placas', 1], mat: 'obsidiana', craft: 'coracao_brasa',
    pieces: { cabeca: ['Elmo de Brasa', 'HelmetSamuraiRed'], corpo: ['Armadura de Brasa', 'ArmorSamuraiRed'], pes: ['Sapatos de Brasa', 'ShoesNinjaRed'], anel: ['Anel de Brasa', 'RingSpikeIron_fogo'], amuleto: ['Amuleto de Brasa', 'EarringPearlRed'] },
    b2: { fx: 'sx_bra2' }, b3: { fx: 'sx_bra3' }, b5: { fx: 'sx_bra5' },
    t2: '+8% de dano', t3: 'Golpes têm 25% de chance de queimar', t5: 'Monstros que morrem queimando explodem' },
  tengu: { name: 'Tengu', lvl: 30, src: 'baú do chefe do Ninho do Tengu', look: ['couro', 4], mat: 'lingote_ouro',
    pieces: { cabeca: ['Capuz do Tengu', 'HoodNinjaRed'], corpo: ['Armadura do Tengu', 'ArmorSamuraiBlack'], pes: ['Botas do Tengu', 'Boots~fogo'], anel: ['Anel do Tengu', 'RingShurikenDark'], amuleto: ['Broche do Tengu', 'PinDark'] },
    b2: { aspd: .08, fx: 'sx_ten2' }, b3: { fx: 'sx_ten3' }, b5: { fx: 'sx_ten5' },
    t2: '+8% de velocidade de ataque e de conjuração', t3: '2 cargas de esquiva', t5: 'A cada 10 s, o próximo ataque solta um tornado' }
};
const SYNERGY = [
  { a: 'larapio', b: 'cacador', fx: 'sy_rastreador', name: 'Rastreador', t: '+15% de chance de material extra e +10% de dano em elites' },
  { a: 'cacador', b: 'guardiao', fx: 'sy_sentinela', name: 'Sentinela', t: 'Parado por 1 s: +15% de DEF e recupera 1% da vida por segundo' },
  { a: 'larapio', b: 'guardiao', fx: 'sy_contra', name: 'Contragolpe', t: 'Depois de esquivar, o próximo golpe recebido em 2 s vem pela metade' },
  { a: 'dunas', b: 'brasa', fx: 'sy_vidro', name: 'Vidro Fundido', t: 'Críticos queimam e deixam o chão em chamas por 2 s' },
  { a: 'brasa', b: 'tengu', fx: 'sy_tempestade', name: 'Tempestade de Fogo', t: 'O tornado do Tengu pega fogo; sem as 5 peças do Tengu, solta 1 tornado a cada 12 s' },
  { a: 'dunas', b: 'tengu', fx: 'sy_vendaval', name: 'Vendaval', t: 'Esquivar dispara 3 lâminas de vento' }
];
const SX_SLOTS = ['cabeca', 'corpo', 'pes', 'anel', 'amuleto'], SX_W = { cabeca: .3, corpo: .5, pes: .2 }, SX_FAM = { esp: 'placas', arq: 'couro', mag: 'tecido' };
function sxTierF(L) { // patamar fracionário pelo nível (TIERLV = [1, 3, 8, 14, 20, 25]); do 25 em diante, patamar 5
  for (let t = 5; t >= 1; t--) if (L >= TIERLV[t]) return t === 5 ? 5 : t + (L - TIERLV[t]) / (TIERLV[t + 1] - TIERLV[t]);
  return 1;
}
function sxBase(slot, L, cls) { // atributos-base (qualidade Comum) de uma peça de conjunto para o nível L e a classe
  if (slot === 'anel' || slot === 'amuleto') { const k = cls === 'mag' ? 'atkm' : 'atk'; return slot === 'anel' ? { [k]: Math.round(.9 * (2 + .5 * L)), crit: .01 } : { [k]: Math.round(.9 * (1 + .35 * L)), hp: Math.round(.9 * 3.5 * L) }; }
  const A = ARMOR[SX_FAM[cls] || 'placas'], w = SX_W[slot], tf = sxTierF(L), t0 = Math.floor(tf), t1 = Math.min(5, t0 + 1), f = tf - t0, s0 = A.st(t0, w), s1 = A.st(t1, w), out = {};
  for (const k of Object.keys(s0)) { const v = .9 * (s0[k] + ((s1[k] || 0) - s0[k]) * f); if (v) out[k] = k === 'crit' || k === 'spd' ? +v.toFixed(3) : Math.round(v); }
  return out;
}
function sxStats(it) { // usado por gearStats: a peça acompanha o nível e a classe do herói (nunca abaixo do nível do conjunto)
  const g = GEAR[it.key], b = sxBase(g.slot, Math.max(g.lvl, P.lvl), P.cls), q = QUALITY[it.q || 0][1], out = {};
  for (const [k, v] of Object.entries(b)) out[k] = k === 'crit' || k === 'spd' ? +(v * q).toFixed(3) : Math.round(v * q);
  return out;
}
for (const [id, S] of Object.entries(SETX)) {
  const tier = [5, 4, 3, 2, 1].find(t => S.lvl >= TIERLV[t]) || 1;
  for (const slot of SX_SLOTS) {
    const [name, icon] = S.pieces[slot], key = `sx_${id}_${slot}`;
    GEAR[key] = { name, icon: 'eq:' + icon, slot, tier, lvl: S.lvl, st: sxBase(slot, S.lvl, 'esp'), gold: Math.round(WGOLD[tier] * (slot === 'corpo' ? .7 : .5)), mat: S.mat, sx: id };
    if (S.craft) rec(key, 'forja', key, { [S.craft]: 2, [S.mat]: 3 }, { gold: WGOLD[tier], lvl: S.lvl, gear: 1, sx: 1 }); // os materiais dos chefes novos viram peças à escolha
  }
}
/* peça de conjunto: sem repetir até ter as 5 (conta o que já foi achado, em P.col) */
function setDropFor(id, q = 1) {
  const S = SETX[id]; if (!S) return null; const got = (P.col[id] = P.col[id] || {}), miss = SX_SLOTS.filter(s => !got[s]), slot = pick(miss.length ? miss : SX_SLOTS);
  const it = giveGear(`sx_${id}_${slot}`, clamp(q + (chance(.25) ? 1 : 0), 0, 3)); G.banner('Peça de conjunto!', `${GEAR[it.key].name} (${S.name})`); sfx('rare'); return it;
}
function sxInfo() { // conjuntos novos equipados: { larapio: 3, ... }
  const out = {}; for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; const g = GEAR[it.key]; if (g && g.sx) out[g.sx] = (out[g.sx] || 0) + 1; } return out;
}
function sxApply(g, uq) { // chamado por calcStats: soma os bônus e liga os efeitos (uq)
  const sx = sxInfo(); P.sxs = sx;
  for (const [id, n] of Object.entries(sx)) { const S = SETX[id]; for (const [need, bon] of [[2, S.b2], [3, S.b3], [5, S.b5]]) if (n >= need) for (const [k, v] of Object.entries(bon)) { if (k === 'fx') uq[v] = 1; else g[k] = (g[k] || 0) + v; } }
  for (const Y of SYNERGY) if ((sx[Y.a] || 0) >= 2 && (sx[Y.b] || 0) >= 2) { uq[Y.fx] = 1; if (P.col && !(P.col._syn || {})[Y.fx]) { (P.col._syn = P.col._syn || {})[Y.fx] = 1; setTimeout(() => G.banner && G.banner('Sinergia descoberta!', `${Y.name}: ${Y.t}`), 300); } }
}
bus.on('gear', it => { const g = GEAR[it.key]; if (!g || !g.sx || !P || !P.col) return; const c = (P.col[g.sx] = P.col[g.sx] || {}); c[g.slot] = (c[g.slot] || 0) + 1; });

/* ---------- efeitos em combate ---------- */
const sxBurning = m => m.dots.some(q => q.fire || q.src === 'fogo' || q.src === 'inferno');
function sxHit(m, d, type, crit, o) { // dano do herói: modificadores dos conjuntos e dos únicos das masmorras
  const U = P.st.uq;
  if (U.sx_cac2 && (m.elite || m.def.boss || m.def.mini)) d *= 1.08;
  if (U.sy_rastreador && m.elite) d *= 1.1;
  if (U.sx_bra2) d *= 1.08;
  if (U.sx_lar5 && G.time < (P.larT || 0)) d *= 1.2;
  if (U.u_furia && P.hp < P.st.hp * .5) d *= 1.15;
  if (U.u_iai && !m.iai) { m.iai = 1; d *= 1.5; floatText(m.x, m.y - m.h - 8, 'Iai!', '#ff8a6a', .8); }
  if (U.sx_cac5) {
    if (G.time >= (P.markReady || 0) && !(m.markUntil > G.time)) { m.markUntil = G.time + 5; P.markReady = G.time + 8; floatText(m.x, m.y - m.h - 8, 'Marcado', '#ffe45c', .8); }
    if (m.markUntil > G.time) d *= 1.15;
  }
  return d;
}
function sxAfterHit(m, d, type, crit) {
  const U = P.st.uq, atk = playerAtk(type === 'mag' ? 'mag' : 'fis');
  if (U.sx_bra3 && Math.random() < .25) m.dots.push({ dps: atk * .18, t: 3, col: '#ff9a4a', fire: 1 });
  if (U.sy_vidro && crit) {
    m.dots.push({ dps: atk * .2, t: 3, col: '#ff9a4a', fire: 1 });
    if (G.time - (P.vidroT ?? -9) > .6) { P.vidroT = G.time; area({ x: m.x, y: m.y, r: 22, life: 2, tick: .5, color: 0xff7a3a, owner: 'p', mult: .25, dtype: type === 'mag' ? 'mag' : 'fis', el: 'fogo', colTxt: 0xff8a3a }); }
  }
}
function sxOnKill(m) { // Brasa (5): quem morre queimando explode
  if (!P.st.uq.sx_bra5 || !sxBurning(m)) return;
  const x = m.x, y = m.y, dmg = Math.max(P.st.atk, P.st.atkm) * .6;
  later(.05, () => { fxPlay('explo', x, y - 8, { scale: 1.3 }); ringFx(x, y, 36, 0xff7a3a); sfx('boom', .4); for (const o of G.mobs) if (!o.dead && Math.hypot(o.x - x, o.y - y) < 36 + o.r) hitMob(o, 0, 'mag', 'fogo', { flat: dmg, noCrit: 1, noKnock: 1, col: 0xff8a3a }); });
}
function sxExtraMat(m, give) { // Larápio (3), Rastreador e Saque do Guaxinim-Rei: 1 material a mais
  const U = P.st.uq, ch = (U.sx_lar3 ? .1 : 0) + (U.sy_rastreador ? .15 : 0) + (U.u_saque ? .1 : 0);
  if (!ch || m.minor || !m.def.drops || !m.def.drops.length || Math.random() >= ch) return;
  const ok = m.def.drops.filter(([id]) => ITEMS[id] && !(HIDE[m.type] && id === HIDE[m.type][0])); if (ok.length) give(pick(ok)[0], 1);
}
function sxHurt(m, d, type) { // dano recebido: Guardião, Contragolpe, Sentinela e o Talismã do Samurai
  const U = P.st.uq;
  if (U.u_kabuto && m && (m.def.boss || m.def.mini)) d *= .85;
  if (U.sy_sentinela && (P.stillT || 0) >= 1 && type !== 'mag') d *= (100 + P.st.def) / (100 + P.st.def * 1.15);
  if (U.sy_contra && G.time < (P.contraT || 0)) { P.contraT = 0; d *= .5; floatText(P.x, P.y - 30, 'Contragolpe', '#9fe2ff', .8); }
  if (U.sx_gua3 && G.time >= (P.guaT || 0)) {
    P.guaT = G.time + 6; const blk = d * .5; d -= blk; floatText(P.x, P.y - 30, 'Bloqueio', '#c0d8ff', .85); fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 });
    if (U.sx_gua5 && m && !m.dead) hitMob(m, 0, 'fis', null, { flat: blk, noCrit: 1, noKnock: 1, col: 0x9fe2ff });
  }
  return d;
}
function sxDodgeCd(c) { const U = P.st.uq; return c * (U.sx_lar5 ? .7 : 1) * (U.u_vento ? .6 : 1); }
function sxOnDodge(a) {
  const U = P.st.uq;
  if (U.sx_lar5) P.larT = G.time + 2.2;
  if (U.sy_contra) P.contraT = G.time + 2;
  if (U.sx_dun5) sxMirage();
  if (U.sy_vendaval) { const atk = playerAtk(P.cls === 'mag' ? 'mag' : 'fis'); for (const da of [-.35, 0, .35]) shoot({ x: P.x, y: P.y - 6, a: P.face + da, speed: 230, range: 130, owner: 'p', fx: 'p_shuriken', scale: .9, tint: 0xd8f0ff, mult: 0, dtype: P.cls === 'mag' ? 'mag' : 'fis', pierce: 1, opts: { flat: atk * .5, noKnock: 1 } }); }
}
function sxMirage() { // Dunas (5): cópia do herói que atrai os monstros comuns por 2 s
  if (G.decoy && G.decoy.spr) G.decoy.spr.destroy();
  const s = G.scene.add.sprite(P.x, P.y, P.sprite.texture.key, P.sprite.frame.name).setOrigin(P.sprite.originX, P.sprite.originY).setScale(P.sprite.scaleX).setAlpha(.55).setTint(0xffe2a0).setDepth(P.y);
  G.decoy = { x: P.x, y: P.y, t: 2, spr: s }; burst(P.x, P.y - 8, 0xffe2a0, 10, 40, 30);
}
function sxLure(m, dt) { // monstro comum perto da miragem vai até ela e não ataca
  const D = G.decoy; if (!D || m.def.boss || m.def.mini || m.def.static || (m.state !== 'chase' && m.state !== 'wind')) return false;
  if (Math.hypot(m.x - D.x, m.y - D.y) > 150) return false;
  if (m.state === 'wind') cancelWind(m);
  moveMob(m, D.x, D.y, mobSpd(m), dt, 10); return true;
}
function sxTick(dt) { // por quadro: miragem, Sentinela e cargas de esquiva do Tengu
  const D = G.decoy; if (D) { D.t -= dt; if (D.spr) D.spr.setAlpha(.25 + .3 * Math.max(0, D.t / 2)); if (D.t <= 0) { if (D.spr) D.spr.destroy(); G.decoy = null; } }
  if (!P || P.dead) return; const U = P.st.uq;
  if (U.sy_sentinela) { if ((P.stillT || 0) >= 1 && P.hp < P.st.hp) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .01 * dt); }
  if (U.sx_ten3 && !P.dodge2 && P.dodgeCd <= 0) { P.dodge2T = (P.dodge2T || 0) + dt; if (P.dodge2T >= (P.dodgeMax || 3.2)) { P.dodge2 = 1; P.dodge2T = 0; } }
}
function sxBasic() { // Tengu (5) ou Tempestade de Fogo: o próximo ataque solta um tornado
  const U = P.st.uq, cd = U.sx_ten5 ? 10 : U.sy_tempestade ? 12 : 0; if (!cd || G.time < (P.tenT || 0)) return;
  P.tenT = G.time + cd; const fire = !!U.sy_tempestade, atk = playerAtk(P.cls === 'mag' ? 'mag' : 'fis');
  const pr = shoot({ x: P.x, y: P.y - 6, a: P.face, speed: 95, range: 190, owner: 'p', fx: 'p_energy', scale: 1.6, tint: fire ? 0xff9a4a : 0xd8f0ff, mult: 0, dtype: P.cls === 'mag' ? 'mag' : 'fis', el: fire ? 'fogo' : null, pierce: 1, opts: Object.assign({ flat: atk * 1.2, noKnock: 1 }, fire ? { dot: { dps: atk * .2, t: 3, col: '#ff9a4a', fire: 1 } } : {}) });
  if (pr) { pr.trail = fire ? 0xff7a3a : 0xd8f0ff; pr.glow = 1; } floatText(P.x, P.y - 28, fire ? 'Tornado de fogo!' : 'Tornado!', fire ? '#ff9a4a' : '#d8f0ff', .9); sfx('dash', .5);
}

/* ---------- telas: Coleção (aba da Bolsa) e detalhe da peça ---------- */
function sxCardInfo(g) {
  const S = SETX[g.sx], n = (P.sxs || {})[g.sx] || 0;
  return `<div class="meta set">Conjunto ${esc(S.name)} (${n}/5 equipada${n === 1 ? '' : 's'}) · <b>2:</b> ${esc(S.t2)} · <b>3:</b> ${esc(S.t3)} · <b>5:</b> ${esc(S.t5)}</div><div class="meta">Qualquer classe. Os atributos acompanham o seu nível.</div>`;
}
function sxCollection() {
  const C = P.col || {}, syn = C._syn || {};
  let h = '<p class="note">Conjuntos de 5 peças (cabeça, corpo, pés, anel e amuleto) para qualquer classe; os atributos acompanham o seu nível. Use 2 ou mais peças de cada um de dois conjuntos para descobrir uma sinergia.</p><div class="cards">';
  for (const [id, S] of Object.entries(SETX)) {
    const got = C[id] || {}, n = SX_SLOTS.filter(s => got[s]).length, eq = (P.sxs || {})[id] || 0;
    h += `<div class="card"><div class="cb"><h4>${esc(S.name)} <span class="tag">${n}/5</span>${eq ? ` <span class="tag ok">${eq} em uso</span>` : ''}</h4><div class="meta">Nível ${S.lvl} · ${esc(S.src)}</div>`
      + `<div class="chips">${SX_SLOTS.map(s => got[s] ? `<span class="chip">${ic('eq:' + S.pieces[s][1])}${esc(S.pieces[s][0])}</span>` : '<span class="chip miss">???</span>').join('')}</div>`
      + `<div class="meta"><b>2 peças:</b> ${esc(S.t2)}</div><div class="meta"><b>3 peças:</b> ${esc(S.t3)}</div><div class="meta"><b>5 peças:</b> ${esc(S.t5)}</div></div></div>`;
  }
  h += '</div><h3>Sinergias</h3><div class="cards">';
  for (const Y of SYNERGY) h += `<div class="card"><div class="cb"><h4>${syn[Y.fx] ? esc(Y.name) : '???'}</h4><div class="meta">${syn[Y.fx] ? esc(Y.t) : `Dica: 2 peças de ${esc(SETX[Y.a].name)} + 2 de ${esc(SETX[Y.b].name)}.`}</div></div></div>`;
  return h + '</div>';
}

/* ---- 02_world.js ---- */
/* ===== Mundo: geração de mapas, render, colisão, luz, clima ===== */
/* Cenários: Ninja Adventure (pixel-boy, CC0). Grama 'NL:264', terra com transição automática, água em 13 peças. */
const WATER13 = { tl: 168, t: 169, tr: 170, l: 196, c: 197, r: 198, bl: 224, b: 225, br: 226, itl: 230, itr: 229, ibl: 202, ibr: 201 };
const WATER9 = Object.fromEntries(Object.entries(WATER13).map(([k, v]) => [k, 'NW:' + v]));
const SWAMP9 = Object.fromEntries(Object.entries(WATER13).map(([k, v]) => [k, 'NW:' + (v + 13)]));
const BIOME = {
  vila: { tint: 0, trees: ['round', 'oak'] },
  campina: { tint: 0, trees: ['round', 'oak', 'round'] },
  bosque: { tint: 0xa9c49c, trees: ['pine', 'oak', 'moss', 'pine'], pathTint: 0xd9ccb4 },
  pantano: { tint: 0xc4c094, trees: ['twisted', 'dead', 'moss'], pathTint: 0xb8a68a, swamp: 1 },
  ruinas: { tint: 0xc6c2b2, trees: ['dead', 'pine', 'dead'], pathTint: 0xc8bcac },
  mina: { tint: 0 },
  /* Fase B (10/12/2026): areia laranja com trilhas de areia clara; rocha vulcânica com trilhas de pedra e lagos de lava */
  deserto: { tint: 0, trees: ['palm', 'palm2'], bush: ['NX:40', 'NX:52', 'NX:64', 'NS:188'], sand: 1 },
  vulcao: { tint: 0, trees: ['dead'], bush: ['NV:164', 'NV:167', 'NV:261', 'NV:262', 'NV:263'], lava: 1 }
};
/* areia: base lisa com 7% de detalhes (os detalhes ficam no meio do ladrilho, então não aparecem cortados) */
function sandTile(x, y) { const h = hash2(x, y, 21); return h < .93 ? 'NL:110' : 'NL:' + (111 + Math.min(3, Math.floor((h - .93) / .07 * 4))); }
/* trilha de pedra do vulcão e lagoa do oásis (peças de borda; a lagoa é retangular, então os cantos internos nunca aparecem) */
const COBBLE9 = { tl: 'NV:12', t: 'NV:13', tr: 'NV:14', l: 'NV:44', c: 'NV:45', r: 'NV:46', bl: 'NV:76', b: 'NV:77', br: 'NV:78', itl: 'NV:45', itr: 'NV:45', ibl: 'NV:45', ibr: 'NV:45' };
const OASIS9 = { tl: 'NS:157', t: 'NS:158', tr: 'NS:159', l: 'NS:177', c: 'NS:178', r: 'NS:179', bl: 'NS:197', b: 'NS:198', br: 'NS:199', itl: 'NS:178', itr: 'NS:178', ibl: 'NS:178', ibr: 'NS:178' };
function grassTile(x, y, seed) { const h = hash2(x, y, seed); return h < .9 ? 'NL:264' : 'NL:' + (265 + Math.floor((h - .9) * 40)); }
function autoBits(mask, w, h, x, y) {
  const at = (xx, yy) => xx < 0 || yy < 0 || xx >= w || yy >= h ? 1 : mask[yy * w + xx] ? 1 : 0;
  return at(x, y - 1) | at(x + 1, y) << 1 | at(x, y + 1) << 2 | at(x - 1, y) << 3 | at(x + 1, y - 1) << 4 | at(x + 1, y + 1) << 5 | at(x - 1, y + 1) << 6 | at(x - 1, y - 1) << 7;
}
function blobTile(set, mask, w, h, x, y) { // devolve índice do atlas já resolvido
  const A = ATLAS.auto[set], b = autoBits(mask, w, h, x, y);
  if (b === 255) return A.full[Math.floor(hash2(x, y, 77) * A.full.length)];
  return A.t[b];
}
G.maps = {};

function autotile(mask, w, h, x, y, set) {
  const at = (xx, yy) => xx < 0 || yy < 0 || xx >= w || yy >= h ? 1 : mask[yy * w + xx];
  const n = at(x, y - 1), s = at(x, y + 1), e = at(x + 1, y), wv = at(x - 1, y);
  if (!n && !wv) return set.tl; if (!n && !e) return set.tr; if (!s && !wv) return set.bl; if (!s && !e) return set.br;
  if (!n) return set.t; if (!s) return set.b; if (!wv) return set.l; if (!e) return set.r;
  if (!at(x - 1, y - 1)) return set.itl; if (!at(x + 1, y - 1)) return set.itr; if (!at(x - 1, y + 1)) return set.ibl; if (!at(x + 1, y + 1)) return set.ibr;
  return set.c;
}
function thin(mask, w, h) { // remove pontas de 1 tile que o autotile não cobre
  for (let it = 0; it < 4; it++) {
    let ch = 0;
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const i = y * w + x; if (!mask[i]) continue;
      if ((!mask[i - 1] && !mask[i + 1]) || (!mask[i - w] && !mask[i + w])) { mask[i] = 0; ch = 1; }
    }
    if (!ch) break;
  }
}

function newMap(id, w, h) {
  const n = w * h;
  return { id, w, h, ground: new Array(n).fill('NL:264'), gtint: new Uint32Array(n), props: new Array(n).fill(null), ptint: new Uint32Array(n), over: new Array(n).fill(null), solid: new Uint8Array(n), water: new Uint8Array(n),
    path: new Uint8Array(n), nodes: [], camps: [], exits: [], npcs: [], stations: [], plots: [], lights: [], signs: [], waystone: null, arena: null, spawn: null, overG: new Int32Array(n), ogN: 0 };
}
const idx = (m, x, y) => y * m.w + x;
function inb(m, x, y) { return x >= 0 && y >= 0 && x < m.w && y < m.h; }
function setProp(m, x, y, f, solid = 1, tint = 0) { if (!inb(m, x, y)) return; const i = idx(m, x, y); m.props[i] = f; m.ptint[i] = tint; if (solid) m.solid[i] = 1; }
function free(m, x, y, pad = 0) {
  for (let yy = y - pad; yy <= y + pad; yy++) for (let xx = x - pad; xx <= x + pad; xx++) {
    if (!inb(m, xx, yy)) return false; const i = idx(m, xx, yy);
    if (m.solid[i] || m.water[i] || m.props[i] || m.over[i] || m.path[i] === 2) return false;
  }
  return true;
}
function carvePath(m, ax, ay, bx, by, r, rnd, wiggle = 6) {
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay));
  const mx = (ax + bx) / 2 + (rnd() - .5) * wiggle * 2, my = (ay + by) / 2 + (rnd() - .5) * wiggle * 2;
  for (let s = 0; s <= steps; s++) {
    const t = s / steps, x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * mx + t * t * bx, y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * my + t * t * by;
    for (let yy = Math.round(y - r); yy <= Math.round(y + r); yy++) for (let xx = Math.round(x - r); xx <= Math.round(x + r); xx++)
      if (inb(m, xx, yy) && Math.hypot(xx - x, yy - y) <= r + .3) { const i = idx(m, xx, yy); if (!m.water[i]) m.path[i] = 1; }
  }
}
function exitPos(m, d) {
  const cx = Math.floor(m.w / 2), cy = Math.floor(m.h / 2);
  if (d === 'n') return { x: cx, y: 1, ix: cx, iy: 5 }; if (d === 's') return { x: cx, y: m.h - 2, ix: cx, iy: m.h - 6 };
  if (d === 'w') return { x: 1, y: cy, ix: 5, iy: cy }; return { x: m.w - 2, y: cy, ix: m.w - 6, iy: cy };
}
const OPP = { n: 's', s: 'n', e: 'w', w: 'e' };

function genOutdoor(id) {
  const R = REGIONS[id], B = BIOME[R.biome], m = newMap(id, R.w, R.h), rnd = mulberry(id.length * 991 + id.charCodeAt(0) * 37);
  const W = m.w, H = m.h, seed = id.charCodeAt(1) * 13;
  // água
  const lakes = R.biome === 'pantano' ? 9 : R.biome === 'campina' ? 2 : R.biome === 'bosque' ? 2 : R.biome === 'vulcao' ? 7 : 0;
  for (let k = 0; k < lakes; k++) {
    const cx = 10 + rnd() * (W - 20), cy = 10 + rnd() * (H - 20), rx = 3 + rnd() * (R.biome === 'pantano' ? 5 : 4), ry = 2.5 + rnd() * 3.5;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 + (vnoise(x / 3, y / 3, seed) - .5) * .6;
      if (d < 1) m.water[idx(m, x, y)] = 1;
    }
  }
  if (B.sand) { // oásis: até 4 lagoas retangulares longe das bordas e umas das outras
    m.pools = [];
    for (let tries = 0; tries < 300 && m.pools.length < 4; tries++) {
      const w = 3 + Math.floor(rnd() * 3), h = 3 + Math.floor(rnd() * 2), x = 8 + Math.floor(rnd() * (W - 16 - w)), y = 8 + Math.floor(rnd() * (H - 16 - h));
      if (m.pools.some(p => x < p.x + p.w + 7 && p.x < x + w + 7 && y < p.y + p.h + 7 && p.y < y + h + 7)) continue;
      m.pools.push({ x, y, w, h });
    }
    for (const p of m.pools) for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) m.water[idx(m, x, y)] = 1;
  }
  // saídas e trilhas
  const ex = EXITS[id];
  const hub = { x: Math.floor(W / 2 + (rnd() - .5) * 10), y: Math.floor(H / 2 + (rnd() - .5) * 8) };
  for (const [d, to] of Object.entries(ex)) {
    const p = exitPos(m, d);
    for (let k = -2; k <= 2; k++) { const xx = d === 'n' || d === 's' ? p.x + k : p.x, yy = d === 'n' || d === 's' ? p.y : p.y + k; for (let j = -1; j <= 1; j++) { const a = d === 'n' || d === 's' ? [xx, yy + j] : [xx + j, yy]; if (inb(m, a[0], a[1])) m.water[idx(m, a[0], a[1])] = 0; } }
    for (let yy = p.iy - 5; yy <= p.iy + 5; yy++) for (let xx = p.ix - 5; xx <= p.ix + 5; xx++) if (inb(m, xx, yy) && Math.hypot(xx - p.ix, yy - p.iy) <= 4.5) m.water[idx(m, xx, yy)] = 0; // chegada e pedra-guia nunca na água ou na lava
    carvePath(m, p.x, p.y, hub.x, hub.y, 1.4, rnd);
    m.exits.push({ d, to, x: p.x, y: p.y, ix: p.ix, iy: p.iy });
  }
  // arena do chefe
  const bossSide = { campina: 'e', bosque: 'n', pantano: 'e', ruinas: 'n', deserto: 'e', vulcao: 'n' }[id];
  if (R.boss) {
    const bp = exitPos(m, bossSide), ax = bossSide === 'e' ? W - 14 : bossSide === 'w' ? 13 : Math.floor(W / 2), ay = bossSide === 'n' ? 13 : bossSide === 's' ? H - 14 : Math.floor(H / 2);
    m.arena = { x: ax, y: ay, r: 8 };
    for (let y = ay - 9; y <= ay + 9; y++) for (let x = ax - 9; x <= ax + 9; x++) if (inb(m, x, y) && Math.hypot(x - ax, y - ay) <= 8.5) m.water[idx(m, x, y)] = 0;
    carvePath(m, hub.x, hub.y, ax, ay, 1.4, rnd);
  }
  if (m.pools) m.pools = m.pools.filter(p => { // lagoa cortada pela arena some inteira (pedaço de lagoa ficaria com a borda errada)
    let cut = false; for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) if (!m.water[idx(m, x, y)]) cut = true;
    if (cut) for (let y = p.y; y < p.y + p.h; y++) for (let x = p.x; x < p.x + p.w; x++) m.water[idx(m, x, y)] = 0;
    return !cut;
  });
  if (R.biome === 'ruinas' || R.biome === 'campina' || R.biome === 'deserto') // praças de terra batida (no deserto, areia clara)
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++) if (fbm(x / 6, y / 6, seed) > (R.biome === 'ruinas' ? .62 : R.biome === 'deserto' ? .6 : .7)) m.path[idx(m, x, y)] = 1;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m.water[idx(m, x, y)]) m.path[idx(m, x, y)] = 0;
  thin(m.water, W, H); thin(m.path, W, H);
  // chão
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(m, x, y);
    m.ground[i] = B.sand ? sandTile(x, y) : B.lava ? 'NV:34' : grassTile(x, y, seed); m.gtint[i] = B.tint;
    if (m.path[i]) { m.ground[i] = B.sand ? blobTile('sand', m.path, W, H, x, y) : B.lava ? autotile(m.path, W, H, x, y, COBBLE9) : blobTile('dirt', m.path, W, H, x, y); m.gtint[i] = B.pathTint || 0; }
    if (m.water[i]) {
      if (B.sand) m.props[i] = autotile(m.water, W, H, x, y, OASIS9); // lagoa por cima da areia (os cantos da lagoa são arredondados)
      else if (B.lava) m.ground[i] = blobTile('lava', m.water, W, H, x, y);
      else { m.ground[i] = autotile(m.water, W, H, x, y, B.swamp ? SWAMP9 : WATER9); m.gtint[i] = B.swamp ? 0 : B.tint; }
      m.solid[i] = 1;
    }
  }
  if (B.lava) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m.water[idx(m, x, y)] && hash2(x, y, 31) < .1) m.lights.push({ x, y, r: 30, flick: 1 }); // a lava brilha no escuro
    for (let k = 0, n = Math.round(W * H / 110); k < n; k++) { // rachaduras no chão: sempre o desenho inteiro (3x2)
      const x = 2 + Math.floor(rnd() * (W - 6)), y = 2 + Math.floor(rnd() * (H - 5)), set = rnd() < .35 ? [108, 109, 110, 140, 141, 142] : [172, 173, 174, 204, 205, 206];
      let ok = true; for (let j = 0; j < 6 && ok; j++) if (m.ground[idx(m, x + j % 3, y + (j / 3 | 0))] !== 'NV:34') ok = false;
      if (ok) for (let j = 0; j < 6; j++) m.ground[idx(m, x + j % 3, y + (j / 3 | 0))] = 'NV:' + set[j];
    }
  }
  borderForest(m, B, seed);
  for (const e of m.exits) { // marcações das saídas
    m.signs.push({ x: e.ix + (e.d === 'n' || e.d === 's' ? 3 : 0), y: e.iy + (e.d === 'e' || e.d === 'w' ? -3 : 0), text: `${REGIONS[e.to].name}`, sub: REGIONS[e.to].sub });
  }
  // arena: anel decorativo
  if (m.arena) {
    const a = m.arena, deco = R.biome === 'ruinas' ? 'ND:27' : R.biome === 'pantano' ? 'NN:390' : R.biome === 'deserto' ? 'NX:40' : R.biome === 'vulcao' ? 'NV:261' : 'NN:342';
    for (let k = 0; k < 14; k++) {
      const t = k / 14 * Math.PI * 2, x = Math.round(a.x + Math.cos(t) * 9), y = Math.round(a.y + Math.sin(t) * 9);
      if (inb(m, x, y) && !m.path[idx(m, x, y)] && !m.water[idx(m, x, y)]) setProp(m, x, y, deco, 1);
    }
  }
  // detalhes do bioma
  if (R.biome === 'ruinas') {
    for (let k = 0; k < 26; k++) {
      const x = 4 + Math.floor(rnd() * (W - 8)), y = 4 + Math.floor(rnd() * (H - 8)), len = 2 + Math.floor(rnd() * 5), hor = rnd() < .5;
      for (let j = 0; j < len; j++) { const xx = hor ? x + j : x, yy = hor ? y : y + j; if (free(m, xx, yy) && !near(m, xx, yy, 4)) setProp(m, xx, yy, j === 0 || j === len - 1 ? 'ND:27' : 'ND:44', 1); }
    }
    for (let k = 0; k < 30; k++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y) && free(m, x, y - 1) && !near(m, x, y, 4)) { setProp(m, x, y, 'NH:693', 1); m.over[idx(m, x, y - 1)] = 'NH:660'; } }
  }
  if (R.biome === 'pantano') for (let k = 0; k < 40; k++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (treeOk(m, x, y) && !near(m, x, y, 3) && !near(m, x + 1, y, 3)) placeTree(m, x, y, pick(['twisted', 'dead'])); }
  // ponto de chegada / pedra-guia
  const first = m.exits[0];
  m.waystone = { x: first.ix + (first.d === 'n' || first.d === 's' ? -3 : 0), y: first.iy + (first.d === 'e' || first.d === 'w' ? 3 : 0) };
  setProp(m, m.waystone.x, m.waystone.y, 'ND:43', 1); m.lights.push({ x: m.waystone.x, y: m.waystone.y, r: 40 });
  // acampamentos
  const camps = [], specs = R.camps;
  for (let tries = 0, k = 0; tries < 2000 && camps.length < 17; tries++) {
    const x = 6 + Math.floor(rnd() * (W - 12)), y = 6 + Math.floor(rnd() * (H - 12));
    if (!free(m, x, y, 1)) continue;
    if (m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 10)) continue;
    if (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 13) continue;
    if (camps.some(c => Math.hypot(c.x - x, c.y - y) < 9)) continue;
    camps.push({ x, y, spec: specs[k++ % specs.length] });
  }
  m.camps = camps;
  // nós de coleta
  const reserve = (x, y) => camps.some(c => Math.hypot(c.x - x, c.y - y) < 2.5) || m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 4) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 9.5) || Math.hypot(m.waystone.x - x, m.waystone.y - y) < 2;
  for (const [type, count] of Object.entries(R.nodes)) {
    const N = NODES[type]; let placed = 0;
    for (let tries = 0; tries < 4000 && placed < count; tries++) {
      let x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6));
      if (N.water) { // borda da água
        const i = idx(m, x, y); if (!m.water[i]) continue;
        if (!(free(m, x + 1, y) || free(m, x - 1, y) || free(m, x, y + 1) || free(m, x, y - 1))) continue;
        if (m.nodes.some(o => Math.hypot(o.x - x, o.y - y) < 5)) continue;
      } else {
        if (!free(m, x, y) || reserve(x, y)) continue;
        if (ART.node[type] && ART.node[type].tree && (!treeOk(m, x, y) || reserve(x + 1, y))) continue;
        if (N.solid && (m.path[idx(m, x, y + 1)] || m.path[idx(m, x, y - 1)])) continue;
        if (type === 'arvore' || type === 'carvalho' || type === 'arvore_escura') { // agrupar árvores em bosquetes
          if (fbm(x / 9, y / 9, seed + 1) < (R.biome === 'bosque' ? .35 : .5) && rnd() < .7) continue;
        }
      }
      addNode(m, type, x, y); placed++;
    }
  }
  if (m.pools) for (const p of m.pools) { // 2 a 3 palmeiras em volta de cada lagoa
    let n = 0;
    for (let k = 0; k < 40 && n < 3; k++) {
      const s = Math.floor(rnd() * 4), x = s < 2 ? p.x - 2 + Math.floor(rnd() * (p.w + 3)) : s === 2 ? p.x - 3 : p.x + p.w + 1, y = s === 0 ? p.y - 1 : s === 1 ? p.y + p.h + 2 : p.y + 1 + Math.floor(rnd() * p.h);
      if (treeOk(m, x, y) && !reserve(x, y) && !reserve(x + 1, y) && !m.path[idx(m, x, y)] && !m.path[idx(m, x + 1, y)]) { addNode(m, 'palmeira', x, y); n++; }
    }
  }
  if (R.biome === 'bosque') { // bosque denso: mais carvalhos em manchas
    for (let y = 3; y < H - 3; y++) for (let x = 3; x < W - 3; x++)
      if (fbm(x / 6, y / 6, seed + 9) > .66 && hash2(x, y, 11) < .4 && treeOk(m, x, y) && !reserve(x, y) && !reserve(x + 1, y) && !m.path[idx(m, x, y + 1)] && !m.path[idx(m, x + 1, y + 1)]) addNode(m, 'carvalho', x, y);
  }
  placeDecor(m, R.biome, rnd, (x, y) => reserve(x, y) || camps.some(c => Math.hypot(c.x - x, c.y - y) < 4) || m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 6) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 11) || Math.hypot(m.waystone.x - x, m.waystone.y - y) < 3);
  scatterDecor(m, R.biome, rnd);
  m.spawn = { x: first.ix, y: first.iy };
  m.name = R.name; m.biome = R.biome;
  placeDungeonMouth(m); // entrada da masmorra (Bosque, Ruínas e Cratera)
  return m;
}
function near(m, x, y, d) { return m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < d) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < 10) || m.path[idx(m, x, y)]; }
function treeOk(m, x, y) {
  if (!inb(m, x + 1, y) || !inb(m, x, y - 1) || !free(m, x, y) || !free(m, x + 1, y)) return false;
  for (let dx = 0; dx < 2; dx++) { const i = idx(m, x + dx, y - 1); if (m.props[i] || m.over[i] || m.solid[i]) return false; }
  return true;
}
const TREE_NODE = { vila: 'arvore', campina: 'arvore', bosque: 'carvalho', pantano: 'arvore_escura', ruinas: 'arvore_antiga', deserto: 'palmeira', vulcao: 'arvore_antiga' };
const tk = v => typeof v === 'string' ? v : 'NN:' + v; // quadro da árvore: número = folha da natureza; texto = qualquer folha (palmeira do deserto)
function placeTree(m, x, y, kind, asNode = true) { // árvore 2x2: base sólida na camada de objetos, copa por cima dos personagens; toda árvore pode ser cortada
  const T = ART.tree[kind];
  if (asNode) { const type = TREE_NODE[m.id] || 'arvore'; m.nodes.push({ type, x, y, hits: NODES[type].hits || 1, depleted: 0, regrow: 0, w: 2, tree: kind }); }
  setProp(m, x, y, tk(T[2]), 1); setProp(m, x + 1, y, tk(T[3]), 1);
  const g = ++m.ogN; // a copa inteira é um objeto só (some junta quando o herói passa por trás)
  if (inb(m, x, y - 1)) { m.over[idx(m, x, y - 1)] = tk(T[0]); m.overG[idx(m, x, y - 1)] = g; }
  if (inb(m, x + 1, y - 1)) { m.over[idx(m, x + 1, y - 1)] = tk(T[1]); m.overG[idx(m, x + 1, y - 1)] = g; }
}
/* objeto alto: base sólida nos objetos e as partes de cima na camada de cima, como um grupo só. parts: [[dx, dy, quadro, camada]] */
function placeTall(m, x, y, parts, solid = 1) {
  const g = ++m.ogN;
  for (const [dx, dy, f, layer] of parts) { const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) continue; const i = idx(m, X, Y); if (layer === 'over') { m.over[i] = f; m.overG[i] = g; } else { m.props[i] = f; if (solid) m.solid[i] = 1; } }
}
function borderForest(m, B, seed) {
  const W = m.w, H = m.h;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = Math.min(x, y, W - 1 - x, H - 1 - y), i = idx(m, x, y); if (e <= 1 && !m.path[i]) m.solid[i] = 1; }
  for (let gy = 1; gy < H; gy += 2) for (let gx = 0; gx < W - 1; gx += 2) {
    const e = Math.min(gx, gy - 1, W - 2 - gx, H - 1 - gy);
    if (e > 2 || (e === 2 && hash2(gx, gy, 5) < .5)) continue;
    let ok = true;
    for (const [dx, dy] of [[0, 0], [1, 0], [0, -1], [1, -1]]) { const xx = gx + dx, yy = gy + dy; if (!inb(m, xx, yy)) continue; const i = idx(m, xx, yy); if (m.path[i] || m.water[i] || m.props[i] || m.over[i]) ok = false; }
    if (!ok) continue;
    placeTree(m, gx, gy, B.trees[Math.floor(hash2(gx, gy, seed + 3) * B.trees.length)]);
  }
  // cantos que sobraram na borda: arbustos (nada de parede invisível)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = idx(m, x, y); if (m.solid[i] && !m.water[i] && !m.props[i] && !m.over[i]) setProp(m, x, y, B.bush ? B.bush[Math.floor(hash2(x, y, 9) * B.bush.length)] : hash2(x, y, 9) < .5 ? 'NN:241' : 'NN:240', 1); }
}
function scatterDecor(m, biome, rnd) { // flores, tufos e juncos que não bloqueiam
  const pool = { campina: ['NN:265', 'NN:266', 'NN:244', 'NN:245', 'NN:249', 'NN:270'], bosque: ['NN:244', 'NN:245', 'NN:249', 'NN:276', 'NN:277', 'NN:300'],
    pantano: ['NN:247', 'NN:250', 'NN:245', 'NN:301'], ruinas: ['NN:244', 'NN:447', 'NN:448', 'NN:245'], vila: ['NN:265', 'NN:266', 'NN:267', 'NN:244', 'NN:270'],
    deserto: ['NS:236', 'NS:238', 'NS:239', 'NS:188', 'NX:64'] }[biome]; /* vulcão: as rachaduras do chão fazem esse papel */ /* NN:264 (flor amarela) é só da Erva-doce */
  if (!pool) return;
  const n = Math.round(m.w * m.h * (biome === 'deserto' ? .012 : .035));
  for (let k = 0; k < n; k++) {
    const x = 2 + Math.floor(rnd() * (m.w - 4)), y = 2 + Math.floor(rnd() * (m.h - 4)), i = idx(m, x, y);
    if (m.path[i] || m.water[i] || m.props[i] || m.solid[i] || m.over[i] || m.plots.some(p => p.x === x && p.y === y)) continue;
    m.props[i] = pool[Math.floor(rnd() * pool.length)]; m.deco = m.deco || new Uint8Array(m.w * m.h); m.deco[i] = 1;
  }
}
/* objetos de cenário por região (ajuste 10/12/2026, item 4). Partes: [dx, dy, quadro, 'over' = por cima do herói].
   [quantidade, partes, sólido]. Só entram onde a base tem 1 tile livre em volta: nunca em trilha, água, saída, arena, acampamento, nó ou pedra-guia */
const COL = (a, b, c) => [[0, -2, 'NT:' + a, 'over'], [0, -1, 'NT:' + b, 'over'], [0, 0, 'NT:' + c]];
/* carimbo w×h de uma folha com `cols` colunas, começando no quadro i0; as `top` linhas de cima vão por cima do herói, a última linha é a base */
const STAMP = (sh, i0, w, h, cols, top) => { const o = []; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) o.push(r < top ? [c, r - h + 1, sh + ':' + (i0 + r * cols + c), 'over'] : [c, r - h + 1, sh + ':' + (i0 + r * cols + c)]); return o; };
const DECOR_OBJ = {
  campina: [[3, [[0, -1, 'NE:48', 'over'], [1, -1, 'NE:49', 'over'], [0, 0, 'NE:64'], [1, 0, 'NE:65']]], [5, [[0, -1, 'NE:76', 'over'], [0, 0, 'NE:92']]], [6, [[0, 0, 'NE:56']]], [4, [[0, 0, 'NE:0']]],
    [3, [[0, -1, 'NE:80', 'over'], [0, 0, 'NE:96']]], [3, [[0, 0, 'NE:6']]]],
  bosque: [[6, [[0, -1, 'NA:64', 'over'], [0, 0, 'NA:84']]], [5, [[0, 0, 'NA:229'], [1, 0, 'NA:230']]], [4, [[0, 0, 'NA:147']]], [4, [[0, 0, 'NA:148']]],
    [3, [[0, 0, 'NA:66']]], [3, [[0, 0, 'NA:67']]], [3, [[0, 0, 'NA:69']]], [2, [[0, -1, 'NA:62', 'over'], [0, 0, 'NA:82']]]],
  pantano: [[2, [[0, -2, 'NA:129', 'over'], [1, -2, 'NA:130', 'over'], [0, -1, 'NA:149', 'over'], [1, -1, 'NA:150', 'over'], [0, 0, 'NA:169'], [1, 0, 'NA:170']]],
    [5, [[0, -1, 'NA:63', 'over'], [0, 0, 'NA:83']]], [4, [[0, 0, 'NA:86']]], [4, [[0, 0, 'NA:87']]], [3, [[0, 0, 'NA:88']]], [4, [[0, 0, 'NA:166']]], [2, [[0, -1, 'NA:60', 'over'], [1, -1, 'NA:61', 'over'], [0, 0, 'NA:80'], [1, 0, 'NA:81']]]],
  ruinas: [[8, COL(0, 20, 40)], [6, COL(2, 22, 42)], [6, [[0, 0, 'NT:41']]], [4, [[0, -2, 'NT:4', 'over'], [0, -1, 'NT:24', 'over'], [0, 0, 'NT:44']]],
    [3, [[0, -2, 'NT:241', 'over'], [1, -2, 'NT:242', 'over'], [0, -1, 'NT:261', 'over'], [1, -1, 'NT:262', 'over'], [0, 0, 'NT:281'], [1, 0, 'NT:282']]],
    [1, [[0, -2, 'NT:251', 'over'], [1, -2, 'NT:252', 'over'], [2, -2, 'NT:253', 'over'], [0, -1, 'NT:271'], [1, -1, 'NT:272'], [2, -1, 'NT:273'], [0, 0, 'NT:291'], [1, 0, 'NT:292'], [2, 0, 'NT:293']]],
    [2, [[0, -2, 'NT:128', 'over'], [1, -2, 'NT:129', 'over'], [2, -2, 'NT:130', 'over'], [0, -1, 'NT:148', 'over'], [1, -1, 'NT:149', 'over'], [2, -1, 'NT:150', 'over'], [0, 0, 'NT:168'], [1, 0, 'NT:169'], [2, 0, 'NT:170']]],
    [2, [[0, -2, 'NA:11', 'over'], [1, -2, 'NA:12', 'over'], [2, -2, 'NA:13', 'over'], [0, -1, 'NA:31', 'over'], [1, -1, 'NA:32', 'over'], [2, -1, 'NA:33', 'over'], [0, 0, 'NA:51'], [1, 0, 'NA:52'], [2, 0, 'NA:53']]],
    [1, [[0, -2, 'NA:14', 'over'], [1, -2, 'NA:15', 'over'], [2, -2, 'NA:16', 'over'], [0, -1, 'NA:34', 'over'], [1, -1, 'NA:35', 'over'], [2, -1, 'NA:36', 'over'], [0, 0, 'NA:54'], [1, 0, 'NA:55'], [2, 0, 'NA:56']]],
    [4, [[0, 0, 'NE:36']]], [3, [[0, 0, 'NE:37']]], [3, [[0, 0, 'NE:35']]],
    [5, [[0, 0, 'NT:232']], 0], [5, [[0, 0, 'NT:233']], 0], [4, [[0, 0, 'NT:235']], 0]],
  mina: [[4, [[0, -1, 'NE:48', 'over'], [1, -1, 'NE:49', 'over'], [0, 0, 'NE:64'], [1, 0, 'NE:65']]], [4, [[0, 0, 'NE:0']]], [3, [[0, -1, 'NE:81', 'over'], [0, 0, 'NE:97']]], [3, [[0, 0, 'NE:6']]], [3, [[0, 0, 'NE:33']]]],
  /* Deserto: casas de barro, torre, cúpula, poço, barracas, estátuas, colunas de rocha laranja, caixotes e ossadas */
  deserto: [[3, STAMP('NS', 6, 4, 3, 20, 2)], [3, STAMP('NS', 0, 3, 3, 20, 2)], [2, STAMP('NS', 3, 3, 5, 20, 3)], [3, STAMP('NS', 60, 2, 2, 20, 0)],
    [2, STAMP('NS', 202, 2, 2, 20, 1)], [2, STAMP('NS', 204, 2, 2, 20, 1)], [2, STAMP('NS', 146, 2, 2, 20, 1)], [2, STAMP('NS', 120, 2, 3, 20, 1)], [2, STAMP('NS', 180, 2, 3, 20, 1)],
    [8, [[0, -2, 'NX:41', 'over'], [0, -1, 'NX:53', 'over'], [0, 0, 'NX:65']]], [6, [[0, 0, 'NX:40']]], [5, [[0, 0, 'NX:52']]], [4, [[0, 0, 'NS:226']]], [3, [[0, 0, 'NS:227']]],
    [5, [[0, 0, 'NS:236']], 0], [5, [[0, 0, 'NS:237']], 0], [5, [[0, 0, 'NS:188']], 0]],
  /* Vulcão: picos de rocha (com as pontas, que ficam uma linha acima), pedregulhos, lajes e poças de lava */
  vulcao: [[7, [[1, -2, 'NV:165', 'over'], [2, -2, 'NV:166', 'over'], [0, -1, 'NV:196', 'over'], [1, -1, 'NV:197', 'over'], [2, -1, 'NV:198', 'over'], [0, 0, 'NV:228'], [1, 0, 'NV:229'], [2, 0, 'NV:230']]],
    [6, [[1, -2, 'NV:168', 'over'], [2, -2, 'NV:169', 'over'], [0, -1, 'NV:199', 'over'], [1, -1, 'NV:200', 'over'], [2, -1, 'NV:201', 'over'], [0, 0, 'NV:231'], [1, 0, 'NV:232'], [2, 0, 'NV:233']]],
    [8, [[0, 0, 'NV:164']]], [8, [[0, 0, 'NV:167']]], [5, [[0, 0, 'NV:261']]], [5, [[0, 0, 'NV:262']]], [5, [[0, 0, 'NV:263']]],
    [6, STAMP('NV', 160, 2, 2, 32, 0), 0], [5, STAMP('NV', 162, 2, 2, 32, 0)], [4, [[0, 0, 'NV:226']]], [4, [[0, 0, 'NV:227']]]]
};
function placeDecor(m, biome, rnd, keepOut) {
  const L = DECOR_OBJ[biome]; if (!L || !ATLAS.offsets.NT || !ATLAS.offsets.NV) return 0; let n = 0;
  for (const [count, parts, solid = 1] of L) for (let k = 0, tries = 0; k < count && tries < 400; tries++) {
    const x = 3 + Math.floor(rnd() * (m.w - 7)), y = 4 + Math.floor(rnd() * (m.h - 7));
    let ok = true;
    for (const [dx, dy, , layer] of parts) {
      const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) { ok = false; break; } const i = idx(m, X, Y);
      if (m.path[i] || m.water[i] || m.props[i] || m.over[i] || m.solid[i] || keepOut(X, Y)) { ok = false; break; }
      if (layer !== 'over' && (!free(m, X, Y, 1) || m.nodes.some(o => Math.abs(o.x - X) <= 2 && Math.abs(o.y - Y) <= 2))) { ok = false; break; }
    }
    if (!ok) continue;
    placeTall(m, x, y, parts, solid); if (!solid) { m.deco = m.deco || new Uint8Array(m.w * m.h); m.deco[idx(m, x, y)] = 1; } k++; n++;
  }
  return n;
}
function addNode(m, type, x, y) {
  const N = NODES[type], i = idx(m, x, y);
  const node = { type, x, y, hits: N.hits || 1, depleted: 0, regrow: 0 }, A = ART.node[type] || {};
  m.nodes.push(node);
  if (A.tree) { placeTree(m, x, y, A.tree, false); node.w = 2; node.tree = A.tree; }
  else { m.props[i] = A.t || N.spr; m.ptint[i] = A.t ? A.tint || 0 : N.tint || 0; if (N.solid) m.solid[i] = 1; }
  if (N.glow) m.lights.push({ x, y, r: 22, node });
  return node;
}

function genMine() {
  const id = 'mina', R = REGIONS[id], m = newMap(id, R.w, R.h), rnd = mulberry(777), W = m.w, H = m.h;
  let open = new Uint8Array(W * H);
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) open[y * W + x] = rnd() < .54 ? 1 : 0;
  for (let it = 0; it < 5; it++) {
    const nx = new Uint8Array(W * H);
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
      let c = 0; for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) c += open[(y + yy) * W + x + xx];
      nx[y * W + x] = c >= 5 ? 1 : 0;
    }
    open = nx;
  }
  const carve = (ax, ay, bx, by, r) => { const s = Math.ceil(Math.hypot(bx - ax, by - ay)); for (let k = 0; k <= s; k++) { const t = k / s, x = lerp(ax, bx, t) + Math.sin(t * 9) * 2, y = lerp(ay, by, t); for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const X = Math.round(x + xx), Y = Math.round(y + yy); if (X > 1 && Y > 1 && X < W - 2 && Y < H - 2) open[Y * W + X] = 1; } } };
  const ent = exitPos(m, 'e'), hub = { x: Math.floor(W / 2), y: Math.floor(H / 2) };
  m.arena = { x: 13, y: Math.floor(H / 2), r: 8 };
  carve(W - 2, ent.y, hub.x, hub.y, 2); carve(hub.x, hub.y, m.arena.x, m.arena.y, 2);
  for (let k = 0; k < 6; k++) carve(hub.x, hub.y, 8 + rnd() * (W - 16), 6 + rnd() * (H - 12), 1);
  for (let y = m.arena.y - 8; y <= m.arena.y + 8; y++) for (let x = m.arena.x - 8; x <= m.arena.x + 8; x++) if (Math.hypot(x - m.arena.x, y - m.arena.y) < 8 && x > 1) open[y * W + x] = 1;
  for (let k = -2; k <= 2; k++) for (let j = 0; j < 4; j++) open[(ent.y + k) * W + W - 1 - j] = 1;
  // mantém só a região conectada à entrada
  const keep = new Uint8Array(W * H), st = [[W - 3, ent.y]];
  while (st.length) { const [x, y] = st.pop(), i = y * W + x; if (x < 0 || y < 0 || x >= W || y >= H || keep[i] || !open[i]) continue; keep[i] = 1; st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  // lago subterrâneo
  const lk = { x: hub.x + 8, y: hub.y + 9 };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (keep[i] && ((x - lk.x) / 4) ** 2 + ((y - lk.y) / 2.6) ** 2 < 1) m.water[i] = 1;
  }
  thin(m.water, W, H);
  const patch = new Uint8Array(W * H); // manchas de terra escura no chão de pedra
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (keep[y * W + x] && fbm(x / 5, y / 5, 31) > .6) patch[y * W + x] = 1;
  thin(patch, W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (keep[i]) {
      const h = hash2(x, y, 4); m.ground[i] = h < .9 ? 'NL:429' : 'NL:' + (430 + Math.floor((h - .9) * 40));
      if (patch[i]) m.ground[i] = blobTile('cave', patch, W, H, x, y);
      if (m.water[i]) { m.ground[i] = autotile(m.water, W, H, x, y, SWAMP9); m.gtint[i] = 0xa8c4ff; m.solid[i] = 1; }
    } else { // paredes: face do penhasco logo acima do chão; o resto é o topo da rocha com borda (antes era escuridão e o chão parecia cortado)
      const b1 = y + 1 < H && keep[(y + 1) * W + x], b2 = y + 2 < H && keep[(y + 2) * W + x];
      m.ground[i] = b1 ? 'NR:45' : b2 ? 'NR:25' : null; m.solid[i] = 1;
    }
  }
  if (ATLAS.auto.rock) {
    const rock = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) rock[i] = !keep[i] && m.ground[i] === null ? 1 : 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (rock[i]) { m.ground[i] = blobTile('rock', rock, W, H, x, y); m.gtint[i] = 0x6a6170; } }
  }
  m.exits.push({ d: 'e', to: 'bosque', x: W - 2, y: ent.y, ix: W - 6, iy: ent.y });
  m.signs.push({ x: W - 6, y: ent.y - 3, text: REGIONS.bosque.name, sub: REGIONS.bosque.sub });
  m.waystone = { x: W - 8, y: ent.y + 2 }; setProp(m, m.waystone.x, m.waystone.y, 'ND:43', 1);
  m.lights.push({ x: m.waystone.x, y: m.waystone.y, r: 44 });
  // tochas (braseiros)
  for (let tries = 0, k = 0; tries < 800 && k < 26; tries++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y) && keep[(y - 1) * W + x] === 0 && m.lights.every(l => Math.hypot(l.x - x, l.y - y) > 7)) { setProp(m, x, y, 'fogueira', 1); m.lights.push({ x, y, r: 52, flick: 1 }); k++; } }
  for (let tries = 0, k = 0; tries < 800 && k < 30; tries++) { const x = 3 + Math.floor(rnd() * (W - 6)), y = 3 + Math.floor(rnd() * (H - 6)); if (free(m, x, y, 1) && rnd() < .5) { const d = pick(['ND:14', 'NH:511', 'NN:342', 'NN:447', 'ND:15']); setProp(m, x, y, d, d !== 'NN:447'); k++; } }
  const camps = [];
  for (let tries = 0, k = 0; tries < 3000 && camps.length < 15; tries++) {
    const x = 4 + Math.floor(rnd() * (W - 8)), y = 4 + Math.floor(rnd() * (H - 8));
    if (!free(m, x, y, 1) || Math.hypot(x - (W - 6), y - ent.y) < 10 || Math.hypot(x - m.arena.x, y - m.arena.y) < 12 || camps.some(c => Math.hypot(c.x - x, c.y - y) < 8)) continue;
    camps.push({ x, y, spec: R.camps[k++ % R.camps.length] });
  }
  m.camps = camps;
  for (const [type, count] of Object.entries(R.nodes)) {
    const N = NODES[type]; let placed = 0;
    for (let tries = 0; tries < 4000 && placed < count; tries++) {
      const x = 2 + Math.floor(rnd() * (W - 4)), y = 2 + Math.floor(rnd() * (H - 4));
      if (N.water) { if (!m.water[y * W + x] || !(free(m, x + 1, y) || free(m, x - 1, y) || free(m, x, y + 1) || free(m, x, y - 1)) || m.nodes.some(o => o.type === type && Math.hypot(o.x - x, o.y - y) < 4)) continue; }
      else if (!free(m, x, y) || camps.some(c => Math.hypot(c.x - x, c.y - y) < 2.5) || Math.hypot(x - m.arena.x, y - m.arena.y) < 9 || m.solid[(y + 1) * W + x] + m.solid[(y - 1) * W + x] + m.solid[y * W + x + 1] + m.solid[y * W + x - 1] === 0 && rnd() < .7) continue;
      const n = addNode(m, type, x, y); if (type === 'cristal') m.lights.push({ x, y, r: 26, node: n }); placed++;
    }
  }
  placeDecor(m, 'mina', rnd, (x, y) => camps.some(c => Math.hypot(c.x - x, c.y - y) < 4) || Math.hypot(x - (W - 6), y - ent.y) < 8 || Math.hypot(x - m.arena.x, y - m.arena.y) < 11 || Math.hypot(x - m.waystone.x, y - m.waystone.y) < 3);
  m.spawn = { x: W - 6, y: ent.y }; m.name = R.name; m.biome = 'mina';
  return m;
}

function genVillage() {
  const R = REGIONS.vila, m = newMap('vila', R.w, R.h), W = m.w, H = m.h, rnd = mulberry(4242);
  const dirt = (x0, y0, x1, y1) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (inb(m, x, y)) m.path[idx(m, x, y)] = 1; };
  dirt(14, 10, 37, 28); dirt(37, 18, W - 1, 21); dirt(6, 17, 14, 20); dirt(23, 4, 26, 10); dirt(24, 28, 27, 33); dirt(8, 24, 14, 26); dirt(37, 24, 44, 26); dirt(37, 11, 41, 13);
  // lago do Zé
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (((x - 46) / 4.2) ** 2 + ((y - 33) / 3) ** 2 < 1) m.water[idx(m, x, y)] = 1;
  thin(m.water, W, H); thin(m.path, W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = idx(m, x, y); m.ground[i] = grassTile(x, y, 2);
    if (m.path[i]) m.ground[i] = blobTile('dirt', m.path, W, H, x, y);
    if (m.water[i]) { m.ground[i] = autotile(m.water, W, H, x, y, WATER9); m.solid[i] = 1; }
  }
  // casas (carimbos do TilesetHouse: 2 linhas de telhado + parede com porta)
  const house = (x, y, c0, w) => { for (let r = 0; r < 3; r++) for (let k = 0; k < w; k++) setProp(m, x + k, y + r, 'NH:' + (r * 33 + c0 + k), 1); };
  house(22, 5, 12, 4); house(26, 5, 4, 4); house(5, 5, 0, 4); house(40, 4, 16, 3); house(44, 9, 26, 3);
  house(5, 30, 8, 4); house(31, 31, 23, 3); house(15, 4, 19, 4);
  // estações
  const station = (key, x, y, f, f2, f3) => { setProp(m, x, y, f); if (f2) setProp(m, x + 1, y, f2); if (f3) setProp(m, x + 2, y, f3); m.stations.push({ key, x, y }); };
  station('forja', 9, 11, 'i_Anvil', 'fogueira'); m.lights.push({ x: 10, y: 11, r: 50, flick: 1 });
  station('fornalha', 9, 14, 'ND:38'); m.lights.push({ x: 9, y: 14, r: 40, flick: 1 });
  station('serraria', 6, 24, 'NH:293', 'NH:294'); /* mesa inteira com machado (antes meia mesa + placa) */
  station('cozinha', 39, 10, 'NH:361', 'NH:359'); m.lights.push({ x: 39, y: 10, r: 36, flick: 1 });
  station('alquimia', 42, 26, 'ND:28', 'NH:450');
  station('tear', 30, 27, 'NH:609', 'NH:326', 'NH:327'); /* pano + mesa inteira (antes pano + meia mesa) */
  station('curtume', 33, 27, 'NH:514', 'NH:516');
  station('bancada', 18, 27, 'NH:526', 'NH:527'); /* mesa inteira com ferramentas (antes meia mesa + placa) */
  station('joalheria', 27, 24, 'ND:29', 'NN:385'); /* orbe + bloco de cristal (antes um furo escuro) */ m.lights.push({ x: 27, y: 24, r: 28 });
  // decoração
  setProp(m, 25, 18, 'ND:26'); m.lights.push({ x: 25, y: 18, r: 30 });
  setProp(m, 31, 19, 'NH:102'); m.stations.push({ key: 'quadro', x: 31, y: 19 });
  setProp(m, 20, 23, 'NH:447'); setProp(m, 21, 23, 'NH:446');
  [[14, 10], [37, 10], [14, 28], [37, 28], [24, 30], [8, 18]].forEach(([x, y]) => { setProp(m, x, y, 'fogueira'); m.lights.push({ x, y, r: 46, flick: 1 }); });
  for (let x = 11; x <= 20; x++) setProp(m, x, 31, 'NH:176');
  for (let x = 12; x <= 19; x += 2) for (const y of [33, 35]) { m.plots.push({ x, y }); m.ground[idx(m, x, y)] = 'NL:223'; }
  setProp(m, 9, 33, 'NH:447', 1); setProp(m, 9, 35, 'NH:446', 1); setProp(m, 21, 34, 'NH:515', 1); setProp(m, 22, 36, 'NH:511', 1); setProp(m, 23, 33, 'NH:514');
  for (const [k, n] of Object.entries(NPCS)) m.npcs.push({ id: k, x: n.at[0], y: n.at[1] });
  m.exits.push({ d: 'e', to: 'campina', x: W - 2, y: 19, ix: W - 6, iy: 19 });
  m.signs.push({ x: W - 6, y: 17, text: REGIONS.campina.name, sub: REGIONS.campina.sub });
  m.waystone = { x: 46, y: 22 }; setProp(m, 46, 22, 'ND:43'); m.lights.push({ x: 46, y: 22, r: 40 });
  m.nodes.push({ type: 'pesca_lago', x: 43, y: 33, hits: 3, depleted: 0, regrow: 0 }); m.props[idx(m, 43, 33)] = 'ondas';
  borderForest(m, BIOME.vila, 2);
  const npcNear = (x, y) => m.npcs.some(n => Math.abs(n.x - x) < 3 && Math.abs(n.y - y) < 3);
  [[33, 7], [35, 8], [46, 16], [7, 10], [12, 18], [48, 28], [29, 37], [38, 37], [4, 15], [19, 15], [44, 14]].forEach(([x, y]) => { if (treeOk(m, x, y) && !m.path[idx(m, x, y)] && !m.path[idx(m, x + 1, y)] && !npcNear(x, y)) placeTree(m, x, y, pick(['round', 'oak'])); });
  scatterDecor(m, 'vila', rnd);
  m.spawn = { x: 25, y: 21 }; m.name = R.name; m.biome = 'vila';
  return m;
}
function getMap(id) {
  if (!G.maps[id]) G.maps[id] = id === 'vila' ? genVillage() : id === 'mina' ? genMine() : DUNGEONS[id] ? genDungeon(id) : genOutdoor(id);
  return G.maps[id];
}

/* ---------- colisão ---------- */
function solidAt(px, py) {
  const m = G.map, tx = Math.floor(px / TILE), ty = Math.floor(py / TILE);
  if (!inb(m, tx, ty)) return true;
  return m.solid[ty * m.w + tx] === 1;
}
function blocked(x, y, r) { return solidAt(x - r, y - r * .7) || solidAt(x + r, y - r * .7) || solidAt(x - r, y) || solidAt(x + r, y); }
/* move por eixo; com slide, contorna quinas (até 7 px) em vez de travar no canto de uma árvore ou casa */
function moveEnt(e, dx, dy, r, fly, slide) {
  const m = G.map, W = m.w * TILE, H = m.h * TILE;
  if (fly) { e.x = clamp(e.x + dx, 20, W - 20); e.y = clamp(e.y + dy, 24, H - 8); return; }
  let bx = false, by = false;
  if (dx) { if (!blocked(e.x + dx, e.y, r)) e.x += dx; else { e.hitWall = 1; bx = true; } }
  if (dy) { if (!blocked(e.x, e.y + dy, r)) e.y += dy; else { e.hitWall = 1; by = true; } }
  if (!slide) return;
  if (bx && Math.abs(dy) < Math.abs(dx) * .5) nudge(e, 'y', dx, r);
  else if (by && Math.abs(dx) < Math.abs(dy) * .5) nudge(e, 'x', dy, r);
}
function nudge(e, axis, d, r) {
  const step = Math.abs(d);
  for (let k = 1; k <= 7; k++) for (const s of [-1, 1]) {
    const ox = axis === 'x' ? s * k : 0, oy = axis === 'y' ? s * k : 0;
    const tx = e.x + ox + (axis === 'y' ? d : 0), ty = e.y + oy + (axis === 'x' ? d : 0);
    if (!blocked(tx, ty, r) && !blocked(e.x + Math.sign(ox) * Math.min(step, k), e.y + Math.sign(oy) * Math.min(step, k), r)) {
      if (axis === 'y') e.y += s * Math.min(step, k); else e.x += s * Math.min(step, k);
      return true;
    }
  }
  return false;
}
function waterAt(x, y) { const m = G.map, tx = Math.floor(x / 16), ty = Math.floor(y / 16); return inb(m, tx, ty) && m.water[ty * m.w + tx] === 1; }
function los(ax, ay, bx, by) { // água não bloqueia a visão (projéteis passam por cima)
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 6);
  for (let i = 1; i < n; i++) { const t = i / n, x = lerp(ax, bx, t), y = lerp(ay, by, t); if (solidAt(x, y) && !waterAt(x, y)) return false; }
  return true;
}
function tileFree(tx, ty) { const m = G.map; return inb(m, tx, ty) && !m.solid[ty * m.w + tx]; }

/* ---------- render do mapa ---------- */
function buildMapLayers(scene, m) {
  const map = scene.make.tilemap({ tileWidth: 16, tileHeight: 16, width: m.w, height: m.h });
  const ts = map.addTilesetImage('atlas', 'atlas', 16, 16, 0, 0);
  const g = map.createBlankLayer('ground', ts, 0, 0), p = map.createBlankLayer('props', ts, 0, 0), o = map.createBlankLayer('over', ts, 0, 0);
  g.setDepth(0); p.setDepth(1); o.setDepth(3e5); // copas e topos ficam por cima dos personagens
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    const i = y * m.w + x;
    if (m.ground[i] !== null) { const t = g.putTileAt(fr(m.ground[i]), x, y); if (m.gtint[i]) t.tint = m.gtint[i]; }
    if (m.props[i]) { const q = p.putTileAt(fr(m.props[i]), x, y); if (m.ptint[i]) q.tint = m.ptint[i]; }
    if (m.over[i]) o.putTileAt(fr(m.over[i]), x, y);
  }
  scene.groundLayer = g; scene.propLayer = p; scene.overLayer = o; scene.ogA = new Map();
  for (const n of m.nodes) if (n.depleted) setNodeTile(n);
  return map;
}
/* grupos da camada de cima: cada árvore ou objeto alto é um grupo; telhados e topos soltos viram um grupo por bloco ligado */
function overGroups(m) {
  if (m.og) return m.og;
  const n = m.w * m.h, g = m.overG || new Int32Array(n); let k = m.ogN || 0;
  for (let i = 0; i < n; i++) if (m.over[i] && !g[i]) {
    k++; g[i] = k; const st = [i];
    while (st.length) { const j = st.pop(), x = j % m.w, y = (j / m.w) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + dx, Y = y + dy; if (!inb(m, X, Y)) continue; const q = Y * m.w + X; if (m.over[q] && !g[q]) { g[q] = k; st.push(q); } } }
  }
  const cells = {}; for (let i = 0; i < n; i++) if (g[i]) (cells[g[i]] = cells[g[i]] || []).push(i);
  return (m.og = { g, cells });
}
/* copa semitransparente quando o herói passa por trás: a árvore inteira fica a 50%, com transição de 0,15 s (ajuste 10/12/2026, item 2) */
function fadeCanopy(scene, dt = 1 / 60) {
  const o = scene.overLayer; if (!o || !P || !G.map) return;
  const m = G.map, O = overGroups(m), want = new Map();
  const look = (px, py, rx, a) => { const tx = Math.floor(px / 16), ty = Math.floor((py - 8) / 16); for (let y = ty - 1; y <= ty + 1; y++) for (let x = tx - rx; x <= tx + rx; x++) { if (!inb(m, x, y)) continue; const gid = O.g[y * m.w + x]; if (gid && o.getTileAt(x, y)) want.set(gid, Math.min(want.get(gid) || 1, a)); } };
  look(P.x, P.y, 1, .5);
  for (const mb of G.mobs) if (!mb.dead && mb.state !== 'idle' && mb.state !== 'hidden' && mb.dp < 220) look(mb.x, mb.y, 0, .5); // monstro em combate nunca some sob a copa
  const A = scene.ogA = scene.ogA || new Map(), step = dt / .15 * .5;
  for (const gid of want.keys()) if (!A.has(gid)) A.set(gid, 1);
  for (const [gid, a0] of A) {
    const tgt = want.get(gid) || 1, a = a0 < tgt ? Math.min(tgt, a0 + step) : Math.max(tgt, a0 - step);
    for (const i of O.cells[gid] || []) { const t = o.getTileAt(i % m.w, (i / m.w) | 0); if (t) t.alpha = a; }
    if (a >= 1) A.delete(gid); else A.set(gid, a);
  }
}
function setNodeTile(n) {
  const sc = G.scene; if (!sc || !sc.propLayer) return;
  const N = NODES[n.type], A = ART.node[n.type] || {}, m = G.map, put = (f, x, y) => sc.propLayer.putTileAt(fr(f), x, y);
  if (A.tree || n.tree) {
    const T = ART.tree[n.tree || A.tree];
    if (n.depleted) { put('NN:194', n.x, n.y); put('NN:195', n.x + 1, n.y); sc.overLayer.removeTileAt(n.x, n.y - 1); sc.overLayer.removeTileAt(n.x + 1, n.y - 1); }
    else { put(tk(T[2]), n.x, n.y); put(tk(T[3]), n.x + 1, n.y); sc.overLayer.putTileAt(fr(tk(T[0])), n.x, n.y - 1); sc.overLayer.putTileAt(fr(tk(T[1])), n.x + 1, n.y - 1); }
    return; // tocos continuam sólidos
  }
  if (n.depleted) {
    const stub = N.water ? null : A.dep || (N.prof === 'mineracao' ? 'NN:448' : 'NN:245');
    if (stub) put(stub, n.x, n.y).tint = A.tint || 0xffffff; else sc.propLayer.removeTileAt(n.x, n.y);
    m.solid[n.y * m.w + n.x] = 0;
  } else {
    const t = put(A.t || N.spr, n.x, n.y); t.tint = A.t ? A.tint || 0xffffff : N.tint || 0xffffff;
    if (N.solid) m.solid[n.y * m.w + n.x] = 1;
  }
}

/* ---------- dia/noite, luz, clima ---------- */
const DAY = 720;
function dayPhase() { // 0 = dia pleno, 1 = noite
  const t = (G.clock || 0) % DAY;
  if (t < 450) return 0; if (t < 520) return (t - 450) / 70; if (t < 660) return 1; return 1 - (t - 660) / 60;
}
function isNight() { return dayPhase() > .6; }
function setupLight(scene) {
  if (!scene.textures.exists('light')) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.55, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gr; x.fillRect(0, 0, 64, 64); scene.textures.addCanvas('light', c);
  }
  scene.lightImg = scene.make.image({ x: 0, y: 0, key: 'light', add: false });
  scene.darkRT = null;
}
function updateLight(scene) {
  const cam = scene.cameras.main, m = G.map, base = REGIONS[m.id].dark || 0;
  const storm = G.weather.sand && m.biome === 'deserto' ? .16 : 0;
  const night = dayPhase(), a = m.id === 'mina' || m.dg ? base : clamp(base + night * .62 + storm, 0, .82); // mina e masmorras: escuridão fixa, sem dia e noite
  if (a < .02) { if (scene.darkRT) scene.darkRT.setVisible(false); return; }
  const vw = Math.ceil(cam.width / cam.zoom) + 4, vh = Math.ceil(cam.height / cam.zoom) + 4;
  if (!scene.darkRT || scene.darkRT.width !== vw || scene.darkRT.height !== vh) {
    if (scene.darkRT) scene.darkRT.destroy();
    scene.darkRT = scene.add.renderTexture(0, 0, vw, vh).setOrigin(0).setDepth(5e5);
  }
  const rt = scene.darkRT, ox = Math.floor(cam.worldView.x) - 2, oy = Math.floor(cam.worldView.y) - 2;
  rt.setVisible(true).setPosition(ox, oy);
  rt.clear(); rt.fill(m.id === 'mina' || (m.dg && m.biome !== 'vulcao') ? 0x05060c : m.biome === 'vulcao' ? 0x1c0806 : storm && night < .5 ? 0x4a3010 : 0x0b1030, a);
  const L = scene.lightImg, t = scene.time.now / 1000;
  const put = (x, y, r) => { if (x + r < ox || y + r < oy || x - r > ox + vw || y - r > oy + vh) return; L.setScale(r / 32); rt.erase(L, x - ox, y - oy); };
  for (const l of m.lights) { if (l.node && l.node.depleted) continue; const r = l.r * (l.flick ? 1 + Math.sin(t * 9 + l.x) * .05 : 1); put(l.x * 16 + 8, l.y * 16 + 8, r); }
  if (P && P.sprite && G.mode === 'play') put(P.x, P.y - 6, m.id === 'mina' || m.dg ? 78 : 62); // luz do herói (antes nunca aparecia: lia G.P)
  for (const f of G.fires || []) put(f.x, f.y, 60 + Math.sin(t * 10) * 3);
  for (const pr of G.projs || []) if (pr.glow) put(pr.x, pr.y, 26);
  for (const mb of G.mobs || []) if (mb.def.ai === 'wisp' && !mb.dead) put(mb.x, mb.y - 6, 30);
}
/* partículas simples (retângulos) */
G.parts = [];
function burst(x, y, color, n = 6, spd = 50, up = 40, life = .6, size = 2) {
  const sc = G.scene; if (!sc || G.parts.length > 260) return;
  for (let i = 0; i < n; i++) {
    const r = sc.add.rectangle(x, y, size, size, color).setDepth(4e5);
    G.parts.push({ o: r, vx: rand(-1, 1) * spd, vy: -rand(.2, 1) * up, g: 160, t: 0, life: rand(life * .6, life) });
  }
}
function updateParts(dt) {
  for (let i = G.parts.length - 1; i >= 0; i--) {
    const p = G.parts[i]; p.t += dt; p.vy += p.g * dt; p.o.x += p.vx * dt; p.o.y += p.vy * dt; p.o.alpha = 1 - p.t / p.life;
    if (p.t >= p.life) { p.o.destroy(); G.parts.splice(i, 1); }
  }
}
G.weather = { rain: 0, t: 0 };
function updateWeather(scene, dt) {
  const w = G.weather, m = G.map, cam = scene.cameras.main;
  w.t -= dt;
  if (w.t <= 0) {
    w.t = rand(90, 200); w.rain = ['campina', 'bosque', 'pantano'].includes(m.biome) && chance(m.biome === 'pantano' ? .5 : .25) ? 1 : 0;
    const was = w.sand; w.sand = m.biome === 'deserto' && chance(.35) ? 1 : 0; if (w.sand && !was && G.toast) G.toast('Tempestade de areia! A vista fica mais curta.');
  }
  const v = cam.worldView;
  /* gotas por segundo (antes 3 por quadro: no iPhone de 120 Hz o dobro); só chove onde a chuva pode começar (antes continuava na vila e nas ruínas) */
  if (w.rain && ['campina', 'bosque', 'pantano'].includes(m.biome)) {
    w.acc = (w.acc || 0) + dt * 180; const nd = Math.min(6, Math.floor(w.acc)); w.acc -= nd;
    for (let k = 0; k < nd; k++) {
      const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y - 4, 1, 5, 0xbfd8ff).setDepth(4e5).setAlpha(.55);
      G.parts.push({ o: r, vx: -20, vy: 260, g: 0, t: 0, life: v.height / 260 });
    }
  }
  if (m.biome === 'bosque' && isNight() && Math.random() < dt * 4) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y + Math.random() * v.height, 1, 1, 0xfff27a).setDepth(6e5);
    G.parts.push({ o: r, vx: rand(-6, 6), vy: rand(-6, 6), g: 0, t: 0, life: 2.5 });
  }
  if (m.biome === 'mina' && Math.random() < dt * 3) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y + Math.random() * v.height, 1, 1, 0xa09880).setDepth(4e5).setAlpha(.6);
    G.parts.push({ o: r, vx: rand(-3, 3), vy: 4, g: 0, t: 0, life: 3 });
  }
  if (w.sand && m.biome === 'deserto' && G.parts.length < 220) { // tempestade de areia: grãos na horizontal, no máximo 4 por quadro
    w.sacc = (w.sacc || 0) + dt * 55; const nd = Math.min(4, Math.floor(w.sacc)); w.sacc -= nd;
    for (let k = 0; k < nd; k++) { const r = scene.add.rectangle(v.x - 2, v.y + Math.random() * v.height, rand(2, 4), 1, Math.random() < .5 ? 0xe8c890 : 0xd09860).setDepth(4e5).setAlpha(.6); G.parts.push({ o: r, vx: rand(170, 230), vy: rand(-8, 18), g: 0, t: 0, life: v.width / 170 }); }
  }
  if (m.biome === 'vulcao' && Math.random() < dt * 5) { // brasas subindo e cinza caindo
    const ember = Math.random() < .55, r = scene.add.rectangle(v.x + Math.random() * v.width, ember ? v.bottom : v.y, 1, 1, ember ? 0xff8a3a : 0x9a9088).setDepth(4e5).setAlpha(ember ? .9 : .6);
    G.parts.push({ o: r, vx: rand(-8, 8), vy: ember ? -rand(18, 30) : rand(8, 14), g: 0, t: 0, life: v.height / (ember ? 24 : 11) });
  }
  if ((m.biome === 'bosque' || m.biome === 'campina') && Math.random() < dt * .8) {
    const r = scene.add.rectangle(v.x + Math.random() * v.width, v.y, 2, 1, m.biome === 'bosque' ? 0x65a556 : 0xe38628).setDepth(4e5);
    G.parts.push({ o: r, vx: rand(-15, 15), vy: 22, g: 0, t: 0, life: v.height / 22 });
  }
}

/* ---- 03_combat.js ---- */
/* ===== Combate: jogador, habilidades, monstros, chefes ===== */
G.mobs = []; G.projs = []; G.tele = []; G.areas = []; G.floats = []; G.corpses = []; G.fires = []; G.traps = []; G.carcass = [];
const PR = 5; // raio do pé do jogador
const sfx = (k, v) => G.sound && G.sound(k, v);

function floatText(x, y, txt, col, size = 1) { G.floats.push({ x, y, txt: String(txt), col, s: size, t: 0, life: .9, dx: rand(-10, 10) }); }

/* ---------- telegrafias (área vermelha antes do golpe) ---------- */
function tele(kind, o) {
  const g = G.scene.add.graphics().setDepth(3.1e5); // acima das copas (3e5): aviso nunca fica escondido
  const T = Object.assign({ kind, g, t: 0, color: 0xe84537 }, o); G.tele.push(T); return T;
}
function drawTele(T) {
  const g = T.g, f = clamp(T.t / T.life, 0, 1); g.clear();
  const pulse = .2 + .1 * Math.sin(T.t * 20);
  g.fillStyle(T.color, pulse); g.lineStyle(1, T.color, .9);
  if (T.kind === 'circle') { g.fillCircle(T.x, T.y, T.r); g.strokeCircle(T.x, T.y, T.r); g.fillStyle(T.color, .35); g.fillCircle(T.x, T.y, T.r * f); }
  else if (T.kind === 'line') {
    const c = Math.cos(T.a), s = Math.sin(T.a), w = T.w / 2, L = T.len * f;
    const pts = (len) => [{ x: T.x - s * w, y: T.y + c * w }, { x: T.x + c * len - s * w, y: T.y + s * len + c * w }, { x: T.x + c * len + s * w, y: T.y + s * len - c * w }, { x: T.x + s * w, y: T.y - c * w }];
    g.fillPoints(pts(T.len), true); g.strokePoints(pts(T.len), true); g.fillStyle(T.color, .35); g.fillPoints(pts(L), true);
  } else if (T.kind === 'cone') {
    g.slice(T.x, T.y, T.r, T.a - T.arc, T.a + T.arc, false); g.fillPath(); g.beginPath(); g.slice(T.x, T.y, T.r * f, T.a - T.arc, T.a + T.arc, false); g.fillStyle(T.color, .35); g.fillPath();
  } else if (T.kind === 'ring') { const r = T.r0 + (T.r1 - T.r0) * f; g.lineStyle(T.w || 6, T.color, .55); g.strokeCircle(T.x, T.y, r); T.cur = r; }
}
function updateTele(dt) {
  for (let i = G.tele.length - 1; i >= 0; i--) {
    const T = G.tele[i]; T.t += dt; if (T.follow) { T.x = T.follow.x; T.y = T.follow.y; } drawTele(T);
    if (T.tick) T.tick(T, dt);
    if (T.cancel || T.t >= T.life || (T.owner && T.owner.dead)) { T.g.destroy(); G.tele.splice(i, 1); if (!T.cancel && T.t >= T.life && T.done && !(T.owner && T.owner.dead)) T.done(T); }
  }
}
/* ---------- áreas persistentes (nuvens, poças, campos de fogo) ---------- */
function area(o) {
  const g = G.scene.add.graphics().setDepth(3.05e5);
  const A = Object.assign({ g, t: 0, tick: .5, tt: 0 }, o); G.areas.push(A); return A;
}
function updateAreas(dt) {
  for (let i = G.areas.length - 1; i >= 0; i--) {
    const A = G.areas[i]; A.t += dt; A.tt -= dt; if (A.grow) A.r = Math.min(A.rMax || A.r, A.r + A.grow * dt);
    A.g.clear(); A.g.fillStyle(A.color, .28 * (1 - A.t / A.life) + .1); A.g.fillCircle(A.x, A.y, A.r);
    A.g.fillStyle(A.color, .18); A.g.fillCircle(A.x + Math.sin(A.t * 3) * 2, A.y, A.r * .6);
    if (A.snow) { /* Nevasca: flocos caindo e rajadas (quantidade limitada por causa do iPhone) */
      A.sacc = (A.sacc || 0) + dt * (14 + 6 * A.snow);
      while (A.sacc >= 1) { A.sacc--; const a = Math.random() * 6.283, d = Math.sqrt(Math.random()) * A.r; burst(A.x + Math.cos(a) * d, A.y + Math.sin(a) * d * .8 - 26, A.snow >= 4 ? 0xfff3c0 : 0xffffff, 1, 18, 0, .45, A.snow >= 3 ? 2 : 1); }
      A.g.lineStyle(1, 0xffffff, .35); A.g.strokeCircle(A.x, A.y, A.r); if (A.snow >= 3) { A.g.lineStyle(1, 0xd8f4ff, .5); A.g.strokeCircle(A.x, A.y, A.r * (.7 + .1 * Math.sin(A.t * 5))); }
    }
    if (A.tt <= 0) {
      A.tt = A.tick;
      if (A.owner === 'm' && !P.dead && Math.hypot(P.x - A.x, P.y - A.y) < A.r + PR) {
        if (A.dmg) hurtPlayer(null, A.dmg, A.dtype || 'mag', { el: A.el, noFlinch: 1 });
        if (A.slow) applyP('slow', A.slow); if (A.poison) applyP('poison', 3, A.poison); if (A.root) applyP('root', A.root); if (A.burn) applyP('burn', 3, A.burn);
      }
      if (A.owner === 'p') for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - A.x, m.y - A.y) < A.r + m.r) {
        hitMob(m, A.mult, A.dtype, A.el, { noCrit: 1, col: A.colTxt, skill: A.skill, slow: A.mslow, noKnock: 1 }); /* área não empurra o monstro para fora dela */
        if (A.skill === 'gelo' && !m.dead && m10('gelo') && Math.random() < .08) soak(m, 1.5); /* Efeito de Mestre da Nevasca */
      }
    }
    if (A.pull) for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.static && Math.hypot(m.x - A.x, m.y - A.y) < A.r + m.r + 16) { const a = Math.atan2(A.y - m.y, A.x - m.x); moveEnt(m, Math.cos(a) * 14 * dt, Math.sin(a) * 14 * dt, Math.min(m.r, 6), m.def.fly); } /* Inferno M10 */
    if (A.t >= A.life) { A.g.destroy(); G.areas.splice(i, 1); }
  }
}

/* ---------- jogador ---------- */
function makePlayerSprite(scene) {
  P.shadow = scene.add.ellipse(P.x, P.y, 11, 4, 0x000000, .3).setDepth(2);
  P.sprite = actor(scene, heroTexture(scene), P.x, P.y).setDepth(P.y); // roupa equipada muda as cores do herói
  P.wpn = scene.add.image(P.x, P.y, { esp: 'w_sword', mag: 'w_wand', arq: 'w_bow' }[P.cls]).setOrigin(.5, .15).setVisible(false);
  P.d4 = 0;
}
function weaponIcon() { const it = P.gear && P.gear.find(g => g.uid === P.eq.arma); return it ? GEAR[it.key].icon : CLASSES[P.cls].basic.icon; }
function applyP(kind, t, v) {
  if (P.dead) return;
  const fx = P.st.fx || {};
  if (kind === 'poison') { if (fx.immPoison) return; const s = P.status.poison || { stacks: 0, t: 0, dps: 0 }; s.stacks = Math.min(5, s.stacks + 1); s.t = 4; s.dps = Math.max(s.dps, v || 2); P.status.poison = s; return; }
  if ((kind === 'slow' || kind === 'freeze') && fx.immSlow) return;
  if (kind === 'burn') { P.status.burn = { t, dps: v || 2 }; return; }
  if ((kind === 'stun' || kind === 'root' || kind === 'silence') && rankOf('inabalavel')) { floatText(P.x, P.y - 26, 'Inabalável', '#feae34', .8); return; }
  P.status[kind] = Math.max(P.status[kind] || 0, t);
}
function hurtPlayer(m, mult, type, o = {}) {
  if (P.dead || P.inv > 0 || G.mode !== 'play') return 0;
  if (P.st.uq.u_coracao && G.time - (P.heartT ?? -99) > 8) { P.heartT = G.time; floatText(P.x, P.y - 22, 'Absorvido', '#9fe2ff'); fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 }); return 0; } // Coração do Golem
  const D = DIFFS[(m && m.diff) || P.diff];
  if (!o.noDodge && Math.random() < P.st.dodge) { floatText(P.x, P.y - 22, 'Esquiva', '#cfe8ff'); return 0; }
  if (m && m.blindT > 0 && Math.random() < .5) { floatText(P.x, P.y - 22, 'Errou', '#e8c890'); return 0; } // cegado pela Cimitarra do Ciclope
  const atk = m ? m.atk * (m.buff > 0 ? 1.3 : 1) * (m.def.night && isNight() ? 1.3 : 1) * (m.weakT > 0 ? .8 : 1) * (rankOf('presenca') && Math.hypot(m.x - P.x, m.y - P.y) < 64 ? 1 - .03 * rankOf('presenca') : 1) : 1;
  let d = (m ? atk * mult : mult) * D.dmg * rand(.9, 1.1);
  d *= type === 'mag' ? 100 / (100 + P.st.res) : 100 / (100 + P.st.def * (P.sbuff.grito > 0 ? 1.3 : 1)); // Grito: +30% de DEF (o texto prometia e não existia)
  if (o.pct) d = P.st.hp * o.pct; else if (o.raw) d = o.raw; // gêiser: % fixa da vida; espinhos: valor devolvido
  if (P.cls === 'esp') { // Guerreiro: linha de frente recebe 15% menos dano; Firmeza: −6% por inimigo colado além do primeiro (até −18%)
    let n = 0; for (const o2 of G.mobs) if (!o2.dead && o2.state !== 'hidden' && Math.hypot(o2.x - P.x, o2.y - P.y) < 40 + o2.r) n++;
    d *= .85 * (1 - .06 * Math.min(3, Math.max(0, n - 1)));
  }
  d = sxHurt(m, d, type); // Guardião, Contragolpe, Sentinela, Talismã do Samurai
  if (P.sbuff.egide > 0) { P.egideAbs = (P.egideAbs || 0) + d * .6; d *= .4; if (m && !m.dead) hitMob(m, 0, 'fis', null, { flat: d * P.sbuff.egideRef, noCrit: 1 }); }
  if (P.st.shield > 0) { const ab = Math.min(P.mp, d * P.st.shield); P.mp -= ab; d -= ab; }
  if (P.cls === 'mag') { // Barreira Arcana: absorve até 25% da vida; volta cheia após 5 s sem levar golpe (ajuste 10/12/2026)
    P.barT = 0; const ab = Math.min(P.barr || 0, d); if (ab > 0) { P.barr -= ab; d -= ab; floatText(P.x + 10, P.y - 30, '(' + Math.round(ab) + ')', '#9fe2ff', .9); }
    if (d < .5) { P.combatT = 0; if (!P.barr) fxPlay('shieldfx', P.x, P.y - 8, { follow: P, dy: -8 }); return 0; }
  }
  d = Math.max(1, Math.round(d));
  P.hp -= d; P.combatT = 0; G.cancelChannel && G.cancelChannel(); if (P.cls === 'esp' && m && !o.noFlinch) gainRes(2); /* Guerreiro: +2 de Vigor por golpe recebido (ajuste 11/12/2026, item 3) */
  if (P.st.uq.u_cinzas && P.hp > 0 && P.hp < P.st.hp * .3 && G.time - (P.cinzasT ?? -99) > 60) { // Coração do Vulcão
    P.cinzasT = G.time; fxPlay('explo', P.x, P.y - 8, { scale: 2.2 }); ringFx(P.x, P.y, 60, 0xff7a3a, .5); floatText(P.x, P.y - 32, 'Cinzas!', '#ff9a4a'); sfx('boom');
    for (const o2 of G.mobs) if (!o2.dead && Math.hypot(o2.x - P.x, o2.y - P.y) < 60 + o2.r) hitMob(o2, 0, 'mag', 'fogo', { flat: Math.max(P.st.atk, P.st.atkm) * 2.5, col: 0xff8a3a });
  }
  if (P.casting && !o.noFlinch) { const c = P.casting; if (d > P.st.hp * .12 && Math.random() < (P.sbuff.egide > 0 ? .15 : .5)) cancelCast('Interrompido'); else if (c.push < c.T * .5) { const pb = Math.min(.2, c.T * .5 - (c.push || 0)); c.T += pb; c.push = (c.push || 0) + pb; } } // golpe comum atrasa; golpe pesado pode interromper
  floatText(P.x, P.y - 22, '-' + d, '#ff6a5a', 1.1);
  if (m && m.affix && m.affix.vampirico) m.hp = Math.min(m.maxhp, m.hp + d * .3);
  if (m && m.affix && m.affix.gelido) applyP('slow', 1.5);
  if (m && (m.def.poison || (m.affix && m.affix.venenoso))) applyP('poison', 4, m.atk * .12);
  if (m && m.def.burnHit) applyP('burn', 3, m.atk * .15);
  if (!o.noFlinch) { P.sprite.setTintFill(0xff4444); P.flashT = .1; G.shake = Math.max(G.shake, .12); bus.emit('hurt'); }
  sfx('hurt');
  if (P.hp <= 0) killPlayer();
  return d;
}
function killPlayer() {
  if (P.st.uq.u_fenix && G.time - (P.fenixT ?? -999) > 300) { P.fenixT = G.time; P.hp = Math.round(P.st.hp * .3); P.inv = 1.5; G.banner('Filactério Partido', 'Você voltou com 30% da vida'); fxPlay('spirit', P.x, P.y - 10, { scale: 1.5 }); sfx('mastery'); return; }
  P.hp = 0; P.dead = true; P.deadT = 3.2;
  const lost = Math.floor(P.gold * .1); P.gold -= lost; P.lostGold = lost;
  const xl = DIFFS[P.diff].xpLoss; if (xl) { const n = Math.min(P.xp, Math.round(xpNeed(P.lvl) * xl)); P.xp -= n; P.lostXp = n; } else P.lostXp = 0; // Difícil e Pesadelo: cair custa XP
  P.sprite.setAngle(90); sfx('die'); bus.emit('death', lost);
  for (const m of G.mobs) if (!m.dead && m.state !== 'idle') m.state = 'return';
}
function playerAtk(type) {
  let a = type === 'mag' ? P.st.atkm : P.st.atk;
  if (P.sbuff.grito > 0 && type !== 'mag') a *= 1 + P.sbuff.gritoAtk;
  if (type !== 'mag' && inFlag()) a *= 1 + P.flag.buff;
  if (P.sbuff.furia > 0) a *= 1 + P.sbuff.furiaAtk;
  return a;
}
/* dano do jogador num monstro */
function hitMob(m, mult, type, el, o = {}) {
  if (!m || m.dead || m.untargetable) return 0;
  if (m.invuln) { floatText(m.x, m.y - m.h, 'Imune', '#c0cbdc', .8); return 0; }
  let base = o.flat || (type === 'mista' ? playerAtk('fis') * mult + playerAtk('mag') * mult * .5 : playerAtk(type) * mult);
  let crit = !o.noCrit && (o.forceCrit || Math.random() < P.st.crit);
  let d = base * rand(.92, 1.08);
  if (crit) d *= P.st.critDmg + (o.critBonus || 0);
  if (type !== 'mista') d *= type === 'mag' ? 100 / (100 + m.res) : 100 / (100 + m.defv * (1 - (o.pen || 0))); /* pen: Tiro Certeiro ignora metade da DEF */
  else d *= 100 / (100 + (m.defv + m.res) / 2);
  if (el) { // vantagem elemental; Encharcado (Nevasca/Prisão na maestria 10) conta como Água só para o Raio
    const tp = m.soaked > 0 && el === 'raio' ? 'agua' : m.def.tp, f = (ELX[el] || {})[tp] || 1; d *= f;
    if (f !== 1 && !(G.time < (m.elT || 0))) { m.elT = G.time + .5; floatText(m.x, m.y - m.h - 10, f > 1 ? 'Eficaz!' : 'Resiste', f > 1 ? '#ffe45c' : '#9a9aa6', .75); }
    if (el === 'gelo') d *= 1 + .04 * rankOf('coracao'); }
  if (rankOf('predador') && (m.elite || m.def.boss || m.def.mini)) d *= 1 + .05 * rankOf('predador'); /* Predador (ramo Caçador) */
  if (P.cls === 'arq' && m.dp > 96) d *= 1.1 + .03 * Math.max(0, rankOf('olho') - 1); /* passiva Olho de Caçador: +10% a mais de 6 m (+3% por nível) */
  if (o.skill && o.skill !== 'basic') d *= 1 + P.st.skill;
  // mecânicas defensivas
  let note = '';
  if (m.def.physRes && type === 'fis') d *= m.def.physRes;
  if (m.intangible && type === 'fis') { floatText(m.x, m.y - m.h, 'Intangível', '#9fe2ff', .8); return 0; }
  if (m.guard && type !== 'mag' && !o.heavy && m.guardBroken <= 0) {
    const fa = Math.atan2(P.y - m.y, P.x - m.x), diff = Math.abs(Math.atan2(Math.sin(fa - m.face), Math.cos(fa - m.face)));
    if (diff < 1.05) { d *= .15; note = 'Bloqueado'; }
  }
  if (m.guard && o.heavy) { m.guardBroken = 2; note = 'Guarda quebrada'; }
  if (m.postureMax) {
    if (m.posture > 0) { d *= type === 'mag' ? .7 : .35; m.posture -= (o.heavy ? 14 * o.heavy : 5) + (type === 'mag' ? 4 : 0); if (m.posture <= 0) { m.posture = 0; m.broken = m.def.boss ? 4 : 3; m.stun = m.broken; note = 'Postura quebrada!'; sfx('break'); G.shake = .3; } }
    else if (m.broken > 0) d *= m.def.boss ? 2 : 1.6;
  }
  if (m.def.boss) { if (type === 'mag') d *= .85; else if (P.cls === 'esp') d *= 1.25; } // chefes: mago menos dominante, guerreiro mais
  if (m.def.boss || m.def.mini) d *= 1 + (P.st.bossP || 0);
  if (P.st.uq.u_maldicao && (m.slow > 0 || m.root > 0 || m.freeze > 0)) d *= 1.25;
  if (P.st.uq.u_sol && m.hp > m.maxhp * .8) d *= 1.2; // Olho das Dunas
  if (P.st.uq.u_magma && m.dots.some(q => q.fire)) d *= 1.1; // armas do Senhor das Chamas: +10% em quem queima
  d = sxHit(m, d, type, crit, o); // conjuntos novos e únicos das masmorras
  if (m.def.hits) d = 1; // Guaxinim Dourado (evento): cada acerto conta 1
  if (m.shieldHp > 0) { // escudo do Olho Flamejante ou do elite Protetor: absorve antes da vida
    const ab = Math.min(m.shieldHp, d); m.shieldHp -= ab; d -= ab;
    if (d < .5) { floatText(m.x, m.y - m.h, 'Escudo', '#ffe08a', .8); m.flash = .05; m.lastHit = 0; P.combatT = 0; if (m.state === 'idle' || m.state === 'return') aggroMob(m); sfx('hit'); return 1; }
  }
  d = Math.max(1, Math.round(d)); m.hp -= d; m.flash = .08; m.lastHit = 0; P.combatT = 0;
  if (m.minion && G.boss && G.boss !== m && !G.boss.dead && G.boss.home && Math.hypot(m.x - G.boss.home.x, m.y - G.boss.home.y) < 20 * 16) G.boss.lastHit = 0; /* acertar os ajudantes do chefe perto da arena conta como lutar com ele: atrás dos esqueletos do Lich o Guerreiro saía da arena e o Lich voltava com a vida cheia (auditoria 11/12/2026, M1) */
  if (m.encGo) m.encGo = null; // monstro de encontro atingido larga o cavalo de carga, o totem ou o menino e vem atrás de você
  if (m.channel) { m.chDmg = (m.chDmg || 0) + d; if (m.chDmg > m.maxhp / (m.hpx || 1) * .08) { /* chefe: sobre a vida sem o fator de 11/12, para a interrupção continuar possível */ m.channel = 0; m.state = 'chase'; m.cd = 1.5; floatText(m.x, m.y - m.h - 8, 'Interrompido!', '#ffe45c', .9); if (m.chTele) m.chTele.cancel = 1; } }
  floatText(m.x, m.y - m.h, d, crit ? '#ffd25a' : type === 'mag' ? '#b9b2ff' : type === 'mista' ? '#e7b6ff' : '#ffffff', crit ? 1.35 : 1);
  if (note) floatText(m.x, m.y - m.h - 9, note, '#c0cbdc', .8);
  if (P.st.ls > 0) P.hp = Math.min(P.st.hp, P.hp + d * P.st.ls);
  if (o.slow) { m.slow = Math.max(m.slow, o.slow); }
  const U = P.st.uq; // efeitos dos únicos
  if (U.u_gosma && Math.random() < .15) m.slow = Math.max(m.slow, 2);
  if (U.u_teia && Math.random() < .12) m.root = Math.max(m.root, m.def.boss ? .4 : 1.2);
  if (U.u_olho && crit) m.dots.push({ dps: playerAtk('fis') * .15, t: 3, col: '#9be15d' });
  if (U.u_areia && crit) { m.blindT = Math.max(m.blindT || 0, m.def.boss ? 1 : 3); floatText(m.x, m.y - m.h - 8, 'Cego', '#e8c890', .7); }
  if (U.u_magma && Math.random() < .2) m.dots.push({ dps: playerAtk(type === 'mag' ? 'mag' : 'fis') * .2, t: 3, col: '#ff9a4a', fire: 1 });
  sxAfterHit(m, d, type, crit);
  if (m.affix && m.affix.espinhoso && type === 'fis' && !o.flat && !o.arrow && Math.hypot(P.x - m.x, P.y - m.y) < 48 + m.r) { floatText(m.x, m.y - m.h - 8, 'Espinhos', '#c9a26a', .7); hurtPlayer(null, 0, 'fis', { raw: Math.max(1, Math.round(d * .15)), noDodge: 1, noFlinch: 1 }); }
  if (U.u_sismo && o.skill === 'basic' && (P.quakeN = (P.quakeN || 0) + 1) >= 6) { P.quakeN = 0; fxPlay('spike', P.x, P.y - 18, { scale: 1.2, fps: 22 }); for (const o2 of G.mobs) if (o2 !== m && !o2.dead && Math.hypot(o2.x - P.x, o2.y - P.y) < 44 + o2.r) hitMob(o2, .8, 'fis', null, { noKnock: 1 }); }
  if (o.stun) m.stun = Math.max(m.stun, m.def.boss ? o.stun * .35 : o.stun);
  if (o.root) m.root = Math.max(m.root, m.def.boss ? o.root * .3 : o.root);
  if (o.freeze) m.freeze = Math.max(m.freeze, m.def.boss ? o.freeze * .3 : o.freeze);
  if (o.dot) { const dd = Object.assign({}, o.dot); if (el === 'fogo' && rankOf('brasa')) { dd.dps *= 1 + .15 * rankOf('brasa'); dd.t += .5 * rankOf('brasa'); } m.dots.push(dd); } /* Brasa Viva */
  if (o.skill === 'basic' && P.cls === 'arq') gainRes(crit ? 3 : 1.5);
  if (o.arrow && P.st.poisonR && Math.random() < .2 + .06 * P.st.poisonR) m.dots.push({ dps: playerAtk('fis') * .12 * P.st.poisonR, t: 4, col: '#9be15d' });
  const fx = P.st.fx || {}; if (fx.burn && Math.random() < fx.burn) m.dots.push({ dps: playerAtk(type === 'mag' ? 'mag' : 'fis') * .2, t: 3, col: '#ff9a4a' });
  if (!o.noKnock && !m.def.boss && !m.def.static && !m.def.mini && m.postureMax === 0 && !DIFFS[m.diff || P.diff].noKnock) { const a = Math.atan2(m.y - P.y, m.x - P.x); m.kx = Math.cos(a) * (o.heavy ? 90 : 35); m.ky = Math.sin(a) * (o.heavy ? 90 : 35); }
  if (m.state === 'idle' || m.state === 'return' || m.state === 'hidden') aggroMob(m);
  burst(m.x, m.y - m.h * .5, o.col || (type === 'mag' ? 0xb9b2ff : 0xfff1c4), 3, 40, 30, .35);
  sfx(type === 'mag' ? 'hitm' : 'hit');
  if (o.heavy || crit) G.hitstop = Math.max(G.hitstop, crit ? .05 : .04);
  if (m.hp <= 0) { if (o.skill === 'certeiro' && m10('certeiro')) P.cds.certeiro = (P.cds.certeiro || 0) * .5; killMob(m); }
  return d;
}

/* ---------- habilidades ---------- */
/* alvo automático: perto, de preferência à frente e com linha de visão (não mira atrás de paredes) */
function nearestMob(range, from = P, skip) {
  let best = null, bs = 1e9; const aim = from === P ? aimDir() : null, v = from === P && G.scene ? G.scene.cameras.main.worldView : null;
  const fis = from === P && P.cls !== 'mag'; // Guerreiro e Arqueiro: golpe físico não fere monstro intangível (Espectro)
  for (const m of G.mobs) {
    if (m.dead || m.untargetable || m.hidden || (skip && skip.has(m))) continue;
    if (v && (m.x < v.x + 4 || m.x > v.right - 4 || m.y < v.y + 8 || m.y > v.bottom + 4)) continue; // só alvos visíveis na tela
    const d = Math.hypot(m.x - from.x, m.y - from.y) - m.r; if (d > range) continue;
    let sc = d;
    if (aim !== null) { const a = Math.atan2(m.y - from.y, m.x - from.x); sc += 34 * (1 - Math.cos(a - aim)); }
    if (!los(from.x, from.y - 6, m.x, m.y - 6)) sc += 400;
    if (m.def.ai === 'totem') sc -= 30;
    if (fis && m.intangible) sc += 1e5; // só mira nele se não houver outro alvo (decisão P4, 11/12/2026)
    if (sc < bs) { bs = sc; best = m; }
  }
  return best;
}
function aimDir() { const v = moveVec(); return v.m > .25 ? Math.atan2(v.y, v.x) : P.face; }
function faceTo(x, y) { P.face = Math.atan2(y - P.y, x - P.x); P.faceT = .5; }
const fwd = () => ({ x: Math.cos(P.face), y: Math.sin(P.face) });
/* projéteis: o.fx usa uma folha animada do Ninja Adventure; o.icon, um quadro do atlas */
const PFX = { p_fire: Math.PI / 2, p_energy: Math.PI / 2, p_bigenergy: Math.PI / 2, p_icespike: 0, p_arrow: 0, p_plant: 0, p_shuriken: 0 };
function shoot(o) {
  if (o.owner === 'm' && G.projs.length >= 40 && G.projs.reduce((n, q) => n + (q.owner === 'm' ? 1 : 0), 0) >= 40) return null; // no máximo 40 projéteis de monstro na tela
  const sc = G.scene; let spr;
  if (o.fx) { const k = 'fx_' + o.fx; spr = sc.add.sprite(o.x, o.y, k, 0).setScale(o.scale || 1).setDepth(4e5); if (NAJ.actors[k].n > 1) spr.play(k + '_loop'); o.rot = 1; o.rotOff = PFX[o.fx] || 0; }
  else spr = sc.add.sprite(o.x, o.y, 'atlas', fr(o.icon)).setScale(o.scale || .7).setDepth(4e5);
  const pr = Object.assign({ sprite: spr, dist: 0, hit: new Set(), r: 5 }, o); pr.vx = Math.cos(o.a); pr.vy = Math.sin(o.a);
  const mid = o.owner === 'p' && (o.skill || (o.opts && o.opts.skill)); // maestria: projétil maior (visual) e, nas habilidades, acerto e explosão maiores
  if (mid) { const t = mTier(mid); pr.mid = mid; spr.setScale(spr.scaleX * mVis(mid)); if (mid !== 'basic') { pr.r *= mArea(mid); if (pr.aoe) pr.aoe *= mArea(mid); } if (t >= 2 && !pr.trail) pr.trail = o.tint || (o.fx === 'p_fire' ? 0xffb050 : 0xe8f0ff); if (t >= 3) pr.glow = 1; }
  if (o.rot) spr.setRotation(o.a + (o.rotOff || 0)); if (o.tint) spr.setTint(o.tint);
  G.projs.push(pr); return pr;
}
function explode(pr) {
  for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - pr.x, m.y - pr.y) < pr.aoe + m.r) hitMob(m, pr.mult, pr.dtype, pr.el, Object.assign({ skill: pr.skill }, pr.opts));
  ringFx(pr.x, pr.y, pr.aoe, pr.aoeCol || 0xff8a3a); fxPlay('explo', pr.x, pr.y - 8, { scale: pr.aoe / 26 }); if (pr.mid) mFlair(pr.mid, pr.x, pr.y, pr.aoe, pr.aoeCol || 0xff8a3a); G.shake = Math.max(G.shake, .15); sfx('boom');
}
function ringFx(x, y, r, col, life = .35) {
  const g = G.scene.add.graphics().setDepth(4e5); let t = 0;
  G.fx.push({ g, upd: dt => { t += dt; const f = t / life; g.clear(); g.lineStyle(2, col, 1 - f); g.strokeCircle(x, y, r * (.3 + .7 * f)); return t < life; } });
}
G.fx = [];
function updateFxList(dt) { for (let i = G.fx.length - 1; i >= 0; i--) if (!G.fx[i].upd(dt)) { if (G.fx[i].g) G.fx[i].g.destroy(); G.fx.splice(i, 1); } }
function mastery(id) { return P.mast[id] || (P.mast[id] = { l: 1, x: 0 }); }
const mDmg = id => 1 + .05 * (mastery(id).l - 1), mCd = id => 1 - .025 * (mastery(id).l - 1);
/* maestria também muda área e visual (ajuste 6/12/2026, item 11): área +4% por nível; estágios 4 Aprimorada, 7 Avançada, 10 Mestra */
const mArea = id => 1 + .04 * (mastery(id).l - 1);
const mTier = id => { const l = mastery(id).l; return l >= 10 ? 3 : l >= 7 ? 2 : l >= 4 ? 1 : 0; };
const mVis = id => [1, 1.15, 1.3, 1.45][mTier(id)];
const M_TIER = ['', 'Aprimorado', 'Avançado', 'Mestre']; // "visual Aprimorado"
const M_AREA = new Set(['giro', 'sismo', 'fogo', 'gelo', 'raio', 'meteoro', 'chuva', 'inferno', 'multi', 'perfura', 'arcana', 'tempestade', 'bandeira']); // habilidades cuja área/acerto cresce com a maestria
function mFlair(id, x, y, r, col) { const t = mTier(id); if (t >= 1) burst(x, y, col, 3 + 3 * t, 40, 30, .5, 2); if (t >= 2) ringFx(x, y, r * 1.12, col, .45); if (t >= 3) { ringFx(x, y, r * 1.25, 0xffd75e, .6); burst(x, y - 4, 0xffd75e, 8, 55, 45, .7, 2); } }
function skillCost(id) { return Math.round(SK[id].cost * (1 - .02 * (mastery(id).l - 1))); }
const CAST = {
  basic() {
    const b = CLASSES[P.cls].basic, rg = b.range * P.st.range;
    const t = nearestMob(b.kind === 'melee' ? rg + 14 : rg);
    if (t) faceTo(t.x, t.y - 4);
    const mult = b.mult * mDmg('basic');
    if (b.kind === 'melee') {
      const f = fwd(); let n = 0;
      for (const m of G.mobs) {
        if (m.dead || m.hidden) continue; const dx = m.x - P.x, dy = (m.y - 4) - (P.y - 4), d = Math.hypot(dx, dy);
        if (d > rg + m.r) continue; if (d > 6 && (dx * f.x + dy * f.y) / d < .25) continue; if (hitMob(m, mult, 'fis', null, { skill: 'basic' })) n++;
      }
      if (n) { gainRes(4 + Math.min(2, n - 1)); /* Vigor: +4 por golpe (antes 2) e +1 por inimigo extra, até +2 (ajuste 11/12/2026, item 3) */ P.hp = Math.min(P.st.hp, P.hp + P.st.hp * (.006 + (P.st.uq.muralha ? .004 : 0))); } // sustento do corpo a corpo: 0,6% da vida por golpe que acerta
      P.atkAnim = .25; P.atkKind = 'swing'; sfx('swing'); slashFx(); return true;
    }
    const crit = P.cls === 'arq' && P.nextCrit > 0; const o = { arrow: P.cls === 'arq', forceCrit: crit, critBonus: crit ? P.critBonus : 0, skill: 'basic' }; if (crit) P.nextCrit = 0;
    const bolt = b.kind === 'bolt';
    shoot({ x: P.x + Math.cos(P.face) * 6, y: P.y - 8 + Math.sin(P.face) * 4, a: P.face, speed: b.speed, range: rg + 20, owner: 'p', fx: bolt ? 'p_energy' : 'p_arrow', scale: bolt ? .75 : 1, mult, dtype: b.dmg, el: b.el, target: t, homing: t ? 9 : 0, opts: o, glow: bolt, tint: bolt ? 0xd8c8ff : 0, onHit: bolt ? null : 'arrow' });
    P.atkAnim = .25; P.atkKind = 'cast'; sfx(bolt ? 'cast' : 'bow'); return true;
  },
  investida(r) { const t = nearestMob(120); if (t) faceTo(t.x, t.y); P.dash = { t: .37, a: P.face, speed: 300, hit: new Set(), mult: SK.investida.mult(r) * mDmg('investida'), heavy: 2 }; P.inv = .43; /* 7 m (111 px), como diz o texto; antes 0,26 s = 4,9 m (ajuste 11/12/2026, item 3) */ P.atkAnim = .3; P.atkKind = 'swing'; fxPlay('smoke', P.x, P.y - 6, { scale: .7 * mVis('investida') }); mFlair('investida', P.x, P.y, 20, 0xe8d6a8); sfx('dash'); return true; },
  giro(r) { const mult = SK.giro.mult(r) * mDmg('giro'), A = mArea('giro'); if (m10('giro')) pullTo(P.x, P.y, 70 * A, 22); for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 38 * A + m.r) hitMob(m, mult, 'fis', null, { skill: 'giro' }); P.spin = .4; fxPlay('circ', P.x, P.y - 7, { scale: 2.4 * A, fps: 16, tint: mTier('giro') >= 3 ? 0xffe9a0 : undefined }); mFlair('giro', P.x, P.y, 38 * A, 0xe8d6a8); sfx('swing'); return true; },
  grito(r) { P.sbuff.grito = 8; P.sbuff.gritoAtk = SK.grito.buff(r); P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .15); tauntAround(128); if (m10('grito')) for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 80 + m.r) { m.weakT = 6; floatText(m.x, m.y - m.h - 6, '−ATK', '#feae34', .7); } ringFx(P.x, P.y - 4, 60 * mVis('grito'), 0xfeae34, .6); mFlair('grito', P.x, P.y, 60, 0xfeae34); fxPlay('boost', P.x, P.y - 10, { follow: P, dy: -10, tint: 0xffc070 }); sfx('shout'); return true; },
  sismo(r) {
    const t = nearestMob(60); if (t) faceTo(t.x, t.y); const f = fwd(), cx = P.x + f.x * 32, cy = P.y + f.y * 32, mult = SK.sismo.mult(r) * mDmg('sismo'), A = mArea('sismo');
    for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 40 * A + m.r) hitMob(m, mult, 'fis', null, { stun: SK.sismo.stun(r), heavy: 3, skill: 'sismo', col: 0xc9a26a });
    fxPlay('spike', cx, cy - 18, { scale: 1.3 * A, fps: 22 }); ringFx(cx, cy, 44 * A, 0xc9a26a, .45); mFlair('sismo', cx, cy, 40 * A, 0xc9a26a); G.shake = .45 + .1 * mTier('sismo'); P.atkAnim = .35; P.atkKind = 'slam'; sfx('boom');
    if (m10('sismo')) tele('circle', { x: cx, y: cy, r: 40 * A, life: 1, color: 0xc9a26a, done: () => { for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 40 * A + m.r) hitMob(m, mult * .5, 'fis', null, { heavy: 1, skill: 'sismo', col: 0xc9a26a, noKnock: 1 }); fxPlay('spike', cx, cy - 18, { scale: 1.1 * A, fps: 22 }); G.shake = .3; sfx('boom'); } });
    return true;
  },
  fogo(r) { const t = nearestMob(170 * P.st.range); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x + Math.cos(P.face) * 6, y: P.y - 8, a: P.face, speed: 170, range: 180, owner: 'p', fx: 'p_fire', scale: 1, mult: SK.fogo.mult(r) * mDmg('fogo'), dtype: 'mag', el: 'fogo', target: t, homing: t ? 6 : 0, aoe: 30, glow: 1, skill: 'fogo', trail: 0xffb050, opts: { dot: { dps: playerAtk('mag') * .25, t: 3, col: '#ff9a4a', src: 'fogo' } } }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('fire'); return true; },
  gelo(r) { // Nevasca (ajuste 6/12/2026, item 10): área de 4 s no inimigo mais próximo; dano a cada 0,5 s e lentidão enquanto estiver dentro (+1,5 s)
    const t = nearestMob(150 * P.st.range), f = fwd(), cx = t ? t.x : P.x + f.x * 48, cy = t ? t.y : P.y + f.y * 48; faceTo(cx, cy);
    const R = 52 * mArea('gelo'), tier = mTier('gelo');
    area({ x: cx, y: cy, r: R, life: 4 + (rankOf('coracao') ? 1 : 0), color: tier >= 3 ? 0xd8f4ff : 0x9fe2ff, owner: 'p', mult: SK.gelo.mult(r) * mDmg('gelo'), dtype: 'mag', el: 'gelo', skill: 'gelo', colTxt: 0x9fe2ff, mslow: SK.gelo.slow(r), snow: 1 + tier, tt: .15 });
    fxPlay('ice', cx, cy - 8, { scale: 1.6 * mArea('gelo'), fps: 18, alpha: .8 }); mFlair('gelo', cx, cy, R, 0x9fe2ff); sfx('ice'); P.atkAnim = .3; P.atkKind = 'cast'; return true;
  },
  raio(r) {
    let cur = nearestMob(150 * P.st.range); if (!cur) { G.toast('Nenhum inimigo ao alcance'); return false; }
    faceTo(cur.x, cur.y); const hit = new Set(); let mult = SK.raio.mult(r) * mDmg('raio'), from = { x: P.x, y: P.y - 10 };
    const tier = mTier('raio');
    const M = m10('raio'); for (let j = 0; j <= SK.raio.jumps(r) + (M ? 2 : 0) && cur; j++) { hit.add(cur); boltFx(from.x, from.y, cur.x, cur.y - cur.h * .6); if (tier >= 2) boltFx(from.x, from.y + 2, cur.x, cur.y - cur.h * .6 + 2); fxPlay('thunder', cur.x, cur.y - cur.h * .6 - 6, { scale: 1.2 * mVis('raio') }); if (tier >= 3) burst(cur.x, cur.y - cur.h * .6, 0xffd75e, 4, 40, 30, .4, 2); hitMob(cur, mult, 'mag', 'raio', { skill: 'raio', col: 0xffe45c, stun: M && cur.soaked > 0 ? .4 : 0 }); from = { x: cur.x, y: cur.y - cur.h * .6 }; mult *= .9; cur = nearestMob(70 * mArea('raio'), cur, hit); }
    P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true;
  },
  meteoro(r) {
    const t = nearestMob(180); const cx = t ? t.x : P.x + Math.cos(P.face) * 80, cy = t ? t.y : P.y + Math.sin(P.face) * 80; faceTo(cx, cy);
    const mult = SK.meteoro.mult(r) * mDmg('meteoro'), A = mArea('meteoro');
    const T = tele('circle', { x: cx, y: cy, r: 46 * A, life: .9, color: 0xff8a3a });
    const rock = G.scene.add.sprite(cx + 60, cy - 160, 'fx_p_fire', 0).setScale(2.6 * mVis('meteoro')).setDepth(5e5 + 1).play('fx_p_fire_loop'); rock.setRotation(Math.atan2(160, -60) + Math.PI / 2);
    G.fx.push({ g: rock, upd: dt => { rock.x += (cx - rock.x) * dt * 6; rock.y += (cy - rock.y) * dt * 6; if (Math.random() < .6) burst(rock.x, rock.y, 0xffa040, 1, 10, 10, .3, 2); return T.t < .88; } });
    T.done = () => { for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 46 * A + m.r) hitMob(m, mult, 'mag', 'fogo', { heavy: 2, skill: 'meteoro', dot: { dps: playerAtk('mag') * .3, t: 3, col: '#ff9a4a' }, col: 0xff6a2a }); fxPlay('explo', cx, cy - 14, { scale: 2.4 * A }); mFlair('meteoro', cx, cy, 46 * A, 0xff8a3a); fxPlay('flam', cx - 18, cy - 6); fxPlay('flam', cx + 16, cy - 4); G.shake = .5; sfx('boom');  if (P.st.uq.brasa || m10('meteoro')) area({ x: cx, y: cy, r: 40, life: 3, color: 0xff6a2a, owner: 'p', mult: .25, dtype: 'mag', el: 'fogo', skill: 'meteoro', colTxt: 0xff8a3a, mult: (P.st.uq.brasa ? .25 : 0) + (m10('meteoro') ? .3 * mDmg('meteoro') : 0) }); };
    P.atkAnim = .4; P.atkKind = 'cast'; sfx('cast'); return true;
  },
  multi(r) { const t = nearestMob(180 * P.st.range); if (t) faceTo(t.x, t.y - 4); const n = SK.multi.n(r), sp = .9, mult = SK.multi.mult(r) * mDmg('multi'); for (let i = 0; i < n; i++) { const a = P.face - sp / 2 + sp * i / (n - 1); shoot({ x: P.x, y: P.y - 8, a, speed: 290, range: 170 * P.st.range, owner: 'p', fx: 'p_arrow', mult, dtype: 'fis', opts: { arrow: 1, skill: 'multi' }, onHit: 'arrow', pierce: m10('multi') ? 1 : 0, pierceN: m10('multi') ? 1 : undefined }); } P.atkAnim = .3; P.atkKind = 'cast'; sfx('bow'); return true; },
  rolar(r) { let d = moveVec(); let a = d.m > .1 ? Math.atan2(d.y, d.x) : P.face + Math.PI; if (m10('rolar')) smokeCloud(P.x, P.y); P.dash = { t: .28, a, speed: 260, roll: 1 }; P.inv = .38; P.nextCrit = 4; P.critBonus = SK.rolar.bonus(r); fxPlay('smoke', P.x, P.y - 6, { scale: .7 * mVis('rolar') }); mFlair('rolar', P.x, P.y, 18, 0x9be15d); sfx('dash'); return true; },
  perfura(r) { const t = nearestMob(260 * P.st.range); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 420, range: 300, owner: 'p', fx: 'p_arrow', scale: 1.5, mult: SK.perfura.mult(r) * mDmg('perfura'), dtype: 'fis', pierce: 1, r: 8, growHit: m10('perfura') ? .15 : 0, opts: { arrow: 1, heavy: 1, skill: 'perfura' }, tint: 0xfff09a, trail: 0xfff09a }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true; },
  chuva(r) {
    const t = nearestMob(190); const cx = t ? t.x : P.x + Math.cos(P.face) * 80, cy = t ? t.y : P.y + Math.sin(P.face) * 80; faceTo(cx, cy);
    const mult = SK.chuva.mult(r) * mDmg('chuva'), A = mArea('chuva'); let k = 0;
    tele('circle', { x: cx, y: cy, r: 44 * A, life: 3.1, color: mTier('chuva') >= 3 ? 0xffd75e : 0xfff0a0, tick: (T, dt) => { T.acc = (T.acc || 0) + dt; if (T.acc > .5) { T.acc = 0; k++; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 44 * A + m.r) hitMob(m, mult, 'fis', null, { arrow: 1, skill: 'chuva', noKnock: 1, stun: k === 6 && m10('chuva') ? .8 : 0 }); for (let i = 0; i < 5 + mTier('chuva'); i++) fallArrow(cx + rand(-38, 38) * A, cy + rand(-28, 28) * A); sfx('arrowRain'); } } }); mFlair('chuva', cx, cy, 44 * A, 0xfff0a0);
    P.atkAnim = .3; P.atkKind = 'cast'; return true;
  },
  egide(r) { P.sbuff.egide = 3 + .5 * r; P.egideOn = 1; P.egideAbs = 0; P.sbuff.egideRef = .15 + .05 * r; fxPlay('shieldfx', P.x, P.y - 8, { scale: 1.6, follow: P, dy: -8, fps: 12 }); sfx('shield'); mFlair('egide', P.x, P.y, 22, 0x9fd0ff); return true; },
  furia(r) { P.sbuff.furia = 8; P.furiaExt = 0; P.sbuff.furiaAtk = .3 + .05 * r; fxPlay('aura', P.x, P.y - 8, { scale: 1.5 * mVis('furia'), follow: P, dy: -8, tint: 0xff6a6a }); mFlair('furia', P.x, P.y, 24, 0xff6a6a); sfx('shout'); return true; },
  inferno(r) { const t = nearestMob(140); const cx = t ? t.x : P.x, cy = t ? t.y : P.y; mFlair('inferno', cx, cy, 48 * mArea('inferno'), 0xff6a2a); area({ x: cx, y: cy, r: 48 * mArea('inferno'), life: 5, color: 0xff6a2a, owner: 'p', mult: SK.inferno.mult(r) * mDmg('inferno'), dtype: 'mag', el: 'fogo', skill: 'inferno', colTxt: 0xff8a3a, flames: 1, pull: m10('inferno') }); G.fires.push({ x: cx, y: cy, t: 5, inferno: 1 }); sfx('fire'); P.atkAnim = .3; P.atkKind = 'cast'; return true; },
  prisao(r) { const t = nearestMob(150); if (!t) { G.toast('Nenhum inimigo ao alcance'); return false; } faceTo(t.x, t.y); hitMob(t, SK.prisao.mult(r) * mDmg('prisao'), 'mag', 'gelo', { freeze: 2.5 + .2 * r, skill: 'prisao', col: 0x9fe2ff }); fxPlay('ice', t.x, t.y - 10, { scale: 1.4 * mVis('prisao') }); mFlair('prisao', t.x, t.y, 16, 0x9fe2ff); sfx('ice'); P.atkAnim = .3; P.atkKind = 'cast';
    if (m10('prisao')) { const mult = SK.prisao.mult(r) * mDmg('prisao') * .8; later(Math.max(.5, t.def.boss ? .75 : t.freeze), () => { const x = t.x, y = t.y; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 32 + m.r) { hitMob(m, mult, 'mag', 'gelo', { skill: 'prisao', col: 0x9fe2ff, noKnock: 1 }); m.soaked = 4; } fxPlay('ice', x, y - 10, { scale: 1.8 }); ringFx(x, y, 32, 0x9fe2ff, .4); sfx('ice'); }); }
    return true; },
  armadilha(r) { if (m10('armadilha')) { const f = fwd(), sx = -f.y * 14, sy = f.x * 14; placeTrap(r, P.x + f.x * 14 + sx, P.y + f.y * 14 + sy); placeTrap(r, P.x + f.x * 14 - sx, P.y + f.y * 14 - sy); sfx('trap'); return true; } const f = fwd(); const tr = { x: P.x + f.x * 14, y: P.y + f.y * 14, mult: SK.armadilha.mult(r) * mDmg('armadilha'), t: 30, spr: G.scene.add.sprite(P.x + f.x * 14, P.y + f.y * 14, 'atlas', fr('ND:16')).setDepth(2).setScale(.8 * mVis('armadilha')) }; G.traps.push(tr); mFlair('armadilha', tr.x, tr.y, 14, 0xe8d6a8); sfx('trap'); return true; },
  arcana(r) { const t = nearestMob(240); if (t) faceTo(t.x, t.y - 4); shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 380, range: 260, owner: 'p', fx: 'p_arrow', scale: 1.5, mult: SK.arcana.mult(r) * mDmg('arcana'), dtype: 'mista', el: 'arcano', pierce: 1, r: 8, glow: 1, tint: 0xc8b8ff, trail: 0xc8b8ff, opts: { skill: 'arcana' }, onEnd: m10('arcana') ? pr => { const mult = pr.mult * .5; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - pr.x, m.y - pr.y) < 32 + m.r) hitMob(m, mult, 'mista', 'arcano', { skill: 'arcana', noKnock: 1, col: 0xc8b8ff }); ringFx(pr.x, pr.y, 32, 0xc8b8ff, .4); fxPlay('explo', pr.x, pr.y - 8, { scale: 1.2, tint: 0xc8b8ff }); } : null }); P.atkAnim = .3; P.atkKind = 'cast'; sfx('zap'); return true; },
  tempestade(r) { // Tempestade Arcana (ramo Arcanista, nível 15)
    const t = nearestMob(170 * P.st.range); if (!t) { G.toast('Nenhum inimigo ao alcance'); return false; } faceTo(t.x, t.y);
    const mult = SK.tempestade.mult(r) * mDmg('tempestade'), A = mArea('tempestade'), cx = t.x, cy = t.y, M = m10('tempestade'); let k = 0;
    tele('circle', { x: cx, y: cy, r: 48 * A, life: 3.05, color: 0xffe45c, tick: (T, dt) => { T.acc = (T.acc || 0) + dt; if (T.acc < .6 || k >= 5) return; T.acc = 0; k++;
      const alvo = G.mobs.filter(m => !m.dead && !m.untargetable && Math.hypot(m.x - cx, m.y - cy) < 48 * A + m.r); const c = alvo.length ? alvo[Math.floor(Math.random() * alvo.length)] : null;
      const x = c ? c.x : cx + rand(-30, 30) * A, y = c ? c.y : cy + rand(-24, 24) * A; boltFx(x, y - 90, x, y - 6); fxPlay('thunder', x, y - 12, { scale: 1.3 * mVis('tempestade') }); sfx('zap');
      for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 22 * A + m.r) { hitMob(m, mult, 'mag', 'raio', { skill: 'tempestade', col: 0xffe45c, noKnock: 1 }); if (M && Math.random() < .2) { const o = nearestMob(70, m, new Set([m])); if (o) { boltFx(m.x, m.y - m.h * .6, o.x, o.y - o.h * .6); hitMob(o, mult * .7, 'mag', 'raio', { skill: 'tempestade', col: 0xffe45c, noKnock: 1 }); } } } } });
    mFlair('tempestade', cx, cy, 48 * A, 0xffe45c); P.atkAnim = .35; P.atkKind = 'cast'; return true;
  },
  bandeira(r) { // Bandeira de Batalha (ramo Comandante, nível 15)
    const g = G.scene.add.graphics().setDepth(2.5); const R = 48 * mArea('bandeira'); P.flag = { x: P.x, y: P.y, t: 8, r: R, buff: SK.bandeira.buff(r), g };
    const F = P.flag; G.fx.push({ g, upd: () => { if (P.flag !== F) return false; const a = .25 + .1 * Math.sin(G.time * 4); g.clear(); g.fillStyle(0xfeae34, .08); g.fillCircle(F.x, F.y, F.r); g.lineStyle(1, 0xfeae34, a + .3); g.strokeCircle(F.x, F.y, F.r); g.lineStyle(2, 0x5a3a1a, 1); g.lineBetween(F.x, F.y, F.x, F.y - 22); g.fillStyle(0xd23a2a, 1); g.fillTriangle(F.x, F.y - 22, F.x + 12, F.y - 18, F.x, F.y - 14); return true; } });
    ringFx(P.x, P.y, R, 0xfeae34, .5); mFlair('bandeira', P.x, P.y, R, 0xfeae34); sfx('shout'); P.atkAnim = .3; P.atkKind = 'slam'; return true;
  },
  certeiro(r) { // Tiro Certeiro (ramo Atirador, nível 15)
    const t = nearestMob(280 * P.st.range); if (t) faceTo(t.x, t.y - 4);
    shoot({ x: P.x, y: P.y - 8, a: P.face, speed: 480, range: 320, owner: 'p', fx: 'p_arrow', scale: 1.8, mult: SK.certeiro.mult(r) * mDmg('certeiro'), dtype: 'fis', target: t, homing: t ? 10 : 0, r: 7, opts: { arrow: 1, heavy: 2, pen: .5, skill: 'certeiro' }, tint: 0xffd25a, trail: 0xffd25a, glow: 1 });
    G.shake = .2; P.atkAnim = .3; P.atkKind = 'cast'; sfx('bow'); return true;
  }
};
/* recurso por golpe: Vigor (guerreiro) e Foco (arqueiro) vêm de acertar, não do tempo */
function gainRes(n) { if (P.cls === 'mag') return; P.mp = Math.min(P.st.mp, P.mp + n); }
function fallArrow(x, y) {
  const s = G.scene.add.sprite(x + 10, y - 60, 'fx_p_arrow', 0).setDepth(4e5).setRotation(Math.atan2(60, -10)); let t = 0;
  G.fx.push({ g: s, upd: dt => { t += dt; s.x = lerp(x + 10, x, t / .2); s.y = lerp(y - 60, y, t / .2); if (t >= .2) burst(x, y, 0xe8d6a8, 2, 15, 10, .25, 1); return t < .2; } });
}
function slashFx() {
  const a = P.face, t = mTier('basic'), s = fxPlay('slash', P.x + Math.cos(a) * 12, P.y - 7 + Math.sin(a) * 9, { rot: a, scale: .9 * mVis('basic'), fps: 22, tint: t >= 3 ? 0xffe9a0 : t >= 2 ? 0xfff6d8 : undefined }); /* maestria: golpe maior e mais claro */
  if (s && Math.cos(a) < 0) s.setFlipY(true);
}
function boltFx(x0, y0, x1, y1) {
  const g = G.scene.add.graphics().setDepth(4e5); let t = 0; const pts = [];
  for (let k = 0; k <= 6; k++) pts.push({ x: lerp(x0, x1, k / 6) + (k % 6 ? rand(-5, 5) : 0), y: lerp(y0, y1, k / 6) + (k % 6 ? rand(-5, 5) : 0) });
  G.fx.push({ g, upd: dt => { t += dt; g.clear(); g.lineStyle(3, 0xfff6a0, .5 * (1 - t / .25)); g.strokePoints(pts); g.lineStyle(1, 0xffffff, 1 - t / .25); g.strokePoints(pts); return t < .25; } });
}
function tryCast(id) {
  if (G.mode !== 'play' || G.paused || P.dead || G.changing) return false;
  if (P.dash) { if (!P.buf || id !== 'basic') P.buf = { id, t: .35 }; return false; } // guarda o comando e solta ao fim da esquiva
  if (P.status.stun > 0 || P.status.freeze > 0) return false;
  if ((P.cds[id] || 0) > 0) return false;
  let cost = 0, r = 1;
  if (id !== 'basic') {
    if (P.status.silence > 0) { floatText(P.x, P.y - 26, 'Silenciado', '#c0cbdc'); return false; }
    r = rankOf(id);
    if (!r) { G.toast(`Aprenda ${SK[id].name} na Árvore de Habilidades`); return false; }
    cost = skillCost(id); if (P.mp < cost) { floatText(P.x, P.y - 26, 'Sem ' + CLASSES[P.cls].res.toLowerCase(), '#7fb0ff'); return false; }
  }
  G.cancelChannel && G.cancelChannel();
  if (P.casting) return false;
  const ct = castTime(id);
  if (ct > 0) { // conjuração: barra e círculo; termina e só então gasta a energia e lança
    if (id === 'raio' || id === 'prisao') { if (!nearestMob(150 * P.st.range)) { G.toast('Nenhum inimigo ao alcance'); return false; } }
    P.casting = { id, r, t: 0, T: ct, cost }; P.atkAnim = 0;
    P.castFx = fxPlay('circle', P.x, P.y - 2, { follow: P, dy: -2, depth: 1.5, fps: 10, alpha: .85 }); if (P.castFx) P.castFx.play({ key: 'fx_circle_loop', repeat: -1 });
    sfx('cast', .4); return true;
  }
  return fireCast(id, r, cost);
}
/* tempo de conjuração por complexidade; cada ponto de DES reduz 1% (até −45%) */
const CAST_T = { fogo: .6, gelo: .8, raio: .3, meteoro: 1.6, inferno: 1.2, prisao: .8, arcana: .5, sismo: .5, chuva: .6, multi: .25, perfura: .4, tempestade: 1, certeiro: 1.2 };
function castTime(id) { const b = CAST_T[id] || 0; return b ? b * Math.max(.55, 1 - (P.st.A.DES || 0) * .01) * (P.cls === 'mag' ? .85 : 1) * (P.st.uq.sx_ten2 ? .92 : 1) : 0; } // mago conjura 15% mais rápido
function fireCast(id, r, cost) {
  if (CAST[id](r) === false) return false;
  P.mp -= cost;
  const aspd = P.st.aspd * (P.sbuff.furia > 0 ? 1.2 : 1);
  P.cds[id] = id === 'basic' ? CLASSES[P.cls].basic.cd / aspd * mCd('basic') : SK[id].cd * mCd(id) * (1 - Math.min(.4, P.st.cdr || 0)); (P.cdMax = P.cdMax || {})[id] = P.cds[id]; // a barra do botão usa a recarga real
  gainMastery(id, 1);
  if (id === 'basic') sxBasic(); // Tengu (5) e Tempestade de Fogo
  return true;
}
function cancelCast(why) {
  const c = P.casting; if (!c) return; P.casting = null; if (P.castFx) { P.castFx.destroy(); P.castFx = null; }
  if (why) { floatText(P.x, P.y - 28, why, '#ffe45c', .9); P.cds[c.id] = Math.max(P.cds[c.id] || 0, .5); }
}
function updateCast(dt, moved) {
  const c = P.casting; if (!c) return;
  if (P.status.stun > 0 || P.status.freeze > 0 || P.status.silence > 0) return cancelCast('Interrompido');
  c.t += dt;
  if (c.t >= c.T) { P.casting = null; if (P.castFx) { P.castFx.destroy(); P.castFx = null; } if (P.mp < c.cost) { floatText(P.x, P.y - 26, 'Sem ' + CLASSES[P.cls].res.toLowerCase(), '#7fb0ff'); return; } fireCast(c.id, c.r, c.cost); }
}
function dodge() {
  if (G.mode !== 'play' || G.paused || P.dead || P.dash || P.status.stun > 0) return;
  let spare = false; if (P.dodgeCd > 0) { if (!(P.st.uq.sx_ten3 && P.dodge2)) return; spare = true; } // Tengu (3): segunda carga
  cancelCast();
  const d = moveVec(); const a = d.m > .1 ? Math.atan2(d.y, d.x) : P.face + Math.PI;
  P.dash = { t: .22, a, speed: 240, roll: 1 }; P.inv = .3; P.status.root = 0;
  if (P.st.uq.sombra) { P.nextCrit = 2; P.critBonus = Math.max(P.critBonus || 0, .2); } // conjunto de couro completo
  const leve = P.ranks.leve || 0; if (spare) { P.dodge2 = 0; P.dodge2T = 0; } else P.dodgeCd = P.dodgeMax = sxDodgeCd(3.2 * (1 - .05 * leve) * (1 - .06 * rankOf('vento'))); sfx('dash');
  sxOnDodge(a);
}
function moveVec() {
  let x = G.joy.x, y = G.joy.y; const k = G.keys;
  const kx = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0), ky = (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0);
  if (kx || ky) { const l = Math.hypot(kx, ky); x = kx / l; y = ky / l; }
  const m = Math.min(1, Math.hypot(x, y)); return { x, y, m };
}
/* regeneração: vida só fora de combate (exceto a passiva do Guerreiro); energia por tempo no ritmo de P.st.mpr
   (1/s no mago, 0,5/s nos outros, +0,25/s a cada 10 de INT) — sem recarga extra fora de combate, nem na vila (ajuste 6/12/2026) */
function regenTick(dt) {
  const fx = P.st.fx || {}, D = DIFFS[P.diff], vila = G.map.id === 'vila';
  const nearFire = G.fires.some(f => !f.inferno && Math.hypot(f.x - P.x, f.y - P.y) < 34) || G.map.lights.some(l => l.flick && Math.hypot(l.x * 16 + 8 - P.x, l.y * 16 + 8 - P.y) < 36);
  P.mp = Math.min(P.st.mp, P.mp + P.st.mpr * dt);
  let hp = fx.regen || 0;
  if (P.cls === 'esp') hp += .006 + .001 * Math.max(0, rankOf('vigor') - 1); /* passiva Vigor de Batalha: 0,6% (+0,1% por nível) da vida por segundo, mesmo em combate */
  if (P.cls === 'mag') { P.barT = (P.barT || 0) + dt; if (P.barT >= 5) P.barr = P.st.hp * .25; } /* Barreira Arcana volta cheia após 5 s sem levar golpe */
  if (inFlag()) hp += .01; /* Bandeira de Batalha */
  if (P.combatT > 8) hp += (vila ? .06 : nearFire ? .035 : .01) * (D.regen || 1);
  P.hp = Math.min(P.st.hp, P.hp + P.st.hp * hp * dt);
}
function updatePlayer(dt) {
  if (P.dead) { P.deadT -= dt; if (P.deadT <= 0) G.respawn(); return; }
  for (const k in P.cds) P.cds[k] = Math.max(0, P.cds[k] - dt);
  P.inv -= dt; P.nextCrit -= dt; P.combatT += dt; P.faceT -= dt; P.atkAnim -= dt; P.spin -= dt; P.dodgeCd -= dt; P.flashT -= dt;
  for (const k of ['grito', 'egide', 'furia']) if (P.sbuff[k] > 0) P.sbuff[k] -= dt;
  if (P.egideOn && !(P.sbuff.egide > 0)) { P.egideOn = 0; if (m10('egide') && P.egideAbs > 0) { const v = P.egideAbs * .5; for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.x, m.y - P.y) < 48 + m.r) hitMob(m, 0, 'fis', null, { flat: v, noCrit: 1, skill: 'egide', col: 0x9fd0ff }); ringFx(P.x, P.y - 4, 48, 0x9fd0ff, .5); fxPlay('explo', P.x, P.y - 8, { scale: 1.6, tint: 0x9fd0ff }); sfx('boom'); } P.egideAbs = 0; }
  if (P.flag) { P.flag.t -= dt; if (m10('bandeira')) for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - P.flag.x, m.y - P.flag.y) < P.flag.r + m.r) { m.lsT = .3; m.lsF = .7; } if (P.flag.t <= 0) P.flag = null; }
  if (P.sbuff.furia > 0) P.hp = Math.max(P.st.hp * .1, P.hp - P.st.hp * .02 * dt);
  // status
  const S = P.status;
  for (const k of ['slow', 'root', 'stun', 'silence', 'freeze']) if (S[k] > 0) S[k] -= dt;
  if (S.poison) { S.poison.t -= dt; P.hp -= S.poison.dps * S.poison.stacks * dt * .5; if (S.poison.t <= 0) S.poison = null; }
  if (S.burn) { S.burn.t -= dt; P.hp -= S.burn.dps * dt; if (S.burn.t <= 0) S.burn = null; }
  if (P.hp <= 0) { killPlayer(); return; }
  regenTick(dt);
  // movimento
  let moving = false;
  if (P.dash) {
    const d = P.dash; d.t -= dt; const s = d.speed * dt; P.hitWall = 0; moveEnt(P, Math.cos(d.a) * s, Math.sin(d.a) * s, PR, false, true); P.face = d.a;
    if (d.mult) for (const m of G.mobs) if (!m.dead && !d.hit.has(m) && Math.hypot(m.x - P.x, m.y - P.y) < 14 + m.r) { d.hit.add(m); hitMob(m, d.mult, 'fis', null, { heavy: d.heavy, skill: 'investida', stun: m10('investida') ? 1 : 0 }); }
    if (d.t <= 0 || (P.hitWall && !d.roll)) P.dash = null; moving = true;
  } else if (!(S.stun > 0) && !(S.freeze > 0) && !(S.root > 0)) {
    const v = moveVec();
    if (v.m > .12) {
      const spd = P.st.spd * (S.slow > 0 ? .55 : 1) * clamp(.25 + (v.m - .12) * 1.5, .25, 1) * (P.casting ? .7 : 1), l = Math.hypot(v.x, v.y);
      moveEnt(P, v.x / l * spd * dt, v.y / l * spd * dt, PR, false, true);
      if (P.faceT <= 0) P.face = Math.atan2(v.y, v.x); moving = true;
      if (G.channel) G.cancelChannel('move');
      P.stepT = (P.stepT || 0) - dt; if (P.stepT <= 0) { P.stepT = .3; sfx('step', .25); }
    }
  }
  updateCast(dt, moving && moveVec().m > .5);
  P.stillT = moving || P.casting ? 0 : (P.stillT || 0) + dt; // Sentinela: parado por 1 s
  if (P.pull && rankOf('inabalavel')) P.pull = null; /* Inabalável: não é puxado nem empurrado */
  if (P.pull) { const pl = P.pull; pl.t -= dt; moveEnt(P, (pl.x - P.x) * dt * 7, (pl.y - P.y) * dt * 7, PR); if (pl.t <= 0) P.pull = null; }
  if (P.buf && !P.dash) { const b = P.buf; P.buf = null; if ((b.t -= dt) > 0) tryCast(b.id); } else if (P.buf) P.buf.t -= dt;
  if (G.atkHeld) tryCast('basic');
  // sprite: 4 direções do Ninja Adventure; posição sem arredondar (a câmera alinha o pixel)
  const sp = P.sprite, atk = P.atkAnim > .06, roll = P.dash && P.dash.roll;
  P.d4 = dirOf(P.face, atk ? null : P.d4);
  if (P.spin > 0) P.d4 = [0, 3, 1, 2][Math.floor(P.spin * 18) % 4];
  if (P.casting) { const t = nearestMob(170); if (t) { P.face = Math.atan2(t.y - P.y, t.x - P.x); P.d4 = dirOf(P.face); } }
  animate(sp, P.d4, moving && !P.casting, roll ? 'jump' : atk || P.spin > 0 || P.casting ? 'atk' : null);
  sp.setPosition(snap(P.x), snap(P.y)).setDepth(P.y).setAngle(0);
  if (P.flashT <= 0) { if (P.inv > 0 && !P.dash) sp.setAlpha(.5 + .5 * Math.sin(G.time * 40)); else sp.setAlpha(roll ? .75 : 1); if (P.sbuff.egide > 0) sp.setTint(0x9fe2ff); else if (P.sbuff.furia > 0) sp.setTint(0xff9a9a); else sp.clearTint(); }
  // arma só aparece durante o golpe, apontada para o alvo
  const w = P.wpn;
  if (atk && !roll) {
    const f = clamp(1 - P.atkAnim / .3, 0, 1); let a = P.face;
    if (P.atkKind === 'swing') a = P.face + (-1.3 + 2.6 * f) * (Math.cos(P.face) < -.2 ? -1 : 1);
    else if (P.atkKind === 'slam') a = P.face - 1.6 + 1.6 * Math.min(1, f * 1.6);
    const reach = P.cls === 'esp' ? 4 : 6;
    w.setVisible(true).setPosition(P.x + Math.cos(a) * reach, P.y - 7 + Math.sin(a) * reach * .7).setRotation(a - Math.PI / 2).setDepth(P.y + (Math.sin(a) < -.3 ? -.5 : .5));
  } else w.setVisible(false);
  P.shadow.setPosition(snap(P.x), snap(P.y)); P.shadow.setDepth(2);
  if (P.sbuff.grito > 0 && Math.random() < dt * 10) burst(P.x + rand(-5, 5), P.y - 2, 0xfeae34, 1, 5, 30, .5, 1);
  if (S.poison && Math.random() < dt * 6) burst(P.x + rand(-4, 4), P.y - 10, 0x9be15d, 1, 5, 20, .5, 1);
  if (S.burn && Math.random() < dt * 8) burst(P.x + rand(-4, 4), P.y - 10, 0xff8a3a, 1, 5, 25, .5, 1);
}
/* ---------- monstros ---------- */
const BOSS_RESPAWN = 600000, BOSS_HP = 3.5; // chefe volta em 10 min (antes 4); vida ×3,5 (morriam em segundos)
/* vida própria de cada chefe de região, sobre o ×3,5 (ajuste 11/12/2026, item 5: lutas de 1,5 a 4 min no Normal com equipamento comum).
   Mini-chefes e caçadas continuam com o teto calculado sem este fator; chefes de masmorra não entram na tabela */
const BOSS_HPX = { rei_gosma: 4.4, mae_aranha: 4.0 /* ×3,2 até a decisão P1 (11/12/2026): com o aviso nas poças a luta ficaria abaixo de 1 min */, golem_antigo: 4.5, bruxa_mae: 3.8, lich: 3.5, ciclope_areias: 1.9, senhor_chamas: 1.2 };
/* hierarquia de força (ajuste 6/12/2026, item 10): comum < elite < mini-chefe < chefe.
   Antes o ataque do chefe não crescia com o nível (Lich 36 contra esqueleto comum 75) e o mini-chefe das Ruínas tinha 3,3× a vida do Lich. */
const BOSS_LVL = { rei_gosma: 6, mae_aranha: 12, golem_antigo: 16, bruxa_mae: 20, lich: 25, ciclope_areias: 28, senhor_chamas: 30 };
const commonAtk = (t, lvl) => { const k = lvl - 1; return MOBS[t].atk * (1 + .22 * k) * (1 + .3 * clamp((6 - k) / 6, 0, 1)); };
/* ataque do monstro comum mais forte da região, no nível dado */
function refAtk(reg, lvl) { const R = REGIONS[reg]; let a = 0; for (const c of R.camps) for (const t of [c[0], c[5]]) if (t && !MOBS[t].static) a = Math.max(a, commonAtk(t, lvl)); return a; }
const bossRegion = t => (MOBS[t] && MOBS[t].reg) || Object.keys(REGIONS).find(k => REGIONS[k].boss === t || REGIONS[k].bossDg === t); // chefes de masmorra: região da instância
function mobStats(type, lvl, elite, base) { // base: vida do chefe sem o fator BOSS_HPX (teto dos mini-chefes e das caçadas)
  const d = MOBS[type], D = DIFFS[P.diff], k = lvl - 1;
  const boss = d.boss;
  return {
    maxhp: Math.round((boss ? d.hp * BOSS_HP * (base ? 1 : BOSS_HPX[type] || 1) : d.hp * (1.5 + .9 * clamp((8 - k) / 8, 0, 1)) * (1 + .4 * k)) * D.hp * (elite ? 2.6 : 1) * (d.rare ? 1 + .25 * k : 1)),
    atk: (boss ? Math.max(d.atk, 1.25 * refAtk(bossRegion(type), BOSS_LVL[type] || lvl)) : commonAtk(type, lvl)) * (elite ? 1.15 : 1), // chefe: 1,25× o comum mais forte da região; elite ×1,15 (era 1,35)
    defv: (boss ? d.def : d.def * (1 + .15 * k)) * (elite && elite.blindado ? 1.6 : 1),
    res: (boss ? d.res : d.res * (1 + .15 * k)) * (elite && elite.blindado ? 1.6 : 1),
    xp: Math.round((6 + 3 * lvl) * d.xp * (elite ? 3 : 1)),
    gold: (1 + .6 * lvl) * d.gold * (elite ? 3 : 1)
  };
}
function makeMob(type, lvl, x, y, o = {}) {
  let def = MOBS[type]; const sc = G.scene;
  if (o.mini) def = Object.assign({}, def, { name: o.mini.name, rare: 1, mini: 1, scale: o.mini.scale, enrage: 1 }, o.mini.ai ? { ai: o.mini.ai } : {}, o.mini.fan ? { fan: o.mini.fan } : {}); // mini-chefe: versão nomeada e mais forte
  let elite = null;
  if (o.elite || (!def.boss && !def.rare && !def.static && !o.minion && chance(.05 * DIFFS[P.diff].elite))) {
    const keys = Object.keys(AFFIX); elite = {}; elite[pick(keys)] = 1; if (P.diff === 'pesadelo' || chance(.3)) elite[pick(keys)] = 1;
  }
  const s = mobStats(type, lvl, elite), mdiff = P.diff;
  if (o.mini) { // mini-chefe: no máximo 40% da vida do chefe da região; ataque 1,2× o comum mais forte
    const reg = Object.keys(MINIS).find(k => MINIS[k] === o.mini), B = REGIONS[reg].boss;
    s.maxhp = Math.round(Math.min(s.maxhp * o.mini.hp, .4 * mobStats(B, BOSS_LVL[B], null, 1).maxhp)); s.atk = 1.2 * refAtk(reg, lvl); /* 1,2 e não 1,15: com 1,15 o mini das Ruínas ficava abaixo do elite (86 × 87) */ s.xp *= 5; }
  const scale = (def.scale || 1) * (elite ? 1.3 : 1) * (o.scale || 1);
  const m = Object.assign({ type, def, lvl, x, y, hpx: def.boss && !o.mini ? BOSS_HPX[type] || 1 : 1, home: { x, y }, state: def.ai === 'ambush' ? 'hidden' : def.static ? 'chase' : 'idle', t: 0, cd: rand(0, 1), wt: rand(.5, 3), face: 0, slow: 0, stun: 0, root: 0, freeze: 0, dots: [], dotT: .5, flash: 0, kx: 0, ky: 0,
    r: 6 * scale, h: 14 * scale, scale, elite, affix: elite, camp: o.camp, minion: o.minion, buff: 0, lastHit: 99, guard: def.ai === 'shield', guardBroken: 0, postureMax: def.posture ? def.posture * (def.boss ? 1 : 1 + .1 * (lvl - 1)) : 0, phase: 0, anim: rand(0, 6) }, s);
  if (elite && elite.rapido) m.spdMul = 1.5;
  m.hp = m.maxhp; m.posture = m.postureMax;
  m.shadow = sc.add.ellipse(x, y, 10 * scale, 4 * scale, elite ? 0xfeae34 : 0x000000, elite ? .45 : .28).setDepth(2);
  m.akey = (o.mini && o.mini.art) || ART.mob[type]; m.diff = mdiff;
  m.sscale = Math.max(1, Math.round((def.scale || 1) * (o.scale || 1) * (ART.mobScale[type] || 1))); // escala inteira: pixels do mesmo tamanho
  m.sprite = (m.akey ? actor(sc, m.akey, x, y) : sc.add.sprite(x, y, 'atlas', fr(def.spr)).setOrigin(.5, 1)).setScale(m.sscale).setDepth(y);
  m.sscale0 = m.sscale;
  m.baseTint = ART.mobTint[type] || 0; if (m.baseTint) m.sprite.setTint(m.baseTint);
  m.d4 = 0;
  if (def.crown) m.crown = sc.add.sprite(x, y, 'atlas', fr('coroa')).setOrigin(.5, 1).setDepth(y + 1);
  if (m.state === 'hidden') { m.sprite.setTexture('atlas', fr(ART.node.toco.t)); m.untargetable = 1; m.shadow.setVisible(false); }
  if (def.night && !isNight()) { m.sprite.setAlpha(.7); }
  G.mobs.push(m);
  return m;
}
function aggroMob(m) {
  if (m.state === 'hidden') { revealAmbush(m); return; }
  m.state = 'chase';
  if (m.camp) for (const o of G.mobs) if (o !== m && !o.dead && o.camp === m.camp && o.state === 'idle' && Math.hypot(o.x - m.x, o.y - m.y) < 80) o.state = 'chase';
}
function revealAmbush(m) { m.state = 'chase'; m.untargetable = 0; m.sprite.setTexture(m.akey, 0); m.sprite.amode = ''; m.shadow.setVisible(true); fxPlay('plant', m.x, m.y - 10); m.cd = .4; floatText(m.x, m.y - 20, 'Emboscada!', '#ffb547'); sfx('roar'); if (m.node) G.map.solid[m.node.y * G.map.w + m.node.x] = 0; } // antes zerava 'fake' e o nó virava interagível sem ferramenta (exceção a cada quadro)
/* chefe que reseta recomeça a luta do zero: fase 1, sem proteção, sem filactérios nem invocações */
function resetBossFight(m) {
  if (m.onReset) m.onReset();
  m.phase = 0; m.invuln = 0; m.phylDone = 0; m.phyl = null; m.enraged = 0; m.sumT = undefined; m.ringT = undefined;
  for (const o of G.mobs) if (!o.dead && o.minion && o !== m) despawnMob(o);
}
/* some sem dar recompensa (invocações e filactérios de uma luta que reiniciou) */
function freeMobGfx(o) { for (const k of ['sprite', 'shadow', 'crown', 'bar', 'auraG']) if (o[k] && o[k].destroy) o[k].destroy(); if (o.rider) { o.rider.destroy(); o.rider = null; } }
function despawnMob(o) { o.dead = true; o.hp = 0; freeMobGfx(o); if (o.camp) o.camp.alive = o.camp.alive.filter(q => q !== o); }
/* some sem recompensa, mas o acampamento repõe (caveira que explodiu) */
function vanishMob(o) { const c = o.camp; despawnMob(o); if (c && !o.minion) c.queue.push(G.time + rand(8, 14)); }
/* chama n lacaios em volta (sem saque, 30% do XP) */
function summonAround(m, type, n, lvl, r = 30) {
  const out = [];
  for (let i = 0; i < n; i++) for (let k = 0; k < 8; k++) {
    const x = m.x + rand(-r, r), y = m.y + rand(-r * .7, r * .7);
    if (MOBS[type].fly || !blocked(x, y, 5)) { const s = makeMob(type, lvl, x, y, { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); out.push(s); burst(x, y - 6, 0xffe08a, 6, 30, 30); break; }
  }
  return out;
}
function killMob(m) {
  if (m.dead) return;
  m.dead = true; m.hp = 0;
  burst(m.x, m.y - m.h * .5, m.elite ? 0xfeae34 : 0xffe08a, m.def.boss ? 40 : 6, 70, 60, .7);
  fxPlay('smoke', m.x, m.y - m.h * .45, { scale: Math.max(1, Math.round(m.sscale)), depth: m.y - 1 });
  if (HIDE[m.type] && !m.minion) dropCarcass(m);
  freeMobGfx(m);
  if (m10('fogo') && m.dots.some(d => d.src === 'fogo')) { const x = m.x, y = m.y, r = 32 * mArea('fogo'); later(.05, () => { for (const o of G.mobs) if (!o.dead && o !== m && Math.hypot(o.x - x, o.y - y) < r + o.r) hitMob(o, SK.fogo.mult(Math.max(1, rankOf('fogo'))) * .6 * mDmg('fogo'), 'mag', 'fogo', { skill: 'fogo', noKnock: 1, col: 0xff8a3a }); fxPlay('explo', x, y - 8, { scale: r / 26 }); ringFx(x, y, r, 0xff8a3a, .4); }); }
  sxOnKill(m); // Brasa (5): explode se morrer queimando
  if (P.sbuff.furia > 0 && m10('furia') && (P.furiaExt || 0) < 4) { P.sbuff.furia += 1; P.furiaExt = (P.furiaExt || 0) + 1; }
  if (m.stolen) { P.gold += m.stolen; floatText(m.x, m.y - 16, `+${m.stolen} ouro recuperado`, '#fee761'); }
  if (m.def.split && !m.noSplit) for (let i = 0; i < m.def.split; i++) { // divisão: Gosma Grande vira gosmas; Larva Ígnea vira 2 larvas que não se dividem de novo (20% do XP, metade da vida)
    const into = m.def.splitInto || 'gosma', same = into === m.type, c = makeMob(into, Math.max(1, m.lvl - 1), m.x + rand(-10, 10), m.y + rand(-8, 8), { minion: 1, camp: null, scale: same ? .7 : 1 });
    c.state = 'chase'; c.xp = Math.round(c.xp * (same ? .2 : .4)); if (same) { c.noSplit = 1; c.maxhp = c.hp = Math.max(1, Math.round(c.maxhp * .5)); c.baseTint = 0xffd0a0; }
  }
  if (m.affix && m.affix.explosivo) { const x = m.x, y = m.y; tele('circle', { x, y, r: 30, life: 1, color: 0xfeae34, done: () => { if (Math.hypot(P.x - x, P.y - y) < 32) hurtPlayer(null, m.atk * 1.8, 'fis'); ringFx(x, y, 32, 0xfeae34); sfx('boom'); } }); }
  if (['esq_escudo', 'esq_arco'].includes(m.type)) G.corpses.push({ type: m.type, lvl: m.lvl, x: m.x, y: m.y, t: 14, camp: m.camp });
  if (m.camp) { m.camp.alive = m.camp.alive.filter(o => o !== m); if (!m.minion) m.camp.queue.push(G.time + rand(8, 14) / (P.diff === 'pesadelo' ? 1.3 : 1)); }
  if (m.node) { m.node.depleted = 1; m.node.regrow = G.time + 120; setNodeTile(m.node); }
  if (m.def.boss) G.bossDead[m.type] = Date.now();
  if (!m.minion || m.def.boss) bus.emit('kill', m); else bus.emit('kill', Object.assign(m, { xp: m.xp, minor: 1 }));
  sfx(m.def.boss ? 'bossDie' : 'kill');
}
function moveMob(m, tx, ty, spd, dt, stop = 0) {
  const dx = tx - m.x, dy = ty - m.y, d = Math.hypot(dx, dy);
  if (d <= stop) return true;
  const s = Math.min(spd * dt, d - stop); m.hitWall = 0;
  moveEnt(m, dx / d * s, dy / d * s, Math.min(m.r, 6), m.def.fly);
  if (m.hitWall && !m.def.fly) { // contorna obstáculo
    const a = Math.atan2(dy, dx) + (m.side || (m.side = chance(.5) ? 1 : -1)) * 1.2; moveEnt(m, Math.cos(a) * s, Math.sin(a) * s, Math.min(m.r, 6));
  }
  m.moving = true; m.ma = Math.atan2(dy, dx); return false;
}
/* sem linha de visão: segue o caminho a pé até o herói (mapa de distâncias a partir do herói, refeito a cada 0,5 s e usado por todos) */
function heroDist() {
  const tx = Math.floor(P.x / 16), ty = Math.floor((P.y - 4) / 16), H = G.hd;
  if (!H || H.map !== G.map || ((H.tx !== tx || H.ty !== ty) && G.time - H.t > .5)) G.hd = { map: G.map, tx, ty, t: G.time, D: bfs(tx, ty) };
  return G.hd.D;
}
function navMob(m, spd, dt, stop) {
  if (m.def.fly) return moveMob(m, P.x, P.y, spd, dt, stop);
  const M = G.map, D = heroDist(), i = Math.floor((m.y - 4) / 16) * M.w + Math.floor(m.x / 16);
  let best = -1, bd = D[i] >= 0 ? D[i] : 1e9;
  for (const j of [i - 1, i + 1, i - M.w, i + M.w]) if (j >= 0 && j < D.length && D[j] >= 0 && D[j] < bd) { bd = D[j]; best = j; }
  if (best < 0) return moveMob(m, P.x, P.y, spd, dt, stop);
  moveMob(m, (best % M.w) * 16 + 8, Math.floor(best / M.w) * 16 + 12, spd, dt, 0); return false;
}
function mobSpd(m) { return m.def.spd * (m.slow > 0 ? (rankOf('coracao') ? .35 : .5) : 1) * (m.lsT > 0 ? m.lsF : 1) * (m.weakT > 0 ? 1 : 1) * (m.spdMul || 1) * (m.buff > 0 ? 1.3 : 1) * (m.enraged ? 1.3 : 1); }
function cancelWind(m) {
  m.state = 'chase'; m.cd = Math.max(m.cd, m.def.cd * .8); m.lungeNext = 0;
  if (m.tk) { m.tk.cancel = 1; m.tk = null; } if (m.chTele) { m.chTele.cancel = 1; m.chTele = null; } m.channel = 0; if (m.beam) endBeam(m); m.breathW = 0;
  floatText(m.x, m.y - m.h - 8, 'Interrompido!', '#ffe45c', .8);
}
function windup(m, life, kind, o) { life *= DIFFS[m.diff || P.diff].wind || 1; m.state = 'wind'; m.t = life; m.windLife = life; m.tk = tele(kind, Object.assign({ x: m.x, y: m.y, life, owner: m }, o)); return m.tk; }
/* acerto = os pés do herói (círculo de raio PR) tocam a forma desenhada na telegrafia */
function inCone(x, y, a, arc, r) { const d = Math.hypot(P.x - x, P.y - y); if (d > r + PR) return false; if (d < PR + 2) return true; const da = Math.abs(Math.atan2(Math.sin(Math.atan2(P.y - y, P.x - x) - a), Math.cos(Math.atan2(P.y - y, P.x - x) - a))); return da < arc + Math.asin(Math.min(1, PR / d)); }
function inLine(x, y, a, len, w) { const dx = P.x - x, dy = P.y - y, along = dx * Math.cos(a) + dy * Math.sin(a), perp = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return along > -PR && along < len + PR && perp < w / 2 + PR; }
const MELEE = (m, dt, reach = m.def.rng + m.r + 6) => {
  if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (m.enraged ? .75 : 1); if (inCone(m.x, m.y - 2, m.wa, 1.05, reach + 6)) hurtPlayer(m, 1, m.def.dmg || 'fis'); m.lunge = .15; } return; }
  if (m.dp > reach - 2) { moveMob(m, P.x, P.y, mobSpd(m), dt, reach - 4); return; }
  if (m.cd <= 0 && G.tokens < (DIFFS[m.diff || P.diff].tok || 3)) { G.tokens++; m.wa = m.ap; windup(m, m.def.wind, 'cone', { a: m.ap, arc: 1.05, r: reach + 6, x: m.x, y: m.y - 2 }); }
};
const AI = {
  melee: (m, dt) => MELEE(m, dt),
  hopper(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'hop'; m.t = .35; m.hx = m.tx; m.hy = m.ty; m.hfrom = { x: m.x, y: m.y }; } return; }
    if (m.state === 'hop') {
      m.t -= dt; const f = 1 - m.t / .35; m.x = lerp(m.hfrom.x, m.hx, f); m.y = lerp(m.hfrom.y, m.hy, f); m.zoff = Math.sin(f * Math.PI) * 10;
      if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.x, P.y - m.y) < 14 + m.r) hurtPlayer(m, 1, 'fis'); burst(m.x, m.y, 0x69ffd4, 4, 30, 10, .3); if (solidAt(m.x, m.y)) { m.x = m.hfrom.x; m.y = m.hfrom.y; } }
      return;
    }
    if (m.cd <= 0) { const d = Math.min(m.dp, 30), a = m.ap; m.tx = m.x + Math.cos(a) * d; m.ty = m.y + Math.sin(a) * d; if (blocked(m.tx, m.ty, 5)) { m.cd = .5; return; } windup(m, m.def.wind, 'circle', { x: m.tx, y: m.ty, r: 12 + m.r }); }
  },
  charge(m, dt) {
    if (m.state === 'dash') {
      m.t -= dt; m.hitWall = 0; const s = 210 * dt * (m.enraged ? 1.15 : 1);
      moveEnt(m, Math.cos(m.ca) * s, Math.sin(m.ca) * s, 6); burst(m.x, m.y, 0xc9a26a, 1, 10, 5, .3);
      if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.6, 'fis'); const a = m.ca; P.pull = { x: P.x + Math.cos(a) * 30, y: P.y + Math.sin(a) * 30, t: .2 }; }
      if (m.hitWall) { m.stun = 2.2; m.state = 'chase'; m.cd = 2.5; floatText(m.x, m.y - m.h, 'Atordoado!', '#ffe45c'); G.shake = .2; sfx('break'); }
      else if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; }
      return;
    }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .75; m.hitP = 0; } return; }
    if (m.cd <= 0 && m.dp < 110 && m.dp > 26 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.ca = m.ap; windup(m, .7, 'line', { a: m.ca, len: 158, w: 2 * (m.r + 8) }); return; }
    MELEE(m, dt);
  },
  swarm(m, dt) {
    m.orb = (m.orb || rand(0, 6)) + dt * 2.2;
    if (m.state === 'dive') { m.t -= dt; moveMob(m, m.tx, m.ty, mobSpd(m) * 2.2, dt); if (Math.hypot(P.x - m.x, P.y - m.y) < 10) { hurtPlayer(m, 1, 'fis'); m.state = 'chase'; m.cd = m.def.cd; } else if (m.t <= 0) { m.state = 'chase'; m.cd = .6; } return; }
    const ox = P.x + Math.cos(m.orb) * 30, oy = P.y - 6 + Math.sin(m.orb) * 22; moveMob(m, ox, oy, mobSpd(m), dt);
    if (m.cd <= 0 && m.dp < 50) { m.state = 'dive'; m.t = .5; m.tx = P.x; m.ty = P.y - 4; floatText(m.x, m.y - 14, '!', '#ff6a5a', .8); }
  },
  nest(m, dt) {
    m.spawnT = (m.spawnT || 2) - dt;
    if (m.spawnT <= 0) { m.spawnT = 6; const kids = G.mobs.filter(o => !o.dead && o.parent === m).length; if (kids < 4 && Math.hypot(P.x - m.x, P.y - m.y) < 180) { const v = makeMob('vespa', m.lvl, m.x + rand(-8, 8), m.y - 6, { minion: 1 }); v.parent = m; v.state = 'chase'; v.xp = Math.round(v.xp * .5); burst(m.x, m.y - 10, 0xfeae34, 4, 30, 30); } }
  },
  pack(m, dt) {
    if (m.state === 'howl') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1; for (const o of G.mobs) if (!o.dead && (o.type === 'lobo' || o.type === 'lobo_alfa') && Math.hypot(o.x - m.x, o.y - m.y) < 130) { o.buff = 8; burst(o.x, o.y - 10, 0xfeae34, 5, 20, 30); } floatText(m.x, m.y - m.h, 'Uivo!', '#ffb547'); sfx('howl'); } return; }
    if (m.def.alpha && !m.howled && m.hp < m.maxhp * .8) { m.howled = 1; m.state = 'howl'; m.t = 1.5; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: m.x, y: m.y, r: 40, life: 1.5, color: 0xfeae34, follow: m, owner: m }); return; }
    if (m.state !== 'wind' && m.dp < 60 && !m.def.alpha) { m.circ = (m.circ || rand(0, 6)) + dt * (m.side || 1); if (m.cd > .3) { moveMob(m, P.x + Math.cos(m.circ) * 34, P.y + Math.sin(m.circ) * 26, mobSpd(m), dt); return; } }
    MELEE(m, dt);
  },
  spore(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 110, range: 120, owner: 'm', fx: 'p_plant', tint: 0xe0a0ff, src: m, mult: 1, dtype: 'mag', onEnd: pr => area({ x: pr.x, y: pr.y, r: 22, life: 4, color: 0xd176d0, owner: 'm', slow: 1.2, dmg: m.atk * .25, tick: .6 }) }); } return; }
    if (m.dp < 50) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > m.def.rng) moveMob(m, P.x, P.y, mobSpd(m), dt, m.def.rng - 10);
    else if (m.cd <= 0) windup(m, m.def.wind, 'line', { a: m.ap, len: Math.min(m.dp, 110), w: 8, color: 0xd176d0 });
  },
  spider(m, dt) {
    if (m.state === 'web') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = 1; shoot({ x: m.x, y: m.y - 6, a: m.wa, speed: 150, range: 120, owner: 'm', icon: 'teia', scale: .7, src: m, mult: .4, dtype: 'fis', onHitP: () => { applyP('root', 1.6); floatText(P.x, P.y - 24, 'Preso!', '#e4edf9'); } }); } return; }
    if (!(m.webCd > 0) && m.dp < 110 && m.dp > 30) { m.webCd = 6; m.state = 'web'; m.t = .5; m.wa = m.ap; m.tk = tele('line', { x: m.x, y: m.y, a: m.wa, len: 110, w: 8, life: .5, color: 0xe4edf9, owner: m }); return; }
    m.webCd = (m.webCd || 0) - dt; MELEE(m, dt);
  },
  ambush(m, dt) {
    if (m.state === 'hidden') { if (m.dp < 22 && !P.dead) revealAmbush(m); return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 26) { hurtPlayer(m, 1.2, 'fis'); applyP('root', 1.5); floatText(P.x, P.y - 24, 'Raízes!', '#9be15d'); } burst(m.tx, m.ty, 0x763b36, 12, 60, 30); } return; }
    if (m.dp > 26) moveMob(m, P.x, P.y, mobSpd(m), dt, 20); else if (m.cd <= 0) { m.tx = P.x; m.ty = P.y; windup(m, .8, 'circle', { x: P.x, y: P.y, r: 24, color: 0x9be15d }); }
  },
  thief(m, dt) {
    if (m.state === 'flee') {
      m.t -= dt; moveMob(m, m.tx, m.ty, Math.min(mobSpd(m), P.st.spd * .92), dt); // dá para alcançar
      if (m.t <= 0) { floatText(m.x, m.y - 14, 'Fugiu!', '#ff6a5a'); G.toast(`O guaxinim fugiu com ${m.stolen} de ouro.`); m.stolen = 0; m.dead = true; freeMobGfx(m); if (m.camp) { m.camp.alive = m.camp.alive.filter(o => o !== m); m.camp.queue.push(G.time + 20); } }
      return;
    }
    if (m.dp > 14) { moveMob(m, P.x, P.y, mobSpd(m), dt, 10); return; }
    if (m.cd <= 0 && P.inv <= 0) {
      const g = Math.min(P.gold, Math.round(10 + m.lvl * 4 + P.gold * .03)); P.gold -= g; m.stolen = (m.stolen || 0) + g;
      floatText(P.x, P.y - 24, `-${g} ouro`, '#fee761'); hurtPlayer(m, .6, 'fis', { noDodge: 1 }); sfx('coins');
      m.state = 'flee'; m.t = 10; const a = m.ap + Math.PI + rand(-.6, .6); m.tx = clamp(m.x + Math.cos(a) * 400, 40, G.map.w * 16 - 40); m.ty = clamp(m.y + Math.sin(a) * 400, 40, G.map.h * 16 - 40);
    }
  },
  bat(m, dt) {
    m.orb = (m.orb || rand(0, 6)) + dt * 3;
    if (m.state === 'dive') { m.t -= dt; moveMob(m, m.tx, m.ty, mobSpd(m) * 1.8, dt); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < 10) { m.hitP = 1; hurtPlayer(m, 1, 'fis'); } if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; } return; }
    moveMob(m, P.x + Math.cos(m.orb) * 44, P.y - 10 + Math.sin(m.orb * 1.3) * 30, mobSpd(m), dt);
    if (m.cd <= 0 && m.dp < 60) { m.state = 'dive'; m.t = .45; m.hitP = 0; m.tx = P.x + (P.x - m.x) * .5; m.ty = P.y + (P.y - m.y) * .5; }
  },
  posture(m, dt) {
    if (m.posture <= 0 && m.broken > 0) { m.broken -= dt; if (m.broken <= 0) m.posture = m.postureMax; return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 28) hurtPlayer(m, 1.4, 'fis'); ringFx(m.tx, m.ty, 28, 0xa39a8a); burst(m.tx, m.ty, 0x8b9bb4, 12, 60, 40); G.shake = Math.max(G.shake, .25); sfx('boom'); } return; }
    if (m.dp > 30) moveMob(m, P.x, P.y, mobSpd(m), dt, 24); else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 20; m.ty = m.y + Math.sin(a) * 20; windup(m, m.def.wind, 'circle', { x: m.tx, y: m.ty, r: 28 }); }
    if (m.posture < m.postureMax && m.lastHit > 4) m.posture = Math.min(m.postureMax, m.posture + m.postureMax * .2 * dt);
  },
  reflect(m, dt) {
    m.shineT = (m.shineT === undefined ? rand(2, 6) : m.shineT) - dt;
    if (m.shineT <= 0) { m.shine = 2; m.shineT = 7; floatText(m.x, m.y - 16, 'Brilhando', '#e4edf9', .8); }
    if (m.shine > 0) m.shine -= dt;
    AI.hopper(m, dt);
  },
  burrow(m, dt) {
    const dc = m.def.digCol || 0x8a6a40, et = m.def.emergeT || .7;
    if (m.state === 'under') { m.t -= dt; moveMob(m, P.x, P.y, mobSpd(m) * 1.3, dt); if (Math.random() < dt * 12) burst(m.x, m.y, dc, 1, 20, 15, .4); if (m.t <= 0) { m.state = 'emerge'; m.tx = P.x; m.ty = P.y; m.tk = tele('circle', { x: m.tx, y: m.ty, r: 22, life: et, color: 0xc9a26a, owner: m }); m.t = et; } return; }
    if (m.state === 'emerge') { m.t -= dt; if (m.t <= 0) { m.x = m.tx; m.y = m.ty; m.untargetable = 0; m.sprite.setVisible(true); m.shadow.setVisible(true); if (Math.hypot(P.x - m.x, P.y - m.y) < 24) hurtPlayer(m, 1.5, 'fis'); burst(m.x, m.y, dc, 16, 70, 60); m.state = 'chase'; m.cd = 1.2; m.digT = 4; } return; }
    m.digT = (m.digT === undefined ? 2 : m.digT) - dt;
    if (m.digT <= 0 && m.state === 'chase') { m.state = 'under'; m.t = rand(1.8, 2.6); m.untargetable = 1; m.sprite.setVisible(false); m.shadow.setVisible(false); return; }
    MELEE(m, dt);
  },
  pull(m, dt) {
    if (m.state === 'tongue') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (inLine(m.x, m.y, m.wa, 100, 12) && P.inv <= 0) { hurtPlayer(m, .8, 'fis'); P.pull = { x: m.x + Math.cos(m.wa) * 14, y: m.y + Math.sin(m.wa) * 14, t: .35 }; applyP('root', .6); floatText(P.x, P.y - 24, 'Puxado!', '#ff706d'); } } return; }
    if (m.cd <= 0 && m.dp < 95 && m.dp > 28) { m.state = 'tongue'; m.t = .6; m.wa = m.ap; m.tk = tele('line', { x: m.x, y: m.y, a: m.wa, len: 100, w: 12, life: .6, color: 0xff706d, owner: m }); return; }
    MELEE(m, dt);
  },
  healer(m, dt) {
    if (m.state === 'heal') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1.5; if (m.ht && !m.ht.dead) { m.ht.hp = Math.min(m.ht.maxhp, m.ht.hp + m.ht.maxhp * .3); floatText(m.ht.x, m.ht.y - m.ht.h, '+cura', '#7bd389'); burst(m.ht.x, m.ht.y - 8, 0x7bd389, 8, 30, 40); } } return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: m.type === 'bruxa_mae' && m.wa !== undefined ? m.wa : Math.atan2(P.y - m.y, P.x - m.x) /* Bruxa-Mãe, que não recua mais: o tiro sai na linha avisada, senão colada não dava para desviar (auditoria 11/12/2026, B2) */, speed: 130, range: 140, owner: 'm', fx: 'p_energy', tint: 0x9be15d, scale: .7, src: m, mult: 1, dtype: 'mag', glow: 1, onHitP: () => applyP('slow', 2) }); } return; }
    m.healCd = (m.healCd || 3) - dt;
    if (m.healCd <= 0) { const t = G.mobs.filter(o => !o.dead && o !== m && Math.hypot(o.x - m.x, o.y - m.y) < 110 && o.hp < o.maxhp * .8).sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp)[0]; if (t) { m.healCd = 7; m.ht = t; m.state = 'heal'; m.t = 1.3; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: t.x, y: t.y, r: 18, life: 1.3, color: 0x7bd389, follow: t, owner: m }); return; } }
    if (m.dp < 70 && m.type !== 'bruxa_mae') moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt); /* Bruxa-Mãe não recua mais quando o herói chega perto: o Guerreiro não vencia em 4 min (2º passo do item 4, ajuste 11/12/2026); continua se teletransportando */
    else if (m.dp > 110) moveMob(m, P.x, P.y, mobSpd(m), dt, 100);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, m.def.wind, 'line', { a: m.ap, len: 120, w: 8, color: 0x9b4ca3 }); }
  },
  submerge(m, dt) {
    if (m.state === 'sub') { m.t -= dt; moveMob(m, P.x, P.y, mobSpd(m) * 1.2, dt, 30); if (Math.random() < dt * 10) burst(m.x, m.y, 0x9fe2ff, 1, 15, 10, .4); if (m.t <= 0 || m.dp < 34) { m.untargetable = 0; m.sprite.setVisible(true); m.ca = m.ap; m.state = 'wind'; m.t = .45; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 60, w: 2 * (m.r + 8), life: .45, owner: m }); m.lungeNext = 1; } return; }
    if (m.state === 'wind' && m.lungeNext) { m.t -= dt; if (m.t <= 0) { m.lungeNext = 0; m.state = 'dash'; m.t = .25; m.hitP = 0; } return; }
    if (m.state === 'dash') { m.t -= dt; moveEnt(m, Math.cos(m.ca) * 220 * dt, Math.sin(m.ca) * 220 * dt, 6); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.7, 'fis'); } if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; m.subT = 5; } return; }
    m.subT = (m.subT === undefined ? 1.5 : m.subT) - dt;
    if (m.subT <= 0 && m.dp > 40 && m.state === 'chase') { m.state = 'sub'; m.t = 2.2; m.untargetable = 1; m.sprite.setVisible(false); return; }
    MELEE(m, dt);
  },
  wisp(m, dt) {
    m.tpT = (m.tpT === undefined ? 2 : m.tpT) - dt;
    if (m.tpT <= 0) { m.tpT = rand(2.5, 3.5); burst(m.x, m.y - 6, 0x75e3ff, 8, 30, 30); for (let k = 0; k < 8; k++) { const a = rand(0, 6.28), d = rand(50, 80), x = P.x + Math.cos(a) * d, y = P.y + Math.sin(a) * d; if (!solidAt(x, y)) { m.x = x; m.y = y; break; } } burst(m.x, m.y - 6, 0x75e3ff, 8, 30, 30); m.cd = Math.min(m.cd, .5); }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 8, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 140, range: 140, owner: 'm', fx: 'p_icespike', src: m, mult: 1, dtype: 'mag', glow: 1 }); } return; }
    if (m.cd <= 0 && m.dp < 130) windup(m, m.def.wind, 'line', { a: m.ap, len: m.dp, w: 6, color: 0x75e3ff });
  },
  shield(m, dt) {
    if (m.guardBroken > 0) m.guardBroken -= dt;
    const want = m.ap, da = Math.atan2(Math.sin(want - m.face), Math.cos(want - m.face)); m.face += clamp(da, -1.6 * dt, 1.6 * dt);
    MELEE(m, dt);
  },
  archer(m, dt) {
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 8, a: m.wa, speed: 200, range: 160, owner: 'm', fx: 'p_arrow', tint: 0xd0d0d0, src: m, mult: 1, dtype: 'fis' }); sfx('bow', .5); } return; }
    if (m.dp < 60) moveMob(m, m.x - Math.cos(m.ap) * 50, m.y - Math.sin(m.ap) * 50, mobSpd(m), dt);
    else if (!los(m.x, m.y - 6, P.x, P.y - 6)) navMob(m, mobSpd(m), dt, 40); // sem linha de visão (atrás de coluna ou parede): vem pelo caminho a pé em vez de ficar preso na parede
    else if (m.dp > 125) moveMob(m, P.x, P.y, mobSpd(m), dt, 110);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .55, 'line', { a: m.wa, len: 150, w: 6 }); }
  },
  phase(m, dt) {
    m.phT = (m.phT === undefined ? rand(1, 3) : m.phT) - dt;
    if (m.phT <= 0) { m.intangible = !m.intangible; m.phT = m.intangible ? 2.5 : 3.2; }
    m.sprite.setAlpha(m.intangible ? .35 : .9);
    MELEE(m, dt);
  },
  /* ---------- comportamentos novos (ajuste 10/12/2026, item 10) ---------- */
  fan(m, dt) { // Leque: mantém distância e atira 1 a 5 projéteis abertos (Cobra, Cuspidor, Dragãozinho)
    const n = m.def.fan || 1, Fx = m.def.fanFx || {};
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (m.enraged ? .75 : 1); for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 8, a: m.wa + (i - (n - 1) / 2) * .26, speed: 150, range: m.def.rng + 40, owner: 'm', fx: Fx.fx || 'p_energy', tint: Fx.tint, scale: Fx.scale || .7, glow: Fx.glow, src: m, mult: n > 1 ? .7 : 1, dtype: m.def.dmg || 'fis' }); sfx(Fx.fx === 'p_fire' ? 'fire' : 'cast', .45); } return; }
    if (m.dp < 55) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (!los(m.x, m.y - 6, P.x, P.y - 6)) navMob(m, mobSpd(m), dt, 40); // sem linha de visão: vem pelo caminho a pé
    else if (m.dp > m.def.rng) moveMob(m, P.x, P.y, mobSpd(m), dt, m.def.rng - 10);
    else if (m.cd <= 0) {
      m.wa = m.ap; const len = Math.min(m.dp + 20, m.def.rng + 30), col = Fx.col || 0xe84537;
      if (n > 1) windup(m, m.def.wind, 'cone', { a: m.wa, arc: (n - 1) / 2 * .26 + .08, r: len, color: col }); else windup(m, m.def.wind, 'line', { a: m.wa, len, w: 8, color: col });
    }
  },
  kamikaze(m, dt) { // Caveira Errante: voa até o herói, acende (aviso de 1 s; 0,8 s no Pesadelo) e explode; derrubá-la antes cancela
    if (m.state === 'fuse') { m.t -= dt; return; }
    if (m.dp > 22) { moveMob(m, P.x, P.y, mobSpd(m), dt, 16); return; }
    const life = m.diff === 'pesadelo' ? .8 : 1, x = m.x, y = m.y; m.state = 'fuse'; m.t = life; m.windLife = life;
    m.tk = tele('circle', { x, y, r: 32, life, color: 0xb070ff, owner: m, done: () => {
      if (Math.hypot(P.x - x, P.y - y) < 32 + PR && P.inv <= 0) hurtPlayer(m, 2, m.def.dmg || 'mag');
      fxPlay('explo', x, y - 8, { scale: 1.3 }); ringFx(x, y, 32, 0xb070ff); G.shake = Math.max(G.shake, .2); sfx('boom', .6); vanishMob(m);
    } });
    floatText(m.x, m.y - m.h - 4, '!', '#ff6a5a', .9); sfx('zap', .4);
  },
  breath(m, dt) { // Lagarto de Magma: para, prepara 1 s e sopra fogo em cone por 1,5 s; o chão fica queimando 3 s
    if (m.state !== 'wind') m.breathW = 0;
    if (m.state === 'wind' && m.breathW) { m.t -= dt; if (m.t <= 0) { m.breathW = 0; m.state = 'blow'; m.t = 1.5; m.tickT = 0; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .5, r: 70, life: 1.5, color: 0xffb050, owner: m }); sfx('fire', .5); } return; }
    if (m.state === 'blow') {
      m.t -= dt; m.tickT -= dt;
      if (Math.random() < dt * 30) { const a = m.wa + rand(-.45, .45), d = rand(10, 66); burst(m.x + Math.cos(a) * d, m.y - 4 + Math.sin(a) * d, Math.random() < .5 ? 0xff7a3a : 0xffd25a, 1, 20, 20, .35, 2); }
      if (m.tickT <= 0) { m.tickT = .3; if (inCone(m.x, m.y - 2, m.wa, .5, 70) && P.inv <= 0) hurtPlayer(m, .45, 'mag', { noFlinch: 1 }); }
      if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; m.tk = null; for (let k = 1; k <= 2; k++) area({ x: m.x + Math.cos(m.wa) * 26 * k, y: m.y + Math.sin(m.wa) * 26 * k, r: 20, life: 3, color: 0xff7a3a, owner: 'm', dmg: m.atk * .2, burn: m.atk * .1, tick: .5 }); }
      return;
    }
    if (m.state !== 'wind' && m.cd <= 0 && m.dp < 64 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.wa = m.ap; windup(m, 1, 'cone', { a: m.wa, arc: .5, r: 70, color: 0xff7a3a, x: m.x, y: m.y - 2 }); m.breathW = 1; return; }
    MELEE(m, dt);
  },
  flame(m, dt) { // Chama Viva: corpo a corpo que queima e deixa rastro de fogo enquanto anda
    MELEE(m, dt);
    if (m.moving && G.areas.length < 30) { m.trailT = (m.trailT || 0) - dt; if (m.trailT <= 0) { m.trailT = .7; area({ x: m.x, y: m.y, r: 8, life: 2.2, color: 0xff7a3a, owner: 'm', burn: m.atk * .08, tick: .5 }); } }
  },
  totem(m, dt) { // Olho Flamejante: fica atrás, dá escudo de 25% da vida aos aliados na aura a cada 6 s e atira bolas de fogo
    m.shT = (m.shT === undefined ? 1 : m.shT) - dt;
    if (m.shT <= 0) { m.shT = 6; let n = 0; for (const o of G.mobs) if (!o.dead && o !== m && !o.def.boss && Math.hypot(o.x - m.x, o.y - m.y) < 90) { o.shieldHp = Math.max(o.shieldHp || 0, Math.round(o.maxhp * .25)); o.shieldT = 6; n++; } if (n) { ringFx(m.x, m.y, 90, 0xffb050, .5); floatText(m.x, m.y - m.h - 6, 'Escudo!', '#ffd98a', .8); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: m.wa, speed: 140, range: 170, owner: 'm', fx: 'p_fire', scale: .7, glow: 1, src: m, mult: 1, dtype: 'mag' }); sfx('fire', .4); } return; }
    if (m.dp < 100) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 150) moveMob(m, P.x, P.y, mobSpd(m), dt, 140);
    else if (m.cd <= 0 && los(m.x, m.y - 6, P.x, P.y - 6)) { m.wa = m.ap; windup(m, m.def.wind, 'line', { a: m.wa, len: Math.min(m.dp + 20, 170), w: 8, color: 0xff7a3a }); }
  },
  rex_mini(m, dt) { // Rex das Dunas: investidas e um rugido em cone que atordoa 1 s
    if (m.state === 'roar') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = 1; if (inCone(m.x, m.y - 2, m.wa, .7, 90) && P.inv <= 0) { hurtPlayer(m, .8, 'fis'); applyP('stun', 1); floatText(P.x, P.y - 26, 'Atordoado!', '#ffe45c'); } fxPlay('boost', m.x, m.y - 14, { scale: 1.5, tint: 0xffd27a }); G.shake = .3; sfx('roar'); } return; }
    if (m.roarAt === undefined) m.roarAt = G.time + 3; // relógio do jogo: o atordoamento da investida na parede não segura o rugido
    if (G.time >= m.roarAt && m.state === 'chase' && m.dp < 90) { m.roarAt = G.time + 9; m.state = 'roar'; m.wa = m.ap; const life = DIFFS[m.diff || P.diff].wind || 1; m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .7, r: 90, life, color: 0xffd27a, owner: m }); return; }
    AI.charge(m, dt);
  },
  dragon_mini(m, dt) { // Dragão Jovem: leque de 5 bolas de fogo e mergulho em linha que queima
    if (m.state === 'diveW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .45; m.hitP = 0; } return; }
    if (m.state === 'dash') { m.t -= dt; moveEnt(m, Math.cos(m.ca) * 260 * dt, Math.sin(m.ca) * 260 * dt, 6, 1); if (Math.random() < dt * 30) burst(m.x, m.y - 6, 0xff7a3a, 1, 20, 10, .4, 2); if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; hurtPlayer(m, 1.5, 'mag'); } if (m.t <= 0) { m.state = 'chase'; m.cd = 1.2; } return; }
    if (m.diveAt === undefined) m.diveAt = G.time + 4;
    if (G.time >= m.diveAt && m.state === 'chase' && m.dp < 130) { m.diveAt = G.time + 7; m.ca = m.ap; m.state = 'diveW'; const life = .8 * (DIFFS[m.diff || P.diff].wind || 1); m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 117, w: 2 * (m.r + 6), life, color: 0xff7a3a, owner: m }); return; }
    AI.fan(m, dt);
  },
  necro(m, dt) {
    if (m.state === 'raise') { m.t -= dt; if (m.t <= 0) { m.channel = 0; m.state = 'chase'; m.cd = 1.5; let n = 0; for (const c of G.corpses) { if (n >= 2 || Math.hypot(c.x - m.x, c.y - m.y) > 120) continue; const s = makeMob(c.type, c.lvl, c.x, c.y, { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); burst(c.x, c.y - 8, 0x9b4ca3, 10, 30, 40); c.t = 0; n++; } if (n) floatText(m.x, m.y - m.h, 'Erguei-vos!', '#d176d0'); } return; }
    m.raiseCd = (m.raiseCd || 3) - dt;
    if (m.raiseCd <= 0 && G.corpses.some(c => Math.hypot(c.x - m.x, c.y - m.y) < 120)) { m.raiseCd = 8; m.state = 'raise'; m.t = 1.6; m.channel = 1; m.chDmg = 0; m.chTele = tele('circle', { x: m.x, y: m.y, r: 30, life: 1.6, color: 0x9b4ca3, follow: m, owner: m }); return; }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; shoot({ x: m.x, y: m.y - 10, a: Math.atan2(P.y - m.y, P.x - m.x), speed: 150, range: 160, owner: 'm', fx: 'p_energy', tint: 0xb070ff, scale: .8, src: m, mult: 1, dtype: 'mag', glow: 1 }); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 120) moveMob(m, P.x, P.y, mobSpd(m), dt, 110);
    else if (m.cd <= 0) windup(m, m.def.wind, 'line', { a: m.ap, len: 130, w: 8, color: 0x9b4ca3 });
  }
};
/* ---------- chefes ---------- */
/* troca o desenho do chefe por outra folha (Bruxa-Mãe a pé, Lich em forma espectral) sem recriar o monstro */
function bossMorph(m, key, sscale) {
  const s = m.sprite, a = NAJ.actors[key]; if (!s || !s.active || !a) return;
  s.bpose = null; s.stop(); s.setTexture(key, 0); s.akey = key; s.akind = a.kind; s.amode = ''; s.setFlipX(false);
  if (a.kind === 'boss') s.play(key + '_i'); m.akey = key; m.sscale = sscale; s.setScale(sscale);
}
/* poeira nos passos dos chefes grandes */
function bossDust(m, dt) { if (!m.moving) return; m.dustT = (m.dustT || 0) - dt; if (m.dustT <= 0) { m.dustT = .28; burst(m.x + rand(-6, 6) * m.scale * .5, m.y, 0xa39a8a, 3, 16, 8, .45, 1); } }
function bossPhase(m) { const f = m.hp / m.maxhp; const ph = f < .34 ? 2 : f < .67 ? 1 : 0; if (ph > m.phase) { m.phase = ph; m.onPhase && m.onPhase(ph); floatText(m.x, m.y - m.h - 10, 'Fase ' + (ph + 1), '#feae34', 1.3); G.shake = .4; } return ph; }
function rainCircles(n, r, col, life, dmgMult, fx, spread = 70) { for (let i = 0; i < n; i++) { const x = P.x + rand(-spread, spread), y = P.y + rand(-spread * .7, spread * .7); tele('circle', { x, y, r, life: life + rand(0, .3), color: col, done: () => { if (Math.hypot(P.x - x, P.y - y) < r + PR) { hurtPlayer(G.boss, dmgMult, G.boss ? G.boss.def.dmg || 'fis' : 'fis'); fx && fx(); } burst(x, y, col, 6, 40, 30); } }); } }
Object.assign(AI, {
  boss_gosma(m, dt) {
    const ph = bossPhase(m);
    if (!m.onPhase) m.onPhase = () => { for (let i = 0; i < 4; i++) { const s = makeMob('gosma', 5, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1 }); s.state = 'chase'; } };
    m.rainT = (m.rainT === undefined ? 6 : m.rainT) - dt;
    if (m.rainT <= 0 && m.state === 'chase') { m.rainT = ph === 2 ? 6 : 9; rainCircles(5 + ph * 2, 14, 0x69ffd4, 1.1, .9, () => applyP('slow', 2)); sfx('splash'); }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'hop'; m.t = .5; m.hfrom = { x: m.x, y: m.y }; bossPose(m.sprite, 'jump', 500); } return; }
    if (m.state === 'hop') { m.t -= dt; const f = 1 - m.t / .5; m.x = lerp(m.hfrom.x, m.tx, f); m.y = lerp(m.hfrom.y, m.ty, f); m.zoff = Math.sin(f * Math.PI) * 30; if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = ph === 2 ? 1 : 1.6; if (m.tk) { m.tk.cancel = 1; m.tk = null; } if (Math.hypot(P.x - m.x, P.y - m.y) < 40) hurtPlayer(m, 1.5, 'fis'); ringFx(m.x, m.y, 40, 0x69ffd4); G.shake = .35; burst(m.x, m.y, 0x69ffd4, 16, 80, 40); sfx('boom'); } return; }
    if (m.cd <= 0) { m.tx = P.x; m.ty = P.y; const T = windup(m, ph === 2 ? .7 : .95, 'circle', { x: m.tx, y: m.ty, r: 40 }); T.life += .5; T.tick = T => { if (m.state === 'hop' && T.life - T.t < .05) T.life = T.t + .05; }; } // o círculo fica até o pouso; antes sumia no começo do pulo, 0,5 s antes do impacto (decisão P3, 11/12/2026)
    else moveMob(m, P.x, P.y, mobSpd(m) * .6, dt, 30);
  },
  boss_aranha(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    m.sumT = (m.sumT === undefined ? 8 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = ph ? 11 : 15; for (let i = 0; i < 2 + ph; i++) { const s = makeMob('aranha', 10, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1, scale: .75 }); s.state = 'chase'; } floatText(m.x, m.y - m.h, 'Filhotes!', '#d176d0'); }
    m.poolT = (m.poolT === undefined ? 5 : m.poolT) - dt;
    if (m.poolT <= 0) { m.poolT = 7; rainCircles(3 + ph, 20, 0x9be15d, 1, .5, null, 60); for (let i = 0; i < 2; i++) { const x = P.x + rand(-40, 40), y = P.y + rand(-30, 30); tele('circle', { x, y, r: 22, life: .8, color: 0x9be15d, owner: m, done: () => area({ x, y, r: 22, life: 6, color: 0x9be15d, owner: 'm', poison: m.atk * .15, dmg: m.atk * .15 }) }); } } // poças de veneno com aviso de 0,8 s; antes surgiam embaixo do herói sem aviso e eram 68% a 95% do dano que o Mago recebia (decisão P1, 11/12/2026)
    if (m.state === 'web') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; const n = ph ? 5 : 3; for (let i = 0; i < n; i++) { const a = m.wa + (i - (n - 1) / 2) * .28; shoot({ x: m.x, y: m.y - 10, a, speed: 160, range: 170, owner: 'm', icon: 'teia', scale: .8, src: m, mult: .6, dtype: 'fis', onHitP: () => { applyP('root', 1.5); } }); } } return; }
    if (m.cd <= 0 && m.dp > 30) { m.state = 'web'; m.t = .6; m.wa = m.ap; m.tk = tele('cone', { x: m.x, y: m.y, a: m.wa, arc: ph ? .7 : .45, r: 150, life: .6, color: 0xe4edf9, owner: m }); return; }
    MELEE(m, dt, 34);
  },
  boss_golem(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    if (m.posture <= 0 && m.broken > 0) { m.broken -= dt; if (m.broken <= 0) m.posture = m.postureMax; return; }
    m.rockT = (m.rockT === undefined ? 5 : m.rockT) - dt;
    if (m.rockT <= 0) { m.rockT = ph ? 5 : 8; rainCircles(6 + ph * 3, 16, 0xa39a8a, 1.2, 1.2, null, 90); floatText(m.x, m.y - m.h, 'Desabamento!', '#c0cbdc'); }
    if (ph >= 1) { m.waveT = (m.waveT === undefined ? 4 : m.waveT) - dt; if (m.waveT <= 0) { m.waveT = ph === 2 ? 6 : 9; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 180, w: 8, life: 2.2, color: 0xfeae34, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 7 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.3, 'fis'); } } }); sfx('boom'); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd; if (Math.hypot(P.x - m.tx, P.y - m.ty) < 42) hurtPlayer(m, 1.6, 'fis'); ringFx(m.tx, m.ty, 42, 0xa39a8a); G.shake = .4; burst(m.tx, m.ty, 0x8b9bb4, 18, 80, 60); sfx('boom'); } return; }
    if (m.dp > 40) moveMob(m, P.x, P.y, mobSpd(m), dt, 34); else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 26; m.ty = m.y + Math.sin(a) * 26; windup(m, .9, 'circle', { x: m.tx, y: m.ty, r: 42 }); }
    if (m.posture < m.postureMax && m.lastHit > 5) m.posture = Math.min(m.postureMax, m.posture + 30 * dt);
  },
  boss_bruxa(m, dt) {
    const ph = bossPhase(m), A = G.map.arena;
    if (!m.onReset) m.onReset = () => { if (m.dismount) { m.dismount = 0; bossMorph(m, 'giantfrog', m.sscale0); } };
    if (!m.dismount && !m.rider && G.scene) { m.rider = actor(G.scene, 'shaman', m.x, m.y); m.rider.setScale(1); }
    if (m.rider && m.hp < m.maxhp * .5) { // o sapo cai
      const s = m.sprite, f = G.scene.add.sprite(s.x, s.y, 'giantfrog', 0).setOrigin(.5, 1).setScale(m.sscale).setDepth(m.y - 1).setFlipX(s.flipX).setTint(0x8a8a8a);
      G.scene.tweens.add({ targets: f, alpha: 0, y: f.y + 4, duration: 1100, onComplete: () => f.destroy() });
      fxPlay('smoke', m.x, m.y - 14, { scale: 2, depth: m.y + 1 }); burst(m.x, m.y - 8, 0x7bd389, 18, 70, 50);
      m.rider.destroy(); m.rider = null; m.dismount = 1; bossMorph(m, 'shaman', 2); m.tpT = 1.2;
      floatText(m.x, m.y - 34, 'O sapo caiu! A bruxa luta a pé.', '#7bd389', 1.3); sfx('roar'); G.shake = .3;
    }
    m.tpT = (m.tpT === undefined ? 5 : m.tpT) - dt;
    if (m.tpT <= 0) { m.tpT = (ph === 2 ? 4 : 6) * (m.dismount ? .75 : 1); burst(m.x, m.y - 10, 0x9b4ca3, 14, 50, 40); const a = rand(0, 6.28); m.x = A.x * 16 + 8 + Math.cos(a) * 80; m.y = A.y * 16 + 8 + Math.sin(a) * 60; burst(m.x, m.y - 10, 0x9b4ca3, 14, 50, 40); sfx('zap'); }
    m.sumT = (m.sumT === undefined ? 6 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = 14; for (let i = 0; i < 2 + (ph === 2 ? 1 : 0); i++) { const s = makeMob('sapo', 18, m.x + rand(-30, 30), m.y + rand(-20, 20), { minion: 1 }); s.state = 'chase'; } floatText(m.x, m.y - m.h, 'Venham, meus filhos!', '#7bd389'); }
    m.rainT = (m.rainT === undefined ? 3 : m.rainT) - dt;
    if (m.rainT <= 0) { m.rainT = ph ? 5 : 7; for (let i = 0; i < 3 + ph * 2; i++) { const x = P.x + rand(-70, 70), y = P.y + rand(-50, 50); tele('circle', { x, y, r: 20, life: 1.2, color: 0x9be15d, done: () => area({ x, y, r: 20, life: 5, color: 0x9be15d, owner: 'm', poison: m.atk * .12, dmg: m.atk * .2 }) }); } }
    if (m.selfHealCd === undefined) m.selfHealCd = 10; m.selfHealCd -= dt; /* recarga própria: antes dividia m.healCd com AI.healer, que descontava de novo no mesmo quadro (curava a cada ~6 s em vez de 12; ajuste 11/12/2026, item 4) */
    if (m.selfHealCd <= 0 && G.mobs.some(o => !o.dead && o.type === 'sapo')) { m.selfHealCd = 12; m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .04); floatText(m.x, m.y - m.h, '+cura', '#7bd389'); }
    AI.healer(m, dt);
  },
  boss_lich(m, dt) {
    const ph = bossPhase(m);
    if (!m.onReset) m.onReset = () => { if (m.spirit) { m.spirit = 0; m.crownOff = 0; bossMorph(m, 'sorcerer', m.sscale0); } };
    if (ph === 2 && !m.spirit && NAJ.actors.b_spirit) { m.spirit = 1; fxPlay('smoke', m.x, m.y - 14, { scale: 2, depth: m.y + 1 }); burst(m.x, m.y - 14, 0xb070ff, 22, 80, 60); bossMorph(m, 'b_spirit', 1); m.crownOff = 44; floatText(m.x, m.y - 50, 'Forma espectral!', '#d176d0', 1.3); sfx('roar'); G.shake = .35; }
    if (!m.onPhase) m.onPhase = p => { if (p === 1 && !m.phylDone) { m.invuln = 1; m.phyl = []; for (let k = 0; k < 2; k++) { const a = k * Math.PI + .6, x = m.home.x + Math.cos(a) * 80, y = m.home.y + Math.sin(a) * 50; const f = makeMob('ninho', 22, x, y, { minion: 1 }); f.def = Object.assign({}, MOBS.ninho, { name: 'Filactério', spr: 'filacterio', ai: 'static_x', drops: [] }); f.sprite.setFrame(fr('filacterio')); f.sscale = 1.6; f.maxhp = f.hp = Math.round(500 * DIFFS[P.diff].hp); f.phylOf = m; m.phyl.push(f); } G.toast('O Lich está protegido! Destrua os dois filactérios.'); } };
    m.sumT = (m.sumT === undefined ? 7 : m.sumT) - dt;
    if (m.sumT <= 0) { m.sumT = ph ? 12 : 16; for (let i = 0; i < 3; i++) { const s = makeMob(pick(['esq_escudo', 'esq_arco']), 22, m.x + rand(-50, 50), m.y + rand(-30, 30), { minion: 1 }); s.state = 'chase'; s.xp = Math.round(s.xp * .3); } floatText(m.x, m.y - m.h, 'Levantem-se!', '#d176d0'); }
    if (ph === 2) { m.ringT = (m.ringT === undefined ? 3 : m.ringT) - dt; if (m.ringT <= 0) { m.ringT = 6; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 200, w: 10, life: 2.4, color: 0x9b4ca3, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 8 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.4, 'mag'); applyP('silence', 2); } } }); } }
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (ph ? .75 : 1); const n = ph ? 5 : 3; for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 14, a: m.wa + (i - (n - 1) / 2) * .22, speed: 150, range: 200, owner: 'm', fx: 'p_energy', tint: 0xb070ff, scale: .9, src: m, mult: .8, dtype: 'mag', glow: 1 }); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 140) moveMob(m, P.x, P.y, mobSpd(m), dt, 120);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .7, 'cone', { a: m.wa, arc: .5, r: 160, color: 0x9b4ca3 }); }
  },
  /* ---------- chefes novos (ajuste 10/12/2026, item 11) ---------- */
  boss_ciclope(m, dt) {
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { endBeam(m); m.beamT = undefined; m.serpT = undefined; m.whirlT = undefined; };
    if (m.beam) { updateBeam(m, dt); return; }
    m.beamT = (m.beamT === undefined ? 4 : m.beamT) - dt; // raio do olho (duplo na fase 3)
    if (m.beamT <= 0 && m.state === 'chase') { m.beamT = ph === 2 ? 9 : 11; startBeam(m, ph === 2); return; }
    if (ph >= 1) { m.serpT = (m.serpT === undefined ? 1 : m.serpT) - dt; if (m.serpT <= 0) { m.serpT = 20; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'serpente').length; if (alive < 3) { summonAround(m, 'serpente', 3 - alive, 26, 50); let si = 0; for (const o of G.mobs) if (!o.dead && o.minion && o.type === 'serpente' && o.digT === undefined) o.digT = 2 + 1.6 * si++; /* uma de cada vez: antes as 3 emergiam juntas sob o herói */ floatText(m.x, m.y - m.h, 'Serpentes!', '#e8c890'); sfx('roar'); } } }
    if (ph === 2) { m.whirlT = (m.whirlT === undefined ? 2 : m.whirlT) - dt; if (m.whirlT <= 0) { m.whirlT = 9; spawnWhirls(m, 3); } }
    if (m.state === 'wind') { // pisão: área no chão e depois uma onda em anel
      m.t -= dt;
      if (m.t <= 0) {
        m.state = 'chase'; m.cd = m.def.cd * (ph ? .8 : 1); const x = m.tx, y = m.ty;
        if (Math.hypot(P.x - x, P.y - y) < 46 + PR && P.inv <= 0) { hurtPlayer(m, 1.5, 'fis'); const a = Math.atan2(P.y - y, P.x - x); P.pull = { x: P.x + Math.cos(a) * 34, y: P.y + Math.sin(a) * 34, t: .2 }; }
        let hit = 0; tele('ring', { x, y, r0: 46, r1: 130, w: 6, life: .9, color: 0xe8c890, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 6 && P.inv <= 0) { hit = 1; hurtPlayer(m, .7, 'fis'); } } });
        ringFx(x, y, 46, 0xe8c890); burst(x, y, 0xe8c890, 18, 80, 40); G.shake = .4; sfx('boom');
      }
      return;
    }
    if (m.dp > 44) moveMob(m, P.x, P.y, mobSpd(m), dt, 36);
    else if (m.cd <= 0) { const a = m.ap; m.tx = m.x + Math.cos(a) * 18; m.ty = m.y + Math.sin(a) * 18; windup(m, .9, 'circle', { x: m.tx, y: m.ty, r: 46, color: 0xe8c890 }); }
  },
  boss_chamas(m, dt) {
    const ph = bossPhase(m);
    if (!m.onReset) m.onReset = () => { flameMerge(m, null); m.splitT = undefined; m.lavaT = undefined; m.chT = undefined; m.metT = undefined; m.ringT = undefined; for (const A of G.areas) if (A.lavaOf === m) A.life = 0; };
    if (m.split) { updateSplit(m, dt); return; }
    m.metT = (m.metT === undefined ? 3 : m.metT) - dt; // chuva de meteoros
    if (m.metT <= 0 && m.state === 'chase') { m.metT = ph ? 6 : 8; rainCircles(5 + ph * 2, 18, 0xff7a3a, 1.1, 1, null, 80); floatText(m.x, m.y - m.h, 'Meteoros!', '#ff9a4a'); sfx('fire', .6); }
    m.ringT = (m.ringT === undefined ? 6 : m.ringT) - dt; // onda de fogo em anel
    if (m.ringT <= 0 && m.state === 'chase') { m.ringT = ph === 2 ? 7 : 10; const x = m.x, y = m.y; let hit = 0; tele('ring', { x, y, r0: 10, r1: 170, w: 8, life: 2.2, color: 0xff7a3a, tick: T => { if (!hit && T.cur && Math.abs(Math.hypot(P.x - x, P.y - y) - T.cur) < 7 && P.inv <= 0) { hit = 1; hurtPlayer(m, 1.2, 'mag'); } } }); sfx('boom', .6); }
    if (ph >= 1) { // fase 2: poças de lava que crescem e 2 Chamas Vivas
      m.lavaT = (m.lavaT === undefined ? 1 : m.lavaT) - dt;
      if (m.lavaT <= 0) { m.lavaT = 12; /* antes 9 s (decisão P2, 11/12/2026) */ for (let i = 0; i < 2; i++) { const x = P.x + rand(-50, 50), y = P.y + rand(-40, 40); tele('circle', { x, y, r: 14, life: 1, color: 0xff5a2a, done: () => { const A = area({ x, y, r: 10, rMax: 34, grow: 5, life: 12, color: 0xff5a2a, owner: 'm', dmg: m.atk * .25, burn: m.atk * .1, tick: .5 }); A.lavaOf = m; } }); } }
      m.chT = (m.chT === undefined ? 2 : m.chT) - dt;
      if (m.chT <= 0) { m.chT = 18; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'chama' && !o.fragOf).length; if (alive < 2) { summonAround(m, 'chama', 2 - alive, 28, 50); floatText(m.x, m.y - m.h, 'Chamas, a mim!', '#ff9a4a'); } }
    }
    if (ph === 2) { m.splitT = (m.splitT === undefined ? 2 : m.splitT) - dt; if (m.splitT <= 0 && m.state === 'chase') { m.splitT = 30; flameSplit(m); return; } } // fase 3: divisão
    if (m.state === 'wind') { m.t -= dt; if (m.t <= 0) { m.state = 'chase'; m.cd = m.def.cd * (ph ? .8 : 1); const n = 3; /* 3 bolas em todas as fases; nas fases 2 e 3 eram 5 e o Mago caía em 4 de 7 lutas (decisão P2, 11/12/2026) */ for (let i = 0; i < n; i++) shoot({ x: m.x, y: m.y - 20, a: m.wa + (i - (n - 1) / 2) * .24, speed: 150, range: 210, owner: 'm', fx: 'p_fire', scale: .9, glow: 1, src: m, mult: .8, dtype: 'mag' }); sfx('fire', .6); } return; }
    if (m.dp < 70) moveMob(m, m.x - Math.cos(m.ap) * 40, m.y - Math.sin(m.ap) * 40, mobSpd(m), dt);
    else if (m.dp > 140) moveMob(m, P.x, P.y, mobSpd(m), dt, 120);
    else if (m.cd <= 0) { m.wa = m.ap; windup(m, .7, 'cone', { a: m.wa, arc: .34 /* aviso do cone de 3 bolas */, r: 170, color: 0xff7a3a }); }
  },
  static_x() { }
});
/* raio do olho do Ciclope: aviso que já gira devagar (1,1 s × preparação da dificuldade), depois 1,4 s de raio ativo girando; fase 3 = dois raios opostos */
function startBeam(m, dbl) {
  const warn = 1.1 * (DIFFS[m.diff || P.diff].wind || 1), dir = chance(.5) ? 1 : -1;
  m.state = 'beam'; m.beam = { t: 0, warn, act: 1.4, base: m.ap, rot: (dbl ? .75 : .55) * dir, tickT: 0, tks: [] };
  for (const off of dbl ? [0, Math.PI] : [0]) m.beam.tks.push(tele('line', { x: m.x, y: m.y - 20, a: m.ap + off, len: 190, w: 14, life: warn + 1.4, color: 0xff5a3a, owner: m, off }));
  floatText(m.x, m.y - m.h - 8, 'Olho!', '#ff9a4a', 1); sfx('zap', .6);
}
function updateBeam(m, dt) {
  const B = m.beam; B.t += dt; const a = B.base + B.rot * B.t, on = B.t >= B.warn;
  if (B.tks.some(T => !G.tele.includes(T))) { endBeam(m); return; } // aviso sumiu (cancelado ou chefe resetou)
  for (const T of B.tks) { T.a = a + T.off; T.x = m.x; T.y = m.y - 20; if (on) T.color = 0xffd25a; }
  if (on) {
    B.tickT -= dt; if (B.tickT <= 0) { B.tickT = .25; if (P.inv <= 0 && B.tks.some(T => inLine(m.x, m.y - 20, T.a, 190, 14))) hurtPlayer(m, .45, 'mag', { noFlinch: 1 }); }
    if (Math.random() < dt * 24) for (const T of B.tks) { const d = rand(20, 190); burst(m.x + Math.cos(T.a) * d, m.y - 20 + Math.sin(T.a) * d, 0xffd25a, 1, 15, 10, .3, 2); }
  }
  if (B.t >= B.warn + B.act) endBeam(m);
}
function endBeam(m) { if (!m.beam) return; for (const T of m.beam.tks) T.cancel = 1; m.beam = null; if (m.state === 'beam') { m.state = 'chase'; m.cd = Math.max(m.cd, .8); } }
/* redemoinhos de areia (fase 3 do Ciclope): andam pela arena por 7 s; quem encosta é empurrado e leva dano leve */
function spawnWhirls(m, n, o = {}) { // o: col, txt (Tengu Rubro usa tornados claros)
  const A = G.map.arena; if (!A || !G.scene) return; const cx = A.x * 16 + 8, cy = A.y * 16 + 8, R = (A.r - 1) * 16;
  for (let i = 0; i < n; i++) {
    const g = G.scene.add.graphics().setDepth(3.05e5), w = { x: cx + rand(-90, 90), y: cy + rand(-70, 70), a: rand(0, 6.28), t: 0, hitT: 0 };
    G.fx.push({ g, upd: dt => {
      if (m.dead || m.state === 'return' || m.state === 'idle') return false;
      w.t += dt; w.a += rand(-1.5, 1.5) * dt; const tx = P.x - w.x, ty = P.y - w.y, td = Math.hypot(tx, ty) || 1;
      w.x += (Math.cos(w.a) * 30 + tx / td * 14) * dt; w.y += (Math.sin(w.a) * 22 + ty / td * 10) * dt;
      const dx = w.x - cx, dy = w.y - cy, dd = Math.hypot(dx, dy); if (dd > R) { w.x = cx + dx / dd * R; w.y = cy + dy / dd * R; w.a += Math.PI; }
      g.clear(); for (let k = 0; k < 3; k++) { g.lineStyle(2, o.col || 0xe8c890, .6 - k * .15); g.strokeEllipse(w.x, w.y - 6 - k * 7, 22 - k * 5 + Math.sin(w.t * 12 + k) * 2, 8 - k * 1.5); }
      w.hitT -= dt;
      if (w.hitT <= 0 && !P.dead && P.inv <= 0 && Math.hypot(P.x - w.x, P.y - w.y) < 16 + PR) { w.hitT = 1; hurtPlayer(m, .35, 'fis', { noFlinch: 1 }); const a = Math.atan2(P.y - w.y, P.x - w.x) + .8; P.pull = { x: P.x + Math.cos(a) * 40, y: P.y + Math.sin(a) * 40, t: .3 }; }
      if (Math.random() < dt * 10) burst(w.x + rand(-8, 8), w.y - rand(0, 20), o.col || 0xe8c890, 1, 20, 15, .4, 1);
      return w.t < 7;
    } });
  }
  floatText(m.x, m.y - m.h, o.txt || 'Tempestade de areia!', o.tcol || '#e8c890'); sfx('zap', .5);
}
/* fase 3 do Senhor das Chamas: vira 3 Fragmentos das Chamas (2,5% da vida dele cada). Apagar os 3 em 12 s tira 12% da vida dele e o atordoa 3 s;
   se sobrar algum, ele se recompõe com +20% da vida. Enquanto isso ele fica invisível e imune */
function flameSplit(m) {
  const A = G.map.arena, cx = A ? A.x * 16 + 8 : m.x, cy = A ? A.y * 16 + 8 : m.y;
  m.split = { t: 12, frags: [], sec: 12 }; m.invuln = 1; m.untargetable = 1; m.state = 'split'; if (m.tk) { m.tk.cancel = 1; m.tk = null; }
  fxPlay('explo', m.x, m.y - 16, { scale: 2.5 }); burst(m.x, m.y - 16, 0xff7a3a, 24, 90, 60); G.shake = .4; sfx('boom');
  for (let k = 0; k < 3; k++) {
    const a = k / 3 * Math.PI * 2 + rand(-.3, .3); let x = cx + Math.cos(a) * 70, y = cy + Math.sin(a) * 50; if (blocked(x, y, 5)) { x = cx; y = cy; }
    const f = makeMob('chama', 30, x, y, { minion: 1 });
    f.def = Object.assign({}, f.def, { name: 'Fragmento das Chamas', drops: [] }); f.maxhp = f.hp = Math.max(50, Math.round(m.maxhp / (m.hpx || 1) * .025)); /* sobre a vida sem o fator de 11/12: as 3 chamas em 12 s continuam possíveis */ f.state = 'chase'; f.xp = 0; f.fragOf = m; f.baseTint = 0xffd25a;
    m.split.frags.push(f);
  }
  G.toast('O Senhor das Chamas se dividiu! Apague as 3 chamas em 12 s.', 3000);
}
function updateSplit(m, dt) {
  const S = m.split; S.t -= dt;
  if (S.frags.every(f => f.dead)) { flameMerge(m, true); return; }
  if (S.t <= 0) { flameMerge(m, false); return; }
  if (Math.ceil(S.t) < S.sec) { S.sec = Math.ceil(S.t); if (S.sec <= 5) floatText(P.x, P.y - 34, S.sec + ' s', '#ffd25a', .9); }
}
function flameMerge(m, ok) {
  const S = m.split; if (!S) return; m.split = null; m.invuln = 0; m.untargetable = 0; m.state = 'chase'; m.cd = 1.5; m.lastHit = 0; /* os 12 s dividido e imune não contam como "sem acertá-lo" (antes, ao se recompor, reiniciava com a vida cheia se o herói estivesse fora da arena; 11/12/2026) */
  for (const f of S.frags) if (!f.dead) despawnMob(f);
  if (ok === null) return; // luta reiniciada
  fxPlay('explo', m.x, m.y - 16, { scale: 2 }); burst(m.x, m.y - 16, 0xffd25a, 20, 80, 60);
  if (ok) { const dmg = Math.round(m.maxhp * .12); floatText(m.x, m.y - m.h - 10, 'Apagado! −' + dmg, '#9fe2ff', 1.2); if (m.hp <= dmg) { killMob(m); return; } m.hp -= dmg; m.stun = 3; sfx('break'); }
  else { m.hp = Math.min(m.maxhp, m.hp + Math.round(m.maxhp * .2)); floatText(m.x, m.y - m.h - 10, 'Recomposto! +20%', '#ff6a5a', 1.2); sfx('roar'); G.shake = .4; }
}
/* afixos de elite novos (ajuste 10/12/2026, item 10) */
function affixTick(m, dt) {
  const A = m.affix;
  if (A.protetor) { m.protT = (m.protT === undefined ? 2 : m.protT) - dt; if (m.protT <= 0) { m.protT = 8; for (const o of G.mobs) if (!o.dead && !o.def.boss && Math.hypot(o.x - m.x, o.y - m.y) < 90) { o.shieldHp = Math.max(o.shieldHp || 0, Math.round(o.maxhp * .15)); o.shieldT = 6; } ringFx(m.x, m.y, 90, 0xffd98a, .5); floatText(m.x, m.y - m.h - 6, 'Proteção!', '#ffd98a', .8); } }
  if (A.teleportador && m.state === 'chase' && !m.def.static) { m.tpT2 = (m.tpT2 === undefined ? 3 : m.tpT2) - dt; if (m.tpT2 <= 0 && m.dp < 160) { m.tpT2 = 6; let x = 0, y = 0, livre = false; for (const da of [0, .7, -.7, 1.4, -1.4]) { const a = P.face + Math.PI + da; x = P.x + Math.cos(a) * 26; y = P.y + Math.sin(a) * 20; if (m.def.fly || !blocked(x, y, 5)) { livre = true; break; } } if (!livre) m.tpT2 = 1.5; else { burst(m.x, m.y - 8, 0xd176d0, 10, 40, 30); m.x = x; m.y = y; burst(x, y - 8, 0xd176d0, 10, 40, 30); m.cd = Math.max(m.cd, .6); floatText(x, y - m.h - 6, 'Atrás de você!', '#d176d0', .8); sfx('zap', .4); } } }
  if (A.invocador && !m.summoned && m.hp < m.maxhp * .5 && !['ambush', 'thief', 'nest', 'totem'].includes(m.def.ai)) { m.summoned = 1; summonAround(m, m.type, 2, Math.max(1, m.lvl - 2), 30); floatText(m.x, m.y - m.h - 6, 'Invocação!', '#b9b2ff', .9); }
}
/* gêiseres da Cratera (ajuste 10/12/2026, item 9): perto do herói a cada 4 a 7 s; aviso de 1 s (0,8 s no Pesadelo), depois coluna de fogo:
   12% da vida e queimadura. Nunca a menos de 6 ladrilhos de uma saída, 4 da chegada, 4 da pedra-guia ou dentro da arena (+4) */
function updateHazards(dt) {
  const m = G.map; if (!m || m.biome !== 'vulcao' || m.dg || !P || P.dead || G.mode !== 'play' || !G.scene) return;
  G.geyT = (G.geyT === undefined ? 3 : G.geyT) - dt; if (G.geyT > 0) return; G.geyT = rand(4, 7);
  for (let k = 0; k < 10; k++) {
    const x = P.x + rand(-70, 70), y = P.y + rand(-50, 50), tx = Math.floor(x / 16), ty = Math.floor(y / 16);
    if (!inb(m, tx, ty) || m.solid[ty * m.w + tx]) continue;
    if (m.exits.some(e => Math.hypot(e.x - tx, e.y - ty) < 6 || Math.hypot(e.ix - tx, e.iy - ty) < 4)) continue;
    if (m.waystone && Math.hypot(m.waystone.x - tx, m.waystone.y - ty) < 4) continue;
    if (m.arena && Math.hypot(m.arena.x - tx, m.arena.y - ty) < m.arena.r + 4) continue;
    const life = P.diff === 'pesadelo' ? .8 : 1;
    tele('circle', { x, y, r: 16, life, color: 0xff5a2a, done: () => {
      fxPlay('flam', x, y - 12, { scale: 1.3 }); burst(x, y - 10, 0xff7a3a, 14, 50, 90, .7, 2); sfx('fire', .5);
      if (!P.dead && P.inv <= 0 && Math.hypot(P.x - x, P.y - y) < 16 + PR) { if (hurtPlayer(null, 0, 'mag', { pct: .12 })) applyP('burn', 3, P.st.hp * .01); }
    } });
    return;
  }
}

function updateMob(m, dt) {
  if (m.dead) return;
  m.dp = Math.hypot(P.x - m.x, P.y - m.y); m.ap = Math.atan2(P.y - m.y, P.x - m.x);
  const far = m.dp > 420; m.sprite.setVisible(!far && !(m.untargetable && m.state !== 'hidden'));
  if (far && m.state === 'idle') return;
  m.anim += dt; m.moving = false; m.flash -= dt; m.lastHit += dt; m.cd -= dt; if (m.buff > 0) m.buff -= dt;
  if (m.dots.length && (m.invuln || m.def.hits)) m.dots = []; /* protegido: queimadura e veneno não passam (nem no Guaxinim Dourado, que conta acertos) */
  if (m.dots.length) { m.dotT -= dt; if (m.dotT <= 0) { m.dotT = .5; let tot = 0, col = '#ff9a4a'; for (const d of m.dots) { tot += d.dps * .5; d.t -= .5; col = d.col; } m.dots = m.dots.filter(d => d.t > 0); tot = Math.max(1, Math.round(tot)); m.hp -= tot; floatText(m.x, m.y - m.h * .8, tot, col, .8); if (m.hp <= 0) { killMob(m); return; } } }
  if (m.affix && m.affix.regenerante && m.lastHit > 3) m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .02 * dt);
  /* proteção do Lich: conferida a cada quadro, em qualquer estado (antes só dentro da IA, e o chefe podia ficar "Imune" para sempre) */
  if (m.invuln && !m.split && (!m.phyl || m.phyl.every(f => f.dead))) { // !m.split: na divisão do Senhor das Chamas a proteção é da própria divisão (auditoria 11/12, M2)
    m.invuln = 0; m.phylDone = 1; m.enraged = 1; G.toast(`${m.def.name}: vulnerável!`); G.shake = .5; }
  if (m.def.enrage && !m.enraged && m.hp < m.maxhp * .3) { m.enraged = 1; floatText(m.x, m.y - m.h - 6, 'Fúria!', '#ff6a5a', .9); }
  if (m.kx || m.ky) { moveEnt(m, m.kx * dt, m.ky * dt, Math.min(m.r, 6), m.def.fly); m.kx *= Math.pow(.02, dt); m.ky *= Math.pow(.02, dt); if (Math.abs(m.kx) + Math.abs(m.ky) < 3) m.kx = m.ky = 0; }
  if (m.slow > 0) m.slow -= dt; if (m.tauntT > 0) m.tauntT -= dt; if (m.lsT > 0) m.lsT -= dt; if (m.soaked > 0) m.soaked -= dt; if (m.weakT > 0) m.weakT -= dt; if (m.root > 0) m.root -= dt; if (m.guardBroken > 0 && m.def.ai !== 'shield') m.guardBroken -= dt;
  if (m.shieldT > 0) { m.shieldT -= dt; if (m.shieldT <= 0) m.shieldHp = 0; } if (m.blindT > 0) m.blindT -= dt;
  const disabled = m.stun > 0 || m.freeze > 0;
  if ((disabled || m.root > 0) && m.state === 'wind' && !m.def.static) cancelWind(m); // controle no meio da preparação cancela o golpe
  else if (disabled && ['roar', 'diveW', 'blow', 'fuse', 'beam'].includes(m.state)) cancelWind(m); // rugido, mergulho, sopro, pavio da caveira e raio do olho também
  if (m.affix && !disabled && m.state !== 'idle' && m.state !== 'return' && m.state !== 'hidden' && !P.dead) affixTick(m, dt);
  if (m.stun > 0) m.stun -= dt; if (m.freeze > 0) m.freeze -= dt;
  if (!disabled) {
    const safe = P.dead || G.map.id === 'vila';
    const dh = Math.hypot(m.x - m.home.x, m.y - m.home.y);
    const leash = m.def.boss && m.lastHit > 6 && Math.hypot(P.x - m.home.x, P.y - m.home.y) > 15 * 16; // chefe só reinicia se o herói sair da arena e ficar 6 s sem acertá-lo (antes o arqueiro que recuava atirando fazia o chefe voltar com a vida cheia)
    /* comuns e elites: sem limite de distância e sem cura (ajuste 6/12/2026, item 6). Se o herói fugir para além de 20 tiles, o monstro para onde está, com a vida que tem, e passa a vagar ali.
       Mini-chefe nunca desiste da perseguição (decisão do dono, 6/12/2026) */
    if (!m.def.boss && !m.def.mini && !m.encId && m.state === 'chase' && !safe && m.dp > 20 * 16) { /* monstro de encontro não desiste (senão a escolta travava esperando por ele) */ m.state = 'idle'; m.channel = 0; m.home = { x: m.x, y: m.y }; m.wp = null; m.wt = rand(2, 5); }
    if (m.state === 'idle') {
      m.wt -= dt; if (m.wt <= 0) { m.wp = { x: m.home.x + rand(-30, 30), y: m.home.y + rand(-24, 24) }; m.wt = rand(2, 5); }
      if (m.wp && !m.def.static && moveMob(m, m.wp.x, m.wp.y, mobSpd(m) * .35, dt, 2)) m.wp = null;
      if (!safe && m.dp < m.def.aggro * (m.elite ? 1.3 : 1) && (m.def.boss || m.dp < 40 || los(m.x, m.y - 4, P.x, P.y - 4))) aggroMob(m);
    } else if (m.state === 'return') {
      m.hp = Math.min(m.maxhp, m.hp + m.maxhp * .4 * dt); m.dots = [];
      /* preso na volta (parede ou decoração no caminho) por 3 s: vai direto para casa */
      if (!(dh < (m.retBest || 1e9) - 2)) m.retT = (m.retT || 0) + dt; else { m.retBest = dh; m.retT = 0; }
      if (m.retT > 3) { m.x = m.home.x; m.y = m.home.y; }
      if (m.retT > 3 || moveMob(m, m.home.x, m.home.y, mobSpd(m) * 1.4, dt, 3) || m.def.fly && dh < 4) { m.state = 'idle'; m.hp = m.maxhp; m.posture = m.postureMax; m.retT = 0; m.retBest = 0; if (m.def.boss) resetBossFight(m); }
    } else if (m.state !== 'hidden' && (safe || (leash && m.state === 'chase'))) { m.state = 'return'; m.channel = 0; }
    else if (m.tauntT > 0 && m.state === 'chase' && !(m.root > 0) && m.def.rng <= 40 && m.dp > 22 + m.r) moveMob(m, P.x, P.y, mobSpd(m) * 1.15, dt, 18 + m.r); /* provocado pelo Grito: o de corpo a corpo vem até o Guerreiro. Atirador continua atirando e enraizado não anda (auditoria 11/12/2026, M2 e M3) */
    else if ((G.decoy && sxLure(m, dt)) || (m.encGo && encLure(m, dt))) { /* miragem do conjunto Dunas; monstros de encontro atacam o cavalo de carga, o totem ou o menino */ }
    else if (!(m.root > 0) || m.def.static) (AI[m.def.ai] || AI.melee)(m, dt);
    if (m.def.boss && G.map.arena && m.state !== 'return') { const R = (G.map.arena.r + .5) * 16, ax = m.x - m.home.x, ay = m.y - m.home.y, ad = Math.hypot(ax, ay); if (ad > R) { m.x = m.home.x + ax / ad * R; m.y = m.home.y + ay / ad * R; } }
  }
  if (m.dead || !m.sprite.active) return; // morreu ou fugiu durante a própria IA (ladrão, reflexo da Égide)
  if (m.state === 'wind' && m.tk && !m.tk.follow && (m.tk.kind === 'cone' || m.tk.kind === 'line')) { m.tk.x = m.x; m.tk.y = m.y - (m.tk.kind === 'cone' ? 2 : 0); } // círculos miram um ponto fixo
  // sprite: animação em 4 direções; voadores flutuam, o resto não pula mais a cada passo
  const s = m.sprite, hover = m.def.fly ? Math.sin(m.anim * 6) * 2 + 4 : 0;
  s.setPosition(snap(m.x), snap(m.y - hover - (m.zoff || 0))).setDepth(m.y);
  if (m.state !== 'hidden' && s.akey) {
    const engaged = m.state === 'chase' || m.state === 'wind' || m.state === 'howl';
    const a = m.state === 'wind' || (engaged && !m.moving) ? m.ap : m.moving ? m.ma : null;
    if (a !== null && a !== undefined) m.d4 = dirOf(a, m.state === 'wind' ? null : m.d4);
    animate(s, m.d4, m.moving || m.state === 'dash' || m.state === 'dive');
  }
  const winding = (m.state === 'wind' || m.state === 'fuse' || m.state === 'roar' || m.state === 'diveW') && m.windLife;
  if (winding) { const f = clamp(1 - m.t / m.windLife, 0, 1); s.setScale(m.sscale * (1 + f * .1), m.sscale * (1 - f * .06)); } else s.setScale(m.sscale);
  if (m.flash > 0) s.setTintFill(0xffffff);
  else if (m.freeze > 0) s.setTint(0x9fe2ff); else if (m.stun > 0) s.setTint(0xfff09a); else if (winding && Math.sin(m.anim * (m.state === 'fuse' ? 40 : 30)) > 0) s.setTint(0xff8a8a);
  else if (m.shine > 0) { if (Math.sin(m.anim * 20) > 0) s.setTintFill(0xe4edf9); else s.clearTint(); }
  else if (m.shieldHp > 0) s.setTint(0xffe08a);
  else if (m.enraged) s.setTint(0xff9a9a); else if (m.slow > 0) s.setTint(0xa8d8ff); else if (m.buff > 0) s.setTint(0xffd27a); else if (m.elite && Math.sin(m.anim * 5) > .55) s.setTint(0xffe28a); else if (m.baseTint) s.setTint(m.baseTint); else s.clearTint();
  if (m.state !== 'hidden') { m.shadow.setPosition(snap(m.x), snap(m.y)); m.shadow.setVisible(s.visible); }
  if (m.crown) m.crown.setPosition(s.x, s.y - (m.crownOff ? m.crownOff : (ART.crownY[m.type] || 14) * m.sscale) + 2).setDepth(m.y + 1).setVisible(s.visible);
  if (m.rider) { const r = m.rider; r.setPosition(s.x + (s.flipX ? 2 : -2), s.y - 24 * m.sscale - (m.zoff || 0) * 0).setDepth(m.y + 1).setVisible(s.visible); animate(r, s.flipX ? 3 : 2, false); if (m.flash > 0) r.setTintFill(0xffffff); else r.clearTint(); }
  if (m.def.night) s.setAlpha(m.intangible ? .35 : isNight() ? 1 : .75);
  if (m.def.ai === 'totem' && G.scene) { // aura visível do Olho Flamejante
    if (!m.auraG) m.auraG = G.scene.add.graphics().setDepth(2.5);
    const g = m.auraG; g.clear(); if (s.visible) { g.lineStyle(1, 0xd8401a, .75 + .2 * Math.sin(m.anim * 4)); g.strokeCircle(m.x, m.y, 90); g.fillStyle(0xff7a2a, .1); /* mais forte: no deserto a aura laranja sumia na areia (auditoria 11/12, B6) */ g.fillCircle(m.x, m.y, 90); }
  }
  if (!m.def.static && m.dp < 170 && m.state !== 'idle' && m.state !== 'return' && m.state !== 'hidden') P.combatT = 0; // perseguido também é combate
}
/* água bloqueia o chão, mas projéteis passam por cima dela */
function overOnly(x, y) { return waterAt(x, y); }
function updateProjs(dt) {
  for (let i = G.projs.length - 1; i >= 0; i--) {
    const pr = G.projs[i];
    if (pr.target && !pr.target.dead && !pr.target.untargetable && pr.homing) { // curva mais fechada quanto mais perto: não fica orbitando o alvo
      const tx = pr.target.x - pr.x, ty = pr.target.y - pr.target.h * .4 - pr.y, td = Math.hypot(tx, ty), want = Math.atan2(ty, tx);
      const da = Math.atan2(Math.sin(want - pr.a), Math.cos(want - pr.a)), turn = pr.homing * (1 + 50 / Math.max(td, 8)) * dt;
      pr.a += td < 18 ? da : clamp(da, -turn, turn); pr.vx = Math.cos(pr.a); pr.vy = Math.sin(pr.a); if (pr.rot) pr.sprite.setRotation(pr.a + (pr.rotOff || 0));
    }
    const st = pr.speed * dt; pr.x += pr.vx * st; pr.y += pr.vy * st; pr.dist += st;
    pr.sprite.setPosition(pr.x, pr.y); if (!pr.rot) pr.sprite.angle += 6;
    if (pr.trail && Math.random() < .5) burst(pr.x, pr.y, pr.trail, 1, 10, 10, .3, 1);
    let done = false;
    if (pr.owner === 'p') {
      for (const m of G.mobs) {
        if (m.dead || pr.hit.has(m) || m.untargetable) continue;
        if (Math.hypot(m.x - pr.x, (m.y - m.h * .4) - pr.y) < m.r + pr.r + 3) {
          pr.hit.add(m);
          if (m.shine > 0 && pr.dtype === 'mag') { floatText(m.x, m.y - m.h, 'Refletido!', '#e4edf9'); shoot({ x: pr.x, y: pr.y, a: pr.a + Math.PI, speed: pr.speed, range: 160, owner: 'm', icon: pr.icon, fx: pr.fx, scale: pr.sprite.scaleX, src: m, mult: 1, dtype: 'mag', tint: 0xff8a8a }); done = true; break; }
          if (pr.aoe) { explode(pr); done = true; break; }
          hitMob(m, pr.mult * (pr.growHit ? 1 + pr.growHit * (pr.hit.size - 1) : 1), pr.dtype, pr.el, Object.assign({ skill: pr.skill }, pr.opts));
          if (!pr.pierce || (pr.pierceN !== undefined && --pr.pierceN < 0)) { done = true; break; }
        }
      }
    } else if (!P.dead && Math.hypot(P.x - pr.x, P.y - 6 - pr.y) < pr.r + 5) {
      if (P.inv <= 0) { hurtPlayer(pr.src && !pr.src.dead ? pr.src : null, pr.src && !pr.src.dead ? pr.mult : (pr.src ? pr.src.atk : 10), pr.dtype); pr.onHitP && pr.onHitP(); }
      done = true;
    }
    if (!done && (pr.dist > pr.range || pr.dist > 10 && solidAt(pr.x, pr.y + 7) && !overOnly(pr.x, pr.y + 7))) { if (pr.aoe) explode(pr); else if (pr.owner === 'p') burst(pr.x, pr.y, 0xe8d6a8, 3, 30, 20, .3, 1); done = true; }
    if (done) { pr.onEnd && pr.onEnd(pr); pr.sprite.destroy(); G.projs.splice(i, 1); }
  }
}
function updateTraps(dt) {
  for (let i = G.traps.length - 1; i >= 0; i--) {
    const t = G.traps[i]; t.t -= dt; let fired = false;
    for (const m of G.mobs) if (!m.dead && !m.def.fly && Math.hypot(m.x - t.x, m.y - t.y) < 10 + m.r) { hitMob(m, t.mult, 'fis', null, { root: 3, skill: 'armadilha', heavy: 1 }); fired = true; burst(t.x, t.y, 0xc0cbdc, 10, 40, 30); sfx('trap'); break; }
    if (fired || t.t <= 0) { t.spr.destroy(); G.traps.splice(i, 1); }
  }
  for (let i = G.corpses.length - 1; i >= 0; i--) { G.corpses[i].t -= dt; if (G.corpses[i].t <= 0) G.corpses.splice(i, 1); }
  for (let i = G.carcass.length - 1; i >= 0; i--) { const c = G.carcass[i]; c.t -= dt; if (c.t < 5) c.spr.setAlpha(Math.max(0, c.t / 5) * .9); if (c.t <= 0) removeCarcass(c); }
  for (let i = G.fires.length - 1; i >= 0; i--) { G.fires[i].t -= dt; if (G.fires[i].t <= 0) G.fires.splice(i, 1); }
}
function separateMobs() {
  const act = G.mobs.filter(m => !m.dead && m.state !== 'idle' && m.state !== 'hidden' && !m.def.static && !m.untargetable);
  for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) {
    const a = act[i], b = act[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), mn = (a.r + b.r) * .8;
    if (d < mn && d > .01) { const k = (mn - d) / 2 / d; if (!a.def.boss) moveEnt(a, -dx * k, -dy * k, 5, a.def.fly); if (!b.def.boss) moveEnt(b, dx * k, dy * k, 5, b.def.fly); }
  }
}

/* ---------- acampamentos e spawn ---------- */
function setupSpawns() {
  const m = G.map; G.mobs.forEach(o => { if (o.sprite) o.sprite.destroy(); if (o.shadow) o.shadow.destroy(); if (o.crown) o.crown.destroy(); });
  G.mobs = []; G.boss = null;
  if (m.id === 'vila') return;
  for (const c of m.camps) {
    c.alive = []; c.queue = [];
    const [type, n, l0, l1, , extra] = c.spec;
    for (let i = 0; i < n; i++) spawnInCamp(c, type, randi(l0, l1));
    if (extra) spawnInCamp(c, extra, randi(l0, l1) + (MOBS[extra].alpha ? 1 : 0));
  }
  for (const n of m.nodes) if (n.type === 'toco' && !n.depleted) makeAmbush(n);
  const R = REGIONS[m.id];
  if (R.boss && m.arena && !(G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] < BOSS_RESPAWN)) {
    const lvl = BOSS_LVL[R.boss];
    G.boss = makeMob(R.boss, lvl, m.arena.x * 16 + 8, m.arena.y * 16 + 8);
  }
  G.rareT = rand(60, 180);
}
function spawnInCamp(c, type, lvl, o = {}) {
  for (let k = 0; k < 12; k++) {
    const x = c.x * 16 + 8 + rand(-28, 28), y = c.y * 16 + 8 + rand(-24, 24);
    if (MOBS[type].fly || !blocked(x, y, 5)) { const m = makeMob(type, lvl, x, y, Object.assign({ camp: c }, o)); c.alive.push(m); return m; }
  }
}
function makeAmbush(n) { const m = makeMob('toco', randi(...REGIONS[G.map.id].lv), n.x * 16 + 8, n.y * 16 + 15, { camp: null }); m.node = n; n.fake = 1; G.scene.propLayer.removeTileAt(n.x, n.y); G.map.solid[n.y * G.map.w + n.x] = 1; m.home = { x: m.x, y: m.y }; }
function updateSpawns(dt) {
  const m = G.map; if (m.id === 'vila') return;
  if (!G.scene) return;
  const cam = G.scene.cameras.main.worldView;
  const offscreen = (x, y) => x < cam.x - 24 || x > cam.right + 24 || y < cam.y - 24 || y > cam.bottom + 24;
  for (const c of m.camps) {
    if (!c.queue.length || c.queue[0] > G.time) continue;
    const cx = c.x * 16 + 8, cy = c.y * 16 + 8;
    if (!offscreen(cx, cy)) { c.queue[0] = G.time + 2; continue; }
    c.queue.shift();
    const [type, , l0, l1, , extra] = c.spec;
    const t = extra && !c.alive.some(o => o.type === extra) && chance(.4) ? extra : type;
    spawnInCamp(c, t, randi(l0, l1));
  }
  for (const n of m.nodes) if (n.type === 'toco' && n.depleted && n.regrow && G.time > n.regrow && offscreen(n.x * 16, n.y * 16)) { n.depleted = 0; n.regrow = 0; makeAmbush(n); }
  const R = REGIONS[m.id];
  const MI = MINIS[m.id];
  if (MI) { // mini-chefe: aparece 1 a 3 min depois de chegar e volta 4 a 6 min depois de derrotado
    G.rareT -= dt;
    if (G.rareT <= 0) {
      G.rareT = rand(240, 360);
      if (!G.mobs.some(o => !o.dead && o.def.mini && !o.named) && Date.now() - ((P.miniDead || {})[m.id] || 0) > 300000) { // 5 min de tempo real após derrotado
        const c = pick(m.camps); if (offscreen(c.x * 16, c.y * 16)) { const r = makeMob(MI.base, MI.lvl, c.x * 16 + 8, c.y * 16 + 8, { mini: MI }); r.camp = null; G.toast(`Mini-chefe à solta: ${MI.name}!`, 3000); sfx('rare'); }
      }
    }
  }
  if (R.boss && !G.boss && m.arena && G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] > BOSS_RESPAWN) {
    const ax = m.arena.x * 16, ay = m.arena.y * 16; if (offscreen(ax, ay)) { const lvl = BOSS_LVL[R.boss]; G.boss = makeMob(R.boss, lvl, ax + 8, ay + 8); }
  }
  if (G.boss && G.boss.dead) G.boss = null;
  if (G.mobs.length > 160) G.mobs = G.mobs.filter(o => !o.dead);
}

/* ---------- ramos e Efeito de Mestre (ajuste 6/12/2026, itens 3 e 4) ---------- */
const m10 = id => mastery(id).l >= 10;
/* executa fn depois de sec segundos de jogo */
function later(sec, fn) { let t = 0; G.fx.push({ upd: dt => { t += dt; if (t >= sec) { fn(); return false; } return true; } }); }
/* congela (chefe só fica lento) e deixa Encharcado: conta como Água por 4 s (Raio ×1,5) */
function soak(m, frz) { if (m.def.boss) m.slow = Math.max(m.slow, 2); else m.freeze = Math.max(m.freeze, frz); m.soaked = 4; floatText(m.x, m.y - m.h - 12, m.def.boss ? 'Encharcado' : 'Congelado!', '#9fe2ff', .8); burst(m.x, m.y - m.h * .5, 0x9fe2ff, 6, 30, 30, .5, 2); }
const inFlag = () => P.flag && Math.hypot(P.x - P.flag.x, P.y - P.flag.y) < P.flag.r;
/* puxa os inimigos (não chefes) a até r px para perto de (x, y) */
/* Grito de Guerra provoca os monstros a até r px com linha de visão: os parados acordam e todos vêm até o Guerreiro por 3 s.
   Chefes, mini-chefes e monstros fixos não são provocados (ajuste 11/12/2026, sugestão extra aprovada) */
function tauntAround(r) { for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.mini && !m.def.static && m.state !== 'hidden' && m.state !== 'return' && Math.hypot(m.x - P.x, m.y - P.y) < r + m.r && los(m.x, m.y - 4, P.x, P.y - 4)) { if (m.state === 'idle') { aggroMob(m); floatText(m.x, m.y - m.h - 6, '!', '#feae34', .7); } m.tauntT = 3; } }
function pullTo(x, y, r, step) { for (const m of G.mobs) if (!m.dead && !m.def.boss && !m.def.static && Math.hypot(m.x - x, m.y - y) < r + m.r) { const d = Math.hypot(m.x - x, m.y - y), a = Math.atan2(y - m.y, x - m.x), s = Math.min(step, Math.max(0, d - 12)); moveEnt(m, Math.cos(a) * s, Math.sin(a) * s, Math.min(m.r, 6), m.def.fly); } }
/* Rolamento na maestria 10: fumaça de 2 s que deixa os inimigos 40% mais lentos */
function smokeCloud(x, y) { let t = 0; fxPlay('smoke', x, y - 6, { scale: 1.6, alpha: .8 }); G.fx.push({ upd: dt => { t += dt; if (t > .5 && t - dt <= .5) fxPlay('smoke', x, y - 6, { scale: 1.6, alpha: .7 }); for (const m of G.mobs) if (!m.dead && Math.hypot(m.x - x, m.y - y) < 36 + m.r) { m.lsT = .3; m.lsF = .6; } return t < 2; } }); }
function placeTrap(r, x, y) { const tr = { x, y, mult: SK.armadilha.mult(r) * mDmg('armadilha'), t: 30, spr: G.scene.add.sprite(x, y, 'atlas', fr('ND:16')).setDepth(2).setScale(.8 * mVis('armadilha')) }; G.traps.push(tr); mFlair('armadilha', x, y, 14, 0xe8d6a8); }
/* corpo do animal para esfolar: 30 s, no máximo 10 no mapa (ajuste 6/12/2026, item 8) */
function dropCarcass(m) {
  const s = m.sprite, spr = G.scene.add.sprite(m.x, m.y - 3, s.texture.key, s.frame.name).setScale(s.scaleX, s.scaleY).setAngle(90).setTint(0x8a7a70).setAlpha(.9).setDepth(m.y - 12);
  G.carcass.push({ type: m.type, name: m.def.name, x: m.x, y: m.y, t: 30, n: m.elite || m.def.mini ? 2 : 1, spr });
  while (G.carcass.length > 10) removeCarcass(G.carcass.find(c => !(G.channel && G.channel.carcass === c)) || G.carcass[0]); /* não tira o que está sendo esfolado */
}
function removeCarcass(c) { const i = G.carcass.indexOf(c); if (i >= 0) G.carcass.splice(i, 1); if (c.spr && c.spr.active) c.spr.destroy(); c.done = 1; }

/* ---- 03b_masmorras.js ---- */
/* ===== Masmorras (ajuste 10/12/2026, itens 12 e 13) =====
   Instância gerada a cada entrada: 6 salas em sequência (entrada, 3 de combate, 1 de desafio e a do chefe) e 50% de chance
   de uma sala de tesouro escondida. As portas fecham quando o herói entra numa sala e só abrem quando ela é vencida.
   O mapa da instância sai de G.maps ao sair; o save nunca guarda o herói dentro dela (volta para a porta, do lado de fora). */
const DG_CHEST_CD = 15 * 60000; // D5: baú do chefe uma vez a cada 15 min por masmorra
const DUNGEONS = {
  dg_toca: { name: 'Toca dos Guaxinins', lv: [8, 12], from: 'bosque', mouth: 0, theme: 'caverna', boss: 'guaxinim_rei', set: 'larapio', par: 420, dark: .55,
    pools: [['duende', 'rato', 'morcego'], ['toupeira', 'morcego', 'rato'], ['duende', 'toupeira', 'morcego']],
    tip: 'Uma toca cheia de guaxinins ladrões. O rei deles guarda tudo o que roubou da vila.' },
  dg_templo: { name: 'Templo Esquecido', lv: [18, 22], from: 'ruinas', mouth: 0, theme: 'templo', boss: 'samurai_rubro', set: 'guardiao', par: 480, dark: .45,
    pools: [['esq_escudo', 'esq_arco', 'espectro'], ['golem', 'esq_arco', 'espectro'], ['esq_escudo', 'golem', 'esq_arco']],
    tip: 'Um templo tomado por esqueletos. Dois samurais ainda guardam o salão principal.' },
  dg_tengu: { name: 'Ninho do Tengu', lv: [28, 30], from: 'vulcao', mouth: 1, theme: 'vulcao', boss: 'tengu_rubro', set: 'tengu', par: 540, dark: .4,
    pools: [['chama', 'lagarto_magma', 'tengu_menor'], ['fera_brasa', 'tengu_menor', 'dragaozinho'], ['tengu_menor', 'chama', 'fera_brasa']],
    tip: 'No alto da cratera, o Tengu Rubro treina seus discípulos no meio do fogo.' }
};
for (const [id, D] of Object.entries(DUNGEONS)) {
  const types = [...new Set(D.pools.flat())];
  REGIONS[id] = { name: D.name, sub: `Masmorra · nível ${D.lv[0]} a ${D.lv[1]}`, lv: D.lv, w: 78, h: 66, dg: 1, bossDg: D.boss, biome: D.theme, camps: types.map(t => [t, 1, D.lv[0], D.lv[1], 3]), nodes: {}, dark: D.dark };
}
const DG_COL = [[0, -2, 'NT:0', 'over'], [0, -1, 'NT:20', 'over'], [0, 0, 'NT:40']]; // coluna inteira do Templo (base sólida; fuste e topo por cima do herói)
const DG_THEME = {
  caverna: { biome: 'mina', rock: 0x6a6170, floor: (x, y) => { const h = hash2(x, y, 4); return h < .9 ? 'NL:429' : 'NL:' + (430 + Math.min(3, Math.floor((h - .9) * 40))); }, deco: ['ND:14', 'NH:511', 'NN:342', 'ND:15', 'NN:447'], trap: 0xc9a26a },
  templo: { biome: 'templo', rock: 0x9a8f80, floor: (x, y) => 'NL:' + (410 + Math.floor(hash2(x, y, 9) * 4)), deco: ['col', 'NT:41', 'col', 'ND:14'], trap: 0xd8d0ff },
  vulcao: { biome: 'vulcao', rock: 0x5a3a34, ftint: 0xd0a898, floor: () => 'NV:34', /* pedra do pacote é cinza-esverdeada: tom de basalto quente dentro do Ninho */ deco: ['NV:164', 'NV:167', 'NV:261', 'NV:262'], trap: 0xff7a3a }
};

/* ---------- gerador ---------- */
function genDungeon(id) {
  const D = DUNGEONS[id], T = DG_THEME[D.theme], S = G.dg && G.dg.id === id ? G.dg : { seed: 7, heroic: 0 }, rnd = mulberry(S.seed || 7);
  const CW = 26, CH = 22, W = CW * 3, H = CH * 3, m = newMap(id, W, H), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  m.dg = id; m.name = D.name; m.biome = T.biome;
  // caminho de 6 células vizinhas sem repetir
  let path = null;
  for (let tries = 0; tries < 300 && !path; tries++) {
    const p = [[ri(0, 2), ri(0, 2)]];
    while (p.length < 6) {
      const [cx, cy] = p[p.length - 1], nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([dx, dy]) => [cx + dx, cy + dy]).filter(([x, y]) => x >= 0 && y >= 0 && x < 3 && y < 3 && !p.some(q => q[0] === x && q[1] === y));
      if (!nb.length) break; p.push(nb[Math.floor(rnd() * nb.length)]);
    }
    if (p.length === 6) path = p;
  }
  const kinds = ['start', 'fight', 'fight', 'trap', 'fight', 'boss'];
  const rooms = path.map(([cx, cy], i) => {
    const k = kinds[i], w = k === 'boss' ? 19 : k === 'start' ? 11 : ri(13, 17), h = k === 'boss' ? 15 : k === 'start' ? 9 : ri(10, 13);
    return { i, k, cx, cy, w, h, x: cx * CW + ((CW - w) >> 1) + ri(-1, 1), y: cy * CH + ((CH - h) >> 1) + ri(-1, 1), state: k === 'start' ? 'done' : 'idle', doors: [], mobs: [], pool: i };
  });
  const open = new Uint8Array(W * H), O = (x, y) => { if (x > 1 && y > 1 && x < W - 2 && y < H - 2) open[y * W + x] = 1; };
  const fill = r => { for (let y = r.y; y < r.y + r.h; y++) for (let x = r.x; x < r.x + r.w; x++) O(x, y); };
  const corr = (a, b, wid) => { // corredor em L passando pela borda entre as duas células
    const ax = a.x + (a.w >> 1), ay = a.y + (a.h >> 1), bx = b.x + (b.w >> 1), by = b.y + (b.h >> 1), hw = wid >> 1;
    const seg = (x0, y0, x1, y1) => { for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++) for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++) for (let k = -hw; k <= hw; k++) { if (x0 === x1) O(x + k, y); else O(x, y + k); } };
    if (a.cy === b.cy) { const mx = Math.max(a.cx, b.cx) * CW; seg(ax, ay, mx, ay); seg(mx, ay, mx, by); seg(mx, by, bx, by); }
    else { const my = Math.max(a.cy, b.cy) * CH; seg(ax, ay, ax, my); seg(ax, my, bx, my); seg(bx, my, bx, by); }
  };
  rooms.forEach(fill);
  for (let i = 0; i < 5; i++) corr(rooms[i], rooms[i + 1], 3);
  if (rnd() < .5) { // sala de tesouro escondida: corredor estreito saindo de uma sala do meio
    const cand = [];
    for (let cy = 0; cy < 3; cy++) for (let cx = 0; cx < 3; cx++) if (!path.some(p => p[0] === cx && p[1] === cy)) for (const r of rooms) if (r.i >= 1 && r.i <= 4 && Math.abs(r.cx - cx) + Math.abs(r.cy - cy) === 1) cand.push([cx, cy, r]);
    if (cand.length) { const [cx, cy, par] = cand[Math.floor(rnd() * cand.length)], t = { i: 6, k: 'treasure', cx, cy, w: 7, h: 6, state: 'done', doors: [], mobs: [] }; t.x = cx * CW + ((CW - 7) >> 1); t.y = cy * CH + ((CH - 6) >> 1); rooms.push(t); fill(t); corr(par, t, 1); }
  }
  // portas: corredor que encosta na borda de fora de cada sala
  for (const r of rooms) {
    if (r.k === 'start' || r.k === 'treasure') continue;
    for (let y = r.y - 1; y <= r.y + r.h; y++) for (let x = r.x - 1; x <= r.x + r.w; x++) {
      const edge = x === r.x - 1 || x === r.x + r.w || y === r.y - 1 || y === r.y + r.h; if (edge && open[y * W + x]) r.doors.push([x, y]);
    }
  }
  // lava (só no Ninho): poça pequena num canto das salas de combate
  const lava = new Uint8Array(W * H);
  if (D.theme === 'vulcao') for (const r of rooms) if (r.k === 'fight' && rnd() < .8) {
    const lw = ri(2, 3), lh = 2, lx = rnd() < .5 ? r.x + 2 : r.x + r.w - 2 - lw, ly = rnd() < .5 ? r.y + 2 : r.y + r.h - 2 - lh;
    for (let y = ly; y < ly + lh; y++) for (let x = lx; x < lx + lw; x++) lava[y * W + x] = 1;
  }
  // chão e paredes (mesmo desenho da Mina: face do penhasco logo acima do chão e topo de rocha com borda)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x;
    if (open[i]) {
      m.ground[i] = T.floor(x, y); if (T.ftint) m.gtint[i] = T.ftint;
      if (lava[i] && ATLAS.auto.lava) { m.ground[i] = blobTile('lava', lava, W, H, x, y); m.gtint[i] = 0; m.water[i] = 1; m.solid[i] = 1; if (hash2(x, y, 5) < .35) m.lights.push({ x, y, r: 28, flick: 1 }); }
    } else {
      const b1 = y + 1 < H && open[(y + 1) * W + x], b2 = y + 2 < H && open[(y + 2) * W + x];
      m.ground[i] = b1 ? 'NR:45' : b2 ? 'NR:25' : null; m.solid[i] = 1;
    }
  }
  if (ATLAS.auto.rock) {
    const rock = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) rock[i] = !open[i] && m.ground[i] === null ? 1 : 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (rock[i]) { m.ground[i] = blobTile('rock', rock, W, H, x, y); m.gtint[i] = T.rock; } }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (m.ground[i] === 'NR:45' || m.ground[i] === 'NR:25') m.gtint[i] = T.rock; }
  const st = rooms[0], cx0 = st.x + (st.w >> 1), cy0 = st.y + (st.h >> 1);
  // escada de saída na sala inicial
  m.dgOut = { x: cx0, y: st.y }; setProp(m, cx0, st.y, 'NE:198', 1); m.lights.push({ x: cx0, y: st.y + 1, r: 56 });
  m.spawn = { x: cx0, y: cy0 + 1 };
  // tochas nas salas
  for (const r of rooms) {
    const pts = r.k === 'treasure' ? [[r.x, r.y]] : [[r.x, r.y], [r.x + r.w - 1, r.y], [r.x, r.y + r.h - 1], [r.x + r.w - 1, r.y + r.h - 1]];
    for (const [x, y] of pts) { if (m.props[y * W + x] || r.doors.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 1)) continue; setProp(m, x, y, 'fogueira', 1); m.lights.push({ x, y, r: 54, flick: 1 }); }
  }
  // decoração solta (longe das portas e do centro)
  for (const r of rooms) {
    if (r.k === 'boss' || r.k === 'start' || r.k === 'treasure') continue;
    for (let k = 0, tries = 0; k < 3 && tries < 40; tries++) {
      const x = r.x + 2 + Math.floor(rnd() * (r.w - 4)), y = r.y + 2 + Math.floor(rnd() * (r.h - 4)), i = y * W + x;
      if (m.solid[i] || m.props[i] || Math.abs(x - (r.x + r.w / 2)) < 3 && Math.abs(y - (r.y + r.h / 2)) < 3 || r.doors.some(([dx, dy]) => Math.hypot(dx - x, dy - y) < 3)) continue;
      const dk = T.deco[Math.floor(rnd() * T.deco.length)];
      if (dk === 'col') { if (r.k === 'trap' || y - 2 < r.y || m.props[i - W] || m.props[i - 2 * W] || m.over[i - W] || m.over[i - 2 * W]) continue; placeTall(m, x, y, DG_COL, 1); }
      else setProp(m, x, y, dk, 1);
      k++;
    }
  }
  // sala de desafio: 3 alavancas e espinhos decorativos no chão
  m.levers = []; m.chests = [];
  for (const r of rooms) if (r.k === 'trap') {
    const ly = r.y + 1, xs = [r.x + 2, r.x + (r.w >> 1), r.x + r.w - 3];
    xs.forEach((x, j) => { const y = j === 1 ? r.y + r.h - 2 : ly; setProp(m, x, y, 'ND:27', 1); m.levers.push({ x, y, on: 0, room: r.i }); });
    r.levers = m.levers.filter(L => L.room === r.i);
    if (D.theme === 'templo') { // colunas que atiram dardos, encostadas nas paredes da esquerda e da direita
      r.shooters = [];
      for (let y = r.y + 3; y < r.y + r.h - 1; y += 3) for (const x of [r.x, r.x + r.w - 1]) { // a coluna ocupa 3 ladrilhos: de 3 em 3 para não encavalar
        const i = y * W + x; if (m.props[i] || m.solid[i] || r.doors.some(([dx, dy]) => Math.abs(dx - x) + Math.abs(dy - y) <= 2) || m.levers.some(L => Math.abs(L.x - x) + Math.abs(L.y - y) <= 1)) continue;
        placeTall(m, x, y, DG_COL, 1); r.shooters.push({ x, y, side: x === r.x ? 1 : -1 });
      }
    }
    for (let k = 0; k < 8; k++) { const x = r.x + 1 + Math.floor(rnd() * (r.w - 2)), y = r.y + 1 + Math.floor(rnd() * (r.h - 2)), i = y * W + x; if (!m.props[i] && !m.solid[i]) setProp(m, x, y, 'ND:16', 0); }
  }
  for (const r of rooms) if (r.k === 'treasure') { const x = r.x + (r.w >> 1), y = r.y + (r.h >> 1); setProp(m, x, y, 'NE:19', 1); m.chests.push({ x, y, big: 0, open: 0 }); }
  const B = rooms.find(r => r.k === 'boss'); m.arena = { x: B.x + (B.w >> 1), y: B.y + (B.h >> 1), r: Math.min(B.w, B.h) / 2 };
  m.rooms = rooms; m.camps = []; m.exits = [];
  return m;
}

/* ---------- entrada no mundo (boca de caverna fixa na região) ---------- */
const DG_MOUTH = [[84, 85, 86, 96, 97, 98, 108, 109, 110], [87, 88, 89, 99, 100, 101, 111, 112, 113]];
function placeDungeonMouth(m) {
  const id = Object.keys(DUNGEONS).find(k => DUNGEONS[k].from === m.id); if (!id || !ATLAS.offsets.NX) return;
  const W = m.w, H = m.h, ws = m.waystone || m.spawn; if (!ws) return;
  // só onde o herói chega andando a partir da pedra-guia
  const reach = new Uint8Array(W * H), q = [[ws.x, ws.y + 1]];
  while (q.length) { const [x, y] = q.pop(); if (!inb(m, x, y)) continue; const i = y * W + x; if (reach[i] || m.solid[i]) continue; reach[i] = 1; q.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  const occ = new Uint8Array(W * H); for (const n of m.nodes) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (inb(m, n.x + dx, n.y + dy)) occ[(n.y + dy) * W + n.x + dx] = 1;
  let best = null;
  for (let y = 4; y < H - 6; y++) for (let x = 3; x < W - 6; x++) {
    const d = Math.hypot(x + 1 - ws.x, y - ws.y); if (d < 12 || d > 34) continue;
    if (m.exits.some(e => Math.hypot(e.ix - x, e.iy - y) < 8) || (m.arena && Math.hypot(m.arena.x - x, m.arena.y - y) < m.arena.r + 6)) continue;
    let ok = true;
    for (let yy = y - 3; yy <= y + 3 && ok; yy++) for (let xx = x - 1; xx <= x + 3 && ok; xx++) { const i = yy * W + xx; if (!inb(m, xx, yy) || m.solid[i] || m.water[i] || m.props[i] || m.over[i] || occ[i] || m.path[i] && yy <= y) ok = false; }
    if (!ok || !reach[(y + 2) * W + x + 1]) continue;
    const sc = Math.abs(d - 20) + hash2(x, y, 3) * 4; if (!best || sc < best.sc) best = { x, y, sc };
  }
  if (!best) return;
  const t = DG_MOUTH[DUNGEONS[id].mouth], { x, y } = best;
  placeTall(m, x, y, [[0, -2, 'NX:' + t[0], 'over'], [1, -2, 'NX:' + t[1], 'over'], [2, -2, 'NX:' + t[2], 'over'], [0, -1, 'NX:' + t[3]], [1, -1, 'NX:' + t[4]], [2, -1, 'NX:' + t[5]], [0, 0, 'NX:' + t[6]], [1, 0, 'NX:' + t[7]], [2, 0, 'NX:' + t[8]]], 1);
  m.dgIn = { id, x: x + 1, y }; m.lights.push({ x: x + 1, y: y + 1, r: 40 });
}

/* ---------- regras da instância ---------- */
G.dg = null;
const dgRec = id => (P.dg[id] = P.dg[id] || { n: 0, h: 0, last: 0, lastS: 0, best: 0, medal: 0, seen: 0 });
const dgLeft = (id, k = 'last') => Math.max(0, DG_CHEST_CD - (Date.now() - (dgRec(id)[k] || 0)));
const dgLvl = () => { const D = DUNGEONS[G.dg.id]; return clamp(P.lvl, D.lv[0], D.lv[1]) + (G.dg.heroic ? 2 : 0); };
function dgBuff(mb) { // Heroico: +2 níveis (no dgLvl), vida ×1,4, dano ×1,25 e elites com 2 afixos
  if (!G.dg || !G.dg.heroic) return mb;
  mb.maxhp = mb.hp = Math.round(mb.maxhp * 1.4); mb.atk *= 1.25;
  if (mb.elite && Object.keys(mb.elite).length < 2) { const ks = Object.keys(AFFIX).filter(k => !mb.elite[k] && k !== 'blindado' && k !== 'rapido'); mb.elite[pick(ks)] = 1; }
  return mb;
}
function dgEnter(id, heroic) {
  if (G.changing || !P || P.dead || !G.map || G.map.dg) return;
  if (heroic && !dgRec(id).n) return G.toast('Vença o modo Normal primeiro.');
  G.dg = { id, heroic: heroic ? 1 : 0, seed: (Date.now() % 2147483000) + 1, t0: null, falls: 0, hits: 0, got: [], done: 0 };
  delete G.maps[id]; G.closeAll(); G.gotoRegion(id, 'dg');
}
function dgLeave() {
  if (!G.dg || G.changing) return; const id = G.dg.id, D = DUNGEONS[id];
  G.dg = null; if (G.panel) G.closeAll();
  G.gotoRegion(D.from, 'dgout'); delete G.maps[id];
}
function dgExit() { // escada da sala inicial: sair sem terminar perde o progresso (pede confirmação com um segundo toque)
  if (!G.dg) return;
  if (!G.dg.done && G.time - (G.dg.askT ?? -9) > 3) { G.dg.askT = G.time; G.toast('Sair agora perde o progresso desta masmorra. Toque de novo para sair.', 3000); return; }
  dgLeave();
}
function dgInside(o, r, pad = 0) { const tx = o.x / 16, ty = (o.y - 4) / 16; return tx > r.x - pad && tx < r.x + r.w + pad && ty > r.y - pad && ty < r.y + r.h + pad; }
function dgDoors(r, close) {
  const m = G.map, sc = G.scene;
  for (const [x, y] of r.doors) {
    const i = y * m.w + x;
    if (close) { m.solid[i] = 1; m.props[i] = 'NE:181'; if (sc && sc.propLayer) sc.propLayer.putTileAt(fr('NE:181'), x, y); }
    else { m.solid[i] = 0; m.props[i] = null; if (sc && sc.propLayer) sc.propLayer.removeTileAt(x, y); }
  }
}
function dgSpot(r, minD = 56) {
  for (let k = 0; k < 40; k++) {
    const x = (r.x + 1.5 + Math.random() * (r.w - 3)) * 16, y = (r.y + 1.5 + Math.random() * (r.h - 3)) * 16;
    if (!blocked(x, y, 6) && Math.hypot(x - P.x, y - P.y) > minD) return { x, y };
  }
  return { x: (r.x + r.w / 2) * 16, y: (r.y + r.h / 2) * 16 };
}
function dgWave(r) {
  const D = DUNGEONS[G.dg.id], pool = D.pools[r.pool % D.pools.length], last = r.wave === r.waves - 1, n = (G.dg.heroic ? 4 : 3) + (r.wave > 0 ? 1 : 0);
  for (let k = 0; k < n; k++) {
    const t = pool[(k + r.wave) % pool.length], p = dgSpot(r), mb = makeMob(t, dgLvl(), p.x, p.y, last && k === 0 ? { elite: 1, camp: null } : { camp: null });
    dgBuff(mb); mb.state = MOBS[t].ai === 'ambush' ? mb.state : 'chase'; mb.dgR = r.i; r.mobs.push(mb); fxPlay('smoke', p.x, p.y - 8, { scale: 1.2 }); burst(p.x, p.y - 6, 0xb9b2ff, 8, 40, 30);
  }
  sfx('roar', .4);
}
function dgStart(r) {
  r.state = 'active'; r.mobs = []; dgDoors(r, true); G.shake = .15; sfx('break', .6);
  if (r.k === 'fight') { r.wave = 0; r.waves = 3; /* robô 11/12: com 2 ondas a masmorra acabava em 1,5 a 5 min */ r.next = 0; dgWave(r); G.toast(`As portas se fecharam! Vença ${r.waves} ondas.`, 2200); }
  else if (r.k === 'trap') { r.timer = 60; r.trapT = 1.4; for (const L of r.levers) dgLever(L, 0); G.toast(r.shooters ? 'Desafio: acenda as 3 lanternas em 60 s. Cuidado com os dardos das colunas!' : 'Desafio: acenda as 3 lanternas em 60 s. Cuidado com as armadilhas!', 3200); }
  else if (r.k === 'boss') {
    const D = DUNGEONS[G.dg.id], cx = (r.x + r.w / 2) * 16, cy = (r.y + r.h / 2) * 16, b = makeMob(D.boss, dgLvl() + 1, cx, cy, { camp: null });
    dgBuff(b); b.state = 'chase'; b.dgR = r.i; r.mobs.push(b); G.boss = b;
    G.music(MOBS[D.boss].music || 'boss'); G.banner(MOBS[D.boss].name, G.dg.heroic ? 'Chefe da masmorra · Heroico' : 'Chefe da masmorra');
  }
}
function dgClear(r) {
  r.state = 'done'; dgDoors(r, false); sfx('mastery'); G.shake = .1;
  if (r.k !== 'boss') { G.toast('Sala vencida! As portas se abriram.', 2000); return; }
  const b = r.mobs.find(o => o.def.boss && !o.def.partner); if (b) dgGiveBack(b);
  dgBossDone(r);
}
function dgTrap(r) {
  const T = DG_THEME[DUNGEONS[G.dg.id].theme], life = (G.dg.heroic ? .85 : 1) * (DIFFS[P.diff].wind || 1), kind = Math.random();
  if (kind < .45) { // espinhos que sobem sob o herói
    const x = P.x + rand(-10, 10), y = P.y + rand(-8, 8);
    tele('circle', { x, y, r: 20, life, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && Math.hypot(P.x - x, P.y - y) < 20 + PR) hurtPlayer(null, 0, 'fis', { pct: .08, noDodge: 1 }); fxPlay('spike', x, y - 8, { scale: 1.2 }); burst(x, y, 0xd0d0d0, 8, 50, 40); sfx('hit', .4); } });
  } else if (kind < .8 && r.shooters && r.shooters.length) { // Templo: a coluna na altura do herói atira um dardo de parede a parede
    const near = [...r.shooters].sort((a, b) => Math.abs(a.y * 16 + 8 - P.y) - Math.abs(b.y * 16 + 8 - P.y)).slice(0, 2), S = pick(near);
    const a = S.side > 0 ? 0 : Math.PI, x0 = S.side > 0 ? (S.x + 1) * 16 : S.x * 16, y0 = S.y * 16 + 8, len = (r.w - 1) * 16;
    burst(x0, y0 - 10, T.trap, 5, 30, 20, .5);
    tele('line', { x: x0, y: y0, a, len, w: 12, life: life * 1.1, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && inLine(x0, y0, a, len, 12)) hurtPlayer(null, 0, 'fis', { pct: .1, noDodge: 1 }); for (let k = 0; k < 6; k++) burst(x0 + Math.cos(a) * len * k / 6, y0, T.trap, 2, 40, 10, .4); sfx('zap', .35); } });
  } else if (kind < .8) { // dardos em linha atravessando a sala
    const hor = Math.random() < .5, x0 = hor ? r.x * 16 : P.x + rand(-6, 6), y0 = hor ? P.y + rand(-6, 6) : r.y * 16, a = hor ? 0 : Math.PI / 2, len = (hor ? r.w : r.h) * 16;
    tele('line', { x: x0, y: y0, a, len, w: 12, life: life * 1.1, color: T.trap, done: () => { if (!P.dead && P.inv <= 0 && inLine(x0, y0, a, len, 12)) hurtPlayer(null, 0, 'fis', { pct: .1, noDodge: 1 }); for (let k = 0; k < 6; k++) burst(x0 + Math.cos(a) * len * k / 6, y0 + Math.sin(a) * len * k / 6, T.trap, 2, 40, 10, .4); sfx('zap', .35); } });
  } else { // lâminas de fogo em cruz
    const x = P.x + rand(-30, 30), y = P.y + rand(-24, 24), L = 70;
    for (const a of [0, Math.PI / 2]) tele('line', { x: x - Math.cos(a) * L, y: y - Math.sin(a) * L, a, len: L * 2, w: 12, life, color: 0xff7a3a, done: () => { if (!P.dead && P.inv <= 0 && inLine(x - Math.cos(a) * L, y - Math.sin(a) * L, a, L * 2, 12)) { if (hurtPlayer(null, 0, 'mag', { pct: .07, noDodge: 1 })) applyP('burn', 2, P.st.hp * .01); } fxPlay('flam', x, y - 10, { scale: 1 }); } });
  }
}
function dgLever(L, on) {
  L.on = on; const sc = G.scene, f = on ? 'ND:26' : 'ND:27'; G.map.props[L.y * G.map.w + L.x] = f; if (sc && sc.propLayer) sc.propLayer.putTileAt(fr(f), L.x, L.y);
}
function dgPull(L) {
  const r = G.map.rooms[L.room]; if (L.on) return;
  if (!r || r.state !== 'active') { G.toast('A lanterna não acende agora.'); return; }
  dgLever(L, 1); sfx('mastery', .5); burst(L.x * 16 + 8, L.y * 16, 0x9fe2ff, 10, 40, 40);
  const n = r.levers.filter(q => q.on).length; floatText(L.x * 16 + 8, L.y * 16 - 8, `Lanterna ${n}/3`, '#9fe2ff');
}
function dgTick(dt) {
  const m = G.map; if (!m || G.mode !== 'play' || !P) return;
  if (!m.dg) { // fora: aviso ao encontrar a entrada
    if (m.dgIn && !P.dead) { const R = dgRec(m.dgIn.id); if (!R.seen && Math.hypot(P.x - (m.dgIn.x * 16 + 8), P.y - m.dgIn.y * 16) < 7 * 16) { R.seen = 1; const D = DUNGEONS[m.dgIn.id]; G.banner('Masmorra encontrada', `${D.name} · nível ${D.lv[0]} a ${D.lv[1]}`); sfx('rare'); } }
    return;
  }
  const D = G.dg; if (!D || D.id !== m.dg || P.dead) return;
  if (D.t0 === null) D.t0 = G.time;
  for (const r of m.rooms) if (r.state === 'idle' && r.k !== 'start' && r.k !== 'treasure' && dgInside(P, r, -.6)) dgStart(r);
  for (const r of m.rooms) {
    if (r.state !== 'active') continue;
    if (r.k === 'trap') {
      r.timer -= dt; r.trapT -= dt;
      if (r.trapT <= 0) { r.trapT = G.dg.heroic ? 1.1 : 1.5; dgTrap(r); }
      if (r.levers.every(L => L.on)) dgClear(r);
      else if (r.timer <= 0) { r.timer = 60; for (const L of r.levers) dgLever(L, 0); G.toast('As lanternas se apagaram! Mais 60 s.', 2400); sfx('break'); }
      continue;
    }
    // monstro preso fora da sala por 6 s some (voadores podem passar por cima das paredes)
    for (const o of r.mobs) if (!o.dead && !o.def.boss) { if (dgInside(o, r, 2)) o.outT = 0; else if ((o.outT = (o.outT || 0) + dt) > 6) despawnMob(o); }
    const alive = r.mobs.some(o => !o.dead) || G.mobs.some(o => !o.dead && o.minion && dgInside(o, r));
    if (r.k === 'fight') {
      if (r.next > 0) { r.next -= dt; if (r.next <= 0) dgWave(r); continue; }
      if (!alive) { r.wave++; if (r.wave >= r.waves) dgClear(r); else { r.next = 1.4; G.toast(`Onda ${r.wave + 1} de ${r.waves}!`, 1600); } }
    } else if (r.k === 'boss' && G.boss && G.boss.dead && r.mobs.some(o => !o.dead && o.def.boss)) { G.boss = r.mobs.find(o => !o.dead && o.def.boss);
    } else if (r.k === 'boss' && !r.mobs.some(o => !o.dead && o.def.boss)) { for (const o of G.mobs) if (!o.dead && o.minion) despawnMob(o); dgClear(r); }
  }
}
bus.on('hurt', () => { if (G.dg && G.map && G.map.dg) G.dg.hits++; });
function dgRespawn() { // cair: volta para a sala inicial com a vida cheia; salas vencidas continuam abertas; a sala em andamento recomeça
  const m = G.map, st = m.rooms[0];
  $('dead').hidden = true; P.dead = false; P.hp = P.st.hp; P.mp = P.st.mp; P.status = {}; P.stats.deaths++; P.inv = 1.5; G.dg.falls++;
  if (P.sprite) { P.sprite.setAngle(0); P.sprite.clearTint(); }
  for (const r of m.rooms) if (r.state === 'active') {
    for (const o of r.mobs) if (!o.dead) { if (o.def.boss && !o.def.partner) dgGiveBack(o); despawnMob(o); }
    r.mobs = []; dgDoors(r, false); r.state = 'idle';
    if (r.k === 'trap') for (const L of r.levers) dgLever(L, 0);
    if (r.k === 'boss') { G.boss = null; G.music(m.id); }
  }
  for (const o of G.mobs) if (!o.dead && o.minion) despawnMob(o);
  for (const T of G.tele) T.cancel = 1; for (const A of G.areas) A.life = 0;
  P.x = (st.x + st.w / 2) * 16; P.y = (st.y + st.h / 2 + 1) * 16; if (G.scene) { G.scene.camX = P.x; G.scene.camY = P.y - 8; }
  G.toast(`Você caiu e acordou na entrada da masmorra. Perdeu ${P.lostGold || 0} de ouro${P.lostXp ? ` e ${fmt(P.lostXp)} de XP` : ''}. Salas vencidas continuam abertas.`, 3600);
}
function dgMedal(t, falls, par) { return falls === 0 && t <= par ? 3 : falls <= 1 && t <= par * 1.5 ? 2 : 1; }
const DG_MEDAL = ['', 'Bronze', 'Prata', 'Ouro'];
function dgBossDone(r) {
  const D = DUNGEONS[G.dg.id], R = dgRec(G.dg.id), t = Math.round(G.time - (G.dg.t0 ?? G.time)), med = dgMedal(t, G.dg.falls, D.par);
  Object.assign(G.dg, { done: 1, t, medal: med });
  if (G.dg.heroic) R.h++; else R.n++;
  R.medal = Math.max(R.medal || 0, med); if (!R.best || t < R.best) R.best = t;
  questProgress('dg', G.dg.id, 1); if (G.dg.heroic) questProgress('dgh', G.dg.id, 1);
  const x = r.x + (r.w >> 1), y = r.y + (r.h >> 1);
  if (dgLeft(G.dg.id) <= 0) {
    const c = { x, y, big: 1, open: 0 }; G.map.chests.push(c); G.map.solid[y * G.map.w + x] = 1; G.map.props[y * G.map.w + x] = 'NE:19';
    if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr('NE:19'), x, y);
    burst(x * 16 + 8, y * 16, 0xfeae34, 20, 60, 60); G.toast('Um baú apareceu no centro da sala!', 2600);
  } else { G.dg.noChest = 1; G.toast(`O baú do chefe já foi aberto há pouco. Volta em ${Math.ceil(dgLeft(G.dg.id) / 60000)} min.`, 3200); later(1.5, () => { if (G.dg && G.dg.done) G.openPanel('dgend'); }); }
  const ex = [[x + 3, y], [x - 3, y], [x, y + 3], [x, y - 3]].find(([a, b]) => !G.map.solid[b * G.map.w + a] && !G.map.props[b * G.map.w + a]);
  if (ex) { G.map.dgOut2 = { x: ex[0], y: ex[1] }; setProp(G.map, ex[0], ex[1], 'NE:198', 1); if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr('NE:198'), ex[0], ex[1]); G.map.lights.push({ x: ex[0], y: ex[1], r: 40 }); }
  G.music(G.map.id); G.save(true);
}
function dgMats(n) { // materiais das criaturas da masmorra
  const D = DUNGEONS[G.dg.id], ids = [...new Set(D.pools.flat().flatMap(t => MOBS[t].drops.map(d => d[0])))].filter(id => ITEMS[id] && ITEMS[id].cat !== 'dish');
  const out = {}; for (let k = 0; k < n && ids.length; k++) { const id = pick(ids); out[id] = (out[id] || 0) + 1; } return out;
}
function dgOpenChest(c) {
  if (c.open || !G.dg) return; const D = DUNGEONS[G.dg.id], R = dgRec(G.dg.id), got = G.dg.got, give = (id, n) => { addItem(id, n, 1); got.push(`${ITEMS[id].name} ×${n}`); };
  if (!c.big && dgLeft(G.dg.id, 'lastS') > 0) { c.open = 1; G.toast(`O baú está vazio. Volta a ter tesouro em ${Math.ceil(dgLeft(G.dg.id, 'lastS') / 60000)} min.`); dgChestTile(c); return; }
  c.open = 1; dgChestTile(c); sfx('rare'); burst(c.x * 16 + 8, c.y * 16, 0xfeae34, 24, 70, 70);
  if (c.big) {
    R.last = Date.now(); const H = G.dg.heroic, easy = P.lvl > dgLvl() + 4; // A1 (auditoria 11/12): masmorra muito abaixo do seu nível, sem risco, não dá gema nem único
    const piece = typeof setDropFor === 'function' ? setDropFor(D.set, H ? 2 : 1) : null; if (piece) got.push(`<b>${GEAR[piece.key].name}</b>`);
    if (!easy) { if (H || chance(.5)) give(randomGem(H && chance(.5) ? 1 : 0), 1); if (H && chance(.5)) give(randomGem(0), 1); } // A2: Normal 50% de 1 gema; Heroico 1 gema + 50% de outra (meta do item 16: no máximo ~+30% de gemas por hora)
    for (const [id, n] of Object.entries(dgMats(randi(3, 5)))) give(id, n);
    give('fragmento_reliquia', H ? 4 : 2);
    if (easy) got.push('<i>Masmorra fácil para o seu nível: sem gema e sem único.</i>');
    else if (chance(.25)) { const k = chance(.7) ? `u_${D.boss}_${P.cls}` : `u_${D.boss}_acc`; giveGear(k, 3); got.push(`<b>${GEAR[k].name}</b>`); G.banner('Equipamento único!', GEAR[k].name); }
    const xp = Math.round(xpNeed(Math.min(P.lvl, dgLvl())) * (H ? .18 : .12)); /* robô 11/12: com 20% o XP/min passava de 2,5× o da caça; nível limitado ao da masmorra (auditoria 11/12: nível 29 na Toca ganhava 7.166 de XP em 75 s) */ gainXP(xp); got.push(`${fmt(xp)} de XP`);
    later(2.7, () => { if (G.dg && !P.dead) G.openPanel('dgend'); }); // depois do letreiro da peça (2,6 s), para não cobrir o painel
  } else {
    R.lastS = Date.now(); for (const [id, n] of Object.entries(dgMats(randi(2, 3)))) give(id, n); if (P.lvl <= dgLvl() + 4 && chance(.25)) give(randomGem(0), 1); else give('fragmento_reliquia', 1); // A2: gema só em 25% (antes sempre)
    G.toast('Tesouro escondido! ' + got.slice(-3).join(' · '), 3000);
  }
  G.bagPulse(); G.save(true);
}
function dgChestTile(c) { const f = c.open ? 'NE:7' : 'NE:19', m = G.map; m.props[c.y * m.w + c.x] = f; if (G.scene && G.scene.propLayer) G.scene.propLayer.putTileAt(fr(f), c.x, c.y); }

/* ---------- Guaxinim-Rei: rouba 1 poção por luta e devolve quando apanha ou morre ---------- */
function dgSteal(m) {
  if (m.stoleOnce || P.dead) return; const id = ['pocao_maior', 'pocao_vida'].find(k => has(k)); if (!id) return;
  takeItem(id); m.potStolen = id; m.stoleOnce = 1; m.stealHp = m.hp; m.state = 'flee'; m.t = 2.4;
  floatText(P.x, P.y - 26, 'Poção roubada!', '#ff8a3a'); G.toast('O Guaxinim-Rei roubou uma poção! Acerte-o para recuperar.', 2600); sfx('pop');
}
function dgGiveBack(m) { if (!m || !m.potStolen) return; addItem(m.potStolen, 1, 1); floatText(m.x, m.y - m.h, 'Poção recuperada!', '#7bd389'); m.potStolen = null; }
const dgWind = m => DIFFS[m.diff || P.diff].wind || 1;
function dgDash(m, dt, spd, mult, col) {
  m.t -= dt; m.hitWall = 0; moveEnt(m, Math.cos(m.ca) * spd * dt, Math.sin(m.ca) * spd * dt, 6); if (Math.random() < dt * 30) burst(m.x, m.y, col, 1, 12, 6, .35);
  if (!m.hitP && Math.hypot(P.x - m.x, P.y - m.y) < m.r + 8 + PR) { m.hitP = 1; if (hurtPlayer(m, mult, 'fis')) { const a = m.ca; P.pull = { x: P.x + Math.cos(a) * 30, y: P.y + Math.sin(a) * 30, t: .2 }; return 'hit'; } }
  if (m.t <= 0 || m.hitWall) { m.state = 'chase'; m.cd = 1; m.hitWall = 0; return 'end'; }
  return '';
}
Object.assign(AI, {
  boss_guaxinim(m, dt) { // pula no herói, investe e rouba 1 poção; fase 2: chama capangas e joga bombas
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { dgGiveBack(m); m.jumpT = m.bombT = m.henchT = undefined; m.stoleOnce = 0; };
    if (m.potStolen && m.hp < m.stealHp - 1) dgGiveBack(m);
    if (m.state === 'flee') { m.t -= dt; moveMob(m, m.x - Math.cos(m.ap) * 80, m.y - Math.sin(m.ap) * 80, mobSpd(m) * 1.6, dt); if (m.t <= 0) { m.state = 'chase'; m.cd = .8; } return; }
    if (m.state === 'jumpW') { m.t -= dt; if (m.t <= 0) { m.state = 'jump'; m.t = .45; m.hfrom = { x: m.x, y: m.y }; bossPose(m.sprite, 'jump', 450); } return; }
    if (m.state === 'jump') {
      m.t -= dt; const f = clamp(1 - m.t / .45, 0, 1); m.x = lerp(m.hfrom.x, m.tx, f); m.y = lerp(m.hfrom.y, m.ty, f); m.zoff = Math.sin(f * Math.PI) * 26;
      if (m.t <= 0) { m.zoff = 0; m.state = 'chase'; m.cd = 1; if (blocked(m.x, m.y, 6)) { m.x = m.hfrom.x; m.y = m.hfrom.y; } if (Math.hypot(P.x - m.x, P.y - m.y) < 34 + PR && P.inv <= 0 && hurtPlayer(m, 1.2, 'fis')) dgSteal(m); ringFx(m.x, m.y, 34, 0xc9a26a); burst(m.x, m.y, 0xc9a26a, 14, 60, 30); G.shake = .3; sfx('boom'); }
      return;
    }
    if (m.state === 'chW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .55; m.hitP = 0; bossPose(m.sprite, 'charge', 550); } return; }
    if (m.state === 'dash') { if (dgDash(m, dt, 250, 1.3, 0xc9a26a) === 'hit') dgSteal(m); return; }
    if (ph >= 1) {
      m.henchT = (m.henchT === undefined ? 1 : m.henchT) - dt;
      if (m.henchT <= 0) { m.henchT = 18; const alive = G.mobs.filter(o => !o.dead && o.minion && o.type === 'duende').length; if (alive < 3) { summonAround(m, 'duende', Math.min(2, 3 - alive), Math.max(1, m.lvl - 2), 40); floatText(m.x, m.y - m.h, 'Capangas!', '#e8c890'); sfx('roar'); } }
      m.bombT = (m.bombT === undefined ? 3 : m.bombT) - dt;
      if (m.bombT <= 0) { m.bombT = ph === 2 ? 4.5 : 6; rainCircles(ph === 2 ? 4 : 3, 22, 0xff8a3a, .9 * dgWind(m), 1, null, 70); floatText(m.x, m.y - m.h, 'Bombas!', '#ff8a3a'); sfx('zap', .4); }
    }
    m.jumpT = (m.jumpT === undefined ? 3 : m.jumpT) - dt;
    if (m.jumpT <= 0 && m.state === 'chase') { m.jumpT = ph === 2 ? 5 : 7; m.tx = P.x; m.ty = P.y; const life = .9 * dgWind(m); m.state = 'jumpW'; m.t = life; m.windLife = life; m.tk = tele('circle', { x: m.tx, y: m.ty, r: 34, life, color: 0xc9a26a, owner: m }); return; }
    if (m.state === 'chase' && m.cd <= 0 && m.dp > 56 && m.dp < 170 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.ca = m.ap; const life = .7 * dgWind(m); m.state = 'chW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 138, w: 2 * (m.r + 6), life, color: 0xe8c890, owner: m }); return; }
    MELEE(m, dt);
  },
  boss_samurai(m, dt) { // combo de 3 golpes em leque e investida longa; fase 3 do Rubro: entra o Samurai Azul com metade da vida que resta
    const part = m.def.partner, ph = part ? 0 : bossPhase(m), col = part ? 0x5fb3ff : 0xff5a4a; bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { m.comboN = 0; m.dashT = undefined; };
    if (m.state === 'combo') {
      m.t -= dt;
      if (m.t <= 0) {
        if (inCone(m.x, m.y - 2, m.wa, .9, 56) && P.inv <= 0) hurtPlayer(m, .75, 'fis');
        bossPose(m.sprite, 'atk', 260); fxPlay('slash', m.x + Math.cos(m.wa) * 22, m.y - 10 + Math.sin(m.wa) * 16, { scale: 1.3, rot: m.wa }); sfx('swing', .5);
        if (--m.comboN > 0) { m.wa = m.ap; const life = .42 * dgWind(m); m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .9, r: 56, life, color: col, owner: m }); }
        else { m.state = 'chase'; m.cd = m.def.cd; }
      }
      return;
    }
    if (m.state === 'chW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .62; m.hitP = 0; bossPose(m.sprite, 'ch', 620); } return; }
    if (m.state === 'dash') { dgDash(m, dt, 320, 1.4, col); return; }
    if (!part && ph === 2 && !m.partnerOn) {
      m.partnerOn = 1; const p = { x: m.x + 50, y: m.y }; if (blocked(p.x, p.y, 8)) p.x = m.x - 50;
      const b = makeMob('samurai_azul', m.lvl, p.x, p.y, { camp: null }); dgBuff(b); const half = Math.round(m.hp / 2); b.maxhp = b.hp = half; m.hp -= half; b.state = 'chase'; b.dgR = m.dgR;
      const R = G.map.rooms && G.map.rooms[m.dgR]; if (R) R.mobs.push(b);
      fxPlay('smoke', p.x, p.y - 10, { scale: 2 }); G.banner('Samurai Azul', 'Os dois lutam juntos: a vida que resta foi dividida'); sfx('roar');
    }
    m.dashT = (m.dashT === undefined ? (part ? 3 : 5) : m.dashT) - dt;
    if (m.dashT <= 0 && m.state === 'chase' && m.dp > 60 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.dashT = part ? 6 : ph ? 6 : 8; m.ca = m.ap; const life = .7 * dgWind(m); m.state = 'chW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 198, w: 2 * (m.r + 6), life, color: col, owner: m }); return; }
    if (m.dp > 46) { moveMob(m, P.x, P.y, mobSpd(m), dt, 40); return; }
    if (m.cd <= 0) { m.comboN = 3; m.wa = m.ap; m.state = 'combo'; const life = .6 * dgWind(m); m.t = life; m.windLife = life; m.tk = tele('cone', { x: m.x, y: m.y - 2, a: m.wa, arc: .9, r: 56, life, color: col, owner: m }); }
  },
  boss_tengu(m, dt) { // mergulho em linha e leque de penas; fase 2: transforma-se e solta tornados; fase 3: 2 clones de ilusão
    const ph = bossPhase(m); bossDust(m, dt);
    if (!m.onReset) m.onReset = () => { m.diveT = m.tornT = m.cloneT = undefined; m.trans = 0; m.spdMul = 1; m.baseTint = 0; if (m.sprite) m.sprite.clearTint(); for (const o of G.mobs) if (!o.dead && o.type === 'tengu_clone') despawnMob(o); };
    if (ph >= 1 && !m.trans) { m.trans = 1; m.state = 'trans'; m.t = 1.2; m.shieldHp = 1e9; m.shieldT = 1.25; if (m.tk) { m.tk.cancel = 1; m.tk = null; } bossPose(m.sprite, 'trans', 1200); G.banner('Tengu Rubro', 'Forma desperta'); G.shake = .4; sfx('roar'); return; }
    if (m.state === 'trans') { m.t -= dt; if (m.t <= 0) { m.shieldHp = 0; m.shieldT = 0; m.state = 'chase'; m.spdMul = 1.15; m.baseTint = 0xffb4a0; m.sprite.setTint(0xffb4a0); } return; }
    if (m.state === 'diveW') { m.t -= dt; if (m.t <= 0) { m.state = 'dash'; m.t = .5; m.hitP = 0; bossPose(m.sprite, 'atk', 500); } return; }
    if (m.state === 'dash') { dgDash(m, dt, 300, 1.5, 0xff7a3a); return; }
    if (ph >= 1) { m.tornT = (m.tornT === undefined ? 2 : m.tornT) - dt; if (m.tornT <= 0) { m.tornT = 10; spawnWhirls(m, ph === 2 ? 3 : 2, { col: 0xd8f0ff, txt: 'Tornados!', tcol: '#d8f0ff' }); } }
    if (ph === 2) {
      m.cloneT = (m.cloneT === undefined ? 1 : m.cloneT) - dt;
      if (m.cloneT <= 0) {
        m.cloneT = 16; const n = 2 - G.mobs.filter(o => !o.dead && o.type === 'tengu_clone').length;
        for (let k = 0; k < n; k++) { const a = k * Math.PI + rand(-.5, .5), x = m.x + Math.cos(a) * 50, y = m.y + Math.sin(a) * 36; if (blocked(x, y, 8)) continue; const c = makeMob('tengu_clone', m.lvl, x, y, { minion: 1, camp: null }); c.maxhp = c.hp = Math.max(60, Math.round(m.maxhp * .025)); c.atk = m.atk * .5; c.state = 'chase'; c.xp = 0; c.sprite.setAlpha(.6); c.life = 14; fxPlay('smoke', x, y - 12, { scale: 1.6 }); }
        if (n > 0) { floatText(m.x, m.y - m.h, 'Ilusões!', '#ffb4a0'); sfx('zap', .5); }
      }
    }
    m.diveT = (m.diveT === undefined ? 4 : m.diveT) - dt;
    if (m.diveT <= 0 && m.state === 'chase' && m.dp > 40 && los(m.x, m.y - 4, P.x, P.y - 4)) { m.diveT = ph ? 6 : 8; m.ca = m.ap; const life = .8 * dgWind(m); m.state = 'diveW'; m.t = life; m.windLife = life; m.tk = tele('line', { x: m.x, y: m.y, a: m.ca, len: 150, w: 2 * (m.r + 6), life, color: 0xff7a3a, owner: m }); return; }
    AI.fan(m, dt);
  },
  clone(m, dt) { // ilusão do Tengu: some sozinha depois de 14 s
    m.life = (m.life || 14) - dt; if (m.life <= 0) { fxPlay('smoke', m.x, m.y - 12, { scale: 1.4 }); despawnMob(m); return; }
    AI.fan(m, dt);
  }
});

/* ---------- painéis: entrada e fim ---------- */
function pDungeon() {
  const id = pArg, D = DUNGEONS[id], R = dgRec(id), left = dgLeft(id), mm = Math.ceil(left / 60000), lv = P.lvl < D.lv[0] - 2 ? `<span class="dn">Recomendado a partir do nível ${D.lv[0]}.</span>` : '';
  const S = typeof SETX !== 'undefined' && SETX[D.set];
  head(D.name, `Masmorra · nível ${D.lv[0]} a ${D.lv[1]}`);
  $('pBody').innerHTML = `<div class="card"><div class="cb"><p>${esc(D.tip)}</p>${lv ? `<p class="note">${lv}</p>` : ''}
    <div class="meta">6 salas: entrada, 3 de combate (as portas fecham até vencer), 1 desafio e o chefe <b>${esc(MOBS[D.boss].name)}</b>. Às vezes há um tesouro escondido.</div>
    <div class="meta">Se cair, volta para a entrada com a vida cheia; as salas vencidas continuam abertas.</div>
    <h4>Baú do chefe</h4><div class="meta">${S ? `1 peça do conjunto ${esc(S.name)} · ` : ''}1 gema (2 no Heroico) · 3 a 5 materiais · Fragmentos de Relíquia · 25% de chance do único do chefe · XP de conclusão</div>
    <div class="meta"><b>${left > 0 ? `Baú volta em ${mm} min (pode entrar mesmo assim: os monstros dão XP)` : 'Baú disponível'}</b></div>
    <div class="meta">Vitórias: Normal ${R.n} · Heroico ${R.h}${R.best ? ` · melhor tempo ${Math.floor(R.best / 60)}:${String(R.best % 60).padStart(2, '0')}` : ''}${R.medal ? ` · medalha ${DG_MEDAL[R.medal]}` : ''}</div>
    <div class="row">${btn('Entrar · Normal', `data-fn="dgin" data-id="${id}" data-h="0"`)}${btn(R.n ? 'Entrar · Heroico' : 'Heroico (vença o Normal)', `data-fn="dgin" data-id="${id}" data-h="1"`, 'ghost', !R.n)}</div>
    <p class="note">Heroico: monstros 2 níveis acima, vida ×1,4, dano ×1,25, 1 monstro a mais por onda e elites com 2 afixos; baú com mais gemas e fragmentos.</p></div></div>`;
}
function pDgEnd() {
  const D = G.dg, M = DUNGEONS[D.id];
  head(M.name, D.heroic ? 'Heroico · concluída' : 'Normal · concluída');
  const mm = `${Math.floor(D.t / 60)}:${String(D.t % 60).padStart(2, '0')}`;
  $('pBody').innerHTML = `<div class="card"><div class="cb"><h4>Masmorra vencida! Medalha: ${DG_MEDAL[D.medal]}</h4>
    <dl class="stats"><div><dt>Tempo</dt><dd>${mm}</dd></div><div><dt>Quedas</dt><dd>${D.falls}</dd></div><div><dt>Golpes levados</dt><dd>${D.hits}</dd></div></dl>
    <p class="note">Ouro: sem quedas e até ${Math.round(M.par / 60)} min · Prata: até 1 queda e ${Math.round(M.par * 1.5 / 60)} min · Bronze: concluir.</p>
    <h4>Recompensas</h4><div class="meta">${D.got.length ? D.got.join(' · ') : D.noChest ? 'O baú do chefe já tinha sido aberto há pouco (volta a cada 15 min).' : 'Abra o baú no centro da sala.'}</div>
    <div class="row">${btn('Sair da masmorra', 'data-fn="dgout"')}${btn('Ficar mais um pouco', 'data-fn="close"', 'ghost')}</div></div></div>`;
}
const DGFN = {
  dgin: d => dgEnter(d.id, d.h === '1'),
  dgout: () => dgLeave(),
  close: () => G.closeAll()
};

/* ---- 04_systems.js ---- */
/* ===== Sistemas: personagem, inventário, coleta, craft, culinária, quests, economia, save ===== */
let P = null;
const MAXL = 30;
const xpNeed = l => Math.round(60 * Math.pow(l, 2.05)); // antes 40·l^1,8: subir de nível ficou ~2 a 3× mais lento
const xpNeedOld = l => Math.round(40 * Math.pow(l, 1.8));
const mNeed = l => Math.round(8 * Math.pow(l, 1.45));
const pNeed = l => Math.round(10 * Math.pow(l, 1.4));
const PROF_MAX = 20;
G.bossDead = {};

function newPlayer(cls, name, diff, slot) {
  return {
    v: 2, slot, cid: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), name: name || CLASSES[cls].name, cls, diff, lvl: 1, xp: 0, gold: 30, attrs: { FOR: 0, INT: 0, DES: 0, VIT: 0, ESP: 0 }, free: 0, points: 1,
    ranks: { [CLASSES[cls].cp]: 1 }, mast: {}, spec: null, specOK: 0, treeV: 2, bar: [], resetFree: 1, bag: { pocao_vida: 3, pocao_energia: 1 }, gear: [{ uid: 1, key: `w0_${cls}`, q: 0, st: Object.assign({}, GEAR[`w0_${cls}`].st), aff: [], plus: 0 }],
    eq: { arma: 1 }, uidN: 2, tools: { machado: 1, picareta: 1, foice: 1, vara: 0 }, prof: {}, buffs: {}, known: ['espetinho', 'cha_ervas', 'suco_frutas'],
    quests: { active: {}, done: {} }, contracts: { offers: [], active: [], refresh: 0, done: 0 }, daily: { date: '', list: [], streak: 0 }, rep: 0,
    best: {}, plots: [], ways: { vila: 1 }, visited: { vila: 1 }, region: 'vila', pos: null, stats: { kills: 0, elites: 0, crafts: 0, deaths: 0 }, play: 0, clock: 60, slots: {}, dg: {}, col: {},
    marks: 0, marksDay: { d: '', n: 0 }, bounty: { day: '', list: [], kills: 0 }, achv: {}, pend: [], encDone: {}, evWins: 0, title: '', balV: 1 // Fase D; balV: aviso do equilíbrio de 11/12/2026 já visto (saves antigos não têm)
  };
}
function itemDef(key) { const [id, q] = key.split('|'); const it = ITEMS[id]; return it ? Object.assign({ q: +q || 0 }, it) : null; }
function itemName(key) { const d = itemDef(key); if (!d) return key; return d.cat === 'dish' && d.q ? `${d.name} (${FOODQ[d.q][0]})` : d.name; }
function has(id, n = 1) { return (P.bag[id] || 0) >= n; }
/* materiais juntados no ajuste de 10/12/2026 (item 7): saves e recompensas antigas viram o novo */
const MERGED = { presa_lobo: 'presa', ectoplasma: 'essencia_sombria' };
function addItem(id, n = 1, quiet) {
  id = MERGED[id] || id;
  if (n <= 0) return; P.bag[id] = (P.bag[id] || 0) + n;
  if (!quiet) G.loot(id, n);
  bus.emit('gain', { id, n });
}
function takeItem(id, n = 1) { if (!has(id, n)) return false; P.bag[id] -= n; if (P.bag[id] <= 0) delete P.bag[id]; return true; }
function hasMats(cost, mult = 1) { return Object.entries(cost).every(([k, v]) => has(k, v * mult)); }
function payMats(cost, mult = 1) { for (const [k, v] of Object.entries(cost)) takeItem(k, v * mult); }
const itemByUid = u => P.gear.find(g => g.uid === u);

/* ---------- atributos e estatísticas ---------- */
function attrTotal() {
  const c = CLASSES[P.cls], A = {};
  for (const k of Object.keys(ATTRS)) A[k] = c.base[k] + (c.grow[k] || 0) * (P.lvl - 1) + (P.attrs[k] || 0);
  return A;
}
function gearStats(it) {
  const g = GEAR[it.key], pl = it.plus || 0, k = 1 + .12 * pl, out = {}, add = (s, v) => { out[s] = (out[s] || 0) + v; };
  for (const [s, v] of Object.entries(g.sx ? sxStats(it) : it.st)) add(s, v * k); // peça de conjunto novo: acompanha o nível
  if (g.slot === 'arma' && pl) add(it.st.atkm ? 'atkm' : 'atk', UP_FLAT[Math.min(5, g.tier || 0)] * pl); /* armas: valor fixo por nível (ajuste 6/12/2026) */
  for (const a of it.aff || []) add(a.k, a.v);
  for (const [s, v] of Object.entries(gemStats(it))) add(s, v);
  (it.perks || []).forEach((p, i) => { if (pl >= 3 * (i + 1)) for (const [s, v] of Object.entries(PERKS[p].st)) add(s, v); }); /* bônus do +3/+6/+9 só vale enquanto o item tiver esse nível */
  return out;
}
function calcStats() {
  const c = CLASSES[P.cls], L = P.lvl, R = id => P.ranks[id] || 0, A = attrTotal(), g = {};
  for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (!it) continue; for (const [k, v] of Object.entries(gearStats(it))) g[k] = (g[k] || 0) + v; }
  const uq = {}; for (const [s] of SLOTS) { const it = itemByUid(P.eq[s]); if (it && GEAR[it.key].fx) uq[GEAR[it.key].fx] = 1; }
  const sets = setInfo(); P.sets = sets;
  for (const S of Object.values(sets)) { const F = SET_FAM[S.fam]; const bon = Object.assign({}, S.n >= 2 ? F.b2(S.tier) : {}, S.n >= 3 ? F.b3(S.tier) : {}); for (const [k, v] of Object.entries(bon)) { if (k === 'setPerk') uq[v] = 1; else g[k] = (g[k] || 0) + v; } }
  sxApply(g, uq); // conjuntos de 5 peças e sinergias (ajuste 10/12/2026, item 14)
  for (const k of Object.keys(ATTRS)) A[k] += g[k] || 0;
  const fx = {};
  for (const sl of ['food', 'drink']) { const b = P.buffs[sl]; if (!b || b.t <= 0) continue; const d = DISHES[b.id], mul = FOODQ[b.q || 0][1]; for (const [k, v] of Object.entries(d.fx)) fx[k] = (fx[k] || 0) + (typeof v === 'number' && v < 1 && !k.startsWith('imm') ? v * mul : v); }
  if (fx.allP) for (const k of Object.keys(A)) A[k] *= 1 + fx.allP;
  const st = {
    hp: 60 + A.VIT * 12 + (L - 1) * 8 + (g.hp || 0), mp: 30 + A.INT * 4 + A.ESP * 3 + (L - 1) * 3 + (g.mp || 0),
    atk: Object.entries(c.atkW).reduce((s, [k, w]) => s + A[k] * w, 0) + (g.atk || 0), atkm: A.INT * 2.2 + A.ESP * .6 + (g.atkm || 0),
    def: A.VIT * .8 + A.FOR * .2 + (g.def || 0), res: A.ESP * 1.2 + A.INT * .2 + (g.res || 0),
    crit: .05 + A.DES * .0025 + (g.crit || 0), critDmg: 1.5, aspd: 1 + A.DES * .003, /* DES: +0,25% de crítico e +0,3% de velocidade por ponto (antes 0,4% e 0,6%; ajuste 11/12/2026, item 1) */ spd: 72 * (1 + (g.spd || 0)), mpr: (P.cls === 'mag' ? 1 : .5) + .25 * Math.floor(A.INT / 10) + (g.mpr || 0),
    dodge: A.DES * .002 + (g.dodge || 0), range: 1, ls: g.ls || 0, shield: 0, skill: g.skill || 0, poisonR: 0, cdr: g.cdr || 0, bossP: g.bossP || 0, uq, A, fx
  };
  st.aspd += g.aspd || 0; st.critDmg += g.critDmg || 0; if (g.burn) fx.burn = (fx.burn || 0) + g.burn;
  st.def *= 1 + (g.defP || 0); st.hp *= 1 + (g.hpP || 0); st.mp *= 1 + (g.mpP || 0); st.atkm *= 1 + (g.atkmP || 0); st.spd *= 1 + (g.spdP || 0);
  st.hp *= 1 + .08 * R('ferro'); st.def += 3 * R('ferro'); st.ls += .02 * R('sangue'); st.crit += .03 * R('afiada'); st.critDmg += .1 * R('afiada');
  st.mpr *= 1 + .25 * R('mente'); if (P.cls === 'mag') st.mpr *= 1.3 + .05 * Math.max(0, R('fluxo') - 1); /* passiva Fluxo Arcano (sobe com pontos) */ st.mp += 10 * R('mente'); st.skill += .06 * R('foco'); st.shield = .08 * R('escudo');
  st.crit += .04 * R('aguia'); st.range += .08 * R('aguia'); st.spd *= 1 + .05 * R('leve'); st.dodge += .03 * R('leve'); st.poisonR = R('veneno');
  st.spd *= 1 + .03 * R('vento'); st.hp *= 1 + .03 * R('inabalavel'); if (P.cls === 'esp') st.hp *= 1.2; /* Guerreiro: +20% de vida (ajuste 10/12/2026) */ /* ramos (ajuste 6/12/2026): as antigas especializações viraram nós da árvore */
  st.atk *= 1 + (fx.atkP || 0); st.atkm *= 1 + (fx.atkmP || 0); st.def *= 1 + (fx.defP || 0); st.res *= 1 + (fx.resP || 0); st.hp *= 1 + (fx.hpP || 0); st.spd *= 1 + (fx.spdP || 0); st.mpr *= 1 + (fx.mprP || 0); st.crit += fx.crit || 0;
  st.hp = Math.round(st.hp); st.mp = Math.round(st.mp);
  P.st = st;
  if (P.hp !== undefined) { P.hp = Math.min(P.hp, st.hp); P.mp = Math.min(P.mp, st.mp); }
}
/* rank da habilidade; a passiva de classe começa no 1 */
const rankOf = id => P.ranks[id] || 0;
/* aprende 1 nível; ativas novas entram sozinhas no primeiro botão livre */
function learnSkill(id) {
  const n = TREES[P.cls].find(o => o.id === id); if (!n || canLearn(n) !== true) return false;
  P.ranks[id] = rankOf(id) + 1; P.points--;
  if (!SK[id].passive) { P.bar = P.bar || []; if (!P.bar.includes(id)) { let i = 0; while (i < 5 && P.bar[i]) i++; if (i < 5) P.bar[i] = id; } }
  calcStats(); renderActions(); sfx('mastery'); G.save(true); return true;
}
/* põe a habilidade no botão i (troca de lugar se já estava em outro) */
function setBar(id, i) { P.bar = P.bar || []; const j = P.bar.indexOf(id); if (j >= 0) P.bar[j] = P.bar[i] || null; P.bar[i] = id; renderActions(); G.save(true); }
/* redefinir: devolve todos os pontos de habilidade (a passiva de classe volta ao 1) */
const resetCost = () => P.resetFree ? 0 : 60 * P.lvl;
function resetTree() {
  const c = resetCost(); if (P.gold < c) return G.toast('Ouro insuficiente.');
  P.gold -= c; P.resetFree = 0; let n = 0; const cp = CLASSES[P.cls].cp;
  for (const [k, v] of Object.entries(P.ranks)) n += k === cp ? Math.max(0, v - 1) : v;
  P.ranks = { [cp]: 1 }; P.points += n; P.bar = []; calcStats(); renderActions(); G.toast(`Habilidades redefinidas: ${n} pontos devolvidos.`); G.save(true);
}
/* save antigo (árvore de 7 nós + especialização): devolve todos os pontos uma vez */
function migrateTree(v) { // v = treeV do save cru (antes de completar com os valores novos)
  if (v === 2) return;
  P.points = P.lvl + (P.quests.done.s_spec ? 2 : 0); P.ranks = { [CLASSES[P.cls].cp]: 1 }; P.spec = null; P.specOK = 0; P.bar = []; P.treeV = 2; P.resetFree = 1;
  setTimeout(() => G.banner('Árvore de habilidades nova!', `Três ramos por classe. Seus ${P.points} pontos foram devolvidos.`), 1500);
}
function gainXP(n, src) {
  if (P.lvl >= MAXL) return;
  P.xp += n;
  while (P.lvl < MAXL && P.xp >= xpNeed(P.lvl)) {
    P.xp -= xpNeed(P.lvl); P.lvl++; P.points++; P.free += 3;
    calcStats(); P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .3); P.mp = Math.min(P.st.mp, P.mp + P.st.mp * .3); // antes: cura total a cada nível
    G.banner(`Nível ${P.lvl}`, '+3 pontos de atributo e +1 ponto de habilidade'); sfx('lvl');
    burst(P.x, P.y - 8, 0xfeae34, 24, 60, 90, .9); ringFx(P.x, P.y - 4, 50, 0xfeae34, .7);
    bus.emit('level', P.lvl); G.save(true);
  }
  if (P.lvl >= MAXL) P.xp = 0;
}
function gainMastery(id, n) { const m = mastery(id); if (m.l >= 10) return; m.x += n; while (m.l < 10 && m.x >= mNeed(m.l)) { m.x -= mNeed(m.l); m.l++; const nm = id === 'basic' ? CLASSES[P.cls].basic.name : SK[id].name; if ([4, 7, 10].includes(m.l)) G.banner(`${nm} · Maestria ${m.l}`, `Visual ${M_TIER[mTier(id)]}${M_AREA.has(id) ? ' e área maior' : ''}`); else G.toast(`${nm}: Maestria ${m.l}`); sfx('mastery'); bus.emit('mastery', m.l); } }
function prof(k) { return P.prof[k] || (P.prof[k] = { l: 1, x: 0 }); }
function gainProf(k, n) {
  const p = prof(k); if (p.l >= PROF_MAX) return; const fx = P.st.fx || {}; p.x += n * (1 + (fx.profX || 0));
  while (p.l < PROF_MAX && p.x >= pNeed(p.l)) { p.x -= pNeed(p.l); p.l++; const ms = (PROF_MS[k] || {})[p.l]; if (ms) G.banner(`${PROFS[k]} ${p.l}`, `Novo bônus: ${ms}`); else G.toast(`${PROFS[k]} subiu para o nível ${p.l}: ${profBonusTxt(k)}`); sfx('mastery'); }
}
/* resumo do bônus contínuo de cada profissão (aparece no aviso e no painel) */
function profBonusTxt(k) {
  const l = prof(k).l;
  if (['lenhador', 'mineracao', 'coleta', 'pesca'].includes(k)) return `velocidade +${4 * (l - 1)}%, chance de item extra ${Math.min(100, 3 * l)}%`;
  if (k === 'esfolar') return `chance de material extra ${5 + 2 * l}%`;
  if (k === 'forja') return `qualidade melhor e +${(.5 * (l - 1)).toFixed(1).replace('.', ',')}% de chance de aprimoramento`;
  if (k === 'culinaria') return `qualidade melhor e pratos duram +${3 * l}%`;
  return '';
}

/* ---------- canalização (coletar, voltar à vila etc.) ---------- */
G.channel = null;
function startChannel(o) { G.channel = Object.assign({ t: 0 }, o); }
G.cancelChannel = function (why) { if (!G.channel) return; if (why === 'move' && G.channel.noMove === false) return; G.channel = null; if (why !== 'silent') G.toast('Cancelado'); };
function updateChannel(dt) { const c = G.channel; if (!c) return; c.t += dt; if (c.t >= c.dur) { G.channel = null; c.done(); } }

/* ---------- interação contextual ---------- */
function findInteract() {
  const m = G.map, tx = P.x / 16, ty = (P.y - 4) / 16; let best = null, bd = 1.9;
  const consider = (o, x, y, r = 1.9) => { const d = Math.hypot(x + .5 - tx, y + .5 - ty); if (d < Math.min(bd, r)) { bd = d; best = o; } };
  for (const n of m.nodes) if (!n.depleted && !n.fake && !NODES[n.type].fake) consider({ kind: 'node', n }, n.x + (n.w ? .5 : 0), n.y, NODES[n.type].water ? 2.2 : n.w ? 2.1 : 1.9);
  for (const s of m.stations) consider({ kind: 'station', s }, s.x, s.y, 2);
  for (const n of m.npcs) consider({ kind: 'npc', id: n.id }, n.x, n.y - .3, 1.8);
  m.plots.forEach((p, i) => consider({ kind: 'plot', i }, p.x, p.y, 1.4));
  if (m.waystone) consider({ kind: 'way' }, m.waystone.x, m.waystone.y, 1.9);
  if (m.dgIn) consider({ kind: 'dgin', id: m.dgIn.id }, m.dgIn.x, m.dgIn.y, 2.3);
  if (m.dgOut) consider({ kind: 'dgout' }, m.dgOut.x, m.dgOut.y, 2);
  if (m.dgOut2) consider({ kind: 'dgout' }, m.dgOut2.x, m.dgOut2.y, 2);
  for (const Lv of m.levers || []) if (!Lv.on) consider({ kind: 'lever', L: Lv }, Lv.x, Lv.y, 1.9);
  for (const c of m.chests || []) if (!c.open) consider({ kind: 'chest', c }, c.x, c.y, 2);
  for (const f of G.fires) consider({ kind: 'fire', f }, f.x / 16 - .5, f.y / 16 - .5, 1.8);
  for (const c of G.carcass) if (!c.done) consider({ kind: 'carcass', c }, c.x / 16 - .5, c.y / 16 - .5, 1.8);
  for (const o of advInts()) consider({ kind: 'enc', o }, o.x / 16 - .5, o.y / 16 - .5, 1.9); // missões com mecânica: começar, acender braseiro
  return best;
}
function interactLabel(o) {
  if (!o) return null;
  if (o.kind === 'node') { const N = NODES[o.n.type], T = TOOLS[N.tool]; return T ? { icon: T.icon, text: N.name } : null; }
  if (o.kind === 'station') return o.s.key === 'quadro' ? { icon: 'NH:102', text: 'Quadro de Contratos' } : { icon: 'i_Anvil', text: STATIONS[o.s.key].name };
  if (o.kind === 'npc') return { icon: NPCS[o.id].spr, text: NPCS[o.id].name };
  if (o.kind === 'plot') return { icon: 'i_Seed1', text: 'Canteiro' };
  if (o.kind === 'way') return { icon: 'ND:43', text: 'Pedra-guia' };
  if (o.kind === 'dgin') return { icon: 'NE:19', text: DUNGEONS[o.id].name };
  if (o.kind === 'dgout') return { icon: 'NE:198', text: 'Sair da masmorra' };
  if (o.kind === 'lever') return { icon: 'ND:27', text: 'Acender lanterna' };
  if (o.kind === 'chest') return { icon: 'NE:19', text: 'Abrir baú' };
  if (o.kind === 'fire') return { icon: 'fogueira', text: 'Fogueira' };
  if (o.kind === 'carcass') return { icon: ITEMS[HIDE[o.c.type][0]].icon, text: 'Esfolar ' + (o.c.name || MOBS[o.c.type].name) };
  if (o.kind === 'enc') return { icon: o.o.icon, text: o.o.text };
}
function interact(o) {
  if (!o || P.dead) return;
  if (o.kind === 'node') return gather(o.n);
  if (o.kind === 'station') return o.s.key === 'quadro' ? G.openPanel('contracts') : G.openPanel('station', o.s.key);
  if (o.kind === 'npc') return G.talk(o.id);
  if (o.kind === 'plot') return G.openPanel('plot', o.i);
  if (o.kind === 'way') { if (!P.ways[G.map.id]) { P.ways[G.map.id] = 1; G.toast('Pedra-guia ativada. Use o Mapa para viajar.'); sfx('mastery'); G.save(true); } return G.openPanel('map'); }
  if (o.kind === 'fire') return G.openPanel('station', 'fogueira');
  if (o.kind === 'dgin') return G.openPanel('dungeon', o.id);
  if (o.kind === 'dgout') return dgExit();
  if (o.kind === 'lever') return dgPull(o.L);
  if (o.kind === 'chest') return dgOpenChest(o.c);
  if (o.kind === 'carcass') return skin(o.c);
  if (o.kind === 'enc') return o.o.fn();
}
/* Esfolar: 1,5 s no corpo (4% mais rápido por nível), sem ferramenta */
function skin(c) {
  if (c.done) return; const p = prof('esfolar'); faceTo(c.x, c.y);
  startChannel({ dur: 1.5 / (1 + .04 * (p.l - 1)), label: 'Esfolando…', icon: ITEMS[HIDE[c.type][0]].icon, carcass: c, done: () => finishSkin(c) }); sfx('pluck');
}
function finishSkin(c) {
  if (c.done) { G.toast('O corpo sumiu.'); return; } c.done = 1;
  const p = prof('esfolar'), [main, extra] = HIDE[c.type], ch = .05 + .02 * p.l, nx = p.l >= 20 ? 2 : 1; let n = c.n;
  if (Math.random() < ch) n += nx;
  addItem(main, n); const got = [`${ITEMS[main].name} ×${n}`];
  if (extra && p.l >= 10 && Math.random() < ch) { addItem(extra, nx); got.push(`${ITEMS[extra].name} ×${nx}`); }
  gainProf('esfolar', 3 + (c.n > 1 ? 2 : 0)); G.toast(got.join(' · '));
  burst(c.x, c.y - 4, 0xb07a52, 8, 40, 40, .5); sfx('pop'); removeCarcass(c);
}
function gather(n) {
  const N = NODES[n.type], T = TOOLS[N.tool];
  if (!T || n.fake || N.fake) return;
  if ((P.tools[N.tool] || 0) < N.tier) { G.toast(P.tools[N.tool] ? `Precisa de ${T.name} ${T.tiers[N.tier - 1]} para ${N.name}` : `Você precisa de uma ${T.name}. ${N.tool === 'vara' ? 'Fale com o Pescador Zé na vila.' : ''}`); sfx('error'); return; }
  const p = prof(N.prof), fx = P.st.fx || {};
  const dur = (N.water ? 2.6 : N.prof === 'coleta' ? 1.1 : 1.6) / (1 + .04 * (p.l - 1) + (N.prof === 'pesca' && p.l >= 5 ? .15 : 0) + (fx.gatherS || 0) + .15 * (P.tools[N.tool] - N.tier));
  faceTo(n.x * 16 + (n.w ? 16 : 8), n.y * 16 + 8);
  startChannel({ dur, label: N.name, icon: T.icon, done: () => finishGather(n) });
  sfx(N.prof === 'lenhador' ? 'chop' : N.prof === 'mineracao' ? 'mine' : N.water ? 'splash' : 'pluck');
}
function finishGather(n) {
  if (n.depleted) return;
  const N = NODES[n.type], p = prof(N.prof), fx = P.st.fx || {};
  let q = randi(N.n[0], N.n[1]); if (Math.random() < .03 * p.l + (fx.gatherX || 0)) q++;
  if (p.l >= 20) q++; /* marco 20: +1 sempre */
  addItem(N.item, q); bus.emit('gather', { id: N.item, n: q });
  const rareM = (p.l >= 5 && N.prof !== 'pesca' ? 1.25 : 1) * (N.prof === 'pesca' && p.l >= 15 ? 2 : 1);
  if (N.rare && Math.random() < N.rare[1] * (1 + .05 * p.l) * rareM) { if (GEAR[N.rare[0]]) giveGear(N.rare[0], 0); else addItem(N.rare[0], 1); G.toast('Achado raro!'); sfx('rare'); }
  gainProf(N.prof, 2 + N.tier);
  if (N.prof === 'mineracao' && Math.random() < (.015 + .01 * N.tier) * (p.l >= 10 ? 1.5 : 1)) { const gm = randomGem(0); addItem(gm, 1); G.toast(`Gema encontrada: ${ITEMS[gm].name}!`); sfx('rare'); }
  burst(n.x * 16 + (n.w ? 16 : 8), n.y * 16 + 6, N.prof === 'lenhador' ? 0x8a5a30 : N.prof === 'mineracao' ? 0x8b9bb4 : N.water ? 0x9fe2ff : 0x65a556, 8, 40, 40, .5);
  if (!(N.prof === 'lenhador' && p.l >= 15 && Math.random() < .1)) n.hits--; /* lenhador 15: 10% de não gastar o corte */
  const bonusHit = (N.prof === 'lenhador' && p.l >= 10) || (N.prof === 'mineracao' && p.l >= 15) || (N.prof === 'pesca' && p.l >= 10);
  if (n.hits <= 0 && bonusHit && !n.bonus) { n.hits = 1; n.bonus = 1; } /* marco: o nó aguenta +1 */
  if (n.hits <= 0) { n.depleted = 1; n.bonus = 0; n.regrow = G.time + N.regrow * (G.map.id === 'vila' ? .4 : 1) * (N.prof === 'coleta' && p.l >= 15 ? .75 : 1); setNodeTile(n); }
  sfx('pop');
}
/* brilho leve nas plantas de coleta perto do herói, para diferenciar de decoração (ajuste 6/12/2026, item 8) */
function glintNodes() {
  for (const n of G.map.nodes) {
    const N = NODES[n.type]; if (!N || N.prof !== 'coleta' || n.depleted || n.fake) continue;
    const x = n.x * 16 + 8, y = n.y * 16 + 6; if (Math.abs(x - P.x) > 220 || Math.abs(y - P.y) > 130 || Math.random() > .45) continue;
    burst(x + rand(-4, 4), y - 4, 0xfff6b0, 2, 8, 14, .7, 1);
  }
}
function updateNodes() { for (const n of G.map.nodes) if (n.depleted && n.regrow && G.time > n.regrow && n.type !== 'toco') { if (Math.hypot(n.x * 16 - P.x, n.y * 16 - P.y) < 20) continue; n.depleted = 0; n.hits = NODES[n.type].hits || 1; n.regrow = 0; setNodeTile(n); } }

/* ---------- equipamentos ---------- */
function rollQuality(profK) {
  const f = prof(profK).l, w = [60 - 3 * f, 28 + 1.5 * f, 10 + f, 2 + .5 * f], tot = w.reduce((a, b) => a + b, 0);
  let x = Math.random() * tot, q = 0; for (; q < 3; q++) { if (x < w[q]) break; x -= w[q]; } return q;
}
function qualityOdds(profK) { const f = prof(profK).l, w = [60 - 3 * f, 28 + 1.5 * f, 10 + f, 2 + .5 * f], t = w.reduce((a, b) => a + b, 0); return w.map(v => v / t); }
const AFF_CLS = { esp: ['FOR', 'VIT', 'crit', 'ls', 'hp'], mag: ['INT', 'ESP', 'mpr', 'hp', 'VIT'], arq: ['DES', 'VIT', 'crit', 'spd', 'ls'] }; // afixos úteis para a classe
const AFF_POOL = [['FOR', 1], ['INT', 1], ['DES', 1], ['VIT', 1], ['ESP', 1], ['crit', .01], ['spd', .015], ['ls', .008], ['mpr', .2], ['hp', 10]];
function giveGear(key, q = 0) {
  const g = GEAR[key], st = {};
  for (const [k, v] of Object.entries(g.st)) st[k] = k === 'crit' || k === 'spd' || k === 'mpr' ? +(v * QUALITY[q][1]).toFixed(3) : Math.round(v * QUALITY[q][1]);
  const aff = [];
  const pool = AFF_POOL.filter(([k]) => (AFF_CLS[g.cls || P.cls] || []).includes(k));
  for (let i = 0; i < (q >= 3 ? 2 : q >= 2 ? 1 : 0); i++) { const [k, b] = pick(pool.length ? pool : AFF_POOL); const v = b * (1 + g.tier); aff.push({ k, v: b < 1 ? +v.toFixed(3) : Math.round(v) }); }
  const it = { uid: P.uidN++, key, q, st, aff, plus: 0, gems: [] }; P.gear.push(it);
  bus.emit('gear', it); return it;
}
function equip(uid) {
  const it = itemByUid(uid), g = GEAR[it.key];
  if (g.cls && g.cls !== P.cls) return G.toast(`Só ${CLASSES[g.cls].name} pode usar.`);
  if (P.lvl < g.lvl) return G.toast(`Requer nível ${g.lvl}.`);
  P.eq[g.slot] = uid; calcStats(); refreshHero(); sfx('equip'); bus.emit('equip', it); G.save(true);
}
function upgradeCost(it) {
  const g = GEAR[it.key], mat = g.mat || 'lingote_cobre', n = (it.plus || 0) + 1;
  const q = g.unique ? Math.ceil(n / 2) : ITEMS[mat] && ITEMS[mat].value > 100 ? Math.ceil(n / 3) : n * 2;
  return { cost: { [mat]: q }, gold: Math.round(n * 24 * (g.tier + 1) * (n > 5 ? 1.8 : 1)), chance: Math.min(1, (UP_CHANCE[n - 1] || 0) + .005 * (prof('forja').l - 1)) }; /* Ferreiro: +0,5% por nível acima do 1 */
}
/* toda tentativa pode falhar (gasta material e ouro); do +8 em diante a falha derruba 1 nível. Pedra de Proteção garante. */
function upgrade(uid, protect) {
  const it = itemByUid(uid); if (!it || (it.plus || 0) >= UP_MAX) return;
  if (it.perkPending) return G.toast('Escolha antes o bônus deste marco.');
  const u = upgradeCost(it); if (!hasMats(u.cost) || P.gold < u.gold) return G.toast('Faltam materiais ou ouro.');
  if (u.chance >= 1) protect = false;
  if (protect && !takeItem('pedra_protecao')) return G.toast('Sem Pedra de Proteção.');
  payMats(u.cost); P.gold -= u.gold; gainProf('forja', 4);
  if (!protect && Math.random() > u.chance) {
    sfx('break');
    if ((it.plus || 0) + 1 >= UP_DROP) { it.plus--; calcStats(); G.toast(`Falhou! ${GEAR[it.key].name} caiu para +${it.plus}.`); }
    else G.toast(`Falhou! ${GEAR[it.key].name} continua +${it.plus || 0}.`);
    G.save(true); return;
  }
  it.plus = (it.plus || 0) + 1;
  if (GEAR[it.key].slot === 'arma' && [3, 6, 9].includes(it.plus) && (it.perks || []).length < it.plus / 3) { it.perkPending = it.plus; G.toast('Marco atingido: escolha um bônus para a arma.'); }
  calcStats(); sfx('anvil'); G.toast(`${GEAR[it.key].name} +${it.plus}`); G.save(true);
}
function choosePerk(uid, p) { const it = itemByUid(uid); if (!it || !it.perkPending || !perkChoices(it, it.perkPending).includes(p)) return; (it.perks = it.perks || []).push(p); it.perkPending = 0; calcStats(); sfx('mastery'); G.toast(`${PERKS[p].name}: ${PERKS[p].desc}`); G.save(true); }
/* joalheria */
function socketGem(uid, gem) {
  const it = itemByUid(uid), n = socketCount(it); it.gems = it.gems || [];
  const free = [...Array(n).keys()].find(i => !it.gems[i]); if (free === undefined) return G.toast('Sem encaixe livre.');
  if (!takeItem(gem)) return; it.gems[free] = gem; calcStats(); sfx('equip'); G.toast(`${ITEMS[gem].name} encaixado.`); G.save(true);
}
const UNSOCKET_GOLD = [20, 60, 150];
function unsocketGem(uid, i, keep) {
  const it = itemByUid(uid), gem = it && it.gems && it.gems[i]; if (!gem) return;
  if (keep) { const c = UNSOCKET_GOLD[ITEMS[gem].gt]; if (P.gold < c) return G.toast(`Precisa de ${c} de ouro.`); P.gold -= c; addItem(gem, 1, 1); }
  it.gems[i] = null; calcStats(); sfx(keep ? 'pop' : 'break'); G.toast(keep ? 'Gema retirada.' : 'Gema quebrada.'); G.save(true);
}
function combineGems(type, t) { const id = gemId(type, t); if (t >= 2 || !has(id, 3)) return; const c = [15, 45][t]; if (P.gold < c) return G.toast(`Precisa de ${c} de ouro.`); takeItem(id, 3); P.gold -= c; addItem(gemId(type, t + 1), 1); sfx('craft'); G.save(true); }
function randomGem(t = 0) { return gemId(pick(Object.keys(GEMS)), t); }
function salvage(uid, quiet) {
  const it = itemByUid(uid), g = it && GEAR[it.key]; if (!it || it.lock || Object.values(P.eq).includes(uid)) return;
  const back = []; for (const gm of it.gems || []) if (gm) { addItem(gm, 1, 1); back.push(ITEMS[gm].name); } for (const [k, v] of Object.entries(g.cost || {})) { const n = Math.floor(v * .4); if (n > 0) { addItem(k, n, 1); back.push(`${ITEMS[k].name} ×${n}`); } }
  P.gear = P.gear.filter(x => x !== it); if (!quiet) { G.toast(back.length ? 'Recuperou ' + back.join(', ') : 'Item desmontado'); sfx('pop'); }
  return back;
}
/* peças guardadas que já não servem: Comum/Bom, 5+ níveis abaixo; nunca conjunto, único, aprimorado ou trancado (ajuste 10/12/2026, item 7) */
function inferiorGear() {
  const eq = Object.values(P.eq);
  return P.gear.filter(it => { const g = GEAR[it.key]; return g && g.cost && !eq.includes(it.uid) && !it.lock && !(it.plus > 0) && !g.set && !g.unique && !g.uset && (it.q || 0) <= 1 && g.lvl <= P.lvl - 5; });
}
function salvageMany(list) {
  const got = {}; for (const it of list) { const g = GEAR[it.key]; for (const [k, v] of Object.entries(g.cost || {})) { const n = Math.floor(v * .4); if (n > 0) got[k] = (got[k] || 0) + n; } salvage(it.uid, 1); }
  const txt = Object.entries(got).map(([k, n]) => `${ITEMS[k].name} ×${n}`).join(', ');
  G.toast(`${list.length} peça(s) desmontada(s).${txt ? ' Recuperou ' + txt : ''}`, 4000); sfx('pop'); G.save(true);
}
/* vender excedente: guarda 20 de cada material, vende o resto dentro do limite do dia */
const KEEP = 20;
function surplusPlan() {
  let room = sellRoom(), n = 0, gold = 0; const sell = [];
  const ks = Object.keys(P.bag).filter(k => { const d = ITEMS[k]; return d && (d.cat === 'mat' || d.cat === 'ing') && !BOSS_SAFE.includes(k) && P.bag[k] > KEEP; }).sort((a, b) => ITEMS[a].value - ITEMS[b].value);
  for (const k of ks) { const v = Math.floor(ITEMS[k].value * SELL); if (v < 1) continue; const q = Math.min(P.bag[k] - KEEP, Math.floor(room / v)); if (q < 1) continue; sell.push([k, q, v]); n += q; gold += q * v; room -= q * v; }
  return { n, gold, sell };
}
const BOSS_SAFE = ['coroa_gosma', 'glandula', 'coracao_golem', 'olho_mae', 'filacterio', 'essencia_antiga', 'fragmento_reliquia', 'pedra_protecao', 'olho_ciclope', 'coracao_brasa'];
function sellSurplus(s) { for (const [k, q, v] of s.sell) if (takeItem(k, q)) paySell(q * v); sfx('coins'); G.toast(`Vendeu ${s.n} materiais: +${s.gold} de ouro.`); G.save(true); }
function gearValue(it) { const g = GEAR[it.key]; return Math.round(((g.gold || 10) + g.tier * 20 + it.q * 30 + (it.plus || 0) * 40) * SELL); }
const SELL = .25; // venda dá 25% do valor (ouro vem das missões)
/* limite diário de ouro da loja (ajuste 6/12/2026, achado C1 da auditoria: vender minério dava até 43 mil de ouro/h) */
const sellCap = () => 100 + 20 * P.lvl;
function sellRoom() { const d = new Date().toDateString(); if (!P.sellDay || P.sellDay.d !== d) P.sellDay = { d, g: 0 }; return Math.max(0, sellCap() - P.sellDay.g); }
function paySell(g) { sellRoom(); P.sellDay.g += g; P.gold += g; }

/* ---------- craft ---------- */
function canCraft(r, mult = 1) { return P.lvl >= r.lvl && hasMats(r.cost, mult) && P.gold >= r.gold * mult; }
function craft(id, mult = 1) {
  const r = RECIPES[id]; if (!r || !canCraft(r, mult)) return G.toast('Faltam materiais, ouro ou nível.');
  payMats(r.cost, mult); P.gold -= r.gold * mult; P.stats.crafts += mult;
  if (r.gear) { const q = rollQuality('forja'); const it = giveGear(r.out, q); gainProf('forja', 4 + 3 * GEAR[r.out].tier); if (q >= 2) G.banner(QUALITY[q][0] + '!', GEAR[r.out].name); else G.toast(`Forjou ${GEAR[r.out].name} (${QUALITY[q][0]})`); bus.emit('craftgear', it); if (!P.eq[GEAR[r.out].slot]) equip(it.uid); }
  else if (r.tool) { P.tools[r.tool] = Math.max(P.tools[r.tool] || 0, r.tier); G.banner('Ferramenta nova', `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}`); gainProf('forja', 6); }
  else { addItem(r.out, r.qty * mult, 1); G.toast(`Produziu ${ITEMS[r.out].name} ×${r.qty * mult}`); gainProf('forja', 1 * mult); }
  bus.emit('craft', { id: r.out, n: r.qty * mult }); sfx(r.station === 'forja' ? 'anvil' : 'craft'); G.save(true);
}

/* ---------- culinária ---------- */
function canCookDish(k, mult = 1) { return hasMats(DISHES[k].ing, mult); }
function cookDish(k, bonusQ = 0) {
  const d = DISHES[k]; if (!canCookDish(k)) return G.toast('Faltam ingredientes.');
  payMats(d.ing); const c = prof('culinaria').l, w = [55 - 2 * c, 30 + c, 12 + .7 * c, 3 + .3 * c], tot = w.reduce((a, b) => a + b, 0);
  let x = Math.random() * tot, q = 0; for (; q < 3; q++) { if (x < w[q]) break; x -= w[q]; }
  q = Math.min(3, q + bonusQ);
  addItem(`${k}|${q}`, 1, 1); gainProf('culinaria', 3 + Object.keys(d.ing).length);
  G.toast(`Preparou ${d.name} (${FOODQ[q][0]})`); sfx('cook'); bus.emit('cook', { id: k, n: 1 }); G.save(true);
}
function experiment(types) {
  const set = [...new Set(types)].sort().join(',');
  const found = Object.keys(DISHES).find(k => k !== 'gororoba' && Object.keys(DISHES[k].ing).sort().join(',') === set);
  if (found) {
    const isNew = !P.known.includes(found);
    if (isNew) { P.known.push(found); G.banner('Receita descoberta!', DISHES[found].name); bus.emit('discover', { id: found, n: 1 }); sfx('lvl'); }
    if (canCookDish(found)) cookDish(found); else G.toast(isNew ? 'Receita anotada. Junte as quantidades certas para cozinhar.' : 'Faltam quantidades para esta receita.');
  } else {
    if (!types.every(t => has(t))) return G.toast('Faltam ingredientes.');
    types.forEach(t => takeItem(t)); addItem('gororoba|0', 1, 1); G.toast('Saiu… Gororoba.'); sfx('error'); gainProf('culinaria', 1);
  }
  G.save(true);
}
function eat(key) {
  const d = itemDef(key); if (!d || d.cat !== 'dish') return;
  const D = DISHES[d.dish]; if (!takeItem(key)) return;
  P.buffs[D.slot] = { id: d.dish, q: d.q, t: D.dur * FOODQ[d.q][2] * (1 + .03 * prof('culinaria').l) }; /* culinária: +3% de duração por nível */
  calcStats(); G.toast(`${D.name}: ${D.txt}`); sfx('eat'); burst(P.x, P.y - 10, 0xfeae34, 8, 30, 40);
}
function updateBuffs(dt) {
  let ch = false;
  for (const sl of ['food', 'drink']) { const b = P.buffs[sl]; if (b && b.t > 0) { b.t -= dt; if (b.t <= 0) { delete P.buffs[sl]; ch = true; G.toast(`O efeito de ${DISHES[b.id].name} acabou.`); } } }
  if (ch) calcStats();
}
const POT_CD = 12; // recarga compartilhada das poções (antes 1,5 s)
function usePotion(id) {
  if (P.dead) return; if ((G.potCd || 0) > 0) return;
  if (!has(id)) return G.toast(`Sem ${ITEMS[id].name}. Faça na alquimia ou compre na loja.`);
  const it = ITEMS[id]; if (P.st.uq.u_bolsa && Math.random() < .3) floatText(P.x, P.y - 30, 'Poção poupada!', '#7bd389', .85); else takeItem(id); G.potCd = POT_CD; // Anel do Rei Guaxinim
  if (it.heal) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * it.heal * (P.st.uq.u_calice ? 1.5 : 1));
  if (it.mana) P.mp = Math.min(P.st.mp, P.mp + P.st.mp * it.mana);
  if (it.cure) { P.status.poison = null; P.status.burn = null; P.status.slow = 0; P.status.root = 0; P.status.freeze = 0; }
  fxPlay('boost', P.x, P.y - 10, { follow: P, dy: -10, tint: it.heal ? 0xff9a8a : 0x9ab8ff }); sfx('potion');
}
function placeFire() {
  if (!takeItem('kit_fogueira')) return G.toast('Sem kit de fogueira.');
  G.fires.push({ x: P.x + Math.cos(P.face) * 14, y: P.y + Math.sin(P.face) * 10, t: 150, spr: G.scene.add.sprite(P.x + Math.cos(P.face) * 14, P.y + Math.sin(P.face) * 10, 'atlas', fr('fogueira')).setOrigin(.5, 1).setDepth(P.y) });
  G.toast('Fogueira acesa por 2 minutos e meio. Toque nela para cozinhar.'); sfx('fire');
}

/* ---------- quests ---------- */
function questDef(id) { return QUESTS.find(q => q.id === id); }
function questAvailable(q) { if (P.quests.done[q.id] || P.quests.active[q.id]) return false; if (q.req && !q.req.every(r => P.quests.done[r])) return false; return true; }
function questsFor(npc) {
  const av = QUESTS.filter(q => q.giver === npc && questAvailable(q));
  const act = Object.keys(P.quests.active).map(questDef).filter(q => q && (q.giver === npc || q.obj.some(o => o.t === 'talk' && o.npc === npc)));
  return { av, act };
}
/* dificuldade que vale para a recompensa: a menor entre a de quando aceitou e a de agora (trocar para Pesadelo na vila antes de entregar pagava +78%) */
function payDiff(d0) { const A = DIFFS[d0] || DIFFS[P.diff], B = DIFFS[P.diff]; return { xp: Math.min(A.xp, B.xp), gold: Math.min(A.gold, B.gold) }; }
/* recompensa da missão: a mesma conta no painel e na entrega */
function questPay(q, a) { const r = q.rew, D = payDiff(a && a.diff), ql = Math.max(1, q.lvl || P.lvl); return { xp: Math.round((r.xp || 0) * xpNeed(ql) / xpNeedOld(ql) * questStarMul(q) * (1 + (D.xp - 1) * .5) * (q.ch ? 1 : 1.5)), /* secundária: +50% de XP na primeira (e única) conclusão (Fase D, item 16) */ gold: Math.round((r.gold || 0) * questStarMul(q) * (1 + (D.gold - 1) * .5)) }; }
function questDone(id) { const q = questDef(id), a = P.quests.active[id]; return q && a && q.obj.every((o, i) => a.p[i] >= o.n); }
function acceptQuest(id) {
  const q = questDef(id); if (q.lvl && P.lvl < q.lvl) return G.toast(`Requer nível ${q.lvl}.`);
  P.quests.active[id] = { p: q.obj.map(o => o.t === 'reach' && P.visited[o.region] ? o.n : 0), diff: P.diff };
  if (q.giveTool) { P.tools[q.giveTool[0]] = Math.max(P.tools[q.giveTool[0]] || 0, q.giveTool[1]); G.toast(`Recebeu ${TOOLS[q.giveTool[0]].name}.`); }
  if (q.giveItems) for (const [k, v] of Object.entries(q.giveItems)) addItem(k, v);
  G.toast(`Missão aceita: ${q.title}`); sfx('quest'); G.save(true);
}
function turnInQuest(id) {
  const q = questDef(id); if (!questDone(id)) return;
  const { xp, gold } = questPay(q, P.quests.active[id]);
  delete P.quests.active[id]; P.quests.done[id] = 1;
  const r = q.rew;
  P.gold += gold; if (r.items) for (const [k, v] of Object.entries(r.items)) addItem(k, v); if (r.rep) P.rep += r.rep; else P.rep += 5;
  if (r.pts) { P.points += r.pts; G.toast(`+${r.pts} pontos de habilidade! Abra a Árvore.`); }
  G.banner('Missão concluída', `${q.title} · +${fmt(xp)} XP · +${fmt(gold)} ouro`); sfx('questDone');
  gainXP(xp); advTurnIn(q); G.save(true); // escolha 1 de 3 e baú de capítulo
}
function questProgress(type, key, n = 1, extra) {
  for (const [id, a] of Object.entries(P.quests.active)) {
    const q = questDef(id); if (!q) continue;
    q.obj.forEach((o, i) => {
      if (a.p[i] >= o.n) return;
      let ok = false;
      if (o.t === type) {
        if (type === 'kill') ok = o.mob === key || o.mob === 'any';
        else if (type === 'gather' || type === 'craft') ok = o.item === key;
        else if (type === 'cook') ok = o.dish === key; else if (type === 'reach') ok = o.region === key; else if (type === 'talk') ok = o.npc === key;
        else if (type === 'enc') ok = o.k + ':' + o.region === key; else if (type === 'dg' || type === 'dgh') ok = !o.dg || o.dg === key; // Fase D: tipo e região do encontro; masmorra certa
        else ok = true;
      }
      if (ok) { a.p[i] = Math.min(o.n, a.p[i] + n); if (a.p[i] >= o.n) { G.toast(`${q.title}: objetivo concluído`); sfx('tick'); } }
    });
  }
  for (const c of P.contracts.active) {
    if (c.prog >= c.n) continue;
    if (c.t === type && (c.t === 'elite' || c.target === key)) { c.prog = Math.min(c.n, c.prog + n); if (c.prog >= c.n) { G.toast(`Contrato pronto: volte ao quadro. (${c.label})`); sfx('tick'); } }
  }
  for (const c of P.daily.list) {
    if (c.claimed || c.prog >= c.n) continue;
    if (c.t === type && (c.t === 'elite' || c.target === key)) { c.prog = Math.min(c.n, c.prog + n); if (c.prog >= c.n) { G.toast(`Diária pronta: volte ao quadro.`); sfx('tick'); } }
  }
}
/* contratos */
function regionsForLevel() { return Object.keys(REGIONS).filter(k => k !== 'vila' && !REGIONS[k].dg && REGIONS[k].lv[0] <= P.lvl + 2).sort((a, b) => REGIONS[b].lv[0] - REGIONS[a].lv[0]).slice(0, 2); }
/* estrelas: 1 a 5. Mais estrelas = mais quantidade, região mais alta, alvos especiais e condição "sem cair"; recompensa cresce bem mais */
const STAR_MUL = [0, 1, 1.6, 2.4, 3.5, 5];
const maxStars = () => Math.min(5, 2 + repLevel());
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
function questStars(q) { const L = q.lvl || 1; let s = 1 + (L >= 5) + (L >= 11) + (L >= 17); if (q.obj.some(o => o.t === 'kill' && MOBS[o.mob] && MOBS[o.mob].boss)) s++; if (q.obj.length >= 3 || q.obj.some(o => o.t === 'elite' || (o.n || 0) >= 12)) s++; return clamp(s, 1, 5); }
const questStarMul = q => [1, 1, 1.15, 1.3, 1.5, 1.8][questStars(q)];
function genContract(mult = 1, st, daily) { const c = genContract0(mult, st, daily); c.diff = P.diff; return c; }
function genContract0(mult = 1, st, daily) {
  st = st || randi(1, maxStars());
  const regs = regionsForLevel(), regId = regs.length ? (st >= 3 ? regs[0] : pick(regs)) : 'campina', reg = REGIONS[regId];
  const bReg = st >= 5 && !daily ? regs.find(k => REGIONS[k].boss && P.lvl >= REGIONS[k].lv[0]) : null; // chefe só da região que o herói já alcançou (Fase B: Ciclope e Senhor das Chamas não aparecem antes do nível deles)
  if (bReg) { const B = REGIONS[bReg].boss; return { id: Math.random().toString(36).slice(2, 8), t: 'cboss', target: B, n: 1, prog: 0, stars: 5, label: `Derrote ${MOBS[B].name}`, ...starReward(5, 4, mult, bReg) }; }
  if (st >= 4 && MINIS[regId] && !daily && chance(.5)) return { id: Math.random().toString(36).slice(2, 8), t: 'cmini', target: regId, n: 1, prog: 0, stars: 4, label: `Derrote o mini-chefe ${MINIS[regId].name}`, ...starReward(4, 4, mult, regId) };
  const ac = advContract(st, mult, daily, regId); if (ac) return ac; // Fase D: defesa, caçada e "conclua a masmorra"
  const tpl = pick(CONTRACTS), n = Math.max(1, Math.round(randi(tpl.n[0], tpl.n[1]) * [.6, .8, 1, 1.25, 1.5][st - 1]));
  let target = null, label = '';
  if (tpl.t === 'kill') { const sp = pick(reg.camps); target = sp[0]; label = tpl.label(MOBS[target].name.toLowerCase()); }
  else if (tpl.t === 'gather') { const nk = pick(Object.keys(reg.nodes).filter(k => NODES[k].item && NODES[k].tier <= (P.tools[NODES[k].tool] || 0))); if (!nk) return genContract(mult, st, daily); target = NODES[nk].item; label = tpl.label(ITEMS[target].name.toLowerCase()); }
  else if (tpl.t === 'craft') { const ok = Object.values(RECIPES).filter(r => !r.gear && !r.tool && r.lvl <= P.lvl && ['serraria', 'fornalha', 'tear', 'curtume', 'alquimia'].includes(r.station)); const r = pick(ok); target = r.out; label = tpl.label(ITEMS[target].name.toLowerCase()); }
  else if (tpl.t === 'cook') { target = pick(P.known.filter(k => k !== 'gororoba')); label = tpl.label(DISHES[target].name); }
  else label = tpl.label();
  const c = { id: Math.random().toString(36).slice(2, 8), t: tpl.t, target, n: tpl.t === 'cook' ? Math.min(n, 2) : n, prog: 0, label, stars: st, ...starReward(st, n, mult, regId) };
  if (st >= 4 && chance(.5)) { c.nodeath = 1; c.label += ' sem cair'; }
  return c;
}
/* recompensa em ouro e XP calculada na hora (nível atual e dificuldade); itens sorteados ao gerar */
function contractPay(c) { const D = payDiff(c.diff), M = STAR_MUL[c.stars || 1] * (c.mult || 1) * (c.nodeath ? 1.2 : 1), n = c.n; return { xp: Math.round(xpNeed(P.lvl) * (.06 + .012 * n) * M * (1 + (D.xp - 1) * .5)), gold: Math.round((15 + 6 * P.lvl) * (1 + n / 10) * M * (1 + (D.gold - 1) * .5)) }; }
function starReward(st, n, mult, regId) {
  const M = STAR_MUL[st] * mult, items = {};
  if (st === 3 && chance(.4)) items[randomGem(0)] = 1;
  if (st >= 4) { items[randomGem(st === 5 ? 1 : 0)] = 1; if (chance(.3)) items.pedra_protecao = 1; }
  return { mult, rep: Math.round(3 * st * mult), items, setPiece: st === 5 ? regId : null };
}
function refreshContracts(force) {
  const C = P.contracts, now = Date.now();
  if (force || now > C.refresh) { C.offers = [genContract(), genContract(), genContract()]; C.refresh = now + 15 * 60000; }
  const today = new Date().toISOString().slice(0, 10);
  if (P.daily.date !== today) {
    const y = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    if (P.daily.date !== y || !P.daily.list.every(c => c.claimed)) P.daily.streak = P.daily.date === y && P.daily.list.every(c => c.claimed) ? P.daily.streak : 0;
    P.daily.date = today; P.daily.list = [genContract(2, 0, 1), genContract(2, 0, 1), genContract(2, 0, 1)];
  }
}
function acceptContract(id) {
  const C = P.contracts; if (C.active.length >= 3) return G.toast('Máximo de 3 contratos ativos.');
  const i = C.offers.findIndex(c => c.id === id); if (i < 0) return; const c = C.offers[i];
  if ((c.t === 'cboss' || c.t === 'cmini') && C.active.some(o => o.t === c.t)) return G.toast(c.t === 'cboss' ? 'Só um contrato de chefe por vez.' : 'Só um contrato de mini-chefe por vez.');
  c.diff = P.diff; C.active.push(c); C.offers.splice(i, 1); sfx('quest'); // a vaga só é reposta no próximo ciclo de 15 min
}
function dropContract(id) { const C = P.contracts; if (!C.active.some(c => c.id === id)) return; C.active = C.active.filter(c => c.id !== id); P.rep = Math.max(0, P.rep - 5); G.toast('Contrato abandonado: −5 de reputação.'); }
function claimContract(c, daily) {
  if (c.prog < c.n || c.paid || (daily && c.claimed)) return; c.paid = 1; /* toque duplo pagava duas vezes (auditoria 11/12, B1) */ const pay = contractPay(c); c.xp = pay.xp; c.gold = pay.gold; P.gold += c.gold; P.rep += c.rep; gainXP(c.xp);
  for (const [k, v] of Object.entries(c.items || {})) addItem(k, v);
  if (c.setPiece) { const it = giveGear(setPieceFor(c.setPiece), 3); G.toast(`Recompensa: ${GEAR[it.key].name}`); }
  if (daily) { c.claimed = 1; if (P.daily.list.every(x => x.claimed)) { P.daily.streak++; const b = 50 * Math.min(7, P.daily.streak); /* teto de 7 dias (350): sem teto dava 1.500 no dia 30 */ P.gold += b; G.banner('Diárias completas!', `Sequência de ${P.daily.streak} dia(s): +${b} ouro`); } }
  else { P.contracts.active = P.contracts.active.filter(x => x !== c); P.contracts.done++; questProgress('contract', null, 1); }
  G.toast(`Contrato concluído: +${fmt(c.xp)} XP, +${c.gold} ouro`); sfx('questDone'); G.save(true);
}
function repLevel() { let l = 0; REP.forEach((r, i) => { if (P.rep >= r[0]) l = i; }); return l; }
function discount() { return [0, .05, .1, .15, .2][repLevel()]; }

/* ---------- horta ---------- */
function plotState(i) { const p = P.plots[i]; if (!p) return { empty: 1 }; const C = CROPS[p.seed], el = (Date.now() - p.t0) / 1000, T = C.time / (profMs('coleta', 10) ? 1.2 : 1); return { p, C, f: clamp(el / T, 0, 1), left: Math.max(0, T - el) }; }
function plant(i, seed) { if (!takeItem(seed)) return; P.plots[i] = { seed, t0: Date.now() }; sfx('pluck'); G.drawPlots && G.drawPlots(); G.save(true); }
function harvest(i) {
  const s = plotState(i); if (s.empty || s.f < 1) return;
  const n = randi(...s.C.yield) + (Math.random() < .02 * prof('coleta').l ? 1 : 0); addItem(s.C.crop, n); if (chance(.35)) addItem(s.p.seed, 1);
  P.plots[i] = null; gainProf('coleta', 4); questProgress('harvest', null, 1); sfx('pop'); G.drawPlots && G.drawPlots(); G.save(true);
}

/* ---------- eventos ---------- */
G.streak = { n: 0, t: 0 };
bus.on('kill', m => {
  if (G.mode !== 'play') return;
  const D = DIFFS[m.diff || P.diff], fx = P.st.fx || {}, diff = P.lvl - m.lvl; // dificuldade do momento em que o monstro nasceu
  const f = diff > 2 ? Math.max(.05, 1 - (diff - 2) * .3) : diff < -3 ? 1.25 : 1; // monstro fraco quase não dá XP
  G.streak.n = G.streak.t > 0 ? G.streak.n + 1 : 1; G.streak.t = 6;
  const sm = 1 + Math.min(.15, (G.streak.n - 1) * .01);
  const xp = Math.max(1, Math.round(m.xp * (D.killXp || 1) * (m.minor ? .25 : 1) * f * (1 + (fx.xpP || 0)) * sm * (isNight() && G.bloodMoon ? 1.5 : 1)));
  const got = []; // monstros não dão ouro: ouro vem das missões
  const give = (id, n) => { addItem(id, n, 1); got.push(`${ITEMS[id].name} ×${n}`); }; // addItem já avisa as missões
  // comuns: no máximo 1 material por abate (elite: 2 sorteios); nada de equipamento
  if (!m.minor) for (let r = 0; r < (m.elite || m.def.mini ? 2 : 1); r++) {
    for (const [id, ch] of [...m.def.drops].sort(() => Math.random() - .5)) if (!(HIDE[m.type] && id === HIDE[m.type][0]) && Math.random() < Math.min(.85, ch * .45 * D.drop)) { give(id, 1); break; } /* couro só esfolando */
  }
  sxExtraMat(m, give); // Larápio (3), Rastreador, Saque do Guaxinim-Rei
  if (m.elite) { P.stats.elites++; questProgress('elite', null, 1); if (chance(.08 * D.drop)) give(randomGem(0), 1); }
  if (m.def.mini && !m.named) { // mini-chefe: peça de conjunto da região + gema (alvos nomeados do Quadro têm prêmio próprio)
    const sxm = { deserto: 'dunas', vulcao: 'brasa' }[G.map.id], it = sxm && chance(.6) ? setDropFor(sxm, randi(1, 2)) : giveGear(setPieceFor(G.map.id), randi(2, 3)); got.push(`<b>${GEAR[it.key].name}</b>`); /* Rex das Dunas e Dragão Jovem: 60% peça de conjunto novo */ give(randomGem(chance(.25) ? 1 : 0), 1); if (chance(.25)) give('pedra_protecao', 1);
    questProgress('cmini', G.map.id, 1); P.miniDead = P.miniDead || {}; P.miniDead[G.map.id] = Date.now();
  }
  if (m.def.boss && m.def.dgBoss) questProgress('cboss', m.type, 1); // chefe de masmorra: o prêmio vem do baú
  else if (m.def.boss) { // chefe: 25% de chance do equipamento único; sempre Fragmentos de Relíquia
    const sxb = { ciclope_areias: 'dunas', senhor_chamas: 'brasa' }[m.type]; if (sxb && chance(.35)) { const it = setDropFor(sxb, 2); if (it) got.push(`<b>${GEAR[it.key].name}</b>`); }
    if (chance(.25)) { const k = chance(.7) ? `u_${m.type}_${P.cls}` : `u_${m.type}_acc`; const it = giveGear(k, 3); got.push(`<b>${GEAR[k].name}</b>`); G.banner('Equipamento único!', GEAR[k].name); sfx('rare'); }
    give('fragmento_reliquia', randi(1, 2) + (P.diff === 'pesadelo' ? 1 : 0)); questProgress('cboss', m.type, 1);
  }
  if (P.cls === 'esp' && !P.dead) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .02); // guerreiro: 2% da vida por abate
  if (P.st.uq.u_coroa && !P.dead) P.hp = Math.min(P.st.hp, P.hp + P.st.hp * .03); if (P.st.uq.u_almas) P.mp = Math.min(P.st.mp, P.mp + P.st.mp * .06);
  P.stats.kills++; P.best[m.type] = (P.best[m.type] || 0) + 1;
  const bk = P.best[m.type]; if (bk === 10) { gainXP(m.xp * 2); G.toast(`Bestiário: ${m.def.name} (10 abates) +XP`); } if (bk === 30) { gainXP(m.xp * 5); G.toast(`Bestiário: ${m.def.name} completo! +XP`); }
  G.xpPop(xp); // só o XP sobe da cabeça do herói (o histórico de abates saiu)
  for (const g of got) if (g.includes('<b>')) G.pop(g.replace(/<[^>]+>/g, ''), '#feae34'); // equipamento aparece; material só pisca a Bolsa
  if (got.length) G.bagPulse();
  questProgress('kill', m.type, 1);
  gainXP(xp, m);
});
bus.on('gain', e => questProgress('gather', e.id, e.n));
bus.on('craft', e => questProgress('craft', e.id, e.n));
bus.on('craftgear', () => questProgress('craftgear', null, 1));
bus.on('cook', e => questProgress('cook', e.id, e.n));
bus.on('discover', () => questProgress('discover', null, 1));

/* ---------- save ---------- */
const SKEY = s => 'pedravale2_slot_' + s;
const RUNTIME = ['barr', 'barT', 'cdMax', 'dodgeMax', '_bak', 'casting', 'castFx', 'quakeN', 'buf', 'heartT', 'fenixT', 'x', 'y', 'hp', 'mp', 'st', 'cds', 'dash', 'inv', 'status', 'sbuff', 'sprite', 'wpn', 'shadow', 'face', 'faceT', 'atkAnim', 'atkKind', 'spin', 'walk', 'dead', 'deadT', 'nextCrit', 'critBonus', 'combatT', 'dodgeCd', 'pull', 'flashT', 'stepT', 'hitWall', 'lostGold'];
function serialize() { const o = {}; for (const [k, v] of Object.entries(P)) if (!RUNTIME.includes(k)) o[k] = v; o.pos = [Math.round(P.x), Math.round(P.y)]; o.region = G.map ? G.map.id : P.region; if (G.map && G.map.dg) { o.region = DUNGEONS[G.map.dg].from; o.pos = null; o.dgBack = 1; } /* nunca salva dentro da masmorra: ao carregar, o herói aparece na porta, do lado de fora */ o.clock = G.clock; o.bossDead = G.bossDead; o.savedAt = Date.now(); return o; }
G.save = function (silent) {
  if (!P || G.mode !== 'play') return;
  const prev = store.get(SKEY(P.slot)); if (prev) { try { JSON.parse(prev); store.set(SKEY(P.slot) + '_bak', prev); } catch (e) { } } // guarda o último save bom
  const ok = store.set(SKEY(P.slot), JSON.stringify(serialize()));
  cloudPush(P.slot, !silent || G.saveNow); // nuvem do Claude: no máximo a cada 20 s, na hora ao salvar manualmente ou sair
  if (!silent) G.toast(ok ? (CLOUD.state === 'on' ? 'Jogo salvo neste aparelho e na nuvem do Claude.' : 'Jogo salvo neste aparelho.') : 'O navegador bloqueou o salvamento. Use o código de save no Menu.');
};
/* lê o espaço; se o save estiver danificado, usa a cópia de segurança (antes aparecia como "vazio" e "Novo jogo" gravava por cima) */
const okSave = o => o && typeof o === 'object' && CLASSES[o.cls] && o.lvl > 0 ? o : null;
function loadSlot(s) {
  let o = null; try { const j = store.get(SKEY(s)); o = j ? okSave(JSON.parse(j)) : null; } catch (e) { o = null; }
  if (o || !store.get(SKEY(s))) return o;
  try { const b = store.get(SKEY(s) + '_bak'); o = b ? okSave(JSON.parse(b)) : null; } catch (e) { o = null; }
  if (o) o._bak = 1; return o;
}
const slotUsed = s => !!store.get(SKEY(s));
const encodeSave = o => btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const decodeSave = s => JSON.parse(decodeURIComponent(escape(atob(s.trim()))));
/* ---------- save em arquivo: backup no app Arquivos do iPhone (ou Downloads no PC), funciona sem internet ---------- */
const saveFileName = o => {
  const nm = String(o.name || 'heroi').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase() || 'heroi';
  const d = new Date(o.savedAt || Date.now()), z = n => String(n).padStart(2, '0');
  return `pedravale-${nm}-nv${o.lvl}-${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.json`;
};
/* aceita o arquivo .json do jogo e também o código de save antigo (texto) */
function parseSaveText(txt) {
  const t = String(txt || '').replace(/^\uFEFF/, '').trim(); let o = null;
  try { o = t[0] === '{' ? JSON.parse(t) : decodeSave(t); } catch (e) { o = null; }
  return o && typeof o === 'object' && CLASSES[o.cls] && o.lvl > 0 && Array.isArray(o.gear) ? o : null;
}
/* devolve 'shared' (menu Compartilhar do aparelho), 'cancel' ou 'download' */
async function exportSaveFile(o) {
  const json = JSON.stringify(o), name = saveFileName(o);
  const touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  if (touch && navigator.share && navigator.canShare) {
    for (const [type, nm] of [['application/json', name], ['text/plain', name.replace(/\.json$/, '.txt')]]) {
      let f = null, ok = false; try { f = new File([json], nm, { type }); ok = navigator.canShare({ files: [f] }); } catch (e) { ok = false; }
      if (!ok) continue;
      try { await navigator.share({ files: [f], title: 'Save de Crônicas de Pedravale' }); return 'shared'; }
      catch (e) { if (e && e.name === 'AbortError') return 'cancel'; G.logErr && G.logErr(e && e.message || e, 'arquivo'); break; }
    }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  return 'download';
}

/* ---- 04b_cloud.js ---- */
/* ===== Salvamento na nuvem do claude.ai =====
   Dentro do artefato, o banco de dados do próprio artefato guarda o save de cada jogador numa área privada
   (data/users/<id>/), que só ele lê. Assim o progresso sobrevive a limpar o navegador, ao app do celular e à troca
   de aparelho. O save local continua existindo e vale como cópia; vence sempre o mais recente.
   No site instalável (fora do Claude) não há nuvem: só o save do aparelho. */
const CLOUD = { db: null, uid: null, state: 'off', busy: {}, again: {}, lastPush: {} };
const cloudPath = s => `data/users/${CLOUD.uid}/save${s}`;
CLOUD.label = () => ({ off: 'Salvamento só neste aparelho (copie o código de save no Menu para guardar)', loading: 'Conectando ao salvamento na nuvem…', on: 'Salvamento automático na nuvem do Claude: ativo', ro: 'Seu acesso ao artefato não permite salvar na nuvem: salvando só neste aparelho' })[CLOUD.state];
function cloudChanged() { if (G.mode === 'title' && $('title') && !$('title').hidden && document.getElementById('cloudSt')) renderTitle(); const e = document.getElementById('cloudMenu'); if (e) e.textContent = CLOUD.label(); }
async function cloudInit() {
  if (!window.claude || typeof window.claude.use !== 'function') return;
  CLOUD.state = 'loading'; cloudChanged();
  const guard = setTimeout(() => { if (CLOUD.state === 'loading') { CLOUD.state = 'off'; cloudChanged(); } }, 10000);
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const uid = user && await user.id();
    if (!db || !uid) { CLOUD.state = 'off'; return; }
    CLOUD.db = db; CLOUD.uid = uid;
    for (const s of [0, 1, 2]) { // junta nuvem e aparelho: vale o mais recente
      const snap = await db.doc(cloudPath(s)).get(), local = loadSlot(s), lt = (local && local.savedAt) || 0;
      if (snap.exists) {
        const d = snap.data() || {};
        if (d.deleted) { if (local && lt < d.t) store.del(SKEY(s)); }
        else if (typeof d.json === 'string' && (!local || lt < d.t)) store.set(SKEY(s), d.json);
        else if (local && lt > (d.t || 0)) await cloudWrite(s, JSON.stringify(local), lt);
      } else if (local) await cloudWrite(s, JSON.stringify(local), lt || Date.now());
    }
    if (CLOUD.state === 'loading') CLOUD.state = 'on';
  } catch (e) { if (CLOUD.state !== 'ro') CLOUD.state = 'off'; G.logErr(e, 'nuvem'); }
  finally { clearTimeout(guard); cloudChanged(); }
}
async function cloudWrite(s, json, t, deleted) {
  if (!CLOUD.db) return;
  if (json && json.length > 240000) return G.logErr('save grande demais para a nuvem: ' + json.length, 'nuvem');
  if (CLOUD.busy[s]) { CLOUD.again[s] = [json, t, deleted]; return; } // uma escrita por vez por documento
  CLOUD.busy[s] = 1;
  try { await CLOUD.db.doc(cloudPath(s)).set(deleted ? { deleted: true, t } : { json, t, v: 2 }); CLOUD.lastPush[s] = Date.now(); if (CLOUD.state !== 'on') { CLOUD.state = 'on'; cloudChanged(); } }
  catch (e) {
    if (e && e.code === 'invalid_argument') { CLOUD.state = 'ro'; CLOUD.db = null; cloudChanged(); }
    else if (e && e.code === 'unavailable') setTimeout(() => cloudPush(s, true), 2000 + Math.random() * 3000);
    else G.logErr(e && e.message || e, 'nuvem');
  } finally {
    CLOUD.busy[s] = 0;
    if (CLOUD.again[s]) { const a = CLOUD.again[s]; CLOUD.again[s] = null; cloudWrite(s, ...a); }
  }
}
/* envia o save local da vaga; no jogo, no máximo a cada 20 s (ou na hora, ao sair da página) */
function cloudPush(s, now) {
  if (!CLOUD.db) return; const j = store.get(SKEY(s)); if (!j) return;
  let t = Date.now(); try { t = JSON.parse(j).savedAt || t; } catch (e) { }
  if (!now && Date.now() - (CLOUD.lastPush[s] || 0) < 20000) { clearTimeout(CLOUD['tm' + s]); CLOUD['tm' + s] = setTimeout(() => cloudPush(s, true), 20000); return; }
  cloudWrite(s, j, t);
}
const cloudDelete = s => cloudWrite(s, null, Date.now(), true);

/* ---- 04c_aventuras.js ---- */
/* ===== Aventuras (ajuste 10/12/2026, Fase D: itens 15 a 18) =====
   Missões com mecânica nova (escolta, defesa, caçada, braseiros e resgate), recompensas (escolha 1 de 3, medalha e baú de capítulo),
   Quadro de Caçadas, eventos de mapa, Marcas de Caçador, conquistas com títulos e mapa-múndi.
   Tudo que acontece no mapa (G.enc, G.ev) é só da sessão: sair da região, cair ou carregar o save recomeça o objetivo. */

/* ---------- utilidades ---------- */
const dayKey = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`; }; // meia-noite do aparelho
const ADV_REG = ['campina', 'bosque', 'mina', 'pantano', 'ruinas', 'deserto', 'vulcao'];
const REG_DE = { campina: 'da Campina', bosque: 'do Bosque', mina: 'da Mina', pantano: 'do Pântano', ruinas: 'das Ruínas', deserto: 'do Deserto', vulcao: 'da Cratera' };
const REG_MAT = { campina: ['lingote_cobre', 3], bosque: ['lingote_cobre', 5], mina: ['lingote_ferro', 3], pantano: ['lingote_prata', 2], ruinas: ['lingote_runico', 2], deserto: ['lingote_ouro', 2], vulcao: ['obsidiana', 3] };
const CLS_GEM = { esp: 'rubi', arq: 'topazio', mag: 'ametista' };
const MARK_CAP = 60; // Marcas por dia vindas de eventos e caçadas (conquistas não contam)
function regForLvl(L) { let r = 'campina'; for (const k of ADV_REG) if (REGIONS[k].lv[0] <= L) r = k; return r; }
const advTier = L => L >= 16 ? 1 : 0;
const combatMap = () => !!(G.map && ADV_REG.includes(G.map.id) && !G.map.dg);
function advInit() { // chamado ao carregar o personagem: campos novos com valor padrão (inclusive os de dentro)
  if (typeof P.marks !== 'number') P.marks = 0;
  if (!P.marksDay || typeof P.marksDay.n !== 'number') P.marksDay = { d: '', n: 0 };
  P.bounty = Object.assign({ day: '', list: [], kills: 0 }, P.bounty || {}); if (!Array.isArray(P.bounty.list)) P.bounty.list = [];
  if (!P.achv || typeof P.achv !== 'object') P.achv = {}; if (!Array.isArray(P.pend)) P.pend = []; if (!P.encDone || typeof P.encDone !== 'object') P.encDone = {};
  P.evWins = P.evWins || 0; if (typeof P.title !== 'string') P.title = '';
  G.enc = null; G.ev = null; G.evT = rand(480, 720); G.evLast = ''; G.achvT = 4; G.named = null;
}
function marksAdd(n, capped = true) {
  if (capped) { const d = dayKey(); if (P.marksDay.d !== d) P.marksDay = { d, n: 0 }; n = Math.max(0, Math.min(n, MARK_CAP - P.marksDay.n)); P.marksDay.n += n; }
  if (n > 0) { P.marks += n; G.pop(`+${n} Marcas de Caçador`, '#9fe2ff'); }
  return n;
}
const giveList = (list, got) => { for (const [k, n] of list) { addItem(k, n, 1); if (got) got.push(`${ITEMS[k].name} ×${n}`); } };

/* ---------- item 16: escolha 1 de 3, medalhas e baú de capítulo ---------- */
function choiceOpts(L, reg) {
  const t = advTier(L), [mk, mn] = REG_MAT[reg] || REG_MAT.campina, cg = gemId(CLS_GEM[P.cls] || 'rubi', t);
  let other = randomGem(t); for (let i = 0; i < 6 && other === cg; i++) other = randomGem(t);
  const rest = [[L < 8 ? 'pocao_vida' : 'pocao_maior', L < 8 ? 5 : 3], ['pedra_protecao', 1], [mk, mn], [other, 1]].sort(() => Math.random() - .5);
  return [[cg, 1, 'útil para a sua classe'], rest[0], rest[1]];
}
function pendChoice(title, L, reg) { P.pend.push({ t: title, o: choiceOpts(L, reg) }); }
function takeChoice(i) {
  const c = P.pend[0]; if (!c || !c.o[i]) return; const [k, n] = c.o[i]; addItem(k, n, 1); P.pend.shift();
  G.toast(`Recompensa: ${ITEMS[k].name} ×${n}`); sfx('coins'); G.save(true);
  if (!P.pend.length) G.closeAll();
}
function chapterChest(ch) { // fechou o capítulo: 2 gemas, 1 Pedra de Proteção e Fragmentos (aparece no topo da escolha 1 de 3)
  const t = ch >= 4 ? 1 : 0, got = []; giveList([[randomGem(t), 1], [randomGem(t), 1], ['pedra_protecao', 1], ['fragmento_reliquia', ch >= 5 ? 3 : 2]], got);
  sfx('rare'); return `Baú do Capítulo ${ch}: ${got.join(' · ')}`;
}
/* entrega de missão: chamado por turnInQuest */
function advTurnIn(q) {
  let chest = '';
  if (q.ch) { const left = QUESTS.some(o => o.ch === q.ch && !P.quests.done[o.id]); if (!left) chest = chapterChest(q.ch); }
  pendChoice(q.title, q.lvl || P.lvl, regForLvl(q.lvl || P.lvl)); if (chest) P.pend[P.pend.length - 1].chest = chest;
}
/* prévia da recompensa: no diálogo antes de aceitar e no painel de missões (a mesma conta da entrega) */
/* nível recomendado das lutas de chefe: o nível do próprio chefe (BOSS_LVL). Só informa; a missão continua liberada no nível dela
   (decisão D6, 11/12/2026: no nível da missão o Mago caía na Mãe-Aranha e no Lich, e a Bruxa-Mãe passava de 4 min) */
function bossRecLvl(q) { const o = q && q.obj && q.obj.find(o => o.t === 'kill' && BOSS_LVL[o.mob]); return o ? BOSS_LVL[o.mob] : 0; }
const contractRecLvl = c => c && c.t === 'cboss' ? BOSS_LVL[c.target] || 0 : 0;
const recTag = L => L ? ` <span class="tag${P.lvl >= L ? ' ok' : ''}">Nível recomendado ${L}</span>` : '';
function questRewTxt(q, a) { const p = questPay(q, a || { diff: P.diff }); return `${fmt(p.xp)} XP · ${fmt(p.gold)} ouro · escolha 1 de 3`; }
function questRewHtml(q) {
  const r = q.rew, it = Object.entries(r.items || {}).map(([k, n]) => `${esc(ITEMS[k].name)} ×${n}`), last = q.ch && !QUESTS.some(o => o.ch === q.ch && o.id !== q.id && !P.quests.done[o.id]);
  return `<div class="drew"><b>Recompensa:</b> ${questRewTxt(q)}${it.length ? ' · ' + it.join(' · ') : ''}${r.pts ? ` · ${r.pts} pontos de habilidade` : ''}${q.ch ? '' : ' <span class="ok">(inclui +50% de XP da primeira vez)</span>'}${last ? ' · <span class="ok">fecha o capítulo: baú com gemas</span>' : ''}${(L => L ? `<br><b>Nível recomendado:</b> ${L}${P.lvl < L ? ` <span class="low">(você está no ${P.lvl})</span>` : ''}` : '')(bossRecLvl(q))}</div>`;
}
function medalPay(med, reg, got) { // prata: +1 material da região; ouro: +1 material e +1 gema (o ouro, a moeda, não muda)
  if (med >= 2) giveList([[(REG_MAT[reg] || REG_MAT.campina)[0], 1]], got);
  if (med >= 3) giveList([[randomGem(advTier(P.lvl)), 1]], got);
}

/* ---------- caminhos e lugares livres no mapa (em ladrilhos) ---------- */
const walkT = (m, i) => !m.solid[i] && !m.water[i];
function bfs(tx, ty) { // distância a pé (em ladrilhos) a partir de (tx, ty); -1 = não dá para chegar
  const m = G.map, n = m.w * m.h, D = new Int16Array(n).fill(-1), q = new Int32Array(n); let h = 0, t = 0; const s = ty * m.w + tx;
  if (!inb(m, tx, ty)) return D; D[s] = 0; q[t++] = s;
  while (h < t) { const i = q[h++], x = i % m.w, y = (i - x) / m.w;
    if (x > 0 && D[i - 1] < 0 && walkT(m, i - 1)) { D[i - 1] = D[i] + 1; q[t++] = i - 1; }
    if (x < m.w - 1 && D[i + 1] < 0 && walkT(m, i + 1)) { D[i + 1] = D[i] + 1; q[t++] = i + 1; }
    if (y > 0 && D[i - m.w] < 0 && walkT(m, i - m.w)) { D[i - m.w] = D[i] + 1; q[t++] = i - m.w; }
    if (y < m.h - 1 && D[i + m.w] < 0 && walkT(m, i + m.w)) { D[i + m.w] = D[i] + 1; q[t++] = i + m.w; } }
  return D;
}
function pathTo(D, tx, ty) { // de (tx, ty) de volta à origem do bfs: lista de pontos (centro dos ladrilhos), da origem ao destino
  const m = G.map, out = []; let i = ty * m.w + tx; if (D[i] < 0) return out;
  while (D[i] > 0) { out.push(i); const x = i % m.w; const nb = [x > 0 ? i - 1 : -1, x < m.w - 1 ? i + 1 : -1, i - m.w, i + m.w].filter(j => j >= 0 && j < D.length && D[j] === D[i] - 1); i = nb[0]; if (i === undefined) break; }
  out.push(i); return out.reverse().map(j => ({ x: (j % m.w) * 16 + 8, y: Math.floor(j / m.w) * 16 + 10 }));
}
function areaFree(tx, ty, r = 1) { const m = G.map; for (let y = ty - r; y <= ty + r; y++) for (let x = tx - r; x <= tx + r; x++) { if (!inb(m, x, y)) return false; const i = y * m.w + x; if (!walkT(m, i) || m.props[i]) return false; } return true; }
const nearExit = (tx, ty, d = 8) => G.map.exits.some(e => Math.hypot(e.x - tx, e.y - ty) < d) || (G.map.dgIn && Math.hypot(G.map.dgIn.x - tx, G.map.dgIn.y - ty) < 5) || (G.map.arena && Math.hypot(G.map.arena.x - tx, G.map.arena.y - ty) < G.map.arena.r + 6);
const heroT = () => ({ x: Math.floor(P.x / 16), y: Math.floor((P.y - 4) / 16) });
/* lugar sorteado: alcançável do herói, com área livre, longe das saídas; dmin/dmax a pé a partir de (ox, oy) */
function pickSpot(D, dmin, dmax, o = {}) { // olha todos os ladrilhos na faixa de distância (em ordem sorteada) antes de desistir
  const m = G.map, rnd = o.rnd || Math.random, r = o.r === undefined ? 1 : o.r, c = [];
  for (let i = 0; i < D.length; i++) if (D[i] >= dmin && D[i] <= dmax) c.push(i);
  for (let k = c.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)), t = c[k]; c[k] = c[j]; c[j] = t; }
  for (const i of c) {
    const x = i % m.w, y = (i - x) / m.w;
    if (x < 3 || y < 3 || x > m.w - 4 || y > m.h - 4 || !areaFree(x, y, r) || nearExit(x, y, o.exit || 8)) continue;
    if (o.away && o.away.some(p => Math.hypot(p.x - x, p.y - y) < (o.awayD || 6))) continue;
    return { x, y };
  }
  return null;
}
/* gerador fixo por região e tipo: o ponto de partida da missão não muda enquanto você está na região */
function seedRnd(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return mulberry(h >>> 0); }

/* ---------- monstros de encontro ---------- */
function regionTypes() { // tipos dos acampamentos da região (sem estáticos nem emboscadas)
  const out = []; for (const c of G.map.camps) for (const t of [c.spec[0], c.spec[5]]) if (t && MOBS[t] && !MOBS[t].static && MOBS[t].ai !== 'ambush' && !MOBS[t].boss && !out.includes(t)) out.push(t);
  return out.length ? out : ['gosma'];
}
const encLvl = () => { const R = REGIONS[G.map.id]; return clamp(P.lvl + randi(-1, 0), R.lv[0], R.lv[1] + 1); };
function encSpawn(cx, cy, n, o = {}) { // n monstros da região entre 6 e 9 ladrilhos de (cx, cy) em px; o.go = alvo que eles atacam
  const out = [], types = regionTypes();
  for (let i = 0; i < n; i++) for (let k = 0; k < 14; k++) {
    const a = rand(0, Math.PI * 2), d = rand(o.dmin || 90, o.dmax || 140), x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d, t = o.type || pick(types);
    if (!MOBS[t].fly && (blocked(x, y, 6) || waterAt(x, y))) continue;
    const mb = makeMob(t, o.lvl || encLvl(), x, y, { camp: null, elite: o.elite && i === 0 }); mb.state = 'chase'; mb.encId = o.id; if (o.go) mb.encGo = o.go;
    burst(x, y - 6, 0xffe08a, 6, 30, 30); out.push(mb); break;
  }
  return out;
}
function encClear(id, flee) { for (const mb of G.mobs) if (!mb.dead && mb.encId === id) { if (flee) { fxPlay('smoke', mb.x, mb.y - 8); despawnMob(mb); } else { mb.encId = null; mb.encGo = null; } } }
const encAlive = id => G.mobs.filter(mb => !mb.dead && mb.encId === id).length;
/* monstro do encontro perdido longe do herói (sem levar golpe e sem atacar o cavalo/totem): foge depois de 10 s, para a missão não travar */
function encStray(id, dt) {
  for (const mb of G.mobs) if (!mb.dead && mb.encId === id) {
    mb.strayC = (mb.strayC || 0) + dt; if (mb.strayC < 2) continue; mb.strayC = 0;
    const O = mb.encGo, lost = mb.lastHit > 6 && Math.hypot(mb.x - P.x, mb.y - P.y) > 220 && !(O && Math.hypot(mb.x - O.x, mb.y - O.y) < 40);
    mb.strayT = lost ? (mb.strayT || 0) + 2 : 0;
    if (mb.strayT >= 10) { fxPlay('smoke', mb.x, mb.y - 8); floatText(mb.x, mb.y - 16, 'Fugiu!', '#c0cbdc', .9); despawnMob(mb); }
  }
}
function encNearest(id, label) { // seta para o monstro do encontro mais perto, se estiver fora da tela
  let b = null, bd = 1e9; for (const mb of G.mobs) if (!mb.dead && mb.encId === id) { const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < bd) { bd = d; b = mb; } }
  return b && bd > 150 ? { x: b.x, y: b.y, label } : null;
}
/* chamado por updateMob: monstro de encontro vai atrás do cavalo de carga, do totem ou da criança quando o herói não está perto dele */
function encLure(m, dt) {
  const O = m.encGo; if (!O || O.dead || m.state === 'wind' || m.state === 'hidden' || m.state === 'return') return false;
  if (m.dp < 96 || P.dead || Math.hypot(P.x - O.x, P.y - O.y) < 128) return false; // herói perto do monstro ou do cavalo/totem/menino: luta normal (robô 11/12: o Mago luta a ~115 px e o cavalo morria)
  if (m.state === 'idle') m.state = 'chase';
  const d = Math.hypot(O.x - m.x, O.y - m.y);
  if (d > 16 + m.r) { moveMob(m, O.x, O.y, mobSpd(m), dt, 12); return true; }
  m.encCd = (m.encCd || 0) - dt; m.ma = Math.atan2(O.y - m.y, O.x - m.x);
  if (m.encCd <= 0) { m.encCd = 1.2; O.hp = Math.max(0, O.hp - (m.elite ? 4 : 2)); /* robô 11/12: com 3 o Mago perdia a escolta do deserto (nv 25) lutando com monstros comuns */ O.minHp = Math.min(O.minHp ?? 100, O.hp); O.hitT = .25; burst(O.x, O.y - 10, 0xff6a5a, 5, 40, 30); if (!O.warnT || G.time > O.warnT) { O.warnT = G.time + 4; floatText(O.x, O.y - 26, `${O.name} sob ataque!`, '#ff8a7a', .9); } }
  return true;
}
/* pessoas e objetos do encontro (sprites do pacote, sem colisão: andam pelo caminho calculado) */
function encActor(key, x, y) { const s = actor(G.scene, key, x, y).setDepth(y); animate(s, 0, false); const sh = G.scene.add.ellipse(x, y, 10, 4, 0, .28).setDepth(2); return { s, sh, x, y, d: 0 }; }
function actorTo(a, tx, ty, spd, dt) {
  const dx = tx - a.x, dy = ty - a.y, d = Math.hypot(dx, dy);
  if (d < .5) { animate(a.s, a.d, false); return true; }
  const st = Math.min(d, spd * dt); a.x += dx / d * st; a.y += dy / d * st; a.d = dirOf(Math.atan2(dy, dx), a.d); animate(a.s, a.d, true); actorSync(a); return d - st < .5;
}
function actorSync(a) { a.s.setPosition(snap(a.x), snap(a.y)).setDepth(a.y); a.sh.setPosition(snap(a.x), snap(a.y)); }
function actorKill(a) { if (!a) return; for (const k of ['s', 'sh', 'cart']) if (a[k] && a[k].destroy) a[k].destroy(); }
function propSpr(key, x, y, sc = 1) { return G.scene.add.sprite(x, y, 'atlas', fr(key)).setOrigin(.5, 1).setScale(sc).setDepth(y); }
function horseSpr(x, y) { const s = actor(G.scene, 'horse', x, y).setDepth(y); animate(s, 3, false); return s; } // cavalo de carga do mercador (escolta e caravana)

/* ---------- item 15: encontros das missões (escolta, defesa, caçada, braseiros, resgate) ---------- */
const ENC = {
  escolta: { name: 'Escolta', par: 150, start: 'Escoltar o cavalo de carga', icon: 'face:noble' },
  defesa: { name: 'Defesa', par: 75, start: 'Começar a defesa', icon: 'ND:28' },
  cacada: { name: 'Caçada', par: 120, start: 'Seguir o rastro', icon: 'face:hunter' },
  ativar: { name: 'Braseiros', par: 90, start: 'Despertar os braseiros', icon: 'ND:31' },
  resgate: { name: 'Resgate', par: 150, start: 'Levar de volta', icon: 'face:child' }
};
const NICK = ['Cicatriz', 'Garra-Fria', 'Olho-Torto', 'Rabo-Curto', 'Uivo-Velho', 'Pé-de-Pedra', 'Bafo-Quente', 'Mancha', 'Espinho', 'Trovão', 'Sombra', 'Presa-Torta', 'Casco-Duro', 'Rasga-Couro', 'Fome-Negra', 'Zarolho', 'Dentuço'];
const namedName = (reg, rnd = Math.random) => `${NICK[Math.floor(rnd() * NICK.length)]}, o terror ${REG_DE[reg] || ''}`.trim();
/* ofertas da região atual: objetivos 'enc' de missões ativas e contratos de defesa/caçada */
function encOffers() {
  const out = [], reg = G.map.id; if (!combatMap()) return out;
  for (const [id, a] of Object.entries(P.quests.active)) { const q = questDef(id); if (!q) continue; q.obj.forEach((o, i) => { if (o.t === 'enc' && o.region === reg && a.p[i] < o.n) out.push({ k: o.k, key: `q:${id}:${i}`, src: { q: id, i }, label: o.label, lvl: q.lvl || P.lvl }); }); }
  for (const c of [...P.contracts.active, ...P.daily.list]) if (c.t === 'enc' && c.reg === reg && c.prog < c.n && !c.claimed) out.push({ k: c.enc, key: `c:${c.id}`, src: { c: c.id }, label: c.label, lvl: P.lvl });
  return out;
}
/* lugar de partida de cada oferta (fixo enquanto o mapa estiver carregado) */
function offerSpot(of) {
  const m = G.map, key = `${m.id}:${of.k}`; G.encSpots = G.encSpots || {}; if (G.encSpots[key] !== undefined) return G.encSpots[key];
  const rnd = seedRnd(key + (P.cid || '')), e = m.exits[0] || { ix: m.spawn.x, iy: m.spawn.y };
  const D = bfs(e.ix, e.iy); let s = null;
  if (of.k === 'escolta') s = pickSpot(D, 5, 12, { rnd, exit: 4 });
  else if (of.k === 'resgate') s = pickSpot(D, 34, 80, { rnd, r: 0 }) || pickSpot(D, 20, 999, { rnd, r: 0 });
  else s = pickSpot(D, 18, 60, { rnd, r: of.k === 'defesa' ? 2 : 1 }) || pickSpot(D, 10, 999, { rnd });
  return (G.encSpots[key] = s ? { x: s.x * 16 + 8, y: s.y * 16 + 12, tx: s.x, ty: s.y } : null);
}
/* objetos parados no mapa enquanto a oferta espera (mercador e cavalo de carga, totem, pedra rúnica, criança) */
function offerProps() {
  for (const o of G.offerSpr || []) actorKill(o); G.offerSpr = [];
  if (!combatMap() || G.enc) return;
  for (const of of encOffers()) {
    const s = offerSpot(of); if (!s) continue;
    if (of.k === 'escolta') { const a = encActor('noble', s.x, s.y); a.cart = horseSpr(s.x - 18, s.y + 1); G.offerSpr.push(a); }
    else if (of.k === 'defesa') G.offerSpr.push({ s: propSpr('ND:28', s.x, s.y + 4, 2) });
    else if (of.k === 'ativar') G.offerSpr.push({ s: propSpr('ND:27', s.x, s.y + 4, 2) });
    else if (of.k === 'resgate') { const a = encActor('child', s.x, s.y); G.offerSpr.push(a); }
  }
}
function encStart(of) {
  if (G.enc || G.ev) return G.toast('Termine o que está acontecendo antes.');
  const s = offerSpot(of); if (!s) return;
  for (const o of G.offerSpr || []) actorKill(o); G.offerSpr = [];
  const E = G.enc = { id: 'e' + Math.random().toString(36).slice(2, 7), k: of.k, of, src: of.src, t: 0, par: ENC[of.k].par, reg: G.map.id, label: of.label, hp0: P.hp };
  ENC_RUN[of.k].start(E, s); sfx('quest');
}
/* medalha: 3 Ouro, 2 Prata, 1 Bronze. Defesa e caravana têm duração fixa: o tempo não conta (antes nunca davam Ouro, porque o fim vem um instante depois do par) */
function encMedal(k, t, par, low) { const fixed = k === 'defesa' || k === 'caravana'; return (fixed || t <= par) && !low ? 3 : (fixed || t <= par * 1.5) ? 2 : 1; }
function encEnd(ok, why) {
  const E = G.enc; if (!E) return; G.enc = null;
  ENC_RUN[E.k].end && ENC_RUN[E.k].end(E);
  for (const a of [E.npc, E.child]) actorKill(a); for (const s of E.sprs || []) if (s && s.destroy) s.destroy(); if (E.gfx) E.gfx.destroy();
  if (E.named && !E.named.dead && !ok) { /* o alvo nomeado fica no mapa (ainda dá para caçá-lo) */ }
  encClear(E.id, ok);
  if (!ok) { G.toast(why || 'Não deu certo. Fale de novo para tentar outra vez (sem penalidade).', 3500); sfx('close'); later(1, offerProps); return; }
  const prot = E.obj ? E.obj.minHp ?? 100 : null, low = prot !== null ? prot < 50 : (E.minHero || 1) < .25;
  const med = encMedal(E.k, E.t, E.par, low), got = [];
  medalPay(med, E.reg, got);
  if (E.src.q) { const a = P.quests.active[E.src.q], q = questDef(E.src.q); if (a && q) { a.p[E.src.i] = q.obj[E.src.i].n; G.toast(`${q.title}: objetivo concluído! Volte para ${NPCS[q.giver].name}.`, 3500); } }
  questProgress('enc', `${E.k}:${E.reg}`, 1); P.encDone[E.k] = (P.encDone[E.k] || 0) + 1; // contratos e diárias do mesmo tipo e região
  G.banner(`${ENC[E.k].name} concluída! Medalha: ${DG_MEDAL[med]}`, got.length ? got.join(' · ') : `${Math.floor(E.t / 60)}:${String(Math.round(E.t % 60)).padStart(2, '0')}`);
  sfx('questDone'); G.save(true); later(1, offerProps);
}
/* rastro de pegadas brilhando de (x0, y0) até (x1, y1) */
function drawPrints(g, x0, y0, x1, y1, t) {
  const d = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0), n = Math.min(7, Math.floor(d / 14));
  for (let i = 1; i <= n; i++) { const f = i / (n + 1), side = i % 2 ? 3 : -3, x = x0 + Math.cos(a) * d * f - Math.sin(a) * side, y = y0 + Math.sin(a) * d * f + Math.cos(a) * side, k = .45 + .4 * Math.sin(t * 4 - i * .7);
    g.fillStyle(0xffe08a, k); g.fillEllipse(x, y, 4, 3); g.fillStyle(0xfff3d6, k * .8); g.fillEllipse(x + Math.cos(a) * 3, y + Math.sin(a) * 3, 2, 2); }
}
const ENC_RUN = {
  escolta: {
    start(E, s) {
      const m = G.map, D = bfs(s.tx, s.ty), b = pickSpot(D, 48, 75, { r: 1 }) || pickSpot(D, 30, 999, { r: 0 });
      E.path = b ? pathTo(D, b.x, b.y) : []; if (E.path.length < 8) { G.enc = null; G.toast('O caminho está bloqueado. Tente de novo daqui a pouco.'); return; }
      const sm = []; for (let i = 0; i < E.path.length; i += 2) sm.push(E.path[i]); sm.push(E.path[E.path.length - 1]); E.path = sm;
      E.npc = encActor('noble', s.x, s.y); E.npc.cart = horseSpr(s.x - 18, s.y + 1);
      E.obj = { x: s.x - 18, y: s.y, hp: 100, maxhp: 100, name: 'O cavalo de carga' }; E.pi = 0; E.amb = [.3, .62, .86]; E.ai = 0; E.dest = E.path[E.path.length - 1];
      E.par = Math.round(E.path.length * 2 * 16 / (P.st.spd * .7) + 55);
      G.banner('Escolta', 'Fique perto do mercador. Se ele parar, é emboscada!');
    },
    tick(E, dt) {
      encStray(E.id, dt); const N = E.npc, O = E.obj, alive = encAlive(E.id), dh = Math.hypot(P.x - N.x, P.y - N.y);
      if (O.hp <= 0) return encEnd(false, 'O cavalo de carga fugiu assustado! Fale com o mercador para tentar de novo.');
      if (E.ai < E.amb.length && E.pi / E.path.length >= E.amb[E.ai]) { // emboscada à frente
        const p = E.path[Math.min(E.path.length - 1, E.pi + 4)]; encSpawn(p.x, p.y, 3 + E.ai + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 70, dmax: 110, elite: E.ai === 2 });
        E.ai++; G.toast('Emboscada! Fique perto do cavalo de carga: os monstros vêm atrás de você.', 3000); sfx('roar');
      }
      let moving = false;
      if (!alive && dh < 110) { const p = E.path[E.pi]; if (p && actorTo(N, p.x, p.y, P.st.spd * .7, dt)) E.pi++; moving = true; }
      else { animate(N.s, N.d, false); if (alive === 0 && dh >= 110 && (!E.waitT || G.time > E.waitT)) { E.waitT = G.time + 5; floatText(N.x, N.y - 26, 'Me espere!', '#fff3d6', .9); } }
      const a = DIRA[N.d] ?? 0; O.x = N.x - Math.cos(a) * 18; O.y = N.y - Math.sin(a) * 8 + 1; N.cart.setPosition(snap(O.x), snap(O.y)).setDepth(O.y); animate(N.cart, N.d, moving); // o cavalo vem atrás do mercador
      if (O.hitT > 0) { O.hitT -= dt; N.cart.setTint(0xff8a8a); } else N.cart.clearTint();
      if (E.pi >= E.path.length) return encEnd(true);
      E.hud = { t: 'Escolta', bar: O.hp / O.maxhp, txt: alive ? `Emboscada! ${alive} monstros` : moving ? 'A caminho' : 'Esperando você' };
      E.goal = alive ? encNearest(E.id, 'Emboscada') : { x: E.dest.x, y: E.dest.y, label: 'Destino' };
    }
  },
  defesa: {
    start(E, s) {
      E.obj = { x: s.x, y: s.y + 2, hp: 100, maxhp: 100, name: 'O totem' }; E.sprs = [propSpr('ND:28', s.x, s.y + 4, 2)]; E.dur = 75; E.wave = 0;
      G.banner('Defesa', 'Proteja o totem por 75 segundos (3 ondas). Fique perto dele.');
    },
    tick(E, dt) {
      encStray(E.id, dt); const O = E.obj; if (O.hp <= 0) return encEnd(false, 'O totem quebrou! Toque nele de novo para recomeçar.');
      if (E.wave < 3 && E.t >= E.wave * 25) { encSpawn(O.x, O.y, 3 + E.wave + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 130, dmax: 175, elite: E.wave === 2 }); E.wave++; G.toast(E.wave === 1 ? 'Onda 1 de 3! Fique perto do totem: os monstros vêm atrás de você.' : `Onda ${E.wave} de 3!`, E.wave === 1 ? 3000 : 2000); sfx('roar'); }
      E.sprs[0].setTint(O.hitT > 0 ? 0xff8a8a : 0xffffff); if (O.hitT > 0) O.hitT -= dt;
      if (E.t >= E.dur) return encEnd(true);
      const left = Math.ceil(E.dur - E.t); E.hud = { t: 'Defesa do totem', bar: O.hp / O.maxhp, txt: `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} · onda ${E.wave}/3` };
      E.goal = Math.hypot(P.x - O.x, P.y - O.y) > 120 ? { x: O.x, y: O.y, label: 'Totem' } : null;
    }
  },
  cacada: {
    start(E, s) {
      const pts = [{ x: s.tx, y: s.ty }]; let D = bfs(s.tx, s.ty);
      for (let i = 0; i < 4; i++) { const p = pickSpot(D, 9, 15, { r: 0, away: pts, awayD: 7 }) || pickSpot(D, 5, 30, { r: 0 }); if (!p) break; pts.push(p); D = bfs(p.x, p.y); }
      if (pts.length < 5) { G.enc = null; G.toast('O rastro sumiu. Tente de novo daqui a pouco.'); return; }
      E.pts = pts.map(p => ({ x: p.x * 16 + 8, y: p.y * 16 + 10 })); E.ti = 1; E.gfx = G.scene.add.graphics().setDepth(3);
      E.name = namedName(G.map.id); G.banner('Caçada', 'Siga as pegadas que brilham: 3 rastros até a fera.');
    },
    tick(E, dt) {
      const g = E.gfx; g.clear();
      if (E.ti <= 3) {
        const a = E.pts[E.ti - 1], b = E.pts[E.ti]; drawPrints(g, a.x, a.y, b.x, b.y, G.time);
        g.lineStyle(2, 0xffe08a, .5 + .3 * Math.sin(G.time * 5)); g.strokeCircle(b.x, b.y, 10);
        if (Math.hypot(P.x - b.x, P.y - b.y) < 30) { E.ti++; sfx('tick'); if (E.ti <= 3) G.toast(`Rastro ${E.ti - 1} de 3`, 1800);
          else { const p = E.pts[4], T = pick(regionTypes()); E.named = spawnNamed(T, clamp(P.lvl + 1, REGIONS[G.map.id].lv[0], REGIONS[G.map.id].lv[1] + 2), p.x, p.y, E.name); E.named.encId = E.id; E.named.encQuest = 1; G.named = E.named; G.banner(E.name, `${MOBS[T].name} de elite · 2 poderes`); sfx('roar'); } }
        E.goal = { x: b.x, y: b.y, label: `Rastro ${E.ti}/3` }; E.hud = { t: 'Caçada', bar: (E.ti - 1) / 3, txt: `Rastros ${E.ti - 1}/3` };
      } else {
        const N = E.named; if (!N || N.dead) return encEnd(true);
        E.goal = { x: N.x, y: N.y, label: E.name }; E.hud = { t: 'Caçada', bar: N.hp / N.maxhp, txt: E.name };
      }
    }
  },
  ativar: {
    start(E, s) {
      const D = bfs(s.tx, s.ty), n = P.lvl >= 15 ? 4 : 3, pts = [];
      for (let i = 0; i < n; i++) { const aw = [{ x: s.tx, y: s.ty }, ...pts], p = pickSpot(D, 6, 12, { r: 1, away: aw, awayD: 5 }) || pickSpot(D, 5, 16, { r: 0, away: aw, awayD: 4 }); if (p) pts.push(p); } // túnel estreito (mina): aceita lugar de 1 ladrilho
      if (pts.length < 3) { G.enc = null; G.toast('Os braseiros não responderam. Tente de novo daqui a pouco.'); return; }
      E.br = pts.map(p => ({ x: p.x * 16 + 8, y: p.y * 16 + 12, on: 0, spr: propSpr('ND:27', p.x * 16 + 8, p.y * 16 + 16, 2) }));
      E.sprs = [propSpr('ND:26', s.x, s.y + 4, 2), ...E.br.map(b => b.spr)]; E.dur = 90; E.par = 75;
      for (const b of E.br) for (const mb of encSpawn(b.x, b.y, 2, { id: E.id, dmin: 18, dmax: 34 })) { mb.state = 'idle'; mb.home = { x: mb.x, y: mb.y }; }
      G.banner('Braseiros rúnicos', `Acenda os ${E.br.length} braseiros em até 90 segundos.`);
    },
    tick(E, dt) {
      const lit = E.br.filter(b => b.on).length; if (lit === E.br.length) return encEnd(true);
      if (E.t >= E.dur) return encEnd(false, 'Os braseiros se apagaram! Toque na pedra rúnica para recomeçar.');
      const left = Math.ceil(E.dur - E.t), nb = E.br.filter(b => !b.on).sort((a, b) => Math.hypot(a.x - P.x, a.y - P.y) - Math.hypot(b.x - P.x, b.y - P.y))[0];
      E.hud = { t: 'Braseiros', bar: lit / E.br.length, txt: `${lit}/${E.br.length} acesos · ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` };
      E.goal = nb ? { x: nb.x, y: nb.y, label: 'Braseiro' } : null;
    },
    ints(E) { return E.br.filter(b => !b.on).map(b => ({ x: b.x, y: b.y, icon: 'ND:31', text: 'Acender braseiro', fn: () => startChannel({ dur: 1.2, label: 'Acendendo…', icon: 'ND:31', done: () => { if (!G.enc || b.on) return; b.on = 1; b.spr.setFrame(fr('ND:31')); burst(b.x, b.y - 18, 0xffb547, 14, 50, 40); ringFx(b.x, b.y - 8, 20, 0xffb547); sfx('fire'); } }) })); }
  },
  resgate: {
    start(E, s) {
      E.child = encActor('child', s.x, s.y); E.obj = { x: s.x, y: s.y, hp: 100, maxhp: 100, name: 'O menino' }; E.home = { x: s.x, y: s.y };
      const w = G.map.waystone; E.dest = { x: w.x * 16 + 8, y: w.y * 16 + 20 }; E.amb = 0; E.d0 = Math.hypot(E.dest.x - s.x, E.dest.y - s.y);
      G.banner('Resgate', 'Leve o menino até a pedra-guia. Ele segue você.'); sfx('pop');
    },
    tick(E, dt) {
      const C = E.child, O = E.obj;
      if (O.hp <= 0) return encEnd(false, 'O menino se assustou e fugiu! Ache-o de novo no mesmo lugar.');
      const d = Math.hypot(P.x - C.x, P.y - C.y);
      if (d > 160) { C.x = P.x - Math.cos(P.face) * 14; C.y = P.y - Math.sin(P.face) * 10; actorSync(C); } // nunca se perde do herói
      else if (d > 22) actorTo(C, P.x - Math.cos(P.face) * 12, P.y - Math.sin(P.face) * 8, P.st.spd * 1.05, dt); else animate(C.s, C.d, false);
      O.x = C.x; O.y = C.y; if (O.hitT > 0) { O.hitT -= dt; C.s.setTint(0xff8a8a); } else C.s.clearTint();
      const left = Math.hypot(E.dest.x - C.x, E.dest.y - C.y);
      if (!E.amb && left < E.d0 * .55) { E.amb = 1; encSpawn(C.x, C.y, 3 + (P.diff === 'pesadelo' ? 1 : 0), { id: E.id, go: O, dmin: 100, dmax: 140 }); G.toast('Monstros! Fique perto do menino: eles vêm atrás de você.', 3000); sfx('roar'); }
      if (left < 26) return encEnd(true);
      E.hud = { t: 'Resgate', bar: O.hp / O.maxhp, txt: `Pedra-guia a ${Math.round(left / 16)} passos` }; E.goal = { x: E.dest.x, y: E.dest.y, label: 'Pedra-guia' };
    }
  }
};
/* alvo nomeado: elite com 2 poderes e 3× a vida (no máximo 40% da vida do chefe da região); conta como mini-chefe */
function spawnNamed(type, lvl, x, y, name, o = {}) {
  const m = makeMob(type, lvl, x, y, { elite: 1, camp: null }), keys = Object.keys(AFFIX), a = pick(keys); let b = pick(keys); while (b === a) b = pick(keys);
  m.elite = m.affix = { [a]: 1, [b]: 1 }; const s = mobStats(type, lvl, m.elite), B = REGIONS[G.map.id] && REGIONS[G.map.id].boss;
  const cap = B ? .4 * mobStats(B, BOSS_LVL[B], null, 1).maxhp : 1e9;
  m.maxhp = m.hp = Math.round(Math.min(s.maxhp * 3, Math.max(cap, s.maxhp * 1.5))); m.atk = s.atk * 1.1; m.defv = s.defv; m.res = s.res; m.xp = Math.round(s.xp * 2.5); m.spdMul = m.elite.rapido ? 1.5 : 1;
  m.def = Object.assign({}, m.def, { name, mini: 1, enrage: 1 }); m.named = o.hunt || 1; m.camp = null; m.state = o.idle ? 'idle' : 'chase';
  burst(x, y - 8, 0xfeae34, 16, 50, 40); return m;
}

/* ---------- item 17: eventos de mapa (1 a cada 8 a 12 min numa região de combate) ---------- */
const EVENTS = {
  invasao: { name: 'Invasão', sub: 'Monstros montaram acampamento: vença 3 ondas em 90 s.', par: 70 },
  caravana: { name: 'Caravana atacada', sub: 'Defenda o mercador e o cavalo de carga por 60 s.', par: 60 },
  guaxinim: { name: 'Guaxinim Dourado', sub: 'Acerte o guaxinim 5 vezes em 40 s: cada acerto derruba um saco de tesouro.', par: 40 },
  meteoros: { name: 'Chuva de meteoros', sub: 'Recolha 5 fragmentos antes de esfriarem. Fuja dos círculos!', par: 30 }
};
function evCan() { return combatMap() && !G.enc && !G.ev && !P.dead && !G.changing && !(G.boss && !G.boss.dead && G.boss.state !== 'idle' && G.boss.state !== 'return' && G.boss.dp < 320); }
function evStart(kind) {
  const h = heroT(), D = bfs(h.x, h.y), s = pickSpot(D, 12, 26, { r: kind === 'invasao' || kind === 'caravana' ? 2 : 1 });
  if (!s) { G.evT = 60; return; }
  const V = G.ev = { k: kind, id: 'v' + Math.random().toString(36).slice(2, 7), x: s.x * 16 + 8, y: s.y * 16 + 12, tx: s.x, ty: s.y, t: 0, on: 0, wait: 75, reg: G.map.id, sprs: [], got: 0 };
  if (kind === 'invasao') V.sprs.push(propSpr('NH:682', V.x - 18, V.y, 1), propSpr('NH:684', V.x + 18, V.y + 2, 1), propSpr('fogueira', V.x, V.y + 6, 1));
  if (kind === 'caravana') { V.npc = encActor('noble', V.x - 12, V.y); V.npc.cart = horseSpr(V.x + 10, V.y + 1); V.obj = { x: V.x + 10, y: V.y, hp: 100, maxhp: 100, name: 'O cavalo de carga' }; }
  if (kind === 'meteoros') { V.frags = []; V.g = G.scene.add.graphics().setDepth(3); }
  G.evLast = kind; G.banner(`Evento: ${EVENTS[kind].name}`, `${EVENTS[kind].sub} Siga a seta.`); sfx('rare');
}
function evEnd(ok) {
  const V = G.ev; if (!V) return; G.ev = null; G.evT = rand(480, 720);
  for (const s of V.sprs) if (s && s.destroy) s.destroy(); actorKill(V.npc); if (V.g) V.g.destroy(); if (V.gold && !V.gold.dead) despawnMob(V.gold);
  for (const f of V.frags || []) if (f.spr) f.spr.destroy(); for (const b of V.bags || []) if (b.spr) b.spr.destroy();
  encClear(V.id, ok);
  if (!V.on) { G.toast('O evento acabou antes de você chegar.'); return; }
  if (!ok) { G.toast(`${EVENTS[V.k].name}: não deu desta vez.`, 3000); return; }
  const med = Math.max(2, encMedal(V.k, V.t, EVENTS[V.k].par, (V.minHp ?? 100) < 50)), got = [], xp = Math.round(xpNeed(P.lvl) * (V.k === 'invasao' ? .06 : .045));
  giveList([[(REG_MAT[V.reg] || REG_MAT.campina)[0], med >= 3 ? 2 : 1]], got); if (chance(.1)) giveList([[randomGem(advTier(P.lvl)), 1]], got); // gemas: só 10% (meta: no máximo ~+30% de gemas por hora; auditoria 11/12 mediu ~1 gema por guaxinim com 15%)
  const mk = marksAdd(V.k === 'invasao' ? 8 : 6); P.evWins++;
  G.banner(`${EVENTS[V.k].name}: vitória! (${DG_MEDAL[med]})`, `+${fmt(xp)} XP${mk ? ` · +${mk} Marcas` : ''}${got.length ? ' · ' + got.join(' · ') : ''}`); sfx('questDone'); gainXP(xp); G.save(true);
}
const EV_RUN = {
  invasao(V, dt) {
    if (V.wave === undefined) { V.wave = 0; }
    encStray(V.id, dt); const alive = encAlive(V.id);
    if (!alive && V.wave < 3) { encSpawn(V.x, V.y, 4 + V.wave + (P.diff === 'pesadelo' ? 1 : 0), { id: V.id, dmin: 20, dmax: 60, elite: V.wave === 2 }); V.wave++; G.toast(`Onda ${V.wave} de 3!`, 1800); sfx('roar'); }
    else if (!alive && V.wave >= 3) return evEnd(true);
    if (V.t > 90) return evEnd(false);
    const left = Math.ceil(90 - V.t); V.hud = { t: 'Invasão', bar: left / 90, txt: `Onda ${V.wave}/3 · ${alive} monstros · ${left}s` }; // texto curto: a barra fica numa linha só (auditoria 11/12, B7)
  },
  caravana(V, dt) {
    const O = V.obj; if (V.wave === undefined) V.wave = 0;
    if (O.hp <= 0) return evEnd(false);
    if (V.wave < 3 && V.t >= V.wave * 20) { encSpawn(O.x, O.y, 3 + (V.wave === 2) + (P.diff === 'pesadelo' ? 1 : 0), { id: V.id, go: O, dmin: 110, dmax: 160 }); V.wave++; sfx('roar'); }
    V.npc.cart.setTint(O.hitT > 0 ? 0xff8a8a : 0xffffff); if (O.hitT > 0) O.hitT -= dt; V.minHp = O.minHp;
    if (V.t >= 60) return evEnd(true);
    V.hud = { t: 'Caravana', bar: O.hp / O.maxhp, txt: `Aguente mais ${Math.ceil(60 - V.t)} s` };
  },
  guaxinim(V, dt) {
    if (!V.gold) { V.gold = makeMob('guaxinim_dourado', P.lvl, V.x, V.y, { camp: null, minion: 1 }); V.gold.encId = V.id; V.gold.hp = V.gold.maxhp = 5; V.bags = []; G.named = V.gold; }
    const g = V.gold, bag = b => { b.got = 1; if (b.spr) b.spr.destroy(); const [k] = REG_MAT[V.reg] || REG_MAT.campina; const it = chance(.9) ? k : randomGem(0); addItem(it, 1, 1); G.pop(`Saco: +1 ${ITEMS[it].name}`, '#fee761'); sfx('coins'); V.got++; };
    g.dots = []; if (V.hp0 === undefined) V.hp0 = 5;
    while (V.hp0 > Math.max(0, g.hp)) { V.hp0--; const bx = g.x + rand(-8, 8), by = g.y + rand(-4, 6); V.bags.push({ x: bx, y: by, spr: propSpr('i_Bag', bx, by + 2, 1) }); } // cada acerto derruba 1 saco (no máximo 5)
    if (g.dead) { for (const b of V.bags) if (!b.got) bag(b); V.gotIt = 1; return evEnd(true); } // pegou o guaxinim: os sacos que ficaram no chão vêm junto
    for (const b of V.bags) if (!b.got && Math.hypot(P.x - b.x, P.y - b.y) < 16) bag(b);
    if (V.t > 40) { fxPlay('smoke', g.x, g.y - 8); despawnMob(g); G.toast('O Guaxinim Dourado fugiu!'); return evEnd(false); }
    V.hud = { t: 'Guaxinim Dourado', bar: g.hp / 5, txt: `${5 - g.hp}/5 acertos · ${Math.ceil(40 - V.t)} s` };
  },
  meteoros(V, dt) {
    V.mt = (V.mt || 0) - dt;
    if (V.t < 30 && V.mt <= 0) { V.mt = 1.1;
      const near = chance(.35), x = near ? P.x + rand(-30, 30) : V.x + rand(-100, 100), y = near ? P.y + rand(-24, 24) : V.y + rand(-80, 80);
      if (!blocked(x, y, 4)) tele('circle', { x, y, r: 22, life: 1.1, color: 0xff7a3a, done: () => { fxPlay('explo', x, y - 8, { scale: .9 }); ringFx(x, y, 22, 0xff7a3a); sfx('boom', .5); if (Math.hypot(P.x - x, P.y - y) < 24) hurtPlayer(null, 0, 'mag', { pct: .1 }); if (G.ev === V) V.frags.push({ x, y, t: 12, spr: propSpr('brasa', x, y + 4, 1) }); } });
    }
    const g = V.g; g.clear();
    for (const f of V.frags) { if (f.got || f.t <= 0) continue; f.t -= dt; const k = Math.max(0, f.t / 12); f.spr.setAlpha(.4 + .6 * k).setTint(Phaser.Display.Color.GetColor(255, Math.round(120 + 135 * (1 - k)), Math.round(60 + 180 * (1 - k))));
      g.fillStyle(0xff9a3a, .25 * k); g.fillCircle(f.x, f.y, 8 + 3 * Math.sin(G.time * 6));
      if (Math.hypot(P.x - f.x, P.y - f.y) < 16) { f.got = 1; f.spr.destroy(); V.got++; sfx('pluck'); G.pop(`Fragmento ${V.got}/5`, '#ffb547'); }
      else if (f.t <= 0) { f.spr.destroy(); } }
    if (V.got >= 5) { addItem((REG_MAT[V.reg] || REG_MAT.campina)[0], 1, 1); return evEnd(true); }
    if (V.t > 30 && !V.frags.some(f => !f.got && f.t > 0)) return evEnd(false);
    V.hud = { t: 'Chuva de meteoros', bar: V.got / 5, txt: `${V.got}/5 fragmentos${V.t < 30 ? ` · ${Math.ceil(30 - V.t)} s` : ''}` };
  }
};
function evTick(dt) {
  const V = G.ev;
  if (!V) { if (evCan()) { G.evT -= dt; if (G.evT <= 0) evStart(pick(Object.keys(EVENTS).filter(k => k !== G.evLast))); } return; }
  const d = Math.hypot(P.x - V.x, P.y - V.y);
  if (!V.on) { V.wait -= dt; if (d < 140) { V.on = 1; V.t = 0; sfx('roar'); } else if (V.wait <= 0) return evEnd(false); V.goal = { x: V.x, y: V.y, label: EVENTS[V.k].name }; V.hud = { t: EVENTS[V.k].name, bar: V.wait / 75, txt: `Siga a seta · ${Math.ceil(V.wait)} s` }; return; }
  V.t += dt; V.goal = d > 150 ? { x: V.k === 'guaxinim' && V.gold ? V.gold.x : V.x, y: V.k === 'guaxinim' && V.gold ? V.gold.y : V.y, label: EVENTS[V.k].name } : null;
  EV_RUN[V.k](V, dt);
}
/* IA do Guaxinim Dourado: foge do herói e dá voltas; cada acerto conta 1 (vida 5) */
AI.ouro_foge = (m, dt) => {
  const away = Math.atan2(m.y - P.y, m.x - P.x), wob = Math.sin(G.time * 1.7 + m.anim) * 1.1, a = m.dp < 130 ? away + wob : m.wa ?? (m.wa = rand(0, 6.28));
  if (m.dp >= 130 && chance(dt * .5)) m.wa = rand(0, 6.28);
  const spd = (m.dp < 90 ? 1.05 : .7) * P.st.spd; m.hitWall = 0; moveEnt(m, Math.cos(a) * spd * dt, Math.sin(a) * spd * dt, 5); if (m.hitWall) m.wa = a + Math.PI * .7 + rand(-.5, .5);
  m.moving = true; m.ma = a; m.state = 'chase';
};

/* ---------- item 17: Quadro de Caçadas (Caçadora Vera) ---------- */
function huntRefresh() {
  const B = P.bounty, d = dayKey(); if (B.day === d && B.list.length) return;
  // auditoria 11/12 (M1): alvo abatido e ainda não entregue não se perde na virada do dia; alvo já pago não paga de novo se o relógio
  // do aparelho for mexido (o quadro de um dia é sempre o mesmo, então refazê-lo devolvia alvos já entregues como novos)
  const keep = B.list.filter(h => h.st === 'killed'), paid = Array.isArray(B.paid) ? B.paid : (B.paid = []);
  const regs = ADV_REG.filter(k => REGIONS[k].lv[0] <= P.lvl + 2).slice(-3), rnd = seedRnd(d + P.cid), used = keep.map(h => h.name.split(',')[0]);
  B.day = d; B.list = keep.slice();
  for (let i = 0; i < 3; i++) {
    const reg = regs[Math.min(regs.length - 1, i % regs.length)] || 'campina', R = REGIONS[reg], cs = [];
    for (const c of R.camps) for (const t of [c[0], c[5]]) if (t && MOBS[t] && !MOBS[t].static && MOBS[t].ai !== 'ambush' && !cs.includes(t)) cs.push(t);
    const type = cs[Math.floor(rnd() * cs.length)] || 'gosma', lvl = clamp(P.lvl + 1, R.lv[0], R.lv[1] + 2);
    let name = namedName(reg, rnd); for (let k = 0; k < 20 && used.includes(name.split(',')[0]); k++) name = namedName(reg, rnd); used.push(name.split(',')[0]);
    const id = 'h' + i + d.replace(/-/g, ''); if (!keep.some(h => h.id === id)) B.list.push({ id, reg, type, lvl, name, st: paid.includes(id) ? 'done' : 'open' });
  }
}
const huntPay = h => { const L = Math.min(P.lvl, h.lvl); return { xp: Math.round(xpNeed(L) * .12), gold: Math.round((15 + 6 * L) * 3.2), marks: 10 }; }; // pelo nível do alvo (subir de nível antes de entregar não paga mais)
function huntAccept(id) { const h = P.bounty.list.find(x => x.id === id); if (!h || h.st !== 'open') return; h.st = 'active'; G.toast(`Alvo aceito: ${h.name}. Vá até ${REGIONS[h.reg].name}.`, 3000); sfx('quest'); G.save(true); }
function huntClaim(id) {
  const h = P.bounty.list.find(x => x.id === id); if (!h || h.st !== 'killed') return; const p = huntPay(h); h.st = 'done'; P.bounty.paid = (P.bounty.paid || []).concat(h.id).slice(-30);
  P.gold += p.gold; gainXP(p.xp); const mk = marksAdd(p.marks); P.rep += 6;
  G.banner('Caçada entregue!', `${h.name} · +${fmt(p.xp)} XP · +${p.gold} ouro${mk ? ` · +${mk} Marcas` : ''}`); sfx('questDone'); G.save(true);
}
function huntSpawn() { // ao entrar na região de um alvo aceito: ele aparece longe do herói, marcado com seta
  if (!combatMap()) return;
  for (const h of P.bounty.list) {
    if (h.st !== 'active' || h.reg !== G.map.id || P.bounty.day !== dayKey() || G.mobs.some(o => !o.dead && o.named === h.id)) continue;
    const t = heroT(), D = bfs(t.x, t.y), s = pickSpot(D, 22, 70, { r: 1 }) || pickSpot(D, 12, 999, { r: 0 }); if (!s) continue;
    const m = spawnNamed(h.type, h.lvl, s.x * 16 + 8, s.y * 16 + 12, h.name, { hunt: h.id, idle: 1 }); m.home = { x: m.x, y: m.y };
    later(1.5, () => { G.banner('Alvo do Quadro de Caçadas', `${h.name} está nesta região. Siga a seta.`); sfx('rare'); });
  }
}
/* abates: alvos nomeados e o Guaxinim Dourado */
bus.on('kill', m => {
  if (G.mode !== 'play' || !m || !m.named) return;
  if (G.named === m) G.named = null;
  if (typeof m.named === 'string') { const h = P.bounty.list.find(x => x.id === m.named); if (h && h.st === 'active') { h.st = 'killed'; P.bounty.kills++; G.toast(`${h.name} derrotado! Volte à Caçadora Vera para receber.`, 3500); sfx('questDone'); } }
  if ((typeof m.named === 'string' || m.encQuest) && P.lvl >= 13 && chance(.35)) setDropFor('cacador', 1); // peça do conjunto Caçador (nível 15)
});

/* ---------- loja de Marcas (Caçadora Vera): gemas, Pedra de Proteção, receitas raras e poções; nunca equipamento ---------- */
const MARK_SHOP = [['gema_rubi_0', 20], ['gema_safira_0', 20], ['gema_esmeralda_0', 20], ['gema_topazio_0', 20], ['gema_ametista_0', 20],
  ['gema_rubi_1', 55], ['gema_safira_1', 55], ['gema_esmeralda_1', 55], ['gema_topazio_1', 55], ['gema_ametista_1', 55], ['pedra_protecao', 30], ['pocao_maior', 3]]; // teto de 60 Marcas/dia = no máximo 3 gemas simples por dia
const MARK_REC = { mingau_cristal: 20, ensopado_pantano: 25, infusao_lunar: 25, banquete: 45 };
function markBuy(k, _p, rec) { // o preço vem da tabela, não do botão
  const p = rec ? MARK_REC[k] : (MARK_SHOP.find(x => x[0] === k) || [])[1]; if (!p) return;
  if (P.marks < p) return G.toast('Marcas insuficientes.');
  if (rec) { if (P.known.includes(k)) return; P.marks -= p; P.known.push(k); G.toast(`Aprendeu: ${DISHES[k].name}`); sfx('mastery'); }
  else { P.marks -= p; addItem(k, 1, 1); G.toast(`Comprou: ${ITEMS[k].name}`); sfx('coins'); }
  G.save(true);
}

/* ---------- item 18: conquistas com títulos (cada uma dá 2 a 10 Marcas) ---------- */
const kills = t => (P.best || {})[t] || 0;
const ACHV = [
  ['primeiros', 'Primeiros Passos', 'Conclua a primeira missão', 2, () => Object.keys(P.quests.done).length >= 1],
  ['gosmas', 'Caça-Gosmas', 'Derrote 100 gosmas', 4, () => kills('gosma') + kills('gosma_grande') >= 100],
  ['lobos', 'Uivo Calado', 'Derrote 50 lobos', 3, () => kills('lobo') + kills('lobo_alfa') >= 50],
  ['rei', 'Coroa de Gosma', 'Derrote o Rei Gosma', 3, () => kills('rei_gosma') >= 1],
  ['mae', 'Fim da Teia', 'Derrote a Mãe-Aranha', 4, () => kills('mae_aranha') >= 1],
  ['golem', 'Quebra-Pedras', 'Derrote o Golem Ancestral', 5, () => kills('golem_antigo') >= 1],
  ['bruxa', 'Purificador do Brejo', 'Derrote a Bruxa-Mãe', 6, () => kills('bruxa_mae') >= 1],
  ['lich', 'Ruína do Lich', 'Derrote o Lich', 8, () => kills('lich') >= 1],
  ['ciclope', 'Olho por Olho', 'Derrote o Ciclope das Areias', 8, () => kills('ciclope_areias') >= 1],
  ['chamas', 'Domador de Chamas', 'Derrote o Senhor das Chamas', 10, () => kills('senhor_chamas') >= 1],
  ['arqueologo', 'Arqueólogo', 'Vença as 3 masmorras', 10, () => Object.keys(DUNGEONS).every(k => (P.dg[k] || {}).n > 0)],
  ['heroico', 'Heroico', 'Vença uma masmorra no Heroico', 8, () => Object.values(P.dg).some(r => r && r.h > 0)],
  ['ouro', 'Medalha de Ouro', 'Ganhe medalha de ouro numa masmorra', 6, () => Object.values(P.dg).some(r => r && r.medal >= 3)],
  ['sinergia', 'Alquimista de Combate', 'Descubra 3 sinergias de conjunto', 8, () => Object.keys((P.col || {})._syn || {}).length >= 3],
  ['conjunto', 'Colecionador', 'Ache as 5 peças de um conjunto', 6, () => Object.keys(SETX).some(k => SX_SLOTS.every(s => ((P.col || {})[k] || {})[s]))],
  ['elites', 'Caçador de Elites', 'Derrote 50 elites', 5, () => P.stats.elites >= 50],
  ['mil', 'Mil Abates', 'Derrote 1.000 monstros', 6, () => P.stats.kills >= 1000],
  ['ferreiro', 'Mestre Ferreiro', 'Aprimore um equipamento até +6', 5, () => P.gear.some(it => (it.plus || 0) >= 6)],
  ['lapidador', 'Lapidador', 'Tenha 5 gemas encaixadas', 4, () => P.gear.reduce((n, it) => n + (it.gems || []).filter(Boolean).length, 0) >= 5],
  ['chef', 'Chef de Pedravale', 'Conheça 15 receitas', 4, () => P.known.length >= 15],
  ['artesao', 'Mãos de Ouro', 'Produza 200 itens', 4, () => P.stats.crafts >= 200],
  ['heroi', 'Herói de Pedravale', 'Chegue à reputação máxima', 8, () => repLevel() >= 4],
  ['contratos', 'Contratado', 'Conclua 25 contratos', 5, () => P.contracts.done >= 25],
  ['rastreador', 'Rastreador', 'Derrote 10 alvos do Quadro de Caçadas', 6, () => P.bounty.kills >= 10],
  ['defensor', 'Defensor', 'Vença 10 eventos de mapa', 6, () => P.evWins >= 10],
  ['fazdetudo', 'Faz-Tudo', 'Conclua uma missão de cada tipo novo', 8, () => ['escolta', 'defesa', 'cacada', 'ativar', 'resgate'].every(k => P.encDone[k] > 0)],
  ['viajante', 'Pé na Estrada', 'Visite as 7 regiões de combate', 3, () => ADV_REG.every(k => P.visited[k])],
  ['veterano', 'Veterano', 'Chegue ao nível 30', 8, () => P.lvl >= 30],
  ['mestre', 'Mestre de Armas', 'Leve uma habilidade à maestria 10', 6, () => Object.values(P.mast || {}).some(x => x && x.l >= 10)],
  ['fiel', 'Freguês da Vila', 'Complete as diárias 7 dias seguidos', 6, () => P.daily.streak >= 7]
];
const achvName = id => { const a = ACHV.find(x => x[0] === id); return a ? a[1] : ''; };
function achvCheck() {
  if (!P || G.mode !== 'play') return; let n = 0;
  for (const [id, name, , mk, ok] of ACHV) { if (P.achv[id]) continue; let r = false; try { r = ok(); } catch (e) { r = false; }
    if (!r) continue; P.achv[id] = Date.now(); marksAdd(mk, false); n++;
    later(n * 3, () => { G.banner(`Conquista: ${name}`, `+${mk} Marcas de Caçador · novo título disponível`); sfx('mastery'); }); }
  if (n) G.save(true);
}

/* ---------- laço, mapa e desenho ---------- */
function advOnMap() { // novo mapa: encontros e eventos recomeçam; alvos do Quadro aparecem; ofertas ficam marcadas
  if (G.enc) { G.toast('Você saiu da região: o objetivo recomeça do início.', 3000); G.enc = null; }
  if (G.ev) { G.ev = null; G.evT = Math.max(G.evT || 0, 240); }
  G.encSpots = {}; G.offerSpr = []; G.named = null;
  if (G.mode !== 'play' || !P) return;
  huntSpawn(); offerProps(); // a lista do Quadro é feita quando você abre o quadro (no seu nível daquele momento)
}
function advTick(dt) {
  if (!P || P.dead) return;
  const E = G.enc;
  if (E) { E.t += dt; E.minHero = Math.min(E.minHero ?? 1, P.hp / P.st.hp); ENC_RUN[E.k].tick(E, dt); }
  else if ((G.offT = (G.offT || 0) - dt) <= 0) { G.offT = 2; const k = encOffers().map(o => o.key).join('|'); if (k !== G.offK) { G.offK = k; offerProps(); } }
  evTick(dt);
  if ((G.achvT -= dt) <= 0) { G.achvT = 3; achvCheck(); }
  if (G.named && (G.named.dead || !G.mobs.includes(G.named))) G.named = null;
  if (!G.named) { const nm = G.mobs.find(o => !o.dead && o.named && Math.hypot(o.x - P.x, o.y - P.y) < 220); if (nm) G.named = nm; }
}
/* interações: começar a oferta, acender braseiro */
function advInts() {
  const out = [];
  if (G.enc) { const R = ENC_RUN[G.enc.k]; if (R.ints) out.push(...R.ints(G.enc)); return out; }
  for (const of of encOffers()) { const s = offerSpot(of); if (s) out.push({ x: s.x, y: s.y, icon: ENC[of.k].icon, text: ENC[of.k].start, fn: () => encStart(of) }); }
  return out;
}
const advMusic = () => G.ev && G.ev.on && Math.hypot(P.x - G.ev.x, P.y - G.ev.y) < 320 ? 'evento' : null;
/* setas e barra: objetivo fora da tela (seta azul), marcador "!" nas ofertas, barra do encontro/evento */
function advOverlay(x, S, z, label) {
  const goals = [], W = innerWidth, H = innerHeight;
  if (G.enc && G.enc.goal) goals.push(G.enc.goal);
  if (G.ev && G.ev.goal) goals.push(G.ev.goal);
  if (!G.enc) for (const of of encOffers()) { const s = offerSpot(of); if (s) goals.push({ x: s.x, y: s.y - 6, label: ENC[of.k].name, mark: 1 }); }
  for (const m of G.mobs) if (!m.dead && typeof m.named === 'string') goals.push({ x: m.x, y: m.y - m.h, label: m.def.name, hunt: 1 });
  for (const g of goals) {
    const s = S(g.x, g.y);
    if (s.x > 20 && s.x < W - 20 && s.y > 50 && s.y < H - 20) { label(g.mark ? '!' : '▼', s.x, s.y - 16 * z + Math.sin(G.time * 5) * 3, g.hunt ? '#ff9a4a' : '#9fe2ff', g.mark ? 30 : 20); continue; }
    const cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx), px = clamp(s.x, 34, W - 34), py = clamp(s.y, 70, H - 34);
    x.save(); x.translate(px, py); x.rotate(a); x.fillStyle = g.hunt ? '#ff9a4a' : '#5fd3ff'; x.strokeStyle = '#1d1320'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(16, 0); x.lineTo(-8, -11); x.lineTo(-3, 0); x.lineTo(-8, 11); x.closePath(); x.stroke(); x.fill(); x.restore();
    label(g.label, clamp(px - Math.cos(a) * 30, 60, W - 60), clamp(py - Math.sin(a) * 24 + 4, 64, H - 12), g.hunt ? '#ffcf9a' : '#bfefff', 12);
  }
  const hud = G.enc ? G.enc.hud : G.ev ? G.ev.hud : null, eb = $('encbar');
  if (G._encOn !== !!hud) { G._encOn = !!hud; document.body.classList.toggle('encOn', G._encOn); } // telas estreitas: o aviso desce para não cobrir a barra
  if (eb) { eb.hidden = !hud; if (hud) { const t = `${hud.t} · ${hud.txt}`; if (eb.dataset.t !== t) { eb.dataset.t = t; $('encN').textContent = t; } $('encF').style.width = clamp(hud.bar, 0, 1) * 100 + '%'; } }
  for (const O of [G.enc && G.enc.obj, G.ev && G.ev.obj]) if (O && O.hp > 0) { const s = S(O.x, O.y - 34); if (!s.ok) continue; x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - 21, s.y - 1, 42, 7); x.fillStyle = O.hp > 50 ? '#7bd389' : O.hp > 25 ? '#feae34' : '#ff6a5a'; x.fillRect(s.x - 20, s.y, 40 * O.hp / O.maxhp, 5); }
}

/* ---------- contratos novos: defesa, caçada e "conclua a masmorra" ---------- */
function advContract(st, mult, daily, regId) {
  const r = Math.random(), id = Math.random().toString(36).slice(2, 8);
  if (st >= 2 && r < .12) return { id, t: 'enc', enc: 'defesa', reg: regId, target: `defesa:${regId}`, n: 1, prog: 0, stars: st, label: `Defenda o totem ${REG_DE[regId]}`, ...starReward(st, 1, mult * 2.2, regId), mult: mult * 2.2 };
  if (st >= 2 && r < .24) return { id, t: 'enc', enc: 'cacada', reg: regId, target: `cacada:${regId}`, n: 1, prog: 0, stars: st, label: `Siga o rastro e cace a fera ${REG_DE[regId]}`, ...starReward(st, 1, mult * 2.2, regId), mult: mult * 2.2 };
  const dgs = Object.keys(DUNGEONS).filter(k => P.lvl >= DUNGEONS[k].lv[0] - 2 && P.lvl <= DUNGEONS[k].lv[1] + 4);
  if (st >= 3 && !daily && r < .34 && dgs.length) { const k = pick(dgs); return { id, t: 'dg', target: k, n: 1, prog: 0, stars: Math.max(st, 4), label: `Conclua a masmorra ${DUNGEONS[k].name}`, ...starReward(Math.max(st, 4), 1, mult * 3, DUNGEONS[k].from), mult: mult * 3, setPiece: null }; }
  return null;
}

/* ---------- painéis: escolha de recompensa, Quadro de Caçadas, conquistas e mapa-múndi ---------- */
function pChoice() {
  const c = P.pend[0]; if (!c) { G.closeAll(); return; }
  head('Escolha 1 de 3', esc(c.t) + (P.pend.length > 1 ? ` · mais ${P.pend.length - 1} pendente(s)` : ''));
  $('pBody').innerHTML = `${c.chest ? `<div class="chestn">${ic('NE:19', 'big')}<b>${esc(c.chest)}</b></div>` : ''}<p class="note">Missão concluída! XP e ouro já foram pagos. Escolha um prêmio a mais:</p><div class="cards">${c.o.map(([k, n, why], i) => `<div class="card">${ic(ITEMS[k].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[k].name)} ×${n}</h4><div class="meta">${esc(why || ITEMS[k].desc || '')}</div><div class="row">${btn('Escolher', `data-fn="pick" data-i="${i}"`)}</div></div></div>`).join('')}</div>`;
}
function pHunts() {
  huntRefresh(); const t = pTab.hunt || 'alvos';
  head('Quadro de Caçadas', `${ic('i_SilverCoin')} ${P.marks} Marcas`);
  let h = tabs('hunt', [['alvos', 'Alvos de hoje'], ['loja', 'Trocar Marcas']]);
  if (t === 'alvos') {
    h += `<p class="note">3 alvos por dia (trocam à meia-noite). Cada um é um monstro nomeado: elite com 2 poderes e muita vida, que aparece quando você entra na região. Paga XP, ouro e Marcas de Caçador; a partir do nível 13 pode soltar peça do conjunto Caçador. Marcas hoje: ${P.marksDay.d === dayKey() ? P.marksDay.n : 0}/${MARK_CAP}.</p><div class="cards">`;
    for (const x of P.bounty.list) {
      const p = huntPay(x), st = { open: '', active: '<span class="tag">aceito</span>', killed: '<span class="tag ok">derrotado: entregue</span>', done: '<span class="tag ok">entregue</span>' }[x.st];
      const act = x.st === 'open' ? btn('Aceitar', `data-fn="hacc" data-id="${x.id}"`) : x.st === 'killed' ? btn('Entregar', `data-fn="hclaim" data-id="${x.id}"`) : '';
      h += `<div class="card">${ic(MOBS[x.type].ico || MOBS[x.type].spr, 'big')}<div class="cb"><h4>${esc(x.name)} ${st}</h4><div class="meta">${esc(MOBS[x.type].name)} de elite · nível ${x.lvl} · ${esc(REGIONS[x.reg].name)}</div><div class="meta">${fmt(p.xp)} XP · ${p.gold} ouro · ${p.marks} Marcas</div><div class="row">${act}</div></div></div>`;
    }
    h += '</div>';
  } else {
    h += `<p class="note">Marcas vêm do Quadro de Caçadas, dos eventos de mapa (no máximo ${MARK_CAP} por dia) e das conquistas. Não compram equipamento.</p><div class="cards">`;
    for (const [k, p] of MARK_SHOP) h += `<div class="card">${ic(ITEMS[k].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[k].name)}</h4><div class="meta">${esc(ITEMS[k].desc || (ITEMS[k].gem ? 'Gema para encaixe.' : ''))}</div><div class="row">${btn(`${p} Marcas`, `data-fn="mbuy" data-k="${k}" data-p="${p}"`, '', P.marks < p)}</div></div></div>`;
    for (const [k, p] of Object.entries(MARK_REC)) if (DISHES[k] && !P.known.includes(k)) h += `<div class="card">${ic(DISHES[k].icon, 'big')}<div class="cb"><h4>Receita: ${esc(DISHES[k].name)}</h4><div class="meta">${esc(DISHES[k].txt)}</div><div class="row">${btn(`${p} Marcas`, `data-fn="mbuy" data-k="${k}" data-p="${p}" data-rec="1"`, '', P.marks < p)}</div></div></div>`;
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
function achvTab() {
  const n = ACHV.filter(a => P.achv[a[0]]).length;
  let h = `<p class="note">${n} de ${ACHV.length} conquistas. Cada uma dá Marcas de Caçador e um título; o título escolhido aparece aqui e no save da tela inicial.</p><div class="cards">`;
  for (const [id, name, desc, mk] of ACHV) { const ok = P.achv[id], on = P.title === id;
    h += `<div class="card${ok ? '' : ' off'}"><div class="cb"><h4>${ok ? '★' : '☆'} ${esc(name)}${on ? ' <span class="tag ok">título em uso</span>' : ''}</h4><div class="meta">${esc(desc)} · ${mk} Marcas</div>${ok ? `<div class="row">${btn(on ? 'Tirar o título' : 'Usar como título', `data-fn="title" data-id="${on ? '' : id}"`, 'ghost')}</div>` : ''}</div></div>`; }
  return h + '</div>';
}
/* mapa-múndi: imagem montada com o tileset de mapa-múndi do pacote (tools/mundo.py) e marcadores por cima */
const WORLD = { vila: [13, 89], campina: [37, 89], bosque: [37, 67], mina: [13, 67], pantano: [60, 67], ruinas: [60, 45], deserto: [83, 45], vulcao: [83, 23] }; // centro de cada ilha (x) e 70% da altura (y): saída de tools/mundo.py
const WORLD_LINKS = [['vila', 'campina'], ['campina', 'bosque'], ['bosque', 'mina'], ['bosque', 'pantano'], ['pantano', 'ruinas'], ['ruinas', 'deserto'], ['deserto', 'vulcao']];
function worldTab() {
  const here = G.map.dg ? DUNGEONS[G.map.dg].from : G.map.id;
  let h = '<div class="world"><img src="assets/mundo.png" alt="Mapa-múndi"><svg viewBox="0 0 100 100" preserveAspectRatio="none">';
  for (const [a, b] of WORLD_LINKS) { const [x1, y1] = WORLD[a], [x2, y2] = WORLD[b]; h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; }
  h += '</svg>';
  for (const [k, [x, y]] of Object.entries(WORLD)) {
    const R = REGIONS[k], on = P.ways[k], seen = P.visited[k], boss = R.boss, bd = boss && kills(boss) > 0;
    const dg = Object.entries(DUNGEONS).find(([, D]) => D.from === k), dr = dg && P.dg[dg[0]];
    h += `<button type="button" class="wreg${k === here ? ' here' : ''}${seen ? '' : ' fog'}" style="left:${x}%;top:${y}%" ${on && k !== here && !G.map.dg ? `data-travel="${k}"` : 'disabled'}><b>${esc(seen ? R.name.split(' ')[0] : '???')}</b>`
      + `<small>${k === 'vila' ? 'segura' : `nv ${R.lv[0]}–${R.lv[1]}`}${k === here ? ' · você' : ''}</small>`
      + `<span class="wmk">${on ? '<i class="w-way" title="Pedra-guia">◆</i>' : ''}${boss ? `<i class="${bd ? 'w-ok' : 'w-boss'}" title="Chefe">${bd ? '✓' : '☠'}</i>` : ''}${dg ? `<i class="${dr && dr.n ? 'w-ok' : 'w-dg'}" title="${esc(DUNGEONS[dg[0]].name)}">${dr && dr.n ? '▣' : '▢'}</i>` : ''}</span></button>`;
  }
  h += '</div><p class="note">Toque numa região com pedra-guia ativada para viajar. ◆ pedra-guia ativada · ☠ chefe ainda vivo · ✓ chefe vencido · ▢ masmorra · ▣ masmorra vencida.</p>'; // instrução embaixo: no celular deitado o mapa cabe inteiro na tela
  const dl = Object.entries(DUNGEONS).map(([k, D]) => { const r = P.dg[k] || {}; return `<div class="obj">${r.n ? '▣' : '▢'} ${esc(D.name)} · ${esc(REGIONS[D.from].name)} · nv ${D.lv[0]}–${D.lv[1]}${r.n ? ` · vitórias ${r.n}${r.medal ? ` · ${DG_MEDAL[r.medal]}` : ''}` : r.seen ? ' · encontrada' : ''}</div>`; }).join('');
  return h + '<h3>Masmorras</h3>' + dl;
}
Object.assign(DGFN, {
  pick: d => { takeChoice(+d.i); if (G.panel) renderPanel(); },
  hacc: d => { huntAccept(d.id); renderPanel(); },
  hclaim: d => { huntClaim(d.id); renderPanel(); },
  mbuy: d => { markBuy(d.k, +d.p, d.rec === '1'); renderPanel(); },
  title: d => { P.title = d.id || ''; G.toast(d.id ? `Título: ${achvName(d.id)}` : 'Sem título.'); G.save(true); renderPanel(); },
  pend: () => G.openPanel('choice')
});

/* ---- 05_ui.js ---- */
/* ===== Interface (DOM): HUD, controles, painéis, diálogos, tela inicial ===== */
const $ = id => document.getElementById(id);
G.joy = { x: 0, y: 0, id: null }; G.keys = {}; G.atkHeld = false;
G.settings = Object.assign({ sound: 1, music: 1, nums: 1, btn: 1, cam: 0 }, (() => { try { return JSON.parse(store.get('pedravale2_cfg') || '{}'); } catch (e) { return {}; } })());
const saveCfg = () => store.set('pedravale2_cfg', JSON.stringify(G.settings));
const btn = (label, data, cls = '', dis = false) => `<button type="button" class="b ${cls}" ${data} ${dis ? 'disabled' : ''}>${label}</button>`;
const stName = { atk: 'ATK', atkm: 'ATKM', def: 'DEF', res: 'RES', hp: 'Vida', mp: 'Energia', crit: 'Crítico', spd: 'Veloc.', mpr: 'Regen.', ls: 'Roubo de vida', FOR: 'FOR', INT: 'INT', DES: 'DES', VIT: 'VIT', ESP: 'ESP', dodge: 'Esquiva', skill: 'Dano de habilidade', cdr: 'Recarga', aspd: 'Vel. de ataque', bossP: 'Dano em chefes', critDmg: 'Dano crítico', burn: 'Queimar', mpP: 'Energia', hpP: 'Vida', defP: 'DEF', atkmP: 'ATKM', spdP: 'Veloc.' };
const stFmt = (k, v) => k === 'cdr' ? `${stName[k]} −${Math.round(v * 100)}%` : (['crit', 'spd', 'ls', 'dodge', 'skill', 'aspd', 'bossP', 'critDmg', 'burn', 'mpP', 'hpP', 'defP', 'atkmP', 'spdP'].includes(k) ? `${stName[k]} +${(v * 100).toFixed(v < .1 ? 1 : 0).replace('.', ',')}%` : k === 'mpr' ? `${stName[k]} +${v.toFixed(1).replace('.', ',')}/s` : `${stName[k]} +${Math.round(v)}`);
const stList = st => Object.entries(st).filter(([, v]) => v).map(([k, v]) => stFmt(k, v)).join(' · ');

/* ---------- toasts, banner, feed ---------- */
let toastT = 0;
/* avisos em fila no topo da tela: no máximo 2 ao mesmo tempo; o mesmo texto repetido só renova o tempo (ajuste 10/12/2026, item 2) */
G.toast = (t, ms = 2600) => {
  const e = $('toast'); if (!e) return; t = String(t);
  const bye = d => { clearTimeout(d._t); d.remove(); e.hidden = !e.children.length; };
  for (const c of e.children) if (c.textContent === t) { clearTimeout(c._t); c._t = setTimeout(() => bye(c), ms); return; }
  const d = document.createElement('div'); d.className = 't'; d.textContent = t; e.appendChild(d);
  const eb = $('encbar'), mx = G._bossOn || (eb && !eb.hidden) ? 1 : 2; while (e.children.length > mx) bye(e.firstChild); // com barra de chefe ou de encontro, 1 aviso só (auditoria 11/12, M5: dois avisos desciam até o meio da tela)
  e.hidden = false; d._t = setTimeout(() => bye(d), ms);
};
/* letreiros em fila (auditoria 11/12, B3: o letreiro de nível novo apagava o da vitória): cada um fica no mínimo 1,5 s; repetido é ignorado */
G.banQ = []; G.banCur = '';
const banShow = (a, b) => { $('bannerHost').innerHTML = `<div class="banner"><b>${esc(a)}</b><small>${esc(b || '')}</small></div>`; G.banCur = a + '|' + (b || ''); G.banAt = performance.now(); clearTimeout(G.banTo); G.banTo = setTimeout(banNext, G.banQ.length ? 1500 : 2600); };
const banNext = () => { G.banCur = ''; const n = G.banQ.shift(); if (n) banShow(n[0], n[1]); };
G.banner = (a, b) => {
  const k = a + '|' + (b || ''); if (k === G.banCur || G.banQ.some(x => x[2] === k)) return;
  if (!G.banCur) return banShow(a, b);
  if (G.banQ.length >= 3) G.banQ.shift(); G.banQ.push([a, b, k]);
  clearTimeout(G.banTo); G.banTo = setTimeout(banNext, Math.max(0, G.banAt + 1500 - performance.now()));
};
G.feed = html => { const f = $('feed'), d = document.createElement('div'); d.innerHTML = html; f.prepend(d); while (f.children.length > 3) f.lastChild.remove(); setTimeout(() => d.remove(), 6500); };
/* textos curtos que sobem da cabeça do herói e somem rápido */
G.pops = [];
G.pop = (txt, col = '#fff3d6') => { if (G.pops.length > 4) G.pops.shift(); G.pops.push({ txt, col, t: 0, life: 1.1 }); };
G.xpPop = n => { const last = G.pops.find(p => p.xp && p.t < .6); if (last) { last.n += n; last.t = 0; last.txt = `+${fmt(last.n)} XP`; } else G.pops.push({ xp: 1, n, txt: `+${fmt(n)} XP`, col: '#a8e6ff', t: 0, life: .9 }); };
G.bagPulse = () => { const b = document.querySelector('[data-open="bag"]'); if (!b) return; b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse'); };
G.loot = (id, n) => { const d = itemDef(id); if (d) { G.pop(`+${n} ${itemName(id)}`); G.bagPulse(); } };

/* ---------- controles de toque ---------- */
function setupControls() {
  const tz = $('touch'), jb = $('joy'), jk = $('knob'); let cam = null;
  tz.addEventListener('pointerdown', e => {
    G.audioUnlock && G.audioUnlock();
    if (G.mode !== 'play') return;
    /* PC: botão esquerdo do mouse ataca (segurar repete), direito esquiva; o joystick fica só para toque */
    if (e.pointerType === 'mouse') { if (G.panel || !$('dialog').hidden) return; if (e.button === 2) dodge(); else if (e.button === 0) { G.atkHeld = true; tryCast('basic'); } return; }
    if (e.clientX < innerWidth * .46 && G.joy.id === null) { G.joy.id = e.pointerId; G.joy.x0 = e.clientX; G.joy.y0 = e.clientY; jb.classList.add('live'); jb.style.left = e.clientX + 'px'; jb.style.top = e.clientY + 'px'; jk.style.transform = ''; }
    tz.setPointerCapture(e.pointerId);
  });
  tz.addEventListener('pointermove', e => {
    if (e.pointerId !== G.joy.id) return;
    let dx = e.clientX - G.joy.x0, dy = e.clientY - G.joy.y0; const l = Math.hypot(dx, dy), R = 48;
    if (l > R) { dx *= R / l; dy *= R / l; } G.joy.x = dx / R; G.joy.y = dy / R; jk.style.transform = `translate(${dx}px,${dy}px)`;
  });
  const end = e => { if (e.pointerId === G.joy.id) { G.joy.id = null; G.joy.x = G.joy.y = 0; jb.classList.remove('live'); jb.style.left = jb.style.top = ''; jk.style.transform = ''; } };
  tz.addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && e.button === 0) G.atkHeld = false; end(e); }); tz.addEventListener('pointercancel', end);
  tz.addEventListener('contextmenu', e => e.preventDefault());
  const hold = (el, down, up) => { el.addEventListener('pointerdown', e => { e.preventDefault(); G.audioUnlock && G.audioUnlock(); down(); }); if (up) ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, up)); };
  hold($('bAtk'), () => { G.atkHeld = true; tryCast('basic'); }, () => G.atkHeld = false);
  document.querySelectorAll('.sk').forEach((b, i) => hold(b, () => { const id = skillSlots()[i]; if (id) tryCast(id); }));
  hold($('bDodge'), dodge);
  hold($('bAct'), () => interact(G.inter));
  hold($('pH'), () => usePotion('pocao_vida')); hold($('pM'), () => usePotion('pocao_energia'));
  document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => G.openPanel(b.dataset.open)));
  $('trBtn').addEventListener('click', () => G.toggleTracker());
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    G.keys[e.code] = true; if (G.mode !== 'play') return;
    if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
    if (e.repeat) return;
    if (e.code === 'Escape') { if (G.panel || !$('dialog').hidden) G.closeAll(); else G.openPanel('menu'); return; }
    if (G.panel || !$('dialog').hidden) return;
    if (e.code === 'Space' || e.code === 'KeyJ') { G.atkHeld = true; tryCast('basic'); }
    const n = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 }[e.code]; if (n !== undefined) { const id = skillSlots()[n]; if (id) tryCast(id); }
    if (e.code === 'KeyK' || e.code === 'ShiftLeft') dodge();
    if (e.code === 'KeyE' || e.code === 'KeyF') interact(G.inter);
    if (e.code === 'KeyH') usePotion('pocao_vida'); if (e.code === 'KeyG') usePotion('pocao_energia');
    if (e.code === 'KeyB' || e.code === 'KeyI') G.openPanel('bag'); if (e.code === 'KeyC' || e.code === 'KeyT') G.openPanel('char'); if (e.code === 'KeyQ') G.openPanel('quests'); if (e.code === 'KeyM') G.openPanel('map'); if (e.code === 'KeyL') G.toggleTracker();
  });
  addEventListener('keyup', e => { G.keys[e.code] = false; if (e.code === 'Space' || e.code === 'KeyJ') G.atkHeld = false; });
  addEventListener('blur', () => { for (const k in G.keys) G.keys[k] = false; G.atkHeld = false; });
}
/* botões 1–5: o que o jogador escolheu (P.bar); vagas dos 4 primeiros mostram as habilidades iniciais ainda trancadas */
function skillSlots() { const c = CLASSES[P.cls], s = (P.bar || []).slice(0, 5); while (s.length < 5) s.push(null); const pool = c.slots.filter(id => !s.includes(id) && !rankOf(id)); for (let i = 0; i < 4; i++) if (!s[i]) s[i] = pool.shift() || null; return s; }

/* ---------- HUD ---------- */
function renderActions() {
  const c = CLASSES[P.cls];
  $('bAtk').innerHTML = ic(c.basic.icon, 'big') + '<em></em>';
  const slots = skillSlots();
  document.querySelectorAll('.sk').forEach((b, i) => { const id = slots[i]; b.hidden = !id; if (!id) return; b.innerHTML = ic(SK[id].icon) + '<em></em><small></small><span class="lk">' + ic('B:193') + '</span>'; b.title = SK[id].name; b.setAttribute('aria-label', SK[id].name); });
  $('bDodge').innerHTML = ic('botas_couro') + '<small>Esquiva</small>';
  $('pH').innerHTML = ic('i_LifePot') + '<b></b>'; $('pM').innerHTML = ic('i_WaterPot') + '<b></b>';
  $('pcrest').innerHTML = ic(c.sprite, 'big') + '<b id="lvB"></b>'; hudKey = '';
  document.documentElement.style.setProperty('--btn', G.settings.btn);
}
let hudKey = '';
function updateHUD() {
  const k = [Math.ceil(P.hp), Math.floor(P.mp), P.xp, P.lvl, P.points, P.free, P.st.hp, P.st.mp, Math.round(P.barr || 0)].join();
  if (k !== hudKey) {
    hudKey = k;
    $('hpF').style.width = (100 * P.hp / P.st.hp) + '%'; $('hpT').textContent = `${Math.ceil(P.hp)} / ${P.st.hp}`; $('hpB').style.width = (P.cls === 'mag' ? Math.min(100, 100 * (P.barr || 0) / P.st.hp) : 0) + '%';
    $('mpF').style.width = (100 * P.mp / P.st.mp) + '%'; $('mpT').textContent = `${Math.floor(P.mp)} / ${P.st.mp}`;
    $('xpF').style.width = (P.lvl >= MAXL ? 100 : 100 * P.xp / xpNeed(P.lvl)) + '%'; $('lvB').textContent = P.lvl;
    const pts = P.points + P.free; const d = $('dotChar'); d.hidden = !pts; d.textContent = pts;
  }
  /* primeiros minutos: o botão Herói pisca e um aviso ensina a gastar o ponto de habilidade (as habilidades aparecem com cadeado) */
  const learnHint = P.points > 0 && P.lvl <= 3; $('dotChar').parentElement.classList.toggle('pulse', learnHint);
  if (learnHint && !G.ptsHint && (P.play || 0) > 8 && G.map.id !== 'vila') { G.ptsHint = 1; G.toast('Você tem ponto de habilidade: toque em Herói › Árvore e aprenda sua primeira habilidade.'); }
  const b = CLASSES[P.cls].basic; $('bAtk').style.setProperty('--cd', (P.cds.basic || 0) / ((P.cdMax && P.cdMax.basic) || b.cd / P.st.aspd));
  const mlB = 'M' + mastery('basic').l; const emB = $('bAtk').querySelector('em'); if (emB.textContent !== mlB) emB.textContent = mlB;
  const slots = skillSlots();
  document.querySelectorAll('.sk').forEach((el, i) => {
    const id = slots[i]; if (!id) return;
    const r = rankOf(id), cd = P.cds[id] || 0, cost = skillCost(id);
    el.style.setProperty('--cd', r ? cd / ((P.cdMax && P.cdMax[id]) || SK[id].cd * mCd(id)) : 0);
    el.classList.toggle('locked', !r); el.classList.toggle('nomp', !!r && P.mp < cost);
    const em = el.querySelector('em'), ml = r ? 'M' + mastery(id).l : ''; if (em.textContent !== ml) em.textContent = ml;
    const sm = el.querySelector('small'); if (sm.textContent !== String(cost)) sm.textContent = cost;
  });
  $('bDodge').style.setProperty('--cd', Math.max(0, P.dodgeCd) / (P.dodgeMax || 3.2));
  const ph = $('pH').querySelector('b'), pm = $('pM').querySelector('b'); ph.textContent = P.bag.pocao_vida || 0; pm.textContent = P.bag.pocao_energia || 0;
  $('pH').style.setProperty('--cd', Math.max(0, G.potCd || 0) / POT_CD); $('pM').style.setProperty('--cd', Math.max(0, G.potCd || 0) / POT_CD);
  // interação
  const o = G.inter, L = interactLabel(o), ba = $('bAct');
  if (L) { const key = L.icon + L.text; if (ba.dataset.k !== key) { ba.dataset.k = key; ba.innerHTML = ic(L.icon) + `<small>${esc(L.text)}</small>`; } ba.hidden = false; } else ba.hidden = true;
  // buffs
  const bf = [];
  for (const sl of ['food', 'drink']) { const x = P.buffs[sl]; if (x && x.t > 0) bf.push(`<span class="bf" title="${esc(DISHES[x.id].name)}">${ic(DISHES[x.id].icon)}<i>${Math.ceil(x.t / 60)}m</i></span>`); }
  if (P.sbuff.grito > 0) bf.push(`<span class="bf">${ic('T:95')}<i>${Math.ceil(P.sbuff.grito)}</i></span>`);
  if (P.sbuff.egide > 0) bf.push(`<span class="bf">${ic('D:101')}<i>${Math.ceil(P.sbuff.egide)}</i></span>`);
  if (P.sbuff.furia > 0) bf.push(`<span class="bf">${ic('D:107')}<i>${Math.ceil(P.sbuff.furia)}</i></span>`);
  const S = P.status; if (S.poison) bf.push(`<span class="bf bad">${ic('veneno')}<i>×${S.poison.stacks}</i></span>`); if (S.burn) bf.push(`<span class="bf bad">${ic('fogueira')}</span>`); if (S.slow > 0) bf.push(`<span class="bf bad">${ic('cristal_lodo')}<i>lento</i></span>`); if (S.root > 0) bf.push(`<span class="bf bad">${ic('teia')}<i>preso</i></span>`); if (S.silence > 0) bf.push(`<span class="bf bad">${ic('essencia_sombria')}<i>mudo</i></span>`);
  const bh = bf.join(''); if ($('buffs').dataset.h !== bh) { $('buffs').dataset.h = bh; $('buffs').innerHTML = bh; }
  // canalização
  const c = G.channel, ch = $('chan'); if (c) { ch.hidden = false; $('chanT').textContent = c.label; $('chanF').style.width = (100 * c.t / c.dur) + '%'; } else ch.hidden = true;
  // chefe
  const near = o => o && !o.dead && Math.hypot(o.x - P.x, o.y - P.y) < 260, bb = $('bossbar'), bs = near(G.boss) ? G.boss : near(G.named) ? G.named : null; const show = !!bs; // chefe ou alvo nomeado (Quadro de Caçadas, caçada, Guaxinim Dourado)
  if (G._bossOn !== !!show) { G._bossOn = !!show; document.body.classList.toggle('bossOn', G._bossOn); }
  bb.hidden = !show; if (show) { const bt = `${esc(bs.def.name)}${bs.invuln ? ' · protegido' : ''}${bs.soaked > 0 ? ' · encharcado' : ''} <span style="color:${MTYPE[bs.def.tp][1]}">● ${MTYPE[bs.def.tp][0]}</span>`; if ($('bossN').dataset.t !== bt) { $('bossN').dataset.t = bt; $('bossN').innerHTML = bt; } $('bossF').style.width = (100 * bs.hp / bs.maxhp) + '%'; $('bossP').style.width = bs.postureMax ? (100 * bs.posture / bs.postureMax) + '%' : '0%'; }
  // relógio e sequência
  const night = isNight(); $('clock').innerHTML = ic(night ? 'flor_lunar' : 'T:93') + `<span title="${esc(G.map.name)}">${esc(G.map.name.split(' ')[0])}</span>`;
  const sk = $('streak'); if (G.streak.t > 0 && G.streak.n > 2) { sk.hidden = false; sk.textContent = `Sequência ×${G.streak.n}  +${Math.min(15, G.streak.n - 1)}% XP`; } else sk.hidden = true;
}
function renderTracker() {
  const lines = [];
  for (const [id, a] of Object.entries(P.quests.active)) {
    const q = questDef(id); if (!q) continue; const done = questDone(id);
    lines.push(`<div class="tq${done ? ' ok' : ''}"><b>${esc(q.title)}</b>${done ? `<span>Volte para ${esc(NPCS[q.giver].name)}</span>` : q.obj.map((o, i) => a.p[i] < o.n ? `<span>${esc(o.label)} ${a.p[i]}/${o.n}</span>` : '').join('')}</div>`);
    if (lines.length >= 2) break;
  }
  for (const c of P.contracts.active) { if (lines.length >= 3) break; lines.push(`<div class="tq${c.prog >= c.n ? ' ok' : ''}"><b>Contrato</b><span>${esc(c.label)} ${c.prog}/${c.n}</span></div>`); }
  for (const hu of (P.bounty && P.bounty.list) || []) { if (lines.length >= 4) break; if (hu.st === 'active' || hu.st === 'killed') lines.push(`<div class="tq${hu.st === 'killed' ? ' ok' : ''}"><b>Caçada</b><span>${esc(hu.name)} · ${hu.st === 'killed' ? 'volte à Caçadora Vera' : esc(REGIONS[hu.reg].name)}</span></div>`); }
  if (P.pend && P.pend.length && lines.length < 5) lines.push(`<div class="tq ok"><b>Recompensa</b><span>Escolha 1 de 3: abra Missões</span></div>`);
  if (!lines.length) { const av = QUESTS.find(q => questAvailable(q) && (!q.lvl || q.lvl <= P.lvl)); if (av) lines.push(`<div class="tq"><b>Nova missão</b><span>Fale com ${esc(NPCS[av.giver].name)} na vila</span></div>`); }
  /* ajuste 6/12/2026 (item 4): lista recolhível atrás do botão "Missões N"; progresso aparece numa linha por 3 s */
  const n = Object.keys(P.quests.active).length + P.contracts.active.length, ready = Object.keys(P.quests.active).some(id => questDef(id) && questDone(id)) || P.contracts.active.some(c => c.prog >= c.n);
  const b = $('trBtn'), lbl = n ? `Missões ${n}` : 'Missões'; if ($('trN').textContent !== lbl) $('trN').textContent = lbl; b.classList.toggle('ready', ready);
  b.hidden = !lines.length; const L = $('trList'); L.hidden = !G.trOpen || !lines.length;
  const h = lines.join(''); if (L.dataset.h !== h) { L.dataset.h = h; L.innerHTML = h; }
  // aviso rápido quando algo avança
  const prog = {};
  for (const [id, a] of Object.entries(P.quests.active)) { const q = questDef(id); if (!q) continue; q.obj.forEach((o, i) => { prog['q' + id + i] = [a.p[i], o.n, questDone(id) ? `${q.title}: volte para ${NPCS[q.giver].name}` : `${o.label} ${Math.min(a.p[i], o.n)}/${o.n}`, questDone(id)]; }); }
  P.contracts.active.forEach((c, i) => { prog['c' + c.label + i] = [c.prog, c.n, c.prog >= c.n ? `Contrato pronto: ${c.label}` : `${c.label} ${c.prog}/${c.n}`, c.prog >= c.n]; });
  const prev = G.trProg; G.trProg = prog;
  if (prev && !G.trOpen) for (const [k, v] of Object.entries(prog)) if (prev[k] && v[0] > prev[k][0]) {
    const f = $('trFlash'); f.hidden = false; f.textContent = v[2]; f.classList.toggle('ok', v[3]); f.style.animation = 'none'; void f.offsetWidth; f.style.animation = ''; clearTimeout(G.trFT); G.trFT = setTimeout(() => { f.hidden = true; }, 3000); break;
  }
}
G.toggleTracker = () => { G.trOpen = !G.trOpen; $('trFlash').hidden = true; renderTracker(); };

/* ---------- sobreposição: números, barras, nomes ---------- */
const ov = () => $('ov');
let OX = null, ODPR = 1;
function resizeOverlay() { const c = ov(); ODPR = Math.min(devicePixelRatio || 1, 2); c.width = innerWidth * ODPR; c.height = innerHeight * ODPR; OX = c.getContext('2d'); }
function drawOverlay(dt) {
  if (!OX) resizeOverlay(); const x = OX; x.setTransform(ODPR, 0, 0, ODPR, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight);
  if (G.mode !== 'play' || !G.scene) return;
  const cam = G.scene.cameras.main, z = cam.zoom / G.dpr, wv = cam.worldView;
  const S = (wx, wy) => ({ x: (wx - wv.x) * z, y: (wy - wv.y) * z, ok: wx > wv.x - 40 && wx < wv.right + 40 && wy > wv.y - 40 && wy < wv.bottom + 60 });
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const font = s => `${Math.round(Math.max(12, s * .85))}px Pixelify, monospace`; // mínimo 12 px na tela do celular
  const label = (t, X, Y, col, s = 16, stroke = '#1d1320') => { t = noLig(t); x.font = font(s); x.lineWidth = 4; x.strokeStyle = stroke; x.strokeText(t, X, Y); x.fillStyle = col; x.fillText(t, X, Y); };
  // NPCs e estações
  const m = G.map;
  for (const n of m.npcs) {
    const s = S(n.x * 16 + 8, n.y * 16); if (!s.ok) continue;
    const mark = npcMark(n.id);
    if (mark) label(mark, s.x, s.y - 20 * z + Math.sin(G.time * 5) * 3, mark === '?' ? '#7bd389' : '#feae34', 30);
    if (Math.hypot(n.x * 16 - P.x, n.y * 16 - P.y) < 70) label(NPCS[n.id].name, s.x, s.y - 2, '#fff3d6', 14);
  }
  for (const st of m.stations) { if (Math.hypot(st.x * 16 - P.x, st.y * 16 - P.y) > 60) continue; const s = S(st.x * 16 + 8, st.y * 16); label(st.key === 'quadro' ? 'Quadro de Contratos' : STATIONS[st.key].name, s.x, s.y - 2, '#feae34', 14); }
  for (const sg of m.signs) { if (Math.hypot(sg.x * 16 - P.x, sg.y * 16 - P.y) > 110) continue; const s = S(sg.x * 16 + 8, sg.y * 16 + 8); label('→ ' + sg.text, s.x, s.y, '#fff3d6', 16); label(sg.sub, s.x, s.y + 16, '#feae34', 13); }
  if (m.plots.length) m.plots.forEach((p, i) => { const st = plotState(i); if (st.empty || Math.hypot(p.x * 16 - P.x, p.y * 16 - P.y) > 90) return; const s = S(p.x * 16 + 8, p.y * 16); label(st.f >= 1 ? 'Pronto!' : `${Math.ceil(st.left / 60)} min`, s.x, s.y, st.f >= 1 ? '#7bd389' : '#fff3d6', 12); });
  // monstros: nome só do mais próximo (e de elites/raros) para não empilhar rótulos sobre o herói
  let near = null, nd = 120; for (const mb of G.mobs) { if (mb.dead || mb.state === 'hidden' || mb === G.boss) continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < nd) { nd = d; near = mb; } }
  let nearE = null, ne = 230; for (const mb of G.mobs) { if (mb.dead || mb.state === 'hidden' || !mb.elite) continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d < ne) { ne = d; nearE = mb; } } // só o elite mais próximo ganha nome (vários empilhavam)
  for (const mb of G.mobs) {
    if (mb.dead || !mb.sprite.visible || mb.state === 'hidden') continue; const d = Math.hypot(mb.x - P.x, mb.y - P.y); if (d > 230 || mb === G.boss) continue;
    if (!(mb.hp < mb.maxhp || mb.state !== 'idle' || d < 90 || mb.elite || mb.def.rare)) continue;
    const s = S(mb.x, mb.y - mb.h - 3); if (!s.ok) continue;
    const w = Math.max(28, mb.r * 3.4 * z * .55), f = clamp(mb.hp / mb.maxhp, 0, 1);
    x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - w / 2 - 1, s.y - 1, w + 2, 6);
    x.fillStyle = mb.state === 'wind' ? '#feae34' : '#e84537'; x.fillRect(s.x - w / 2, s.y, w * f, 4);
    if (mb.postureMax) { x.fillStyle = '#c0cbdc'; x.fillRect(s.x - w / 2, s.y + 5, w * mb.posture / mb.postureMax, 2); }
    if (mb === near || mb === nearE || mb.def.rare) { const dl = mb.lvl - P.lvl, col = mb.elite || mb.def.rare ? '#feae34' : dl >= 5 ? '#ff6a5a' : dl >= 3 ? '#ffb547' : dl <= -4 ? '#9a9aa6' : '#fff3d6'; const tx = `${mb.def.name} ${mb.lvl}${mb.elite ? ' · ' + Object.keys(mb.elite).map(a => AFFIX[a][0]).join(', ') : ''}`; label(tx, s.x, s.y - 3, col, 13); x.font = font(13); const tw = x.measureText(noLig(tx)).width; x.fillStyle = '#1d1320'; x.fillRect(s.x - tw / 2 - 11, s.y - 12, 8, 8); x.fillStyle = MTYPE[(mb.soaked > 0 ? 'agua' : mb.def.tp)][1]; x.fillRect(s.x - tw / 2 - 10, s.y - 11, 6, 6); }
  }
  // números flutuantes
  if (G.settings.nums) for (let i = G.floats.length - 1; i >= 0; i--) {
    const f = G.floats[i]; f.t += dt; if (f.t > f.life) { G.floats.splice(i, 1); continue; }
    const s = S(f.x + f.dx * f.t, f.y - f.t * 22); if (!s.ok) continue;
    x.globalAlpha = 1 - Math.pow(f.t / f.life, 2); label(f.txt, s.x, s.y, f.col, 18 * f.s * (1 + .3 * Math.max(0, .12 - f.t) / .12)); x.globalAlpha = 1;
  } else G.floats.length = 0;
  // XP e coletas: presos à cabeça do herói, sobem e somem
  const hs = S(P.x, P.y - 24);
  for (let i = G.pops.length - 1; i >= 0; i--) {
    const p = G.pops[i]; p.t += dt; if (p.t > p.life) { G.pops.splice(i, 1); continue; }
    const k = p.t / p.life, row = G.pops.length - 1 - i;
    x.globalAlpha = k < .6 ? 1 : 1 - (k - .6) / .4; label(p.txt, hs.x, hs.y - row * 15 - k * 16, p.col, p.xp ? 20 : 15); x.globalAlpha = 1;
  }
  if (P.casting) { const c = P.casting, s = S(P.x, P.y + 4), w = 40; x.fillStyle = 'rgba(20,14,22,.85)'; x.fillRect(s.x - w / 2 - 1, s.y - 1, w + 2, 7); x.fillStyle = '#b9b2ff'; x.fillRect(s.x - w / 2, s.y, w * Math.min(1, c.t / c.T), 5); label(SK[c.id].name, s.x, s.y + 18, '#e4dcff', 12); }
  offscreenArrows(x, S, wv, z);
  advOverlay(x, S, z, label); // setas e marcas das missões com mecânica, eventos e alvos do Quadro
}
/* setas na borda: inimigos fora da tela que estão atacando o herói */
function offscreenArrows(x, S, wv, z) {
  const W = innerWidth, H = innerHeight;
  for (const m of G.mobs) {
    if (m.dead || m.state === 'idle' || m.state === 'return' || m.state === 'hidden' || m.dp > 320) continue;
    if (m.x > wv.x && m.x < wv.right && m.y > wv.y && m.y < wv.bottom) continue;
    const s = S(m.x, m.y - 6), cx = W / 2, cy = H / 2, a = Math.atan2(s.y - cy, s.x - cx);
    const px = clamp(s.x, 26, W - 26), py = clamp(s.y, 60, H - 26);
    x.save(); x.translate(px, py); x.rotate(a); x.globalAlpha = m.state === 'wind' ? 1 : .75;
    x.fillStyle = m.state === 'wind' ? '#ff4d3d' : '#feae34'; x.strokeStyle = '#1d1320'; x.lineWidth = 3;
    x.beginPath(); x.moveTo(12, 0); x.lineTo(-7, -8); x.lineTo(-3, 0); x.lineTo(-7, 8); x.closePath(); x.stroke(); x.fill(); x.restore();
  }
}
/* marca da missão sobre o NPC: '?' pronta para entregar, '!' nova, '…' só conversar */
function npcMark(id) { if (id === 'vera' && P.bounty && P.bounty.list.some(h => h.st === 'killed')) return '?'; const q = questsFor(id); return q.act.some(a => questDone(a.id) && (a.giver === id)) ? '?' : q.av.some(a => !a.lvl || a.lvl <= P.lvl) ? '!' : q.act.some(a => a.obj.some((o, i) => o.t === 'talk' && o.npc === id && P.quests.active[a.id].p[i] < o.n)) ? '…' : ''; }
const contractReady = () => P.contracts.active.some(c => c.prog >= c.n) || P.daily.list.some(c => !c.claimed && c.prog >= c.n);
/* minimapa */
let miniBase = null, miniId = null; // guarda o próprio mapa: a masmorra muda a cada entrada e tem o mesmo id
function drawMini() {
  const c = $('mini'), x = c.getContext('2d'), m = G.map, S = c.width;
  if (miniId !== m) {
    miniId = m; miniBase = document.createElement('canvas'); miniBase.width = m.w; miniBase.height = m.h; const b = miniBase.getContext('2d'), img = b.createImageData(m.w, m.h);
    const MC = { mina: { solid: [30, 32, 44], ground: [120, 96, 70], path: [120, 96, 70] }, templo: { solid: [40, 36, 46], ground: [150, 120, 84], path: [150, 120, 84] }, deserto: { solid: [150, 96, 52], ground: [226, 160, 96], path: [244, 210, 150] }, vulcao: { water: [235, 110, 40], solid: [48, 40, 38], ground: [96, 84, 72], path: [120, 100, 80] } }[m.biome] || {};
    for (let i = 0; i < m.w * m.h; i++) { const col = m.water[i] ? MC.water || [70, 140, 200] : m.solid[i] ? MC.solid || (m.id === 'mina' ? [30, 32, 44] : [44, 86, 52]) : m.path[i] ? MC.path || [190, 150, 100] : MC.ground || (m.id === 'mina' ? [120, 96, 70] : [110, 170, 90]); img.data.set([...col, 255], i * 4); }
    b.putImageData(img, 0, 0);
  }
  const k = S / 44, cx = P.x / 16, cy = P.y / 16;
  x.imageSmoothingEnabled = false; x.fillStyle = '#1d1320'; x.fillRect(0, 0, S, S);
  x.drawImage(miniBase, cx - 22, cy - 22, 44, 44, 0, 0, S, S);
  const dot = (wx, wy, col, r = 2) => { const X = (wx / 16 - cx + 22) * k, Y = (wy / 16 - cy + 22) * k; if (X < 0 || Y < 0 || X > S || Y > S) return; x.fillStyle = col; x.fillRect(X - r, Y - r, r * 2, r * 2); };
  for (const e of m.exits) dot(e.x * 16, e.y * 16, '#feae34', 4);
  if (m.waystone) dot(m.waystone.x * 16, m.waystone.y * 16, '#75e3ff', 3);
  if (m.dgIn) dot(m.dgIn.x * 16, m.dgIn.y * 16, '#ff8a3a', 3); if (m.dgOut) dot(m.dgOut.x * 16, m.dgOut.y * 16, '#75e3ff', 3); if (m.dgOut2) dot(m.dgOut2.x * 16, m.dgOut2.y * 16, '#75e3ff', 3);
  for (const Lv of m.levers || []) if (!Lv.on) dot(Lv.x * 16, Lv.y * 16, '#9fe2ff', 2); for (const c of m.chests || []) if (!c.open) dot(c.x * 16, c.y * 16, '#feae34', 3);
  /* missões no minimapa (ajuste 6/12): verde piscando = pronta para entregar; amarelo = missão nova */
  const blink = Math.sin(G.time * 4) > -.3;
  for (const n of m.npcs) { const q = npcMark(n.id); if (q === '?') { if (blink) dot(n.x * 16, n.y * 16, '#3fe06a', 4); } else if (q === '!') dot(n.x * 16, n.y * 16, '#feae34', 3); else dot(n.x * 16, n.y * 16, '#fff3d6', 2); }
  for (const st of m.stations) if (st.key === 'quadro' && contractReady() && blink) dot(st.x * 16, st.y * 16, '#3fe06a', 4);
  for (const mb of G.mobs) if (!mb.dead && mb.state !== 'hidden') dot(mb.x, mb.y, mb.def.boss ? '#ff00ff' : mb.phylOf ? '#b070ff' : mb.elite || mb.def.rare ? '#feae34' : mb.state !== 'idle' ? '#ff4a3a' : '#e8a0a0', mb.def.boss ? 4 : mb.phylOf ? 3 : 2);
  if (m.arena && !G.boss) dot(m.arena.x * 16, m.arena.y * 16, '#9b4ca3', 3);
  x.fillStyle = '#fff'; x.fillRect(S / 2 - 3, S / 2 - 3, 6, 6); x.strokeStyle = '#1d1320'; x.strokeRect(S / 2 - 3, S / 2 - 3, 6, 6);
}

/* ---------- painéis ---------- */
G.panel = null; let pArg = null, pTab = {};
G.openPanel = (k, arg) => {
  if (G.mode !== 'play' || P.dead) return;
  G.cancelChannel('silent'); G.panel = k; pArg = arg; G.paused = true; G.atkHeld = false; G.joy.id = null; G.joy.x = G.joy.y = 0;
  $('dialog').hidden = true; $('panel').hidden = false; document.body.classList.add('pop'); renderPanel(); sfx('open');
};
G.closeAll = () => { document.body.classList.remove('pop'); G.panel = null; $('panel').hidden = true; $('dialog').hidden = true; if (G.mode === 'play') G.paused = false; sfx('close'); renderTracker(); };
function renderPanel() {
  const body = $('pBody'), sc = body.scrollTop;
  const f = { bag: pBag, char: pChar, quests: pQuests, map: pMap, menu: pMenu, station: pStation, contracts: pContracts, shop: pShop, plot: pPlot, dungeon: pDungeon, dgend: pDgEnd, choice: pChoice, hunts: pHunts }[G.panel];
  if (f) f(); body.scrollTop = sc;
}
const tabs = (key, list) => { const cur = pTab[key] || list[0][0]; pTab[key] = cur; return `<div class="tabs">${list.map(([k, l]) => `<button type="button" class="tab${cur === k ? ' on' : ''}" data-tab="${key}:${k}">${l}</button>`).join('')}</div>`; };
const head = (t, sub) => { $('pTitle').textContent = t; $('pSub').innerHTML = sub || `${ic('T:93')} ${fmt(P.gold)}`; };
const matChips = (cost, mult = 1) => Object.entries(cost).map(([k, v]) => { const h = P.bag[k] || 0, n = v * mult; return `<span class="chip${h < n ? ' miss' : ''}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ${h}/${n}</span>`; }).join('');
/* diferença de atributos entre dois itens (verde sobe, vermelho desce) */
const statDiff = (s, cs) => [...new Set([...Object.keys(s), ...Object.keys(cs)])].map(k => { const v = (s[k] || 0) - (cs[k] || 0); if (Math.abs(v) < .001) return ''; return `<span class="${v > 0 ? 'up' : 'dn'}">${v > 0 ? '+' : ''}${['crit', 'spd', 'ls'].includes(k) ? (v * 100).toFixed(1) + '%' : k === 'mpr' ? v.toFixed(1) : Math.round(v)} ${stName[k]}</span>`; }).join(' ');
/* forja: compara a peça (qualidade Comum, sem aprimoramento) com a equipada no mesmo espaço */
const forgeCmp = g => { const cur = itemByUid(P.eq[g.slot]); if (!cur) return '<div class="sts small"><span class="up">Espaço vazio: qualquer peça ajuda</span></div>'; const d = statDiff(g.st, gearStats(cur)); return `<div class="sts small">Comum × equipado: ${d || 'igual'}</div>`; };
function gearCard(it, actions) {
  const g = GEAR[it.key], cur = itemByUid(P.eq[g.slot]); const s = gearStats(it), cs = cur && cur !== it ? gearStats(cur) : null;
  const diff = cs ? statDiff(s, cs) : '';
  const ns = socketCount(it), gems = ns ? `<div class="chips">${[...Array(ns).keys()].map(i => { const gm = it.gems && it.gems[i]; return gm ? `<span class="chip">${ic(ITEMS[gm].icon)}${esc(ITEMS[gm].name)}</span>` : '<span class="chip miss">◇ encaixe livre</span>'; }).join('')}</div>` : '';
  const extra = (g.unique ? `<div class="meta uq">Único de ${esc(MOBS[g.unique].name)}: ${esc(UNIQ_FX[g.fx])}</div>` : '') + (it.perks && it.perks.length ? `<div class="meta">${it.perks.map((p, i) => (it.plus || 0) >= 3 * (i + 1) ? `<b>${PERKS[p].name}</b> ${PERKS[p].desc}` : `<s>${PERKS[p].name}</s> (inativo até +${3 * (i + 1)})`).join(' · ')}</div>` : '') + (g.sx ? sxCardInfo(g) : '') + (g.set ? `<div class="meta set">${esc(setName(g.set))}: 2 peças ${stList(SET_FAM[g.setFam].b2(g.tier))} · 3 peças ${stList(Object.fromEntries(Object.entries(SET_FAM[g.setFam].b3(g.tier)).filter(([k]) => k !== 'setPerk')))}, ${esc(SET_FAM[g.setFam].perk)}</div>` : '');
  return `<div class="card">${ic(g.icon, 'big fr ' + (g.unique ? 'fu' : 'f' + it.q))}<div class="cb"><h4 class="${g.unique ? 'qu' : QUALITY[it.q][2]}">${it.lock ? ic('i_SilverKey', 'lk') : ''}${esc(g.name)}${it.plus ? ' +' + it.plus : ''}</h4><div class="meta">${QUALITY[it.q][0]} · ${SLOTS.find(s => s[0] === g.slot)[1]} · Nv ${g.lvl}${g.cls ? ' · ' + CLASSES[g.cls].name : ''}</div><div class="sts">${stList(s)}</div>${diff ? `<div class="sts small">${diff}</div>` : ''}${gems}${extra}<div class="row">${actions}</div></div></div>`;
}
/* grupos da aba Materiais (ajuste 10/12/2026, item 7) */
const BOSS_MATS = ['coroa_gosma', 'glandula', 'coracao_golem', 'olho_mae', 'filacterio', 'essencia_antiga', 'fragmento_reliquia', 'pedra_protecao', 'olho_ciclope', 'coracao_brasa'];
const MAT_GROUPS = [
  ['Relíquias de chefe e especiais', k => BOSS_MATS.includes(k)],
  ['Ingredientes', k => ITEMS[k].cat === 'ing'],
  ['Minérios e lingotes', k => /^(pedra|cobre|ferro|prata|cristal|runico|ouro|obsidiana)$|^lingote_/.test(k)],
  ['Madeiras e tábuas', k => /^(madeira|carvalho)|^tabua/.test(k)],
  ['Fibras, tecidos e couros', k => /^(algodao|linho|teia|escama|pele_lobo)$|^(tecido_|couro)/.test(k)],
  ['Partes de monstros', () => true]
];
const matGroup = k => (MAT_GROUPS.find(([, t]) => t(k)) || MAT_GROUPS[MAT_GROUPS.length - 1])[0];
/* para que serve cada material: receitas, pratos e aprimoramento */
let USES = null;
function matUses(id) {
  if (!USES) {
    USES = {}; const add = (k, txt) => { const l = USES[k] = USES[k] || []; if (!l.includes(txt)) l.push(txt); };
    for (const r of Object.values(RECIPES)) { const nm = r.gear ? GEAR[r.out].name : r.tool ? `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}` : ITEMS[r.out] ? ITEMS[r.out].name : r.out; for (const k of Object.keys(r.cost)) add(k, `${nm} (${STATIONS[r.station] ? STATIONS[r.station].name : r.station})`); }
    for (const d of Object.values(DISHES)) for (const k of Object.keys(d.ing)) add(k, `${d.name} (Cozinha)`);
    for (const g of Object.values(GEAR)) if (g.mat) add(g.mat, g.unique ? 'aprimorar equipamentos únicos (Forja)' : 'aprimorar equipamentos (Forja)');
    add('pedra_protecao', 'garantir um aprimoramento sem risco (Forja)');
  }
  return USES[id] || [];
}
function pBag() {
  head('Bolsa', `${ic('T:93')} ${fmt(P.gold)} · ${ic('i_SilverCoin')} ${P.marks || 0} Marcas`); const t = pTab.bag || 'eq';
  let h = tabs('bag', [['eq', 'Equipamento'], ['it', 'Itens'], ['mat', 'Materiais'], ['col', 'Coleção']]);
  if (t === 'eq') {
    h += '<div class="grid2"><section><h3>Equipado</h3><div class="slots">';
    for (const [s, l] of SLOTS) { const it = itemByUid(P.eq[s]); h += `<button type="button" class="slot" data-uneq="${s}">${it ? ic(GEAR[it.key].icon, 'fr ' + (GEAR[it.key].unique ? 'fu' : 'f' + it.q)) : '<span class="ico empty"></span>'}<span><i>${l}</i><b class="${it ? QUALITY[it.q][2] : ''}">${it ? esc(GEAR[it.key].name) + (it.plus ? ' +' + it.plus : '') : 'Vazio'}</b><small>${it ? stList(gearStats(it)) : 'Forje na vila'}</small></span></button>`; }
    h += `</div><p class="note">Toque num item equipado para removê-lo. A arma não pode ficar vazia.</p><h3>Ferramentas</h3><div class="chips">${Object.entries(TOOLS).map(([k, T]) => `<span class="chip">${ic(T.icon)}${P.tools[k] ? `${T.name} ${T.tiers[P.tools[k] - 1]}` : `${T.name}: não tem`}</span>`).join('')}</div></section><section><h3>Guardados (${P.gear.filter(g => !Object.values(P.eq).includes(g.uid)).length})</h3><div class="cards">`;
    const free = P.gear.filter(g => !Object.values(P.eq).includes(g.uid)).sort((a, b) => GEAR[b.key].tier - GEAR[a.key].tier);
    if (!free.length) h += '<p class="note">Nada guardado. Forje equipamentos na vila ou derrote elites e chefes.</p>';
    const inf = inferiorGear(); if (inf.length) h += `<div class="row">${btn(`Desmontar inferiores (${inf.length})`, 'data-salvinf="1"', 'ghost')}<span class="note">Comum ou Bom, 5+ níveis abaixo do seu. Nunca mexe em conjunto, único, aprimorado ou trancado.</span></div>`;
    for (const it of free) { const g = GEAR[it.key], ok = (!g.cls || g.cls === P.cls) && P.lvl >= g.lvl; h += gearCard(it, btn('Equipar', `data-eq="${it.uid}"`, '', !ok) + (g.cost && !it.lock ? btn('Desmontar', `data-salv="${it.uid}"`, 'ghost') : '') + btn(it.lock ? 'Destrancar' : 'Trancar', `data-lock="${it.uid}"`, 'ghost sm')); }
    h += '</div></section></div>';
  } else if (t === 'col') { h += sxCollection();
  } else if (t === 'it') {
    const keys = Object.keys(P.bag).filter(k => { const d = itemDef(k); return d && ['pot', 'dish', 'misc', 'seed'].includes(d.cat); });
    h += '<div class="cards">';
    if (!keys.length) h += '<p class="note">Sem itens usáveis. Poções vêm da alquimia ou da loja; pratos, da cozinha.</p>';
    for (const k of keys) { const d = itemDef(k); const act = d.cat === 'pot' ? btn('Usar', `data-use="${k}"`) : d.cat === 'dish' ? btn('Comer', `data-eat="${k}"`) : k === 'kit_fogueira' ? btn('Acender aqui', 'data-fire="1"') : ''; h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(itemName(k))} ×${P.bag[k]}</h4><div class="meta">${esc(d.desc || (d.cat === 'dish' ? DISHES[d.dish].txt + ` · ${Math.round(DISHES[d.dish].dur * FOODQ[d.q][2] / 60)} min${d.q ? ` · efeito ×${FOODQ[d.q][1]}` : ''}` : d.cat === 'seed' ? 'Plante nos canteiros da Fazendeira Ana.' : ''))}</div><div class="row">${act}</div></div></div>`; }
    h += '</div>';
  } else {
    const mats = Object.keys(P.bag).filter(k => { const d = itemDef(k); return d && (d.cat === 'mat' || d.cat === 'ing'); }).sort((a, b) => ITEMS[a].name.localeCompare(ITEMS[b].name));
    if (!mats.length) h += '<p class="note">Colete recursos e derrote monstros.</p>';
    const sel = pTab.mat && P.bag[pTab.mat] ? pTab.mat : null;
    if (sel) { const d = ITEMS[sel], v = Math.floor(d.value * SELL), u = matUses(sel); h += `<div class="card matd">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} ×${P.bag[sel]}</h4><div class="meta"><b>Serve para:</b> ${u.length ? esc(u.slice(0, 6).join(' · ')) + (u.length > 6 ? ` e mais ${u.length - 6}` : '') : 'vender na loja'}</div>${d.desc ? `<div class="meta">${esc(d.desc)}</div>` : ''}<div class="row">${v >= 1 ? btn(`Vender 1 (${v})`, `data-sell="${sel}" data-v="${v}"`) + btn(`Vender tudo (${v * P.bag[sel]})`, `data-sellall="${sel}" data-v="${v}"`, 'ghost') : ''}${btn('Fechar', 'data-mat=""', 'ghost sm')}</div><p class="note">A loja paga 25% e compra até ${sellCap()} de ouro por dia (hoje ainda ${sellRoom()}).</p></div></div>`; }
    for (const [gn, test] of MAT_GROUPS) {
      const ks = mats.filter(k => matGroup(k) === gn); if (!ks.length) continue;
      h += `<h3 class="mgrp">${gn}</h3><div class="chips mats">${ks.map(k => `<button type="button" class="chip${k === sel ? ' on' : ''}" data-mat="${k}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ×${P.bag[k]}</button>`).join('')}</div>`;
    }
  }
  $('pBody').innerHTML = h;
}
function pChar() {
  head(P.name, `${CLASSES[P.cls].name} · Nv ${P.lvl} · ${DIFFS[P.diff].name}${P.title ? ` · <span class="ttl">${esc(achvName(P.title))}</span>` : ''}`); const t = pTab.char || 'attr';
  let h = tabs('char', [['attr', `Atributos${P.free ? ` (${P.free})` : ''}`], ['tree', `Habilidades${P.points ? ` (${P.points})` : ''}`], ['prof', 'Profissões'], ['best', 'Bestiário'], ['achv', 'Conquistas']]);
  if (t === 'attr') {
    const A = P.st.A, S = P.st;
    h += `<div class="grid2"><section><h3>Atributos · ${P.free} ponto(s) livre(s)</h3><div class="attrs">`;
    for (const [k, [n, d]] of Object.entries(ATTRS)) h += `<div class="attr"><b>${k}</b><span><i>${n}</i><small>${d}</small></span><em>${Math.round(A[k])}</em>${btn('+1', `data-attr="${k}"`, 'sm', !P.free)}${btn('+5', `data-attr5="${k}"`, 'sm ghost', P.free < 5)}</div>`;
    const cost = 40 * P.lvl;
    h += `</div><div class="row">${btn(`Redistribuir (${cost} ouro)`, 'data-respec="1"', 'ghost', P.gold < cost)}</div></section><section><h3>Combate</h3><dl class="stats">
      <div><dt>Vida</dt><dd>${S.hp}</dd></div><div><dt>${CLASSES[P.cls].res}</dt><dd>${S.mp}</dd></div>
      <div><dt>ATK (físico)</dt><dd>${Math.round(S.atk)}</dd></div><div><dt>ATKM (mágico)</dt><dd>${Math.round(S.atkm)}</dd></div>
      <div><dt>DEF (física)</dt><dd>${Math.round(S.def)}</dd></div><div><dt>RES (mágica)</dt><dd>${Math.round(S.res)}</dd></div>
      <div><dt>Crítico</dt><dd>${(S.crit * 100).toFixed(1)}%</dd></div><div><dt>Dano crítico</dt><dd>${Math.round(S.critDmg * 100)}%</dd></div>
      <div><dt>Vel. de ataque</dt><dd>${S.aspd.toFixed(2)}×</dd></div><div><dt>Movimento</dt><dd>${(S.spd / 16).toFixed(1)} m/s</dd></div>
      <div><dt>Esquiva</dt><dd>${(S.dodge * 100).toFixed(1)}%</dd></div><div><dt>Regeneração de ${CLASSES[P.cls].res.toLowerCase()}</dt><dd>${S.mpr.toFixed(2).replace('.', ',') + '/s' + (P.cls === 'mag' ? '' : ' +')}</dd></div>
      ${S.ls ? `<div><dt>Roubo de vida</dt><dd>${(S.ls * 100).toFixed(0)}%</dd></div>` : ''}<div><dt>XP</dt><dd>${fmt(P.xp)} / ${fmt(xpNeed(P.lvl))}</dd></div>
    </dl><p class="note">Dano físico usa ATK e é reduzido pela DEF do alvo. Dano mágico usa ATKM e é reduzido pela RES. ${P.cls === 'mag' ? 'Suas magias usam ATKM.' : 'Seus ataques usam ATK.'}${P.cls === 'esp' ? ' <b>Vigor (+):</b> além do valor por segundo, +4 a cada golpe que acerta e +2 a cada golpe recebido.' : P.cls === 'arq' ? ' <b>Foco (+):</b> além do valor por segundo, +1,5 a cada tiro básico que acerta (3 no crítico).' : ''}</p><p class="note"><b>Passiva de classe — ${esc(CLASSES[P.cls].passive[0])} (nível ${rankOf(CLASSES[P.cls].cp)}/${MAXR}):</b> ${esc(SK[CLASSES[P.cls].cp].desc(rankOf(CLASSES[P.cls].cp)))}</p></section></div>`;
  } else if (t === 'tree') {
    const tr = TREES[P.cls], C = CLASSES[P.cls]; let sel = pTab.node; if (!sel || !SK[sel] || !tr.some(o => o.id === sel)) sel = tr[0].id;
    const X = b => 26 + b * 30, Y = r => 42 + (r + 1) * 88 + (r >= 0 ? 36 : 0);
    let lines = ''; for (const n of tr) { const qs = n.req || (n.r === 0 ? [C.cp] : []); for (const q of qs) { const a = tr.find(o => o.id === q), on = rankOf(q) > 0 && rankOf(n.id) > 0; lines += `<line x1="${X(a.b)}%" y1="${Y(a.r)}" x2="${X(n.b)}%" y2="${Y(n.r)}" stroke="${on ? '#feae34' : '#a08a72'}" stroke-width="3" ${n.r === 0 ? 'stroke-dasharray="4 5"' : ''}/>`; } }
    h += `<div class="treewrap"><div class="tree" style="height:${Y(3) + 52}px"><svg class="lines">${lines}</svg>`;
    C.branches.forEach((nm, b) => h += `<span class="branch" style="left:${X(b)}%;top:${Y(0) - 62}px">${esc(nm)}</span>`);
    ['Nv 1', 'Nv 4', 'Nv 8', 'Nv 15'].forEach((l, i) => h += `<span class="tier" style="top:${Y(i) - 8}px">${l}</span>`);
    for (const n of tr) { const s = SK[n.id], r = rankOf(n.id), av = canLearn(n) === true; h += `<button type="button" class="node${s.passive ? ' pas' : ''}${n.key ? ' key' : ''}${r ? ' has' : ''}${av ? ' av' : ''}${sel === n.id ? ' sel' : ''}" data-node="${n.id}" style="left:${X(n.b)}%;top:${Y(n.r)}px"><span class="ring">${ic(s.icon)}</span><span class="nm">${esc(s.name)}</span><span class="rk">${r}/${MAXR}${!s.passive && r ? ' · M' + mastery(n.id).l : ''}</span></button>`; }
    h += '</div>';
    const n = tr.find(o => o.id === sel), s = SK[sel], r = rankOf(sel), can = canLearn(n);
    h += `<div class="detail"><span class="kind">${n.cp ? 'Passiva de classe' : s.passive ? 'Passiva' : `Ativa · ${s.cost} ${C.res.toLowerCase()} · recarga ${s.cd} s${CAST_T[sel] ? ` · conjuração ${castTime(sel).toFixed(2).replace('.', ',')} s (dá para andar)` : ''}${s.dmg ? ' · ' + (s.dmg === 'mag' ? 'dano mágico' : s.dmg === 'mista' ? 'dano misto' : 'dano físico') : ''}`}${n.key ? ' · habilidade-chave (só 1 por personagem)' : ''}</span><h4>${esc(s.name)}</h4><p>${esc(s.desc(Math.max(1, r)))}</p>${s.el && elText(s.el) ? `<p class="note" style="color:${EL[s.el][1]}">Elemento ${esc(EL[s.el][0])}: ${esc(elText(s.el))}.</p>` : ''}${r && r < MAXR ? `<p class="nx">Próximo nível: ${esc(s.desc(r + 1))}</p>` : ''}`;
    if (!s.passive) { const m = mastery(sel); h += `<div class="mbar">Maestria ${m.l}/10 · ${m.l > 1 ? `+${(m.l - 1) * 5}% de dano, +${(m.l - 1) * 4}% de área, −${((m.l - 1) * 2.5).toFixed(1).replace('.', ',')}% de recarga` : 'sem bônus ainda'}${mTier(sel) ? ` · visual ${M_TIER[mTier(sel)]}` : ''}<div class="bar"><i style="width:${m.l >= 10 ? 100 : 100 * m.x / mNeed(m.l)}%"></i></div>${m.l < 10 ? `Use mais ${mNeed(m.l) - m.x}× para subir` : 'Maestria máxima'}</div>`;
      if (M10[sel]) h += `<p class="note"${m.l >= 10 ? ' style="color:#2c6e3f"' : ''}><b>Efeito de Mestre (maestria 10):</b> ${esc(M10[sel])}${m.l >= 10 ? ' — ativo' : ''}.</p>`; }
    h += btn(r ? 'Melhorar (1 ponto)' : 'Aprender (1 ponto)', `data-learn="${sel}"`, '', can !== true) + (can !== true ? `<p class="note">${esc(can)}</p>` : '');
    if (!s.passive && r) { const bar = P.bar || []; h += `<div class="row">Botão: ${[0, 1, 2, 3, 4].map(i => btn(String(i + 1), `data-bar="${sel}|${i}"`, bar[i] === sel ? 'ok' : '', bar[i] === sel)).join('')}</div>`; }
    const bm = mastery('basic'); h += `<div class="mbar">${esc(C.basic.name)} (ataque básico) · Maestria ${bm.l}/10<div class="bar"><i style="width:${bm.l >= 10 ? 100 : 100 * bm.x / mNeed(bm.l)}%"></i></div></div></div></div>`;
    const rc = resetCost(); h += `<div class="row">${btn(`Redefinir habilidades (${rc ? fmt(rc) + ' de ouro' : 'grátis desta vez'})`, 'data-resettree="1"', '', P.gold < rc)}<span class="note">Devolve todos os pontos de habilidade. Pontos livres: ${P.points}.</span></div>`;
  } else if (t === 'achv') {
    h += achvTab();
  } else if (t === 'prof') {
    h += '<div class="cards">';
    for (const [k, n] of Object.entries(PROFS)) { const p = prof(k); h += `<div class="card"><div class="cb"><h4>${n} · nível ${p.l}/${PROF_MAX}</h4><div class="bar"><i style="width:${p.l >= PROF_MAX ? 100 : 100 * p.x / pNeed(p.l)}%"></i></div><div class="meta">${{ lenhador: 'Corte árvores com o machado.', mineracao: 'Quebre rochas e veios com a picareta.', coleta: 'Colha plantas com a foice e cuide da horta.', pesca: 'Pesque onde a água ondula.', esfolar: 'Esfole o corpo de rato, javali, toupeira, lobos e crocodilo para tirar couro, pele e escama (só sobe esfolando).', forja: 'Sobe ao forjar e reforçar; melhora a qualidade dos equipamentos.', culinaria: 'Sobe ao cozinhar; melhora a qualidade dos pratos.' }[k]}</div><div class="meta"><b>Agora:</b> ${profBonusTxt(k)}.</div>${Object.entries(PROF_MS[k] || {}).map(([l, t]) => `<div class="meta${p.l >= +l ? ' ms-ok' : ''}">Nível ${l}: ${esc(t)}${p.l >= +l ? ' (ativo)' : ''}</div>`).join('')}</div></div>`; }
    h += '</div>';
  } else {
    h += '<div class="cards">';
    for (const [k, d] of Object.entries(MOBS)) {
      const n = P.best[k] || 0; if (!n) { h += `<div class="card unk"><span class="ico big empty"></span><div class="cb"><h4>???</h4><div class="meta">Ainda não derrotado.</div></div></div>`; continue; }
      h += `<div class="card">${ic(d.ico || d.spr, 'big')}<div class="cb"><h4>${esc(d.name)} · ${n} abate(s)</h4><div class="meta">${esc(d.tip || '')}</div><div class="sts"><b style="color:${MTYPE[d.tp][1]}">● ${MTYPE[d.tp][0]}</b>${typeText(d.tp) ? ' · ' + typeText(d.tp) : ''}</div>${n >= 10 ? `<div class="sts">DEF ${d.def} · RES ${d.res}${d.dmg === 'mag' ? ' · ataca com magia' : ''}</div>` : '<div class="sts small">10 abates revelam DEF e RES.</div>'}${n >= 30 ? `<div class="chips">${d.drops.filter(([i]) => !(HIDE[k] && i === HIDE[k][0])).map(([i]) => `<span class="chip">${ic(ITEMS[i].icon)}${esc(ITEMS[i].name)}</span>`).join('')}</div>` : '<div class="sts small">30 abates revelam os drops.</div>'}${HIDE[k] ? `<div class="sts small">Esfolar o corpo: ${esc(ITEMS[HIDE[k][0]].name)}</div>` : ''}</div></div>`;
    }
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
function canLearn(n) {
  const r = P.ranks[n.id] || 0; if (r >= MAXR) return 'Nível máximo.'; if (P.lvl < n.lvl) return `Requer personagem nível ${n.lvl}.`;
  if (n.req) { const ok = n.any ? n.req.some(q => (P.ranks[q] || 0) > 0) : n.req.every(q => (P.ranks[q] || 0) > 0); if (!ok) return `Requer ${n.req.map(q => SK[q].name).join(n.any ? ' ou ' : ' e ')}.`; }
  if (n.key && !(P.ranks[n.id] > 0) && TREES[P.cls].some(o => o.key && o.id !== n.id && (P.ranks[o.id] || 0) > 0)) return 'Só 1 habilidade-chave (nível 15) por personagem. Use "Redefinir habilidades" para trocar.';
  if (P.points < 1) return 'Sem pontos. Suba de nível.'; return true;
}
function pQuests() {
  head('Missões', `Reputação: ${REP[repLevel()][1]} (${P.rep})`);
  let h = P.pend && P.pend.length ? `<div class="row">${btn(`Escolher recompensa (${P.pend.length})`, 'data-fn="pend"')}</div>` : '';
  const act = Object.keys(P.quests.active);
  h += '<h3>Em andamento</h3>' + (act.length ? '' : '<p class="note">Nenhuma missão ativa. Procure NPCs com "!" na vila.</p>');
  for (const id of act) { const q = questDef(id), a = P.quests.active[id]; h += `<div class="card">${ic(NPCS[q.giver].spr, 'big')}<div class="cb"><h4><span class="stars">${stars(questStars(q))}</span> ${esc(q.title)}${q.ch ? ` <span class="tag">Cap. ${q.ch}</span>` : ''}${recTag(bossRecLvl(q))}</h4><div class="meta">${esc(NPCS[q.giver].name)} · ${questRewTxt(q, a)}</div>${q.obj.map((o, i) => `<div class="obj${a.p[i] >= o.n ? ' ok' : ''}">${a.p[i] >= o.n ? '✔' : '•'} ${esc(o.label)} ${a.p[i]}/${o.n}</div>`).join('')}<div class="sts small">Recompensa: ${(qp => `${fmt(qp.xp)} XP · ${fmt(qp.gold)} ouro`)(questPay(q, a))}${q.rew.items ? ' · itens' : ''}</div></div></div>`; }
  h += '<h3>Contratos ativos</h3>' + (P.contracts.active.length ? P.contracts.active.map(c => { const p = contractPay(c); return `<div class="obj${c.prog >= c.n ? ' ok' : ''}">• ${esc(c.label)} ${c.prog}/${c.n} · ${fmt(p.xp)} XP · ${p.gold} ouro${recTag(contractRecLvl(c))}</div>`; }).join('') : '<p class="note">Pegue contratos no quadro do Guarda Rui.</p>');
  const avail = QUESTS.filter(q => questAvailable(q));
  h += '<h3>Disponíveis</h3>' + (avail.length ? avail.map(q => `<div class="obj">${q.lvl && q.lvl > P.lvl ? '🔒' : '!'} ${esc(q.title)} · ${esc(NPCS[q.giver].name)}${q.lvl && q.lvl > P.lvl ? ` (nível ${q.lvl})` : ''}${recTag(bossRecLvl(q))}</div>`).join('') : '<p class="note">Nada novo por enquanto.</p>');
  h += `<h3>Concluídas: ${Object.keys(P.quests.done).length} de ${QUESTS.length}</h3>`;
  $('pBody').innerHTML = h;
}
function pMap() {
  const t = pTab.map || 'ways'; head('Mapa', t === 'mundo' ? 'Mundo de Pedravale' : 'Pedras-guia');
  let h = tabs('map', [['ways', 'Pedras-guia'], ['mundo', 'Mundo']]);
  if (t === 'mundo') { $('pBody').innerHTML = h + worldTab(); return; }
  h += '<p class="note">Toque numa pedra-guia ativada para viajar. Ative pedras-guia tocando nelas em cada região.</p><div class="cards">';
  for (const [k, R] of Object.entries(REGIONS)) {
    if (R.dg) continue; // masmorras não têm pedra-guia
    const on = P.ways[k], here = G.map.id === k;
    h += `<div class="card"><div class="cb"><h4>${esc(R.name)}${here ? ' <span class="tag">você está aqui</span>' : ''}${k === 'vila' && !here && (Object.keys(P.quests.active).some(id => questDef(id) && questDone(id)) || contractReady()) ? ' <span class="tag ok">Entregar missão</span>' : ''}</h4><div class="meta">${esc(R.sub)}${R.boss ? ' · chefe: ' + MOBS[R.boss].name + (G.bossDead[R.boss] && Date.now() - G.bossDead[R.boss] < BOSS_RESPAWN ? ` (derrotado, volta em ${Math.max(1, Math.ceil((BOSS_RESPAWN - (Date.now() - G.bossDead[R.boss])) / 60000))} min)` : '') : ''}</div><div class="sts small">Saídas: ${Object.entries(EXITS[k]).map(([d, to]) => ({ n: 'norte', s: 'sul', e: 'leste', w: 'oeste' }[d] + ' → ' + REGIONS[to].name)).join(' · ')}</div><div class="row">${btn(on ? 'Viajar' : 'Pedra-guia não ativada', `data-travel="${k}"`, '', !on || here)}</div></div></div>`;
  }
  h += '</div>'; $('pBody').innerHTML = h;
}
function pMenu() {
  head('Menu', `${esc(P.name)} · espaço ${P.slot + 1}`);
  const D = DIFFS[P.diff];
  $('pBody').innerHTML = `<div class="grid2"><section><h3>Jogo</h3><div class="row">${btn('Salvar agora', 'data-m="save"')}${G.map && G.map.dg ? btn(G.dg && G.dg.done ? 'Sair da masmorra' : 'Sair da masmorra (perde o progresso)', 'data-fn="dgout"') : btn('Voltar à vila (3 s)', 'data-m="recall"')}${btn('Tela inicial', 'data-m="title"', 'ghost')}</div>
    <h3>Dificuldade · ${D.name}</h3><div class="row">${Object.entries(DIFFS).map(([k, d]) => btn(d.name, `data-diff="${k}"`, k === P.diff ? '' : 'ghost', G.map.id !== 'vila')).join('')}</div><p class="note">${esc(D.desc)} ${G.map.id === 'vila' ? 'Pode trocar aqui na vila.' : 'Só dá para trocar na vila.'}</p>
    <h3>Opções</h3><div class="row">${btn('Som: ' + (G.settings.sound ? 'ligado' : 'desligado'), 'data-m="sound"', 'ghost')}${btn('Música: ' + (G.settings.music ? 'ligada' : 'desligada'), 'data-m="music"', 'ghost')}${btn('Câmera: ' + ['perto', 'média', 'longe'][G.settings.cam || 0] + ' (zoom ' + G.zoom + '×)', 'data-m="cam"', 'ghost')}${btn('Números de dano: ' + (G.settings.nums ? 'sim' : 'não'), 'data-m="nums"', 'ghost')}${btn('Botões: ' + ({ .85: 'pequenos', 1: 'médios', 1.15: 'grandes' }[G.settings.btn] || 'médios'), 'data-m="btn"', 'ghost')}</div>
    <p class="note">Controles no teclado: WASD andar · Espaço atacar · 1–5 habilidades · Shift esquivar · E interagir · H/G poções · B bolsa · C personagem · Q missões · M mapa.</p></section>
    <section><h3>Backup do save</h3><p class="note">Guarda uma cópia do personagem num arquivo. No iPhone, toque em "Salvar em Arquivos" e use sempre a mesma pasta (por exemplo, iCloud Drive › Pedravale). Para voltar a ele, use "Carregar jogo" na tela inicial.</p><div class="row">${btn('Salvar em arquivo', 'data-m="file"')}<span class="note" id="fileMsg"></span></div>
    <h3>Código de save</h3><p class="note">Alternativa: copie o código para levar o personagem para outro aparelho.</p><textarea id="exTxt" readonly>${encodeSave(serialize())}</textarea><div class="row">${btn('Copiar código', 'data-m="copy"')}<span class="note" id="copyMsg"></span></div>
    <h3>Estatísticas</h3><dl class="stats"><div><dt>Monstros derrotados</dt><dd>${fmt(P.stats.kills)}</dd></div><div><dt>Elites</dt><dd>${P.stats.elites}</dd></div><div><dt>Itens produzidos</dt><dd>${fmt(P.stats.crafts)}</dd></div><div><dt>Tempo de jogo</dt><dd>${Math.floor(P.play / 3600)}h ${Math.floor(P.play / 60) % 60}min</dd></div></dl>
    <h3>Salvamento</h3><p class="note" id="cloudMenu">${esc(CLOUD.label())}</p>
    <h3>Som</h3><p class="note" id="sndSt">${esc(G.audioStatus())}</p><div class="row">${btn('Testar som', 'data-m="sndtest"', 'ghost')}</div><p class="note">No iPhone, se continuar mudo, confira o volume de mídia e a chave de silencioso.</p>
    <h3>Relatório de erros</h3><p class="note">${(() => { const L = G.errReport(); return L.length ? `${L.length} registro(s). O último: ${esc(L[L.length - 1].m)}` : 'Nenhum erro registrado.'; })()}</p><div class="row">${btn('Copiar relatório', 'data-m="errcopy"', 'ghost')}${btn('Limpar', 'data-m="errclr"', 'ghost')}<span class="note" id="errMsg"></span></div>
    <p class="note">Arte do mundo, personagens, efeitos e músicas: pacote Ninja Adventure, de Pixel-boy e AAA (pixel-boy.itch.io, CC0). Fontes, ícones e sons: Kenney (kenney.nl, CC0). Motor: Phaser (MIT).</p></section></div>`;
}
function pStation() {
  const key = pArg, isFire = key === 'fogueira', S = isFire ? { name: 'Fogueira' } : STATIONS[key];
  head(S.name);
  let h = '';
  if (key === 'cozinha' || isFire) {
    const t = isFire ? 'rec' : (pTab.cook || 'rec');
    if (!isFire) h += tabs('cook', [['rec', 'Receitas conhecidas'], ['pan', 'Panela (experimentar)']]);
    if (t === 'rec') {
      const c = prof('culinaria').l; h += `<p class="note">Culinária nível ${c}. Comer dá um bônus por tempo: 1 comida e 1 bebida ativas. Cozinhar com capricho tenta subir a qualidade.${isFire ? ' Na fogueira só saem pratos simples.' : ''}</p><div class="cards">`;
      for (const k of P.known) { const d = DISHES[k]; if (k === 'gororoba') continue; if (isFire && !d.simple && Object.keys(d.ing).length > 2) continue; const ok = canCookDish(k); h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} <span class="tag">${d.slot === 'food' ? 'comida' : 'bebida'}</span></h4><div class="meta">${esc(d.txt)} · ${Math.round(d.dur / 60)} min</div><div class="chips">${Object.entries(d.ing).map(([i, n]) => `<span class="chip${(P.bag[i] || 0) < n ? ' miss' : ''}">${ic(ITEMS[i].icon)}${esc(ITEMS[i].name)} ${P.bag[i] || 0}/${n}</span>`).join('')}</div><div class="row">${btn('Cozinhar', `data-cook="${k}"`, '', !ok)}${btn('Com capricho', `data-cookmg="${k}"`, 'ghost', !ok)}</div></div></div>`; }
      h += '</div>';
    } else {
      const ings = Object.keys(P.bag).filter(k => ITEMS[k] && (ITEMS[k].cat === 'ing' || ['po_osso', 'cristal_lodo', 'cera', 'seiva'].includes(k)));
      G.pan = G.pan || [];
      h += `<p class="note">Escolha de 1 a 6 ingredientes diferentes e cozinhe. Se a combinação existir, você descobre a receita. Se não, sai gororoba.</p><div class="chips pan">${G.pan.map(k => `<button type="button" class="chip on" data-panrm="${k}">${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ✕</button>`).join('') || '<span class="note">Panela vazia.</span>'}</div><div class="row">${btn('Cozinhar na panela', 'data-pango="1"', '', !G.pan.length)}${btn('Esvaziar', 'data-panclr="1"', 'ghost', !G.pan.length)}</div><h3>Seus ingredientes</h3><div class="chips">${ings.map(k => `<button type="button" class="chip" data-panadd="${k}" ${G.pan.includes(k) || G.pan.length >= 6 ? 'disabled' : ''}>${ic(ITEMS[k].icon)}${esc(ITEMS[k].name)} ×${P.bag[k]}</button>`).join('') || '<span class="note">Sem ingredientes. Carnes, peixes, ervas, frutas, cogumelos; farinha, leite, ovos e sal na loja.</span>'}</div><p class="note">Receitas descobertas: ${P.known.length - 0} de ${Object.keys(DISHES).length - 1}.</p>`;
    }
    $('pBody').innerHTML = h; return;
  }
  const t = key === 'forja' ? (pTab.forge || 'craft') : 'craft';
  if (key === 'forja') h += tabs('forge', [['craft', 'Forjar'], ['up', 'Aprimorar']]);
  if (key === 'joalheria') { $('pBody').innerHTML = pJewel(); return; }
  if (key === 'forja' || key === 'bancada') { const o = qualityOdds('forja'); h += `<div class="forgebar"><b>Ferreiro nível ${prof('forja').l}</b><span>${QUALITY.map((q, i) => `<i class="${q[2]}">${q[0]} ${Math.round(o[i] * 100)}%</i>`).join(' ')}</span></div>`; }
  if (t === 'up') {
    h += `<p class="note">Cada + soma 12% aos atributos (armas: também ATK/ATKM fixo). Falhar gasta material e ouro; do +8 em diante o item cai 1 nível. Pedra de Proteção garante. Ferreiro aumenta a chance. Armas: bônus à escolha em +3, +6 e +9. Você tem ${P.bag.pedra_protecao || 0} Pedra(s) de Proteção.</p><div class="cards">`;
    for (const it of P.gear.filter(o => !GEAR[o.key].cls || GEAR[o.key].cls === P.cls)) {
      const u = upgradeCost(it), ok = hasMats(u.cost) && P.gold >= u.gold, lvl = it.plus || 0;
      let act;
      if (it.perkPending) act = `<span class="note">Escolha o bônus do +${it.perkPending}:</span>` + perkChoices(it, it.perkPending).map(p => btn(`${PERKS[p].name} (${PERKS[p].desc})`, `data-perk="${it.uid}" data-p="${p}"`)).join('');
      else if (lvl >= UP_MAX) act = '<span class="note">Máximo</span>';
      else act = `<span class="chips">${matChips(u.cost)}<span class="chip${P.gold < u.gold ? ' miss' : ''}">${ic('T:93')}${u.gold}</span><span class="chip">${Math.round(u.chance * 100)}% de sucesso</span>${lvl + 1 >= UP_DROP && u.chance < 1 ? `<span class="chip miss">se falhar, cai para +${lvl - 1}</span>` : ''}</span>${btn(`Aprimorar para +${lvl + 1}`, `data-up="${it.uid}"`, '', !ok)}${u.chance < 1 ? btn('Com Pedra de Proteção', `data-upp="${it.uid}"`, 'ghost', !ok || !P.bag.pedra_protecao) : ''}`;
      h += gearCard(it, act);
    }
    h += '</div>'; $('pBody').innerHTML = h; return;
  }
  const list = Object.values(RECIPES).filter(r => r.station === key && (!r.gear || !GEAR[r.out].cls || GEAR[r.out].cls === P.cls) && (!r.tool || (P.tools[r.tool] || 0) < r.tier));
  const cats = key === 'forja' || key === 'bancada' ? [['all', 'Tudo'], ['arma', 'Armas'], ['armor', 'Armaduras'], ['acc', 'Acessórios'], ['tool', 'Ferramentas']] : null;
  if (cats) h += tabs('fcat', cats);
  const cat = pTab.fcat || 'all';
  h += '<div class="cards">';
  for (const r of list.sort((a, b) => a.lvl - b.lvl)) {
    if (cats && cat !== 'all') { const g = GEAR[r.out]; const c = r.tool || r.out === 'kit_fogueira' ? 'tool' : g ? (g.slot === 'arma' ? 'arma' : ['anel', 'amuleto'].includes(g.slot) ? 'acc' : 'armor') : 'tool'; if (c !== cat) continue; }
    const g = GEAR[r.out], it = ITEMS[r.out], name = g ? g.name : r.tool ? `${TOOLS[r.tool].name} ${TOOLS[r.tool].tiers[r.tier - 1]}` : it.name, icon = g ? g.icon : r.tool ? TOOLS[r.tool].icon : it.icon;
    const ok = canCraft(r), proc = !r.gear && !r.tool;
    h += `<div class="card">${ic(icon, 'big')}<div class="cb"><h4>${esc(name)}${r.qty > 1 ? ' ×' + r.qty : ''}</h4><div class="meta">Requer nível ${r.lvl}${P.lvl < r.lvl ? ` <span class="dn">(você é ${P.lvl})</span>` : ''}${g ? ' · ' + stList(g.st) : it && it.desc ? ' · ' + esc(it.desc) : ''}</div>${g ? forgeCmp(g) : ''}<div class="chips">${matChips(r.cost)}${r.gold ? `<span class="chip${P.gold < r.gold ? ' miss' : ''}">${ic('T:93')}${r.gold}</span>` : ''}</div><div class="row">${btn(g ? 'Forjar' : r.tool ? 'Fazer' : 'Produzir', `data-craft="${r.id}"`, '', !ok)}${proc ? btn('×5', `data-craft5="${r.id}"`, 'ghost', !canCraft(r, 5)) + btn('Tudo', `data-craftall="${r.id}"`, 'ghost', !ok) : ''}</div></div></div>`;
  }
  h += '</div>';
  $('pBody').innerHTML = h;
}
function pContracts() {
  refreshContracts(); head('Quadro de Contratos', `Reputação: ${REP[repLevel()][1]} (${P.rep})`);
  const C = P.contracts, mins = Math.max(0, Math.ceil((C.refresh - Date.now()) / 60000));
  let h = `<h3>Diárias · sequência de ${P.daily.streak} dia(s)</h3><p class="note">Três contratos especiais por dia, com recompensa dobrada. Mais estrelas, mais difícil e melhor a recompensa. Sua reputação libera até ${maxStars()} estrelas.</p><div class="cards">`;
  const rw = c => { const p = contractPay(c); return `${fmt(p.xp)} XP · ${p.gold} ouro · +${c.rep} reputação${Object.keys(c.items || {}).map(k => ' · ' + ITEMS[k].name).join('')}${c.setPiece ? ' · peça de conjunto' : ''}`; }, sh = c => `<span class="stars">${stars(c.stars || 1)}</span> `;
  for (const c of P.daily.list) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ${c.prog}/${c.n}</h4><div class="meta">${rw(c)}</div><div class="row">${c.claimed ? '<span class="note">Entregue</span>' : btn('Receber', `data-claimd="${c.id}"`, '', c.prog < c.n)}</div></div></div>`;
  h += `</div><h3>Ativos (${C.active.length}/3)</h3><div class="cards">`;
  for (const c of C.active) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ${c.prog}/${c.n}${recTag(contractRecLvl(c))}</h4><div class="meta">${rw(c)}</div><div class="row">${btn('Receber', `data-claim="${c.id}"`, '', c.prog < c.n)}${btn('Desistir', `data-drop="${c.id}"`, 'ghost')}</div></div></div>`;
  if (!C.active.length) h += '<p class="note">Nenhum contrato ativo.</p>';
  h += `</div><h3>Oferecidos · renovam em ${mins} min</h3><div class="cards">`;
  for (const c of C.offers) h += `<div class="card"><div class="cb"><h4>${sh(c)}${esc(c.label)} ×${c.n}${recTag(contractRecLvl(c))}</h4><div class="meta">${rw(c)}</div><div class="row">${btn('Aceitar', `data-acc="${c.id}"`, '', C.active.length >= 3)}</div></div></div>`;
  h += '</div>'; $('pBody').innerHTML = h;
}
function pShop() {
  head('Mercador Otto'); const t = pTab.shop || 'buy', dsc = discount(), rl = repLevel();
  let h = tabs('shop', [['buy', 'Comprar'], ['sell', 'Vender'], ['rec', 'Receitas']]) + (dsc ? `<p class="note">Desconto de reputação: ${Math.round(dsc * 100)}%</p>` : '');
  if (t === 'buy') {
    h += '<div class="cards">';
    for (const [k, price, rq] of SHOP) {
      const p = Math.ceil(price * (1 - dsc)), lock = rl < rq, isTool = k === 'vara_1';
      if (isTool && P.tools.vara) continue;
      const d = isTool ? { name: 'Vara de Pesca Simples', icon: 'vara' } : itemDef(k);
      h += `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)}</h4><div class="meta">${lock ? `Requer reputação "${REP[rq][1]}"` : `Você tem ${isTool ? (P.tools.vara ? 1 : 0) : P.bag[k] || 0}`}</div><div class="row">${btn(`${ic('T:93')} ${p}`, `data-buy="${k}" data-p="${p}"`, '', lock || P.gold < p)}${!isTool ? btn('×5', `data-buy5="${k}" data-p="${p}"`, 'ghost', lock || P.gold < p * 5) : ''}</div></div></div>`;
    }
    h += '</div>';
  } else if (t === 'sell') {
    const room = sellRoom(), sp = surplusPlan(); h += `<p class="note">O mercador paga 25% do valor e compra até ${sellCap()} de ouro por dia. Hoje ainda: <b>${room}</b>. Itens equipados e trancados não aparecem aqui.</p><div class="row">${btn(`Vender excedente${sp.n ? ` (${sp.n} itens, ${sp.gold} de ouro)` : ''}`, 'data-surplus="1"', '', !sp.n)}<span class="note">Guarda 20 de cada material e vende o resto. Não vende relíquias de chefe.</span></div><div class="cards">`;
    for (const k of Object.keys(P.bag)) { const d = itemDef(k); if (!d) continue; const v = Math.floor(d.value * (1 + (d.q || 0) * .3) * SELL); if (v < 1) continue; h += `<div class="card">${ic(d.icon)}<div class="cb"><h4>${esc(itemName(k))} ×${P.bag[k]}</h4><div class="row">${btn(`Vender 1 (${v})`, `data-sell="${k}" data-v="${v}"`)}${btn(`Vender tudo (${v * P.bag[k]})`, `data-sellall="${k}" data-v="${v}"`, 'ghost')}</div></div></div>`; }
    for (const it of P.gear.filter(g => !Object.values(P.eq).includes(g.uid) && !g.lock)) { const v = gearValue(it); h += gearCard(it, btn(`Vender (${v})`, `data-sellg="${it.uid}" data-v="${v}"`)); }
    h += '</div>';
  } else {
    h += '<p class="note">Receitas compradas aparecem na cozinha.</p><div class="cards">';
    for (const [k, [price, rq]] of Object.entries(RECIPE_SCROLLS)) { const p = Math.ceil(price * (1 - dsc)), known = P.known.includes(k), lock = rl < rq; h += `<div class="card">${ic(DISHES[k].icon, 'big')}<div class="cb"><h4>${esc(DISHES[k].name)}</h4><div class="meta">${esc(DISHES[k].txt)}${lock ? ` · requer reputação "${REP[rq][1]}"` : ''}</div><div class="row">${known ? '<span class="note">Já conhece</span>' : btn(`${ic('T:93')} ${p}`, `data-rec="${k}" data-p="${p}"`, '', lock || P.gold < p)}</div></div></div>`; }
    h += '</div>';
  }
  $('pBody').innerHTML = h;
}
/* joalheria: encaixar, retirar e fundir gemas */
function pJewel() {
  const gems = Object.keys(P.bag).filter(k => ITEMS[k] && ITEMS[k].cat === 'gem');
  let h = `<p class="note">Na arma a gema dá ataque, energia, roubo de vida, crítico ou dano de habilidade; na armadura, vida, RES, DEF, esquiva ou recarga. Retirar custa ouro; quebrar é de graça. Três gemas iguais viram uma melhor.</p>`;
  h += `<h3>Suas gemas</h3><div class="cards">${gems.length ? gems.map(k => { const d = ITEMS[k], G2 = GEMS[d.gem]; return `<div class="card">${ic(d.icon, 'big')}<div class="cb"><h4>${esc(d.name)} ×${P.bag[k]}</h4><div class="meta">Arma: ${stList(G2.arma[d.gt])} · Armadura: ${stList(G2.arm[d.gt])}</div><div class="row">${d.gt < 2 ? btn(`Fundir 3 (${[15, 45][d.gt]} ouro)`, `data-comb="${d.gem}" data-t="${d.gt}"`, 'ghost', P.bag[k] < 3) : ''}</div></div></div>`; }).join('') : '<p class="note">Nenhuma gema. Elas vêm da mineração, de elites, de mini-chefes e de contratos de 3 estrelas ou mais.</p>'}</div>`;
  h += '<h3>Equipamentos com encaixe</h3><div class="cards">';
  for (const it of P.gear) {
    const n = socketCount(it); if (!n) continue; it.gems = it.gems || [];
    const free = [...Array(n).keys()].some(i => !it.gems[i]);
    let act = gems.length && free ? gems.map(k => btn(`Encaixar ${esc(ITEMS[k].name)}`, `data-sock="${it.uid}" data-gem="${k}"`, 'ghost')).join('') : '';
    it.gems.forEach((gm, i) => { if (gm) act += btn(`Retirar ${esc(ITEMS[gm].name)} (${UNSOCKET_GOLD[ITEMS[gm].gt]})`, `data-unsock="${it.uid}" data-i="${i}" data-keep="1"`, 'ghost', P.gold < UNSOCKET_GOLD[ITEMS[gm].gt]) + btn('Quebrar', `data-unsock="${it.uid}" data-i="${i}" data-keep="0"`, 'ghost'); });
    h += gearCard(it, act || '<span class="note">Sem gemas para encaixar.</span>');
  }
  return h + '</div>';
}
function pPlot() {
  const i = pArg, s = plotState(i); head('Canteiro');
  let h = '';
  if (s.empty) {
    const seeds = Object.keys(P.bag).filter(k => CROPS[k]);
    h += `<p class="note">Plante uma semente. Ela cresce em tempo real, mesmo com o jogo fechado.</p><div class="cards">${seeds.map(k => `<div class="card">${ic(CROPS[k].icon, 'big')}<div class="cb"><h4>${esc(CROPS[k].name)} ×${P.bag[k]}</h4><div class="meta">${ITEMS[CROPS[k].crop].name} em ${Math.round(CROPS[k].time / 60)} min · rende ${CROPS[k].yield.join('–')}</div><div class="row">${btn('Plantar', `data-plant="${k}"`)}</div></div></div>`).join('') || '<p class="note">Sem sementes. Compre na loja do Otto ou consiga com a Fazendeira Ana.</p>'}</div>`;
  } else h += `<div class="card">${ic(CROPS[s.p.seed].icon, 'big')}<div class="cb"><h4>${esc(ITEMS[s.C.crop].name)}</h4><div class="bar"><i style="width:${s.f * 100}%"></i></div><div class="meta">${s.f >= 1 ? 'Pronto para colher!' : `Falta ${Math.ceil(s.left / 60)} min`}</div><div class="row">${btn('Colher', 'data-harv="1"', '', s.f < 1)}</div></div></div>`;
  $('pBody').innerHTML = h;
}
/* cliques nos painéis */
function panelClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset;
  sfx('click');
  if (d.tab) { const [k, v] = d.tab.split(':'); pTab[k] = v; }
  else if (d.eq) equip(+d.eq);
  else if (d.uneq) { if (d.uneq === 'arma') G.toast('A arma não pode ficar vazia.'); else if (P.eq[d.uneq]) { delete P.eq[d.uneq]; refreshHero(); calcStats(); } }
  else if (d.salv) salvage(+d.salv);
  else if (d.mat !== undefined) { pTab.mat = d.mat || null; }
  else if (d.lock) { const it = itemByUid(+d.lock); if (it) { it.lock = it.lock ? 0 : 1; G.toast(it.lock ? 'Trancado: não pode ser vendido nem desmontado.' : 'Destrancado.'); G.save(true); } }
  else if (d.salvinf) { const l = inferiorGear(); if (l.length && confirm(`Desmontar ${l.length} peça(s)?\n\n${l.map(it => GEAR[it.key].name).join(', ')}\n\nVocê recebe parte dos materiais de volta.`)) salvageMany(l); }
  else if (d.surplus) { const s = surplusPlan(); if (!s.n) G.toast(sellRoom() < 1 ? 'O mercador já gastou o que podia hoje.' : 'Nada passa de 20 unidades.'); else if (confirm(`Vender ${s.n} materiais por ${s.gold} de ouro?\nFicam 20 de cada um na bolsa.`)) sellSurplus(s); }
  else if (d.use) usePotion(d.use);
  else if (d.eat) eat(d.eat);
  else if (d.fire) { G.closeAll(); placeFire(); return; }
  else if (d.attr || d.attr5) { const k = d.attr || d.attr5, n = d.attr5 ? 5 : 1; if (P.free >= n) { P.attrs[k] += n; P.free -= n; calcStats(); } }
  else if (d.respec) { const c = 40 * P.lvl; if (P.gold >= c) { P.gold -= c; for (const k in P.attrs) { P.free += P.attrs[k]; P.attrs[k] = 0; } calcStats(); G.toast('Atributos redistribuídos.'); } }
  else if (d.node) { pTab.node = d.node; setTimeout(() => { const e = document.querySelector('#pBody .detail'); if (e && innerWidth <= 760) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 30); }
  else if (d.learn) { learnSkill(d.learn); }
  else if (d.bar) { const [id, i] = d.bar.split('|'); setBar(id, +i); }
  else if (d.resettree) { if (confirm(`Redefinir todas as habilidades${resetCost() ? ` por ${fmt(resetCost())} de ouro` : ' (grátis desta vez)'}?`)) resetTree(); }
  else if (d.fn && DGFN[d.fn]) { DGFN[d.fn](d); return; }
  else if (d.travel && G.map.dg) { G.toast('Saia da masmorra pela escada da entrada ou pelo Menu.'); return; }
  else if (d.travel) { G.closeAll(); startChannel({ dur: 2, label: 'Viajando…', icon: 'pedra_guia', done: () => G.gotoRegion(d.travel, 'way') }); return; }
  else if (d.m === 'save') G.save();
  else if (d.m === 'file') { G.save(true); const o = serialize(), msg = $('fileMsg'); exportSaveFile(o).then(r => { if (msg) msg.textContent = { shared: 'Arquivo enviado.', cancel: 'Cancelado.', download: 'Arquivo baixado: ' + saveFileName(o) }[r]; }); return; }
  else if (d.m === 'recall') { G.closeAll(); G.recall(); return; }
  else if (d.m === 'title') { G.save(true); G.closeAll(); G.toTitle(); return; }
  else if (d.m === 'sound') { G.settings.sound = G.settings.sound ? 0 : 1; saveCfg(); }
  else if (d.m === 'cam') { G.settings.cam = ((G.settings.cam || 0) + 1) % 3; saveCfg(); G.scene && G.scene.fitZoom(); renderPanel(); return; }
  else if (d.m === 'music') { G.settings.music = G.settings.music ? 0 : 1; saveCfg(); G.music(G.map.id); }
  else if (d.m === 'errclr') { store.del('pedravale2_err'); }
  else if (d.m === 'sndtest') { G.audioUnlock(); G.settings.sound = 1; G.settings.music = 1; saveCfg(); sfx('questDone', .8); G.music(G.map.id); setTimeout(() => { const e = $('sndSt'); if (e) e.textContent = G.audioStatus(); }, 600); return; }
  else if (d.m === 'errcopy') { const txt = JSON.stringify({ v: typeof BUILD !== 'undefined' ? BUILD : '?', ua: navigator.userAgent, erros: G.errReport() }, null, 1); try { navigator.clipboard.writeText(txt).then(() => { $('errMsg').textContent = 'Copiado.'; }, () => { $('errMsg').textContent = 'Não foi possível copiar.'; }); } catch (e) { $('errMsg').textContent = 'Não foi possível copiar.'; } return; }
  else if (d.m === 'nums') { G.settings.nums = G.settings.nums ? 0 : 1; saveCfg(); }
  else if (d.m === 'btn') { G.settings.btn = G.settings.btn === 1 ? 1.15 : G.settings.btn === 1.15 ? .85 : 1; saveCfg(); renderActions(); }
  else if (d.m === 'copy') { const t = $('exTxt'), msg = $('copyMsg'); const fb = () => { t.focus(); t.select(); msg.textContent = 'Selecionado. Copie pelo menu do aparelho.'; }; try { navigator.clipboard.writeText(t.value).then(() => msg.textContent = 'Copiado.', fb); } catch (err) { fb(); } return; }
  else if (d.diff) { if (G.map.id !== 'vila') { G.toast('Troque a dificuldade na vila.'); return; } P.diff = d.diff; G.toast(`Dificuldade: ${DIFFS[d.diff].name}. Vale para os próximos monstros.`); }
  else if (d.cook) cookDish(d.cook);
  else if (d.cookmg) { minigame(ok => { cookDish(d.cookmg, ok ? 1 : 0); renderPanel(); }); return; }
  else if (d.panadd) { G.pan.push(d.panadd); }
  else if (d.panrm) { G.pan = G.pan.filter(k => k !== d.panrm); }
  else if (d.panclr) G.pan = [];
  else if (d.pango) { experiment(G.pan); G.pan = G.pan.filter(k => has(k)); }
  else if (d.up) upgrade(+d.up);
  else if (d.upp) upgrade(+d.upp, true);
  else if (d.perk) choosePerk(+d.perk, d.p);
  else if (d.sock) socketGem(+d.sock, d.gem);
  else if (d.unsock) unsocketGem(+d.unsock, +d.i, d.keep === '1');
  else if (d.comb) combineGems(d.comb, +d.t);
  else if (d.craft) craft(d.craft);
  else if (d.craft5) craft(d.craft5, 5);
  else if (d.craftall) { const r = RECIPES[d.craftall]; let n = 1; while (n < 99 && canCraft(r, n + 1)) n++; craft(d.craftall, n); }
  else if (d.acc) acceptContract(d.acc);
  else if (d.claim) { const c = P.contracts.active.find(x => x.id === d.claim); if (c) claimContract(c); }
  else if (d.claimd) { const c = P.daily.list.find(x => x.id === d.claimd); if (c) claimContract(c, 1); }
  else if (d.drop) dropContract(d.drop);
  else if (d.buy || d.buy5) { const k = d.buy || d.buy5, n = d.buy5 ? 5 : 1, p = +d.p * n; if (P.gold >= p) { P.gold -= p; if (k === 'vara_1') { P.tools.vara = Math.max(1, P.tools.vara || 0); G.toast('Comprou uma Vara de Pesca.'); } else addItem(k, n); sfx('coins'); } }
  else if (d.sell || d.sellall) { const k = d.sell || d.sellall, v = +d.v, n = Math.min(d.sellall ? P.bag[k] : 1, Math.floor(sellRoom() / v)); if (n < 1) G.toast('O mercador já gastou o que podia hoje. Volte amanhã.'); else if (takeItem(k, n)) { paySell(v * n); sfx('coins'); if (d.sellall && n < (P.bag[k] || 0) + n && P.bag[k]) G.toast(`Vendeu ${n}; o limite de hoje acabou.`); } }
  else if (d.sellg) { const it = itemByUid(+d.sellg); if (!it || it.lock) G.toast('Item trancado.'); else if (+d.v > sellRoom()) G.toast('O mercador não tem ouro para isso hoje. Volte amanhã.'); else { for (const gm of it.gems || []) if (gm) addItem(gm, 1); P.gear = P.gear.filter(x => x !== it); paySell(+d.v); sfx('coins'); } }
  else if (d.rec) { if (P.gold >= +d.p) { P.gold -= +d.p; P.known.push(d.rec); G.toast(`Aprendeu: ${DISHES[d.rec].name}`); sfx('mastery'); } }
  else if (d.plant) { plant(pArg, d.plant); }
  else if (d.harv) harvest(pArg);
  if (G.panel) renderPanel();
}
/* minijogo de cozinha: acertar a faixa dourada */
function minigame(cb) {
  const box = $('mg'); box.hidden = false; let x = 0, dir = 1, raf = 0; const zone = [rand(.55, .7), 0]; zone[1] = zone[0] + .14;
  const mk = $('mgMk'); $('mgZone').style.left = zone[0] * 100 + '%'; $('mgZone').style.width = (zone[1] - zone[0]) * 100 + '%';
  const tick = () => { x += dir * .018; if (x > 1 || x < 0) dir *= -1; x = clamp(x, 0, 1); mk.style.left = x * 100 + '%'; raf = requestAnimationFrame(tick); };
  tick();
  $('mgGo').onclick = () => { cancelAnimationFrame(raf); const ok = x >= zone[0] && x <= zone[1]; box.hidden = true; G.toast(ok ? 'No ponto certo! Qualidade melhor.' : 'Passou do ponto.'); cb(ok); };
}

/* ---------- diálogo com NPCs ---------- */
G.talk = id => {
  G.paused = true; G.cancelChannel('silent'); G.atkHeld = false; G.joy.x = G.joy.y = 0;
  questProgress('talk', id, 1);
  const N = NPCS[id], q = questsFor(id);
  let lines = [], opts = [], rew = '';
  const done = q.act.filter(a => a.giver === id && questDone(a.id));
  if (done.length) { const d = done[0]; lines = [d.done]; opts.push(btn(`Concluir: ${esc(d.title)}`, `data-turn="${d.id}"`)); }
  else if (q.av.length) { const a = q.av[0]; lines = a.offer; if (a.lvl && P.lvl < a.lvl) { lines = [`Tenho um trabalho para você, mas volte quando estiver no nível ${a.lvl}.`]; } else { opts.push(btn(`Aceitar: ${esc(a.title)} <span class="stars">${stars(questStars(a))}</span>`, `data-acceptq="${a.id}"`)); rew = questRewHtml(a); } }
  else if (q.act.some(a => a.giver === id)) { const a = q.act.find(x => x.giver === id); lines = ['Como vai aquela tarefa?', `${a.title}: ${a.obj.map((o, i) => `${o.label} ${P.quests.active[a.id].p[i]}/${o.n}`).join(', ')}.`]; }
  else lines = [{ lucia: 'Pedravale conta com você.', bruno: 'Precisa de algo forjado? A forja e a fornalha estão aqui do lado.', rosa: 'Comida boa é metade da vitória. A cozinha é toda sua.', iris: 'A mesa de alquimia transforma ervas em poções.', tiao: 'A serraria corta tábuas. Madeira boa faz arma boa.', rui: 'O quadro de contratos se renova a cada 15 minutos.', otto: 'Dá uma olhada nas mercadorias!', ze: 'Paciência é tudo na pescaria.', ana: 'Os canteiros estão aqui. Plante e volte depois.', vera: 'Cada monstro tem um ponto fraco. O bestiário ajuda.', lia: 'As masmorras ficam no Bosque, nas Ruínas e na Cratera. Cada uma guarda um chefe e peças de conjunto.' }[id]];
  if (id === 'otto') opts.push(btn('Abrir a loja', 'data-shop="1"'));
  if (id === 'rui') opts.push(btn('Ver o quadro', 'data-board="1"'));
  if (id === 'bruno') opts.push(btn('Usar a forja', 'data-st="forja"'));
  if (id === 'rosa') opts.push(btn('Usar a cozinha', 'data-st="cozinha"'));
  if (id === 'iris') opts.push(btn('Mesa de alquimia', 'data-st="alquimia"'));
  if (id === 'vera') opts.push(btn('Quadro de Caçadas', 'data-hunt="1"'), btn('Bestiário', 'data-best="1"'));
  if (id === 'lia') opts.push(btn('Mapa do mundo', 'data-world="1"'));
  opts.push(btn('Tchau', 'data-bye="1"', 'ghost'));
  const dl = $('dialog'); dl.hidden = false; $('panel').hidden = true; document.body.classList.add('pop');
  dl.innerHTML = `<div class="dbox"><div class="dhead">${ic(N.spr, 'big')}<div><b>${esc(N.name)}</b><small>${esc(N.role)}</small></div></div><div class="dtext typing">${lines.map(() => '<p></p>').join('')}</div>${rew}<div class="row">${opts.join('')}</div></div>`;
  typeLines(dl.querySelector('.dtext'), lines);
  sfx('open');
};
/* texto do diálogo aparecendo letra a letra; tocar no texto mostra tudo. Nomes de pessoas e lugares em cor. */
const HL = (() => { const names = [...Object.values(NPCS).map(n => n.name.split(' ').pop()), ...Object.values(REGIONS).map(r => r.name)].sort((a, b) => b.length - a.length).map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); return new RegExp('(' + names.join('|') + ')', 'g'); })();
const hl = t => esc(t).replace(HL, '<span class="nm">$1</span>');
function typeLines(box, lines) {
  const ps = [...box.querySelectorAll('p')]; let li = 0, ci = 0; clearInterval(G.typeT);
  const finish = () => { clearInterval(G.typeT); ps.forEach((p, i) => p.innerHTML = hl(lines[i])); box.classList.remove('typing'); };
  box.onclick = finish;
  G.typeT = setInterval(() => {
    if (li >= lines.length) return finish();
    ci += 2; ps[li].textContent = lines[li].slice(0, ci);
    if (ci >= lines[li].length) { ps[li].innerHTML = hl(lines[li]); li++; ci = 0; }
  }, 30);
}
function dialogClick(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset; sfx('click');
  if (d.turn) { turnInQuest(d.turn); G.closeAll(); later(1.6, () => { if (!G.panel && $('dialog').hidden && P.pend.length) G.openPanel('choice'); }); } // escolha 1 de 3 depois do aviso de missão concluída
  else if (d.acceptq) { const id = d.acceptq; acceptQuest(id); const q = questDef(id); if (q.obj.some(o => o.t === 'talk')) { } G.closeAll(); renderTracker(); }
  else if (d.shop) { $('dialog').hidden = true; G.openPanel('shop'); }
  else if (d.board) { $('dialog').hidden = true; G.openPanel('contracts'); }
  else if (d.st) { $('dialog').hidden = true; G.openPanel('station', d.st); }
  else if (d.best) { $('dialog').hidden = true; pTab.char = 'best'; G.openPanel('char'); }
  else if (d.hunt) { $('dialog').hidden = true; G.openPanel('hunts'); }
  else if (d.world) { $('dialog').hidden = true; pTab.map = 'mundo'; G.openPanel('map'); }
  else G.closeAll();
}

/* ---------- tela inicial ---------- */
let newSel = { cls: null, diff: 'normal', slot: 0 };
function renderTitle() {
  const t = $('title'); t.hidden = false; const free = [0, 1, 2].find(i => !slotUsed(i));
  let h = `<div class="twrap"><div class="logo"><small>RPG de ação em pixel art</small><h1>Crônicas de Pedravale</h1><p>Proteja a vila, cace monstros com mecânicas próprias, colete recursos, forje equipamentos e cozinhe pratos que dão poderes.</p></div><div class="tmain">${btn('Novo jogo', free === undefined ? 'data-newfull="1"' : `data-new="${free}"`, 'big')}${btn('Carregar jogo', 'data-load="1"', 'big')}</div><input type="file" id="saveFile" accept=".json,.txt,application/json,text/plain" class="fpick" tabindex="-1" aria-hidden="true"><p class="note" id="loadMsg">${G.loadMsg ? esc(G.loadMsg) : ''}</p>`;
  if (G.pendingLoad && !loadSlot(G.pendingLoad.slot)) G.pendingLoad = null;
  if (G.pendingLoad) { const pl = G.pendingLoad, cur = loadSlot(pl.slot); h += `<div class="sc"><div class="cb"><h4>Substituir o save deste aparelho?</h4><div class="meta">Neste aparelho: ${esc(cur.name)}, nível ${cur.lvl}, salvo em ${new Date(cur.savedAt).toLocaleString('pt-BR')}.</div><div class="meta">No arquivo: ${esc(pl.o.name)}, nível ${pl.o.lvl}, salvo em ${pl.o.savedAt ? new Date(pl.o.savedAt).toLocaleString('pt-BR') : 'data desconhecida'}.</div><div class="meta">O save deste aparelho é mais recente que o do arquivo.</div><div class="row">${btn('Carregar o arquivo mesmo assim', 'data-loadok="1"')}${btn('Cancelar', 'data-loadno="1"', 'ghost')}</div></div></div>`; }
  h += `<h2>Salvos neste aparelho</h2><div class="slots3">`;
  for (let s = 0; s < 3; s++) {
    const d = loadSlot(s);
    h += d ? `<div class="sc">${ic(CLASSES[d.cls].sprite, 'big')}<div class="cb"><h4>${esc(d.name)}</h4><div class="meta">${CLASSES[d.cls].name} · nível ${d.lvl} · ${DIFFS[d.diff].name}${d.title && typeof achvName === 'function' && achvName(d.title) ? ` · <span class="ttl">${esc(achvName(d.title))}</span>` : ''}</div><div class="meta">${esc(REGIONS[d.region] ? REGIONS[d.region].name : '')} · ${Math.floor((d.play || 0) / 60)} min de jogo</div>${d._bak ? '<div class="meta">O último save estava danificado: recuperado da cópia de segurança.</div>' : ''}<div class="row">${btn('Jogar', `data-play="${s}"`)}${btn(G.delConfirm === s ? 'Confirmar exclusão' : 'Apagar', `data-del="${s}"`, 'ghost')}</div></div></div>`
      : slotUsed(s) ? `<div class="sc"><div class="cb"><h4>Espaço ${s + 1} danificado</h4><div class="meta">O save deste espaço não pôde ser lido e não há cópia de segurança. Use "Carregar jogo" com um arquivo salvo ou apague o espaço.</div><div class="row">${btn(G.delConfirm === s ? 'Confirmar exclusão' : 'Apagar', `data-del="${s}"`, 'ghost')}</div></div></div>`
      : `<div class="sc empty"><div class="cb"><h4>Espaço ${s + 1} vazio</h4><div class="meta">Use "Novo jogo" ou "Carregar jogo".</div></div></div>`;
  }
  h += `</div>${CLOUD.state !== 'off' || window.claude ? `<p class="note" id="cloudSt">${esc(CLOUD.label())}</p>` : ''}<p class="note">O jogo salva sozinho neste aparelho, mesmo sem internet. Para ter uma cópia de segurança, use Menu › Salvar em arquivo.</p><div class="row">${btn('Colar código de save', 'data-imp="1"', 'ghost')}</div><div id="impBox" hidden><textarea id="impTxt" placeholder="Cole aqui o código de save"></textarea><div class="row">${btn('Carregar no primeiro espaço livre', 'data-impgo="1"')}<span class="note" id="impMsg"></span></div></div>
  <div class="howto"><div><b>Celular</b>Arraste no lado esquerdo para andar. Botões à direita: ataque, habilidades, esquiva, interação e poções. Funciona melhor com o celular deitado.</div><div><b>Teclado</b>WASD andar · Espaço atacar · 1–5 habilidades · Shift esquiva · E interagir · B bolsa · C personagem · Q missões · M mapa · Mouse: clique esquerdo ataca, direito esquiva</div><div><b>Créditos</b>Arte, fontes e sons de Ninja Adventure, de Pixel-boy e AAA (CC0), e Kenney (kenney.nl, CC0). Motor Phaser.</div></div></div>`;
  t.innerHTML = h;
  $('saveFile').onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ''; if (f) loadSaveFile(f); };
}
/* Carregar jogo: lê o arquivo escolhido no app Arquivos, põe no espaço do mesmo herói (ou no primeiro livre) e entra no jogo */
function setLoadMsg(m) { G.loadMsg = m; const e = document.getElementById('loadMsg'); if (e) e.textContent = m; }
async function loadSaveFile(f) {
  let txt = ''; try { txt = await f.text(); } catch (e) { return setLoadMsg('Não foi possível ler o arquivo.'); }
  const o = parseSaveText(txt); if (!o) return setLoadMsg(`"${f.name}" não é um save de Crônicas de Pedravale.`);
  const slots = [0, 1, 2].map(loadSlot);
  let s = o.cid ? slots.findIndex(d => d && d.cid === o.cid) : -1;
  if (s < 0) s = slots.findIndex(d => d && !d.cid && !o.cid && d.name === o.name && d.cls === o.cls);
  if (s < 0) s = [0, 1, 2].findIndex(i => !slotUsed(i));
  if (s < 0) return setLoadMsg('Os 3 espaços deste aparelho estão ocupados. Apague um personagem abaixo e carregue de novo.');
  const cur = slots[s];
  if (cur && (cur.savedAt || 0) > (o.savedAt || 0)) { G.pendingLoad = { o, slot: s }; G.loadMsg = ''; renderTitle(); return; }
  applyLoad(o, s);
}
function applyLoad(o, s) {
  G.pendingLoad = null; G.loadMsg = '';
  o.slot = s; o.savedAt = Date.now(); store.set(SKEY(s), JSON.stringify(o)); cloudPush(s, true);
  G.startGame(loadSlot(s));
}
function renderNew() {
  const t = $('title');
  let h = `<div class="twrap"><div class="logo"><small>Novo personagem · espaço ${newSel.slot + 1}</small><h1>Escolha sua classe</h1></div><div class="classes">`;
  for (const [k, c] of Object.entries(CLASSES)) {
    h += `<button type="button" class="cls${newSel.cls === k ? ' on' : ''}" data-cls="${k}" style="--c:${c.css}">${ic(c.sprite, 'huge')}<h3>${c.name}</h3><p>${esc(c.desc)}</p><p class="pas"><b>${esc(c.passive[0])}:</b> ${esc(c.passive[2])}</p><div class="chips">${c.slots.map(id => `<span class="chip">${ic(SK[id].icon)}${esc(SK[id].name)}</span>`).join('')}</div><small>Recurso: ${c.res} · Armadura de ${c.armor}</small></button>`;
  }
  h += `</div><h2>Nome</h2><input id="nmIn" maxlength="16" placeholder="${newSel.cls ? CLASSES[newSel.cls].name : 'Seu nome'}" value="${esc(newSel.name || '')}"><h2>Dificuldade</h2><div class="diffs">`;
  for (const [k, d] of Object.entries(DIFFS)) h += `<button type="button" class="dif${newSel.diff === k ? ' on' : ''}" data-dif="${k}"><b>${d.name}</b><small>${esc(d.desc)}</small><i>XP ×${d.xp} · ouro ×${d.gold} · drops ×${d.drop}</i></button>`;
  h += `</div><p class="note">Em qualquer dificuldade, cair custa 10% do ouro que você leva.</p><div class="row">${btn('Começar aventura', 'data-start="1"', 'big', !newSel.cls)}${btn('Voltar', 'data-back="1"', 'ghost')}</div></div>`;
  t.innerHTML = h;
}
function titleClick(e) {
  const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; G.audioUnlock && G.audioUnlock(); sfx('click');
  if (d.play) { G.startGame(loadSlot(+d.play)); return; }
  if (d.del) { const s = +d.del; if (G.delConfirm === s) { store.del(SKEY(s)); store.del(SKEY(s) + '_bak'); cloudDelete(s); G.delConfirm = null; } else G.delConfirm = s; renderTitle(); return; }
  if (d.new) { newSel = { cls: null, diff: 'normal', slot: +d.new }; renderNew(); return; }
  if (d.load) { setLoadMsg(''); $('saveFile').click(); return; }
  if (d.loadok) { const pl = G.pendingLoad; if (pl) applyLoad(pl.o, pl.slot); return; }
  if (d.loadno) { G.pendingLoad = null; renderTitle(); return; }
  if (d.newfull) { setLoadMsg('Os 3 espaços deste aparelho estão ocupados. Apague um personagem abaixo para começar outro.'); return; }
  if (d.imp) { $('impBox').hidden = !$('impBox').hidden; return; }
  if (d.impgo) { try { const o = decodeSave($('impTxt').value); if (!o || !CLASSES[o.cls] || !o.lvl) throw 0; let s = [0, 1, 2].find(i => !slotUsed(i)); if (s === undefined) { $('impMsg').textContent = 'Todos os espaços estão ocupados. Apague um.'; return; } o.slot = s; o.savedAt = Date.now(); store.set(SKEY(s), JSON.stringify(o)); cloudPush(s, true); renderTitle(); } catch (err) { $('impMsg').textContent = 'Código inválido.'; } return; }
  if (d.cls) { newSel.name = $('nmIn') ? $('nmIn').value : ''; newSel.cls = d.cls; renderNew(); return; }
  if (d.dif) { newSel.name = $('nmIn') ? $('nmIn').value : ''; newSel.diff = d.dif; renderNew(); return; }
  if (d.back) { G.loadMsg = ''; renderTitle(); return; }
  if (d.start) { const nm = ($('nmIn').value || '').trim() || CLASSES[newSel.cls].name; const np = newPlayer(newSel.cls, nm, newSel.diff, newSel.slot); np.savedAt = Date.now(); store.set(SKEY(newSel.slot), JSON.stringify(np)); cloudPush(newSel.slot, true); G.startGame(np); }
}
function setupUI() {
  $('pClose').onclick = G.closeAll; $('pBody').addEventListener('click', panelClick); $('dialog').addEventListener('click', dialogClick); $('title').addEventListener('click', titleClick);
  $('panel').addEventListener('pointerdown', e => { if (e.target.id === 'panel') G.closeAll(); });
  setupControls(); addEventListener('resize', resizeOverlay);
}
bus.on('death', () => { for (const c of [...P.contracts.active, ...P.daily.list]) if (c.nodeath && !c.claimed && c.prog < c.n) { c.prog = 0; G.toast(`Contrato "${c.label}" reiniciado: você caiu.`, 3000); } });
bus.on('death', lost => { $('dead').hidden = false; G.toast(`Você caiu! Perdeu ${lost} de ouro.`, 3000); });
bus.on('hurt', () => { const v = $('vig'); v.classList.remove('flashred'); void v.offsetWidth; v.classList.add('flashred'); if (navigator.vibrate && G.settings.vib !== 0) try { navigator.vibrate(25); } catch (e) { } });

/* ---- 06_main.js ---- */
/* ===== Principal: Phaser, cenas, laço do jogo ===== */
G.mode = 'boot'; G.paused = true; G.time = 0; G.clock = 60; G.shake = 0; G.hitstop = 0; G.tokens = 0;
G.dpr = Math.min(window.devicePixelRatio || 1, 2);
const SFX = {
  hit: ['hit1', 'hit2', 'hit3'], hitm: ['hitm1', 'hitm2'], hurt: ['hurt1', 'hurt2'], swing: ['swing1', 'swing2'], bow: ['bow1', 'bow2'], block: ['block'], break: ['break'], boom: ['boom'],
  chop: ['chop'], mine: ['mine1', 'mine2'], pluck: ['pluck1', 'pluck2'], splash: ['splash'], step: ['step0', 'step1', 'step2', 'step3'], coins: ['coins'], pop: ['pop1', 'pop2'], click: ['click'], open: ['open'], close: ['close'],
  error: ['error'], quest: ['quest'], mastery: ['mastery'], tick: ['tick'], anvil: ['anvil'], craft: ['craft'], cook: ['cook'], eat: ['eat'], potion: ['potion'], equip: ['equip'], kill: ['kill'], dash: ['dash'], die: ['die'],
  lvl: ['lvl'], questDone: ['questDone'], bossDie: ['bossDie'], rare: ['rare']
};
const SYN = { cast: [660, .18, 'sine', 1.9], fire: [220, .3, 'sawtooth', .5], ice: [1200, .25, 'triangle', .4], zap: [1500, .15, 'square', .3], shout: [180, .35, 'sawtooth', 1.6], howl: [300, .7, 'sine', 1.5], roar: [120, .4, 'sawtooth', .6], shield: [500, .3, 'triangle', 1.5], trap: [900, .1, 'square', .5], arrowRain: [700, .08, 'triangle', .6] };
const lastSfx = {};
G.sound = (k, v = .5) => {
  if (!G.settings.sound || !G.scene) return;
  const now = performance.now(); if (lastSfx[k] && now - lastSfx[k] < 55) return; lastSfx[k] = now;
  const sm = G.scene.sound;
  if (SFX[k]) { try { sm.play(pick(SFX[k]), { volume: v * (k === 'step' ? .5 : 1) }); } catch (e) { } return; }
  const s = SYN[k]; if (!s || !sm.context) return;
  try { const ctx = sm.context, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(); o.type = s[2]; o.frequency.setValueAtTime(s[0], t); o.frequency.exponentialRampToValueAtTime(Math.max(40, s[0] * s[3]), t + s[1]); g.gain.setValueAtTime(.06 * v * 2, t); g.gain.exponentialRampToValueAtTime(.0001, t + s[1]); o.connect(g); g.connect(sm.destination || ctx.destination); o.start(t); o.stop(t + s[1] + .02); } catch (e) { }
};
/* ---------- registro de erros (fica no aparelho; Menu > Relatório de erros) ---------- */
const EKEY = 'pedravale2_err';
G.logErr = (e, where) => {
  try {
    const L = JSON.parse(store.get(EKEY) || '[]'), msg = String(e && e.message || e).slice(0, 200);
    const last = L[L.length - 1]; if (last && last.m === msg) { last.n = (last.n || 1) + 1; last.t = Date.now(); }
    else L.push({ t: Date.now(), m: msg, w: where, s: String(e && e.stack || '').split('\n').slice(0, 6).join(' | ').slice(0, 600), r: G.map && G.map.id, mode: G.mode });
    store.set(EKEY, JSON.stringify(L.slice(-15)));
  } catch (x) { }
  console.error(e);
};
G.errReport = () => { try { return JSON.parse(store.get(EKEY) || '[]'); } catch (e) { return []; } };
addEventListener('error', ev => G.logErr(ev.error || ev.message, 'window'));
addEventListener('unhandledrejection', ev => G.logErr(ev.reason, 'promise'));
/* ---------- música por região (Ninja Adventure, CC0) ----------
   Toca num elemento <audio> comum, não no Web Audio: no iPhone com a chave de silencioso ligada o Web Audio
   fica mudo, e tocar mídia comum faz o sistema tratar o jogo como "reprodução", liberando também os efeitos. */
const MUSIC = ['title', 'vila', 'campina', 'bosque', 'mina', 'pantano', 'ruinas', 'deserto', 'vulcao', 'boss', 'boss2', 'dg_toca', 'dg_templo', 'dg_tengu', 'evento'];
const musEl = new Audio(); musEl.loop = true; musEl.preload = 'auto';
const musBlob = {}; G.audioOk = false; G.audioErr = '';
async function musURL(k) { // blob: evita problemas de mídia vinda do cache do site offline
  if (musBlob[k]) return musBlob[k];
  try { const r = await fetch(`assets/music/${k}.mp3`); if (!r.ok) throw new Error('HTTP ' + r.status); return (musBlob[k] = URL.createObjectURL(await r.blob())); }
  catch (e) { G.audioErr = 'música: ' + (e.message || e); return `assets/music/${k}.mp3`; }
}
function musPlay() { if (!G.audioOk || !G.settings.music || !G.musKey) return; const p = musEl.play(); if (p && p.catch) p.catch(e => { G.audioErr = 'música: ' + (e.name || e.message); }); }
G.music = async key => {
  if (!G.settings.music) { musEl.pause(); G.musKey = null; return; }
  if (G.musKey === key) { if (musEl.paused && performance.now() - (G.musTry || 0) > 2000) { G.musTry = performance.now(); musPlay(); } return; }
  G.musKey = key; const url = await musURL(key); if (G.musKey !== key) return;
  musEl.src = url; musEl.volume = /^boss/.test(key) ? .5 : .38; musPlay();
};
G.audioUnlock = () => {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
  try { const sm = G.game && G.game.sound; if (sm && sm.context && sm.context.state !== 'running') sm.context.resume(); } catch (e) { G.audioErr = 'efeitos: ' + e.message; }
  if (!G.audioOk) { G.audioOk = true; musPlay(); } else if (musEl.paused && G.musKey && G.settings.music) musPlay();
};
['pointerup', 'touchend', 'click', 'keydown'].forEach(ev => addEventListener(ev, () => G.audioUnlock(), { capture: true, passive: true }));
addEventListener('visibilitychange', () => { if (document.hidden) musEl.pause(); else musPlay(); });
G.audioStatus = () => { const sm = G.game && G.game.sound; return `Efeitos: ${sm && sm.context ? (sm.context.state === 'running' ? 'ativos' : 'bloqueados (' + sm.context.state + ')') : 'sem Web Audio'} · Música: ${!G.settings.music ? 'desligada' : musEl.paused ? 'parada' : 'tocando'}${G.audioErr ? ' · último erro: ' + G.audioErr : ''}`; };
/* posições alinhadas ao pixel da tela: movimento suave sem tremer o sprite */
G.zoom = 3;
const snap = v => Math.round(v * G.zoom) / G.zoom;

class Boot extends Phaser.Scene {
  constructor() { super('boot'); }
  preload() {
    this.load.spritesheet('atlas', 'assets/atlas.png', { frameWidth: 16, frameHeight: 16 });
    loadArt(this);
    this.load.on('loaderror', f => G.logErr('falha ao carregar ' + f.key + ' (' + f.url + ')', 'carregamento'));
    for (const list of Object.values(SFX)) for (const k of list) this.load.audio(k, `assets/sfx/${k}.mp3`);
    const bar = document.getElementById('loadBar'); this.load.on('progress', v => { if (bar) bar.style.width = (v * 100) + '%'; });
  }
  create() {
    atlasImg = this.textures.get('atlas').getSourceImage();
    G.faceImg = this.textures.get('faces').getSourceImage(); G.skillImg = this.textures.get('skills').getSourceImage();
    G.equipImg = this.textures.exists('equip') ? this.textures.get('equip').getSourceImage() : null;
    makeAnims(this);
    document.querySelectorAll('img[data-ic]').forEach(i => i.src = iconURL(i.dataset.ic));
    document.getElementById('loading').hidden = true;
    G.mode = 'title'; renderTitle();
    this.scene.start('world');
  }
}
class World extends Phaser.Scene {
  constructor() { super('world'); }
  create() { // protegido: um erro aqui congelaria o jogo para sempre (a cena é recriada a cada troca de mapa)
    this.ready = false;
    try { this.build(); this.failN = 0; this.ready = true; }
    catch (e) {
      G.logErr(e, 'create'); G.changing = false; this.failN = (this.failN || 0) + 1;
      if (G.mode === 'play' && P && this.failN < 2) { P.region = 'vila'; G.spawnHow = 'spawn'; G.toast && G.toast('Erro ao abrir o mapa. Voltando à vila (registrado no Menu).', 3500); setTimeout(() => G.restartWorld(), 0); }
    }
  }
  build() {
    G.scene = this; G.changing = false;
    G.mobs = []; G.projs = []; G.tele = []; G.areas = []; G.floats = []; G.fx = []; G.parts = []; G.corpses = []; G.traps = []; G.fires = []; for (const c of G.carcass || []) if (c.spr && c.spr.active) c.spr.destroy(); G.carcass = []; if (P) { P.flag = null; P.egideOn = 0; }
    const id = G.mode === 'play' ? P.region : 'vila', m = getMap(id); G.map = m;
    buildMapLayers(this, m);
    const cam = this.cameras.main; cam.setBounds(0, 0, m.w * 16, m.h * 16); cam.roundPixels = false; this.fitZoom();
    setupLight(this);
    this.npcSpr = [];
    for (const n of m.npcs) { const s = actor(this, ART.npc[n.id], n.x * 16 + 8, n.y * 16 + 15).setDepth(n.y * 16 + 15); animate(s, 0, false); this.add.ellipse(n.x * 16 + 8, n.y * 16 + 15, 10, 4, 0, .28).setDepth(2); this.npcSpr.push({ s, n, d: 0 }); m.solid[n.y * m.w + n.x] = 1; }
    this.plotSpr = m.plots.map(p => this.add.sprite(p.x * 16 + 8, p.y * 16 + 16, 'atlas', 0).setOrigin(.5, 1).setDepth(p.y * 16 + 4).setVisible(false));
    G.drawPlots = () => { if (G.mode !== 'play') return; this.plotSpr.forEach((s, i) => { const st = plotState(i); if (st.empty) { s.setVisible(false); return; } const base = { cenoura: 0, nabo: 12, milho: 24, tomate: 36, repolho: 48, trigo: 60 }[st.C.crop]; s.setFrame(fr('F:' + (base + 4 + Math.min(2, Math.floor(st.f * 3))))).setVisible(true); }); };
    if (G.mode !== 'play') { cam.centerOn(m.w * 8, m.h * 8); this.titleT = 0; G.music('title'); return; }
    // posição de chegada
    let sx = m.spawn.x * 16 + 8, sy = m.spawn.y * 16 + 12;
    const how = G.spawnHow || 'pos';
    if (how === 'way' && m.waystone) { sx = m.waystone.x * 16 + 8; sy = m.waystone.y * 16 + 30; }
    else if (how.startsWith('from:')) { const e = m.exits.find(x => x.to === how.slice(5)); if (e) { sx = e.ix * 16 + 8; sy = e.iy * 16 + 12; } }
    else if (how === 'pos' && P.pos && P.region === m.id) { sx = P.pos[0]; sy = P.pos[1]; }
    else if (how === 'dgout' && m.dgIn) { sx = m.dgIn.x * 16 + 8; sy = (m.dgIn.y + 1) * 16 + 12; } // saiu da masmorra: na porta dela
    if (blocked(sx, sy, PR)) { for (let r = 1; r < 8; r++) { let ok = false; for (let a = 0; a < 8; a++) { const x = sx + Math.cos(a / 8 * 6.28) * r * 12, y = sy + Math.sin(a / 8 * 6.28) * r * 12; if (!blocked(x, y, PR)) { sx = x; sy = y; ok = true; break; } } if (ok) break; } }
    if (blocked(sx, sy, PR)) { const tx0 = Math.floor(sx / 16), ty0 = Math.floor(sy / 16); search: for (let r = 1; r < 30; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue; const x = (tx0 + dx) * 16 + 8, y = (ty0 + dy) * 16 + 12; if (inb(m, tx0 + dx, ty0 + dy) && !blocked(x, y, PR)) { sx = x; sy = y; break search; } } }
    P.x = sx; P.y = sy; G.spawnHow = 'pos';
    makePlayerSprite(this); this.camX = P.x; this.camY = P.y - 8; cam.centerOn(this.camX, this.camY);
    setupSpawns(); advOnMap(); // encontros e eventos recomeçam; alvos do Quadro aparecem
    G.drawPlots();
    if (!P.visited[m.id]) { P.visited[m.id] = 1; }
    questProgress('reach', m.id, 1);
    G.zone(m.name, REGIONS[m.id].sub);
    renderActions(); renderTracker(); calcStats();
    G.music(m.id);
    G.paused = !!G.panel; this.miniT = 0; this.trT = 0; this.saveT = 0; this.interT = 0; this.nodeT = 0;
  }
  fitZoom() {
    const W = Math.round(innerWidth * G.dpr), H = Math.round(innerHeight * G.dpr);
    if (this.scale.width !== W || this.scale.height !== H) this.scale.resize(W, H);
    const c = this.game.canvas; c.style.width = innerWidth + 'px'; c.style.height = innerHeight + 'px';
    let mid = Math.max(2, Math.round(H / 250)); if (W / mid < 340) mid = Math.max(2, Math.floor(W / 340)); // "média"
    const z = [mid + 1, mid, Math.max(1, mid - 1)][G.settings.cam || 0]; // perto (padrão), média, longe: sempre três zooms diferentes
    this.cameras.main.setZoom(z); this.cameras.main.setSize(W, H); G.zoom = z;
  }
  update(t, delta) {
    if (G.changing || !this.ready) return; // troca de mapa em andamento (ou cena que falhou ao montar): não mexe em nada
    try { this.step(delta); }
    catch (e) { G.logErr(e, 'update'); if (!this.errShown) { this.errShown = 1; G.toast && G.toast('Um erro foi contornado e registrado (Menu > Relatório de erros).', 3500); } }
  }
  step(delta) {
    const dt = Math.min(delta / 1000, .05);
    if (G.mode !== 'play') { this.titleT += dt; const cam = this.cameras.main; cam.centerOn(G.map.w * 8 + Math.sin(this.titleT * .1) * 160, G.map.h * 8 + Math.cos(this.titleT * .13) * 90); updateLight(this); return; }
    updateParts(dt); updateFxList(dt);
    if (G.paused) { updateLight(this); drawOverlay(0); return; }
    if (G.hitstop > 0) { G.hitstop -= dt; drawOverlay(0); return; }
    G.time += dt; P.play = (P.play || 0) + dt; G.clock += dt; if (G.potCd > 0) G.potCd -= dt;
    if (G.streak.t > 0) G.streak.t -= dt;
    const night = isNight(); if (night && !this.wasNight) { G.bloodMoon = chance(.12); if (G.bloodMoon && G.map.id !== 'vila') G.toast('Lua de Sangue! Monstros renascem duas vezes mais rápido e dão +50% de XP.'); } this.wasNight = night;
    G.tokens = G.mobs.reduce((n, m) => n + (!m.dead && m.state === 'wind' && !m.def.ranged ? 1 : 0), 0);
    updatePlayer(dt);
    for (const m of G.mobs) updateMob(m, dt);
    separateMobs(); updateProjs(dt); updateTele(dt); updateAreas(dt); updateTraps(dt); updateChannel(dt); updateBuffs(dt);
    updateSpawns(dt * (G.bloodMoon && night ? 2 : 1));
    updateHazards(dt);
    dgTick(dt); sxTick(dt); advTick(dt); // masmorras, conjuntos novos, missões com mecânica, eventos e conquistas
    if ((this.nodeT -= dt) <= 0) { this.nodeT = 1; updateNodes(); G.drawPlots(); } if ((this.glT = (this.glT || 0) - dt) <= 0) { this.glT = 1.5; glintNodes(); }
    if ((this.interT -= dt) <= 0) { this.interT = .15; G.inter = findInteract(); }
    if (G.changing) return; // um canal (pedra-guia, voltar à vila) ou o renascimento trocou o mapa neste quadro
    if (!P.dead && !P.dash && !P.pull) for (const e of G.map.exits) { if (Math.hypot(P.x - (e.x * 16 + 8), P.y - (e.y * 16 + 8)) < 20) { G.gotoRegion(e.to, 'from:' + G.map.id); return; } }
    for (const s of this.npcSpr) { const dx = P.x - s.s.x, dy = P.y - s.s.y; if (dx * dx + dy * dy < 48 * 48) { const d = dirOf(Math.atan2(dy, dx), s.d); if (d !== s.d) { s.d = d; animate(s.s, d, false); } } }
    fadeCanopy(this, dt);
    if (G.boss && !G.boss.dead && G.boss.state !== 'idle' && G.boss.state !== 'return' && G.boss.dp < 260) G.music(G.boss.def.music || 'boss'); else G.music(advMusic() || G.map.id);
    for (const f of G.fires) if (f.spr) { f.spr.setScale(1 + Math.sin(G.time * 12) * .05); if (f.t <= .1) { f.spr.destroy(); f.spr = null; } }
    updateWeather(this, dt);
    const cam = this.cameras.main, k = 1 - Math.pow(.0005, dt); // câmera suave, presa ao pixel da tela
    const mv = moveVec(), la = 1 - Math.pow(.05, dt); this.lookX = (this.lookX || 0) + (mv.x * 26 - (this.lookX || 0)) * la; this.lookY = (this.lookY || 0) + (mv.y * 18 - (this.lookY || 0)) * la; // olha um pouco à frente
    // luta de chefe: a câmera puxa um pouco na direção do chefe; com a tela deitada, chefes altos logo acima do herói ficavam com o corpo fora do quadro
    const B = G.boss, bf = B && !B.dead && B.sprite && B.state !== 'idle' && B.state !== 'return' && B.dp < 220;
    const bx = bf ? clamp((B.x - P.x) * .4, -70, 70) : 0, by = bf ? clamp((B.y - B.sprite.displayHeight * .45 - P.y) * .4, -42, 42) : 0;
    this.bossX = (this.bossX || 0) + (bx - (this.bossX || 0)) * la; this.bossY = (this.bossY || 0) + (by - (this.bossY || 0)) * la;
    this.camX += (P.x + this.lookX + this.bossX - this.camX) * k; this.camY += (P.y - 8 + this.lookY + this.bossY - this.camY) * k;
    cam.centerOn(this.camX, this.camY); cam.scrollX = snap(cam.scrollX); cam.scrollY = snap(cam.scrollY);
    if (G.shake > 0) { cam.shake(60, G.shake * .006, true); G.shake = Math.max(0, G.shake - dt * 3); }
    updateLight(this);
    updateHUD(); drawOverlay(dt);
    if ((this.miniT -= dt) <= 0) { this.miniT = .15; drawMini(); }
    if ((this.trT -= dt) <= 0) { this.trT = .5; renderTracker(); }
    if ((this.saveT += dt) > 20) { this.saveT = 0; G.save(true); }
  }
}
G.zone = (a, b) => { const z = $('zoneT'); z.innerHTML = `<b>${esc(a)}</b><small>${esc(b)}</small>`; z.style.opacity = 1; clearTimeout(G.zoneT); G.zoneT = setTimeout(() => z.style.opacity = 0, 2500); };
/* Troca de mapa. Antes: G.scene = null + restart() dentro do update; o resto do quadro (updateSpawns)
   lia G.scene.cameras, lançava erro e o laço do Phaser parava: o jogo congelava. Agora a cena continua
   válida e uma trava (G.changing) faz o update parar até a cena nova ser criada. */
G.gotoRegion = (id, how) => {
  if (!P || G.changing) return; G.cancelChannel('silent');
  P.region = id; G.spawnHow = how; G.boss = null;
  G.restartWorld();
};
G.restartWorld = () => { const sc = G.game && G.game.scene.getScene('world'); if (!sc) return; G.changing = true; sc.scene.restart(); };
const RECALL_CD = 60; // recarga do Voltar à vila: deixava de ser atalho de cura
G.recall = () => {
  if (G.map.id === 'vila') { G.toast('Você já está na vila.'); return; }
  if (G.map.dg) { G.toast('Na masmorra, saia pela escada da entrada ou pelo Menu.'); return; }
  const left = Math.ceil(RECALL_CD - (G.time - (G.recallAt ?? -999))); if (left > 0) { G.toast(`Voltar à vila disponível em ${left} s.`); return; }
  startChannel({ dur: 3, label: 'Voltando à vila…', icon: 'ND:43', done: () => { G.recallAt = G.time; G.gotoRegion('vila', 'way'); } });
};
G.respawn = () => { if (G.map && G.map.dg && G.dg) return dgRespawn(); $('dead').hidden = true; P.dead = false; P.hp = Math.round(P.st.hp * .4); P.mp = Math.round(P.st.mp * .4); /* renasce com 40%: morrer deixa de ser cura grátis */ P.status = {}; P.stats.deaths++; G.toast(`Você acordou na vila. Perdeu ${P.lostGold || 0} de ouro${P.lostXp ? ` e ${fmt(P.lostXp)} de XP` : ''}.`); G.gotoRegion('vila', 'spawn'); };
/* materiais juntados (ajuste 10/12/2026): Presa de Lobo vira Presa, Ectoplasma vira Essência Sombria (1 para 1) */
function migrateBag() {
  for (const [a, b] of Object.entries(MERGED)) if (P.bag[a]) { P.bag[b] = (P.bag[b] || 0) + P.bag[a]; delete P.bag[a]; }
  for (const c of [...(P.contracts.active || []), ...(P.contracts.offers || []), ...(P.daily.list || [])]) { if (c && MERGED[c.target]) c.target = MERGED[c.target]; if (c && c.items) for (const [a, b] of Object.entries(MERGED)) if (c.items[a]) { c.items[b] = (c.items[b] || 0) + c.items[a]; delete c.items[a]; } }
  P.gear = P.gear.filter(it => GEAR[it.key]); // peça que deixou de existir não quebra a bolsa
  for (const s of Object.keys(P.eq)) if (!itemByUid(P.eq[s])) delete P.eq[s];
  if (!P.eq.arma && P.gear[0]) P.eq.arma = P.gear[0].uid;
}
G.startGame = data => {
  const base = newPlayer(data.cls, data.name, data.diff || 'normal', data.slot || 0);
  P = Object.assign(base, JSON.parse(JSON.stringify(data)));
  for (const k of Object.keys(base)) if (P[k] === undefined || (typeof base[k] === 'object' && base[k] && !Array.isArray(base[k]) && (typeof P[k] !== 'object' || !P[k]))) P[k] = base[k];
  if (!itemByUid(P.eq.arma)) P.eq.arma = P.gear[0].uid;
  migrateTree(data.treeV);
  migrateBag();
  advInit(); // Fase D: Marcas, Quadro de Caçadas, conquistas (valores padrão nos saves antigos)
  Object.assign(P, { cds: {}, status: {}, sbuff: {}, inv: 0, dash: null, nextCrit: 0, combatT: 99, dead: false, face: 0, faceT: 0, atkAnim: 0, spin: 0, dodgeCd: 0, flashT: 0 });
  G.clock = P.clock || 60; G.bossDead = P.bossDead || {}; G.maps = {};
  calcStats(); P.hp = P.st.hp; P.mp = P.st.mp;
  refreshContracts();
  G.mode = 'play'; G.paused = false; G.panel = null; G.spawnHow = 'pos'; G.dg = null;
  if (REGIONS[P.region] && REGIONS[P.region].dg) { P.region = DUNGEONS[P.region].from; P.pos = null; P.dgBack = 1; }
  if (P.dgBack) { delete P.dgBack; G.spawnHow = 'dgout'; } // salvo dentro da masmorra: volta para a porta
  $('title').hidden = true; $('hud').hidden = false; $('joy').hidden = false; $('touch').hidden = false;
  store.set('pedravale2_last', String(P.slot));
  G.restartWorld();
  setTimeout(() => G.toast(P.lvl === 1 && !Object.keys(P.quests.done).length ? 'Fale com a Prefeita Lúcia (marcada com !) para começar.' : `Bem-vindo de volta, ${P.name}.`, 3500), 400);
  if (data.balV === undefined) setTimeout(() => G.mode === 'play' && G.toast('Novidade: classes reequilibradas (Arqueiro, Mago e Guerreiro) e chefes com mais vida.', 5000), 4200); // aviso único do ajuste de 11/12/2026: saves novos já vêm com balV
};
G.toTitle = () => {
  G.mode = 'title'; G.paused = true; $('hud').hidden = true; $('joy').hidden = true; $('touch').hidden = true; G.closeAll(); G.mode = 'title';
  P = null; G.boss = null; G.dg = null; renderTitle(); G.restartWorld();
};
const saveNow = () => { G.saveNow = 1; G.save(true); G.saveNow = 0; };
addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
addEventListener('pagehide', saveNow);

/* o laço do Phaser para de vez se o quadro lançar exceção; o envoltório registra e segue */
function guardLoop(game) {
  const raf = game.loop && game.loop.raf; if (!raf || raf.__guard) return; raf.__guard = 1;
  const safe = cb => cb.__safe ? cb : Object.assign(function (t) { try { cb(t); } catch (e) { G.logErr(e, 'laço'); } }, { __safe: 1 });
  if (raf.callback) raf.callback = safe(raf.callback);
  const start = raf.start.bind(raf); raf.start = (cb, f, d) => start(safe(cb), f, d);
}
window.addEventListener('load', () => {
  setupUI();
  cloudInit();
  const game = new Phaser.Game({
    type: Phaser.AUTO, parent: 'game', width: Math.round(innerWidth * G.dpr), height: Math.round(innerHeight * G.dpr), backgroundColor: '#1d1320',
    pixelArt: true, roundPixels: false, antialias: false, scale: { mode: Phaser.Scale.NONE }, input: { keyboard: false, mouse: false, touch: false, gamepad: false },
    audio: { disableWebAudio: false }, scene: [Boot, World], banner: false, fps: { target: 60 }
  });
  G.game = game;
  game.events.once('ready', () => guardLoop(game));
  let lastF = -1, still = 0; // vigia: se o laço parar por qualquer motivo, registra e religa
  setInterval(() => {
    const L = game.loop; if (!L || document.hidden || !L.running) { still = 0; lastF = -1; return; }
    if (L.frame !== lastF) { lastF = L.frame; still = 0; return; }
    if (++still < 3) return; still = 0;
    G.logErr('laço do jogo parado; religado pelo vigia', 'vigia');
    try { guardLoop(game); const step = L.hasFpsLimit ? L.stepLimitFPS.bind(L) : L.step.bind(L); L.raf.stop(); L.raf.start(step, L.forceSetTimeOut, L._target); } catch (e) { }
  }, 1000);
  addEventListener('resize', () => { const s = game.scene.getScene('world'); if (s && s.sys.isActive()) s.fitZoom(); });
  window.__pv = { G, get P() { return P; }, tryCast, dodge, interact, giveGear, addItem, gainXP, makeMob, hitMob };
});
