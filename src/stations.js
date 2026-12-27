// Route IDs, badge colors and names in romaji, standard Japanese and kana.
const routes = {
  TY: ['TY', '#c62d4c', 'Tōyoko Line', '東横線', 'とうよこせん'],
  MM: ['MM', '#174d8d', 'Minatomirai Line', 'みなとみらい線', 'みなとみらいせん'],
  JY: ['JY', '#79a42e', 'Yamanote Line', '山手線', 'やまのてせん'],
  Z: ['Z', '#8655a2', 'Hanzōmon Line', '半蔵門線', 'はんぞうもんせん'],
  DT: ['DT', '#008368', 'Den-en-toshi Line', '田園都市線', 'でんえんとしせん'],
  OM: ['OM', '#d36317', 'Ōimachi Line', '大井町線', 'おおいまちせん'],
  SG: ['SG', '#b88a11', 'Setagaya Line', '世田谷線', 'せたがやせん'],
  HS: ['HS', '#17699a', 'Hanshin Main Line', '阪神本線', 'はんしんほんせん'],
  P: ['P', '#204d80', 'JR Yumesaki Line', 'JRゆめ咲線', 'ジェイアールゆめさきせん'],
  A: ['A', '#bc525c', 'Toei Asakusa Line', '都営浅草線', 'とえいあさくさせん'],
  B: ['B', '#155c9d', 'Yokohama Blue Line', '横浜市営地下鉄ブルーライン', 'よこはましえいちかてつブルーライン'],
  C: ['C', '#138456', 'Chiyoda Line', '千代田線', 'ちよだせん'],
  E: ['E', '#be276b', 'Ōedo Line', '大江戸線', 'おおえどせん'],
  F: ['F', '#98513e', 'Fukutoshin Line', '副都心線', 'ふくとしんせん'],
  G: ['G', '#c67407', 'Ginza Line', '銀座線', 'ぎんざせん'],
  GY: ['G', '#559137', 'Yokohama Green Line', '横浜市営地下鉄グリーンライン', 'よこはましえいちかてつグリーンライン'],
  H: ['H', '#747a80', 'Hibiya Line', '日比谷線', 'ひびやせん'],
  HK: ['HK', '#853e47', 'Hankyu Kōbe Line', '阪急神戸線', 'はんきゅうこうべせん'],
  HI: ['HK', '#853e47', 'Hankyu Imazu Line', '阪急今津線', 'はんきゅういまづせん'],
  HH: ['HK', '#853e47', 'Hankyu Takarazuka Line', '阪急宝塚線', 'はんきゅうたからづかせん'],
  HY: ['HK', '#853e47', 'Hankyu Kyōto Line', '阪急京都線', 'はんきゅうきょうとせん'],
  HM: ['HK', '#853e47', 'Hankyu Kōbe Kōsoku Line', '阪急神戸高速線', 'はんきゅうこうべこうそくせん'],
  HN: ['HS', '#c76c14', 'Hanshin Namba Line', '阪神なんば線', 'はんしんなんばせん'],
  HW: ['HS', '#a74276', 'Hanshin Mukogawa Line', '阪神武庫川線', 'はんしんむこがわせん'],
  HC: ['HS', '#23714c', 'Hanshin Kōbe Kōsoku Line', '阪神神戸高速線', 'はんしんこうべこうそくせん'],
  I: ['I', '#257cae', 'Mita Line', '三田線', 'みたせん'],
  IK: ['IK', '#bd4d78', 'Ikegami Line', '池上線', 'いけがみせん'],
  IN: ['IN', '#2c56a2', 'Keiō Inokashira Line', '京王井の頭線', 'けいおういのかしらせん'],
  JA: ['JA', '#198064', 'Saikyō Line', '埼京線', 'さいきょうせん'],
  JB: ['JB', '#a47c10', 'Chūō–Sōbu Line', '中央・総武線', 'ちゅうおう・そうぶせん'],
  JC: ['JC', '#d6571e', 'Chūō Rapid Line', '中央線快速', 'ちゅうおうせんかいそく'],
  JCO: ['JC', '#487f38', 'Ōme Line', '青梅線', 'おうめせん'],
  JE: ['JE', '#bd304d', 'Keiyō Line', '京葉線', 'けいようせん'],
  JH: ['JH', '#437d2e', 'Yokohama Line', '横浜線', 'よこはません'],
  JHA: ['JR', '#82665d', 'JR Hachikō Line', 'JR八高線', 'ジェイアールはちこうせん'],
  JI: ['JI', '#a47c10', 'Tsurumi Line', '鶴見線', 'つるみせん'],
  JJ: ['JJ', '#298461', 'Jōban Rapid Line', '常磐線快速', 'じょうばんせんかいそく'],
  JK: ['JK', '#1c84a9', 'Keihin–Tōhoku Line', '京浜東北線', 'けいひんとうほくせん'],
  JKR: ['JK', '#1c84a9', 'Negishi Line', '根岸線', 'ねぎしせん'],
  JM: ['JM', '#bc522a', 'Musashino Line', '武蔵野線', 'むさしのせん'],
  JN: ['JN', '#af8613', 'JR Nambu Line', 'JR南武線', 'ジェイアールなんぶせん'],
  JO: ['JO', '#255d9c', 'Yokosuka Line', '横須賀線', 'よこすかせん'],
  JOS: ['JO', '#255d9c', 'Sōbu Rapid Line', '総武線快速', 'そうぶせんかいそく'],
  JS: ['JS', '#a83049', 'Shōnan–Shinjuku Line', '湘南新宿ライン', 'しょうなんしんじゅくライン'],
  JT: ['JT', '#c06425', 'Tōkaidō Line', '東海道線', 'とうかいどうせん'],
  JU: ['JU', '#c06425', 'Utsunomiya / Takasaki Lines', '宇都宮線・高崎線', 'うつのみやせん・たかさきせん'],
  AJC: ['A', '#2a6b9e', 'JR Kōbe Line', 'JR神戸線', 'ジェイアールこうべせん'],
  AJK: ['A', '#2a6b9e', 'JR Kyōto Line', 'JR京都線', 'ジェイアールきょうとせん'],
  JRGK: ['H', '#a84283', 'JR Gakkentoshi Line', 'JR学研都市線', 'ジェイアールがっけんとしせん'],
  JRH: ['H', '#a84283', 'JR Tōzai Line', 'JR東西線', 'ジェイアールとうざいせん'],
  JRO: ['O', '#b6344c', 'Ōsaka Loop Line', '大阪環状線', 'おおさかかんじょうせん'],
  JRG: ['G', '#bf691f', 'JR Takarazuka Line', 'JR宝塚線', 'ジェイアールたからづかせん'],
  JRI: ['I', '#755744', 'Kakogawa Line', '加古川線', 'かこがわせん'],
  JRJ: ['J', '#94375b', 'Bantan Line', '播但線', 'ばんたんせん'],
  JRK: ['K', '#9e5948', 'Kishin Line', '姫新線', 'きしんせん'],
  JRQ: ['Q', '#367d51', 'Yamatoji Line', '大和路線', 'やまとじせん'],
  JRR: ['R', '#a55d23', 'Hanwa Line', '阪和線', 'はんわせん'],
  JRSY: ['A', '#2a6b9e', 'JR Sanyō Line', 'JR山陽線', 'ジェイアールさんようせん'],
  JRU: ['F', '#3d7d95', 'Ōsaka Higashi Line', 'おおさか東線', 'おおさかひがしせん'],
  JRW: ['WM', '#2a6b9e', 'Wadamisaki Line', '和田岬線', 'わだみさきせん'],
  K: ['K', '#357d44', 'Kōbe Kaigan Line', '神戸市営地下鉄海岸線', 'こうべしえいちかてつかいがんせん'],
  KD: ['KD', '#2f689a', 'Kodomonokuni Line', 'こどもの国線', 'こどものくにせん'],
  KH: ['KH', '#2e745d', 'Keihan Main Line', '京阪本線', 'けいはんほんせん'],
  KK: ['KK', '#2672a1', 'Keikyū Main Line', '京急本線', 'けいきゅうほんせん'],
  KKA: ['KK', '#2672a1', 'Keikyū Airport Line', '京急空港線', 'けいきゅうくうこうせん'],
  KKD: ['KK', '#2672a1', 'Keikyū Daishi Line', '京急大師線', 'けいきゅうだいしせん'],
  KKU: ['KK', '#2672a1', 'Keikyū Kurihama Line', '京急久里浜線', 'けいきゅうくりはません'],
  KKZ: ['KK', '#2672a1', 'Keikyū Zushi Line', '京急逗子線', 'けいきゅうずしせん'],
  KNA: ['A', '#a6562f', 'Kintetsu Nara Line', '近鉄奈良線', 'きんてつならせん'],
  KNO: ['D', '#285d89', 'Kintetsu Ōsaka Line', '近鉄大阪線', 'きんてつおおさかせん'],
  KNM: ['F', '#5a773e', 'Kintetsu Minami-Ōsaka Line', '近鉄南大阪線', 'きんてつみなみおおさかせん'],
  KO: ['KO', '#ae3768', 'Keiō Line', '京王線', 'けいおうせん'],
  KOS: ['KO', '#ae3768', 'Keiō Sagamihara Line', '京王相模原線', 'けいおうさがみはらせん'],
  KS: ['KS', '#276197', 'Keisei Main Line', '京成本線', 'けいせいほんせん'],
  KOA: ['KS', '#276197', 'Keisei Oshiage Line', '京成押上線', 'けいせいおしあげせん'],
  M: ['M', '#cb3b3f', 'Marunouchi Line', '丸ノ内線', 'まるのうちせん'],
  MG: ['MG', '#2385a7', 'Meguro Line', '目黒線', 'めぐろせん'],
  MO: ['MO', '#27967d', 'Tokyo Monorail', '東京モノレール', 'とうきょうモノレール'],
  MR: ['M', '#b73b42', 'Midōsuji Line', '御堂筋線', 'みどうすじせん'],
  N: ['N', '#168777', 'Namboku Line', '南北線', 'なんぼくせん'],
  NKM: ['NK', '#2269a0', 'Nankai Main Line', '南海本線', 'なんかいほんせん'],
  NKK: ['NK', '#ad642f', 'Nankai Kōya Line', '南海高野線', 'なんかいこうやせん'],
  NT: ['NT', '#7f3d80', 'Nippori–Toneri Liner', '日暮里・舎人ライナー', 'にっぽり・とねりライナー'],
  OE: ['OE', '#257fa4', 'Odakyū Enoshima Line', '小田急江ノ島線', 'おだきゅうえのしません'],
  OH: ['OH', '#257fa4', 'Odakyū Odawara Line', '小田急小田原線', 'おだきゅうおだわらせん'],
  OMC: ['C', '#23784f', 'Osaka Metro Chūō Line', '大阪メトロ中央線', 'おおさかメトロちゅうおうせん'],
  OMK: ['K', '#8e5439', 'Sakaisuji Line', '堺筋線', 'さかいすじせん'],
  OMN: ['N', '#697d28', 'Nagahori Tsurumi-ryokuchi Line', '長堀鶴見緑地線', 'ながほりつるみりょくちせん'],
  PL: ['P', '#42864c', 'Port Liner', 'ポートライナー', 'ポートライナー'],
  R: ['R', '#246c91', 'Rinkai Line', 'りんかい線', 'りんかいせん'],
  RI: ['R', '#2c827a', 'Rokkō Island Line', '六甲アイランド線', 'ろっこうアイランドせん'],
  S: ['S', '#677d26', 'Toei Shinjuku Line', '都営新宿線', 'とえいしんじゅくせん'],
  SA: ['SA', '#b43c82', 'Tokyo Sakura Tram', '東京さくらトラム', 'とうきょうさくらトラム'],
  SH: ['SH', '#8655a2', 'Tōkyū Shin-Yokohama Line', '東急新横浜線', 'とうきゅうしんよこはません'],
  SK: ['新', '#29734d', 'JR East Shinkansen', 'JR東日本の新幹線', 'ジェイアールひがしにほんの しんかんせん'],
  SI: ['SI', '#b17124', 'Seibu Ikebukuro Line', '西武池袋線', 'せいぶいけぶくろせん'],
  SIC: ['SI', '#b17124', 'Seibu Chichibu Line', '西武秩父線', 'せいぶちちぶせん'],
  SIS: ['SI', '#26817f', 'Seibu Sayama Line', '西武狭山線', 'せいぶさやません'],
  SIT: ['SI', '#26817f', 'Seibu Toshima Line', '西武豊島線', 'せいぶとしません'],
  SIY: ['SI', '#b17124', 'Seibu Yūrakuchō Line', '西武有楽町線', 'せいぶゆうらくちょうせん'],
  SL: ['SL', '#7d4590', 'Yokohama Seaside Line', '横浜シーサイドライン', 'よこはまシーサイドライン'],
  SO: ['SO', '#24568f', 'Sōtetsu Main Line', '相鉄本線', 'そうてつほんせん'],
  SR: ['S', '#22758a', 'Sennichimae Line', '千日前線', 'せんにちまえせん'],
  SS: ['SS', '#287499', 'Seibu Shinjuku Line', '西武新宿線', 'せいぶしんじゅくせん'],
  SSH: ['SS', '#287499', 'Seibu Haijima Line', '西武拝島線', 'せいぶはいじません'],
  SSK: ['SK', '#497c4e', 'Seibu Kokubunji Line', '西武国分寺線', 'せいぶこくぶんじせん'],
  SSW: ['SK', '#a47c10', 'Seibuen Line', '西武園線', 'せいぶえんせん'],
  ST: ['新', '#236aa4', 'Tōkaidō Shinkansen', '東海道新幹線', 'とうかいどうしんかんせん'],
  SSY: ['新', '#236aa4', 'Sanyō Shinkansen', '山陽新幹線', 'さんようしんかんせん'],
  SY: ['S', '#27734d', 'Seishin–Yamate Line', '神戸市営地下鉄西神・山手線', 'こうべしえいちかてつせいしん・やまてせん'],
  SYR: ['SY', '#af5237', 'Sanyō Railway Main Line', '山陽電鉄本線', 'さんようでんてつほんせん'],
  T: ['T', '#1883a9', 'Tōzai Line', '東西線', 'とうざいせん'],
  TM: ['TM', '#9b417d', 'Tōkyū Tamagawa Line', '東急多摩川線', 'とうきゅうたまがわせん'],
  TT: ['TT', '#9f6135', 'Tama Monorail', '多摩モノレール', 'たまモノレール'],
  TX: ['TX', '#4d4d8b', 'Tsukuba Express', 'つくばエクスプレス', 'つくばエクスプレス'],
  TJ: ['TJ', '#246080', 'Tōbu Tōjō Line', '東武東上線', 'とうぶとうじょうせん'],
  TN: ['T', '#803b8e', 'Tanimachi Line', '谷町線', 'たにまちせん'],
  TS: ['TS', '#29568d', 'Tōbu Skytree Line', '東武スカイツリーライン', 'とうぶスカイツリーライン'],
  U: ['U', '#317591', 'Yurikamome', 'ゆりかもめ', 'ゆりかもめ'],
  Y: ['Y', '#9b792c', 'Yūrakuchō Line', '有楽町線', 'ゆうらくちょうせん'],
  YB: ['Y', '#2d649a', 'Yotsubashi Line', '四つ橋線', 'よつばしせん'],
}

export const originalGameLines = ['TY', 'MM', 'JY', 'Z', 'DT', 'OM', 'SG', 'HS', 'P']
export const preKobeGameLines = [...originalGameLines, 'KK', 'KKA']
export const gameLinesV2 = [...preKobeGameLines, 'AJC']
export const gameLinesV3 = [...gameLinesV2, 'G', 'MG', 'TM', 'JN', 'F', 'S', 'A']
export const gameLinesV4 = [...gameLinesV3, 'SI']
export const gameLinesV5 = [...gameLinesV4, 'JRO']
export const gameLines = [...gameLinesV5, 'SS']
export const lines = Object.fromEntries(Object.entries(routes).map(([id, [badge, color, romaji, name, kanaName]]) =>
  [id, { id, badge, color, romaji, name, kanaName }],
))

// Station name | kana name | romaji | route IDs | optional name from English signage.
// The ~ prefix marks a nearby transfer that appears as a clue only.
const stationRows = `
渋谷|しぶや|Shibuya|TY JY Z DT G F JA JS IN
代官山|だいかんやま|Daikan-yama|TY
中目黒|なかめぐろ|Naka-meguro|TY H
祐天寺|ゆうてんじ|Yūtenji|TY
学芸大学|がくげいだいがく|Gakugei-daigaku|TY
都立大学|とりつだいがく|Toritsu-daigaku|TY
自由が丘|じゆうがおか|Jiyūgaoka|TY OM
田園調布|でんえんちょうふ|Den-en-chōfu|TY MG
多摩川|たまがわ|Tamagawa|TY MG TM
新丸子|しんまるこ|Shin-maruko|TY MG
武蔵小杉|むさしこすぎ|Musashi-kosugi|TY MG JN JO JS
元住吉|もとすみよし|Motosumiyoshi|TY MG
日吉|ひよし|Hiyoshi|TY MG SH GY
綱島|つなしま|Tsunashima|TY SH
大倉山|おおくらやま|Ōkurayama|TY
菊名|きくな|Kikuna|TY JH
妙蓮寺|みょうれんじ|Myōrenji|TY
白楽|はくらく|Hakuraku|TY
東白楽|ひがしはくらく|Higashi-hakuraku|TY
反町|たんまち|Tanmachi|TY
横浜|よこはま|Yokohama|TY MM JT JO JS JK JH KK SO B

新高島|しんたかしま|Shin-takashima|MM
みなとみらい|みなとみらい|Minatomirai|MM
馬車道|ばしゃみち|Bashamichi|MM
日本大通り|にほんおおどおり|Nihon-ōdōri|MM
元町・中華街|もとまち・ちゅうかがい|Motomachi-Chūkagai|MM

東京|とうきょう|Tōkyō|JY JK JC JT JU JO JOS JE M SK ST
神田|かんだ|Kanda|JY JK JC G
秋葉原|あきはばら|Akihabara|JY JK JB H TX ~S
御徒町|おかちまち|Okachimachi|JY JK ~G H E
上野|うえの|Ueno|JY JK JU JJ G H KS SK
鶯谷|うぐいすだに|Uguisudani|JY JK
日暮里|にっぽり|Nippori|JY JK JJ KS NT
西日暮里|にしにっぽり|Nishi-nippori|JY JK C NT
田端|たばた|Tabata|JY JK
駒込|こまごめ|Komagome|JY N
巣鴨|すがも|Sugamo|JY I
大塚|おおつか|Ōtsuka|JY SA
池袋|いけぶくろ|Ikebukuro|JY JA JS M Y F SI TJ
目白|めじろ|Mejiro|JY
高田馬場|たかだのばば|Takadanobaba|JY SS T
新大久保|しんおおくぼ|Shin-ōkubo|JY
新宿|しんじゅく|Shinjuku|JY JA JS JC JB M S E KO OH ~SS
代々木|よよぎ|Yoyogi|JY JB E
原宿|はらじゅく|Harajuku|JY C ~F
恵比寿|えびす|Ebisu|JY JA JS H
目黒|めぐろ|Meguro|JY MG N I
五反田|ごたんだ|Gotanda|JY IK A
大崎|おおさき|Ōsaki|JY JA JS R
品川|しながわ|Shinagawa|JY JK JT JU JO JJ KK ST
高輪ゲートウェイ|たかなわゲートウェイ|Takanawa Gētowei|JY JK|Takanawa Gateway
田町|たまち|Tamachi|JY JK ~A I
浜松町|はままつちょう|Hamamatsuchō|JY JK MO ~A E
新橋|しんばし|Shimbashi|JY JK JT JO G A U
有楽町|ゆうらくちょう|Yūrakuchō|JY JK Y H C I

表参道|おもてさんどう|Omote-sandō|Z G C
青山一丁目|あおやまいっちょうめ|Aoyama-itchōme|Z G E
永田町|ながたちょう|Nagatachō|Z Y N ~G M
半蔵門|はんぞうもん|Hanzōmon|Z
九段下|くだんした|Kudanshita|Z T S
神保町|じんぼうちょう|Jimbōchō|Z I S
大手町|おおてまち|Ōtemachi|Z M T C I
三越前|みつこしまえ|Mitsukoshimae|Z G JOS
水天宮前|すいてんぐうまえ|Suitengūmae|Z H ~A
清澄白河|きよすみしらかわ|Kiyosumi-shirakawa|Z E
住吉|すみよし|Sumiyoshi|Z S
錦糸町|きんしちょう|Kinshichō|Z JB JOS
押上|おしあげ|Oshiage|Z A TS KOA

池尻大橋|いけじりおおはし|Ikejiri-ōhashi|DT
三軒茶屋|さんげんぢゃや|Sangen-jaya|DT SG
駒沢大学|こまざわだいがく|Komazawa-daigaku|DT
桜新町|さくらしんまち|Sakura-shimmachi|DT
用賀|ようが|Yōga|DT
二子玉川|ふたこたまがわ|Futako-tamagawa|DT OM
二子新地|ふたこしんち|Futako-shinchi|DT OM
高津|たかつ|Takatsu|DT OM
溝の口|みぞのくち|Mizonokuchi|DT OM ~JN
梶が谷|かじがや|Kajigaya|DT
宮崎台|みやざきだい|Miyazakidai|DT
宮前平|みやまえだいら|Miyamaedaira|DT
鷺沼|さぎぬま|Saginuma|DT
たまプラーザ|たまプラーザ|Tama-purāza|DT|Tama-plaza
あざみ野|あざみの|Azamino|DT B
江田|えだ|Eda|DT
市が尾|いちがお|Ichigao|DT
藤が丘|ふじがおか|Fujigaoka|DT
青葉台|あおばだい|Aobadai|DT
田奈|たな|Tana|DT
長津田|ながつた|Nagatsuta|DT JH KD
つくし野|つくしの|Tsukushino|DT
すずかけ台|すずかけだい|Suzukakedai|DT
南町田グランベリーパーク|みなみまちだグランベリーパーク|Minami-machida Guranberī Pāku|DT|Minami-machida Grandberry Park
つきみ野|つきみの|Tsukimino|DT
中央林間|ちゅうおうりんかん|Chūō-rinkan|DT OE

大井町|おおいまち|Ōimachi|OM JK R
下神明|しもしんめい|Shimo-shimmei|OM
戸越公園|とごしこうえん|Togoshi-kōen|OM
中延|なかのぶ|Nakanobu|OM A
荏原町|えばらまち|Ebara-machi|OM
旗の台|はたのだい|Hatanodai|OM IK
北千束|きたせんぞく|Kita-senzoku|OM
大岡山|おおおかやま|Ōokayama|OM MG
緑が丘|みどりがおか|Midorigaoka|OM
九品仏|くほんぶつ|Kuhombutsu|OM
尾山台|おやまだい|Oyamadai|OM
等々力|とどろき|Todoroki|OM
上野毛|かみのげ|Kaminoge|OM

西太子堂|にしたいしどう|Nishi-taishidō|SG
若林|わかばやし|Wakabayashi|SG
松陰神社前|しょういんじんじゃまえ|Shōin-jinja-mae|SG
世田谷|せたがや|Setagaya|SG
上町|かみまち|Kamimachi|SG
宮の坂|みやのさか|Miyanosaka|SG
山下|やました|Yamashita|SG OH
松原|まつばら|Matsubara|SG
下高井戸|しもたかいど|Shimo-takaido|SG KO

大阪梅田|おおさかうめだ|Ōsaka-Umeda|HS HK HH HY ~AJC AJK ~JRO JRG JRU JRH MR TN YB
福島|ふくしま|Fukushima|HS ~JRO ~JRH
野田|のだ|Noda|HS JRH SR
淀川|よどがわ|Yodogawa|HS
姫島|ひめじま|Himejima|HS
千船|ちぶね|Chibune|HS
杭瀬|くいせ|Kuise|HS
大物|だいもつ|Daimotsu|HS HN
尼崎|あまがさき|Amagasaki|HS HN
出屋敷|でやしき|Deyashiki|HS
尼崎センタープール前|あまがさきセンタープールまえ|Amagasaki Sentā Pūru Mae|HS|Amagasaki Center Pool-mae
武庫川|むこがわ|Mukogawa|HS HW
鳴尾・武庫川女子大前|なるお・むこがわじょしだいまえ|Naruo–Mukogawa Joshidai-mae|HS
甲子園|こうしえん|Kōshien|HS
久寿川|くすがわ|Kusugawa|HS
今津|いまづ|Imazu|HS HI
西宮|にしのみや|Nishinomiya|HS
香櫨園|こうろえん|Kōroen|HS
打出|うちで|Uchide|HS
芦屋|あしや|Ashiya|HS
深江|ふかえ|Fukae|HS
青木|おおぎ|Ōgi|HS
魚崎|うおざき|Uozaki|HS RI
住吉|すみよし|Sumiyoshi|HS
御影|みかげ|Mikage|HS
石屋川|いしやがわ|Ishiyagawa|HS
新在家|しんざいけ|Shinzaike|HS
大石|おおいし|Ōishi|HS
西灘|にしなだ|Nishinada|HS
岩屋|いわや|Iwaya|HS ~AJC
春日野道|かすがのみち|Kasuganomichi|HS
神戸三宮|こうべさんのみや|Kōbe-Sannomiya|HS HK HM ~AJC SY K PL
元町|もとまち|Motomachi|HS HC AJC K

西九条|にしくじょう|Nishi-kujō|P JRO HN
安治川口|あじかわぐち|Ajikawaguchi|P
ユニバーサルシティ|ユニバーサルシティ|Yunibāsaru Shiti|P|Universal City
桜島|さくらじま|Sakurajima|P

泉岳寺|せんがくじ|Sengakuji|KK A
北品川|きたしながわ|Kita-shinagawa|KK
新馬場|しんばんば|Shimbamba|KK
青物横丁|あおものよこちょう|Aomono-yokochō|KK
鮫洲|さめず|Samezu|KK
立会川|たちあいがわ|Tachiaigawa|KK
大森海岸|おおもりかいがん|Ōmori-kaigan|KK
平和島|へいわじま|Heiwajima|KK
大森町|おおもりまち|Ōmorimachi|KK
梅屋敷|うめやしき|Umeyashiki|KK
京急蒲田|けいきゅうかまた|Keikyū Kamata|KK KKA
雑色|ぞうしき|Zōshiki|KK
六郷土手|ろくごうどて|Rokugō-dote|KK
京急川崎|けいきゅうかわさき|Keikyū Kawasaki|KK KKD JT JK ~JN
八丁畷|はっちょうなわて|Hatchō-nawate|KK JN
鶴見市場|つるみいちば|Tsurumi-ichiba|KK
京急鶴見|けいきゅうつるみ|Keikyū Tsurumi|KK JK JI
花月総持寺|かげつそうじじ|Kagetsu-sōjiji|KK
生麦|なまむぎ|Namamugi|KK
京急新子安|けいきゅうしんこやす|Keikyū Shin-koyasu|KK JK
子安|こやす|Koyasu|KK
神奈川新町|かながわしんまち|Kanagawa-shimmachi|KK
京急東神奈川|けいきゅうひがしかながわ|Keikyū Higashi-kanagawa|KK JK JH
神奈川|かながわ|Kanagawa|KK
戸部|とべ|Tobe|KK
日ノ出町|ひのでちょう|Hinodechō|KK
黄金町|こがねちょう|Koganechō|KK
南太田|みなみおおた|Minami-ōta|KK
井土ヶ谷|いどがや|Idogaya|KK
弘明寺|ぐみょうじ|Gumyōji|KK
上大岡|かみおおおか|Kami-ōoka|KK B
屏風浦|びょうぶがうら|Byōbugaura|KK
杉田|すぎた|Sugita|KK JKR SL
京急富岡|けいきゅうとみおか|Keikyū Tomioka|KK
能見台|のうけんだい|Nōkendai|KK
金沢文庫|かなざわぶんこ|Kanazawa-bunko|KK
金沢八景|かなざわはっけい|Kanazawa-hakkei|KK KKZ SL
追浜|おっぱま|Oppama|KK
京急田浦|けいきゅうたうら|Keikyū Taura|KK
安針塚|あんじんづか|Anjinzuka|KK
逸見|へみ|Hemi|KK
汐入|しおいり|Shioiri|KK
横須賀中央|よこすかちゅうおう|Yokosuka-chūō|KK
県立大学|けんりつだいがく|Kenritsu-daigaku|KK
堀ノ内|ほりのうち|Horinouchi|KK KKU
京急大津|けいきゅうおおつ|Keikyū Ōtsu|KK
馬堀海岸|まぼりかいがん|Mabori-kaigan|KK
浦賀|うらが|Uraga|KK

糀谷|こうじや|Kōjiya|KKA
大鳥居|おおとりい|Ōtorii|KKA
穴守稲荷|あなもりいなり|Anamori-inari|KKA
天空橋|てんくうばし|Tenkūbashi|KKA MO
羽田空港第3ターミナル|はねだくうこうだいさんターミナル|Haneda Kūkō Dai-san Tāminaru|KKA MO|Haneda Airport Terminal 3
羽田空港第1・第2ターミナル|はねだくうこうだいいち・だいにターミナル|Haneda Kūkō Dai-ichi / Dai-ni Tāminaru|KKA MO|Haneda Airport Terminal 1·2

大阪|おおさか|Ōsaka|AJC AJK JRO JRG JRU JRH ~HS HK HH HY MR TN YB
塚本|つかもと|Tsukamoto|AJC JRG
尼崎|あまがさき|Amagasaki|AJC JRH JRG
立花|たちばな|Tachibana|AJC
甲子園口|こうしえんぐち|Kōshienguchi|AJC
西宮|にしのみや|Nishinomiya|AJC
さくら夙川|さくらしゅくがわ|Sakura-shukugawa|AJC
芦屋|あしや|Ashiya|AJC
甲南山手|こうなんやまて|Kōnan-yamate|AJC
摂津本山|せっつもとやま|Settsu-motoyama|AJC
住吉|すみよし|Sumiyoshi|AJC RI
六甲道|ろっこうみち|Rokkōmichi|AJC
摩耶|まや|Maya|AJC
灘|なだ|Nada|AJC ~HS
三ノ宮|さんのみや|Sannomiya|AJC ~HS HK HM SY K PL
神戸|こうべ|Kōbe|AJC HC K
兵庫|ひょうご|Hyōgo|AJC JRW
新長田|しんながた|Shin-nagata|AJC SY K
鷹取|たかとり|Takatori|AJC
須磨海浜公園|すまかいひんこうえん|Suma-kaihin-kōen|AJC
須磨|すま|Suma|AJC SYR
塩屋|しおや|Shioya|AJC SYR
垂水|たるみ|Tarumi|AJC SYR
舞子|まいこ|Maiko|AJC SYR
朝霧|あさぎり|Asagiri|AJC
明石|あかし|Akashi|AJC SYR
西明石|にしあかし|Nishi-akashi|AJC SSY
大久保|おおくぼ|Ōkubo|AJC
魚住|うおずみ|Uozumi|AJC
土山|つちやま|Tsuchiyama|AJC
東加古川|ひがしかこがわ|Higashi-kakogawa|AJC
加古川|かこがわ|Kakogawa|AJC JRI
宝殿|ほうでん|Hōden|AJC
曽根|そね|Sone|AJC
ひめじ別所|ひめじべっしょ|Himeji-bessho|AJC
御着|ごちゃく|Gochaku|AJC
東姫路|ひがしひめじ|Higashi-himeji|AJC
姫路|ひめじ|Himeji|AJC JRSY JRJ JRK SSY SYR

外苑前|がいえんまえ|Gaienmae|G
赤坂見附|あかさかみつけ|Akasaka-mitsuke|G M ~Z ~Y ~N
溜池山王|ためいけさんのう|Tameike-sannō|G N ~C ~M
虎ノ門|とらのもん|Toranomon|G ~H
銀座|ぎんざ|Ginza|G M H
京橋|きょうばし|Kyōbashi|G ~A
日本橋|にほんばし|Nihombashi|G A T
末広町|すえひろちょう|Suehirochō|G
上野広小路|うえのひろこうじ|Ueno-hirokōji|G ~JY ~JK ~H ~E
稲荷町|いなりちょう|Inarichō|G
田原町|たわらまち|Tawaramachi|G
浅草|あさくさ|Asakusa|G A TS

不動前|ふどうまえ|Fudōmae|MG
武蔵小山|むさしこやま|Musashi-koyama|MG
西小山|にしこやま|Nishi-koyama|MG
洗足|せんぞく|Senzoku|MG
奥沢|おくさわ|Okusawa|MG

沼部|ぬまべ|Numabe|TM
鵜の木|うのき|Unoki|TM
下丸子|しもまるこ|Shimomaruko|TM
武蔵新田|むさしにった|Musashi-nitta|TM
矢口渡|やぐちのわたし|Yaguchi-no-watashi|TM
蒲田|かまた|Kamata|TM IK JK

川崎|かわさき|Kawasaki|JN JT JK ~KK KKD
尻手|しって|Shitte|JN
矢向|やこう|Yakō|JN
鹿島田|かしまだ|Kashimada|JN ~JO ~JS
平間|ひらま|Hirama|JN
向河原|むかいがわら|Mukaigawara|JN
武蔵中原|むさしなかはら|Musashi-nakahara|JN
武蔵新城|むさししんじょう|Musashi-shinjō|JN
武蔵溝ノ口|むさしみぞのくち|Musashi-mizonokuchi|JN ~DT ~OM
津田山|つだやま|Tsudayama|JN
久地|くじ|Kuji|JN
宿河原|しゅくがわら|Shukugawara|JN
登戸|のぼりと|Noborito|JN OH
中野島|なかのしま|Nakanoshima|JN
稲田堤|いなだづつみ|Inadazutsumi|JN ~KOS
矢野口|やのくち|Yanokuchi|JN
稲城長沼|いなぎながぬま|Inagi-naganuma|JN
南多摩|みなみたま|Minami-tama|JN
府中本町|ふちゅうほんまち|Fuchū-hommachi|JN JM
分倍河原|ぶばいがわら|Bubaigawara|JN KO
西府|にしふ|Nishifu|JN
谷保|やほ|Yaho|JN
矢川|やがわ|Yagawa|JN
西国立|にしくにたち|Nishi-kunitachi|JN
立川|たちかわ|Tachikawa|JN JC JCO ~TT
川崎新町|かわさきしんまち|Kawasaki-shimmachi|JN
小田栄|おださかえ|Odasakae|JN
浜川崎|はまかわさき|Hama-kawasaki|JN JI

和光市|わこうし|Wakōshi|F Y TJ
地下鉄成増|ちかてつなります|Chikatetsu-narimasu|F Y ~TJ
地下鉄赤塚|ちかてつあかつか|Chikatetsu-akatsuka|F Y ~TJ
平和台|へいわだい|Heiwadai|F Y
氷川台|ひかわだい|Hikawadai|F Y
小竹向原|こたけむかいはら|Kotake-mukaihara|F Y SIY
千川|せんかわ|Senkawa|F Y
要町|かなめちょう|Kanamechō|F Y
雑司が谷|ぞうしがや|Zōshigaya|F ~SA
西早稲田|にしわせだ|Nishi-waseda|F
東新宿|ひがししんじゅく|Higashi-shinjuku|F E
新宿三丁目|しんじゅくさんちょうめ|Shinjuku-sanchōme|F S M
北参道|きたさんどう|Kita-sandō|F
明治神宮前|めいじじんぐうまえ|Meiji-jingūmae|F C ~JY

曙橋|あけぼのばし|Akebonobashi|S
市ヶ谷|いちがや|Ichigaya|S Y N JB
小川町|おがわまち|Ogawamachi|S ~M ~C
岩本町|いわもとちょう|Iwamotochō|S ~H ~JY ~JK ~JB ~TX
馬喰横山|ばくろよこやま|Bakuro-yokoyama|S ~A ~JOS
浜町|はまちょう|Hamachō|S
森下|もりした|Morishita|S E
菊川|きくかわ|Kikukawa|S
西大島|にしおおじま|Nishi-ōjima|S
大島|おおじま|Ōjima|S
東大島|ひがしおおじま|Higashi-ōjima|S
船堀|ふなぼり|Funabori|S
一之江|いちのえ|Ichinoe|S
瑞江|みずえ|Mizue|S
篠崎|しのざき|Shinozaki|S
本八幡|もとやわた|Motoyawata|S JB ~KS

西馬込|にしまごめ|Nishi-magome|A
馬込|まごめ|Magome|A
戸越|とごし|Togoshi|A ~IK
高輪台|たかなわだい|Takanawadai|A
三田|みた|Mita|A I ~JY ~JK
大門|だいもん|Daimon|A E ~JY ~JK ~MO
東銀座|ひがしぎんざ|Higashi-ginza|A H
宝町|たからちょう|Takarachō|A ~G
人形町|にんぎょうちょう|Ningyōchō|A H ~Z
東日本橋|ひがしにほんばし|Higashi-nihombashi|A ~S ~JOS
浅草橋|あさくさばし|Asakusabashi|A JB
蔵前|くらまえ|Kuramae|A E
本所吾妻橋|ほんじょあづまばし|Honjo-azumabashi|A

椎名町|しいなまち|Shiinamachi|SI
東長崎|ひがしながさき|Higashi-nagasaki|SI
江古田|えこだ|Ekoda|SI
桜台|さくらだい|Sakuradai|SI
練馬|ねりま|Nerima|SI SIY SIT E
中村橋|なかむらばし|Nakamurabashi|SI
富士見台|ふじみだい|Fujimidai|SI
練馬高野台|ねりまたかのだい|Nerima-takanodai|SI
石神井公園|しゃくじいこうえん|Shakujii-kōen|SI
大泉学園|おおいずみがくえん|Ōizumi-gakuen|SI
保谷|ほうや|Hōya|SI
ひばりヶ丘|ひばりがおか|Hibarigaoka|SI
東久留米|ひがしくるめ|Higashi-kurume|SI
清瀬|きよせ|Kiyose|SI
秋津|あきつ|Akitsu|SI ~JM
所沢|ところざわ|Tokorozawa|SI SS
西所沢|にしところざわ|Nishi-tokorozawa|SI SIS
小手指|こてさし|Kotesashi|SI
狭山ヶ丘|さやまがおか|Sayamagaoka|SI
武蔵藤沢|むさしふじさわ|Musashi-fujisawa|SI
稲荷山公園|いなりやまこうえん|Inariyama-kōen|SI
入間市|いるまし|Irumashi|SI
仏子|ぶし|Bushi|SI
元加治|もとかじ|Motokaji|SI
飯能|はんのう|Hannō|SI
東飯能|ひがしはんのう|Higashi-hannō|SI JHA
高麗|こま|Koma|SI
武蔵横手|むさしよこて|Musashi-yokote|SI
東吾野|ひがしあがの|Higashi-agano|SI
吾野|あがの|Agano|SI SIC

福島|ふくしま|Fukushima|JRO ~HS ~JRH
野田|のだ|Noda|JRO ~SR
弁天町|べんてんちょう|Bentenchō|JRO OMC
大正|たいしょう|Taishō|JRO OMN
芦原橋|あしはらばし|Ashiharabashi|JRO
今宮|いまみや|Imamiya|JRO JRQ
新今宮|しんいまみや|Shin-imamiya|JRO JRQ NKM NKK ~MR ~OMK
天王寺|てんのうじ|Tennōji|JRO JRQ JRR MR TN ~KNM
寺田町|てらだちょう|Teradachō|JRO
桃谷|ももだに|Momodani|JRO
鶴橋|つるはし|Tsuruhashi|JRO KNA KNO SR
玉造|たまつくり|Tamatsukuri|JRO OMN
森ノ宮|もりのみや|Morinomiya|JRO OMC OMN
大阪城公園|おおさかじょうこうえん|Ōsakajō-kōen|JRO
京橋|きょうばし|Kyōbashi|JRO JRH JRGK KH OMN
桜ノ宮|さくらのみや|Sakuranomiya|JRO
天満|てんま|Temma|JRO ~OMK

西武新宿|せいぶしんじゅく|Seibu-shinjuku|SS ~JY ~JA ~JS ~JC ~JB ~M ~S ~E ~KO ~OH
下落合|しもおちあい|Shimo-ochiai|SS
中井|なかい|Nakai|SS E
新井薬師前|あらいやくしまえ|Araiyakushi-mae|SS
沼袋|ぬまぶくろ|Numabukuro|SS
野方|のがた|Nogata|SS
都立家政|とりつかせい|Toritsu-kasei|SS
鷺ノ宮|さぎのみや|Saginomiya|SS
下井草|しもいぐさ|Shimo-igusa|SS
井荻|いおぎ|Iogi|SS
上井草|かみいぐさ|Kami-igusa|SS
上石神井|かみしゃくじい|Kami-shakujii|SS
武蔵関|むさしせき|Musashi-seki|SS
東伏見|ひがしふしみ|Higashi-fushimi|SS
西武柳沢|せいぶやぎさわ|Seibu-yagisawa|SS
田無|たなし|Tanashi|SS
花小金井|はなこがねい|Hana-koganei|SS
小平|こだいら|Kodaira|SS SSH
久米川|くめがわ|Kumegawa|SS
東村山|ひがしむらやま|Higashi-murayama|SS SSK SSW
航空公園|こうくうこうえん|Kōkū-kōen|SS
新所沢|しんところざわ|Shin-tokorozawa|SS
入曽|いりそ|Iriso|SS
狭山市|さやまし|Sayamashi|SS
新狭山|しんさやま|Shin-sayama|SS
南大塚|みなみおおつか|Minami-ōtsuka|SS
本川越|ほんかわごえ|Hon-kawagoe|SS ~TJ
`

export function toHiragana(text) {
  return text.replace(/[ァ-ヶ]/g, (letter) => String.fromCharCode(letter.charCodeAt(0) - 0x60))
}

// Playable names need at least one hidden kana between the first and last.
export const stations = stationRows.trim().split(/\n+/).map((row) => {
  const [name, kanaName, romaji, routeIds, signName] = row.split('|')
  const codes = routeIds.split(' ')
  const routes = codes.map((code) => code.replace(/^~/, ''))
  const playableLines = codes.filter((code) => gameLines.includes(code))
  const kana = toHiragana(kanaName.replaceAll('・', ''))
  // The first route distinguishes different stations that share a name.
  const id = `${routes[0]}:${name}`
  return { id, name, kanaName, kana, romaji, signName, routes, playableLines }
}).filter(({ kana }) => [...kana].length >= 3)

export function playableStations(lineIds, disabledStations) {
  return stations.filter((station) =>
    !disabledStations.has(station.id) && station.playableLines.some((id) => lineIds.includes(id)),
  )
}
