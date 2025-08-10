document.addEventListener('DOMContentLoaded', () => {

    // --- DÁTA: Zoznam slovíčok ---
    const vocabularyData = {
        'lekcia1': [
            { id: 1, japanese: "あの", romaji: "ano", slovak: "hm...", starred: false },
            { id: 2, japanese: "いま", romaji: "ima", slovak: "teraz", starred: false },
            { id: 3, japanese: "えいご", romaji: "eego", slovak: "angličtina (jazyk)", starred: false },
            { id: 4, japanese: "ええ", romaji: "ee", slovak: "áno", starred: false },
            { id: 5, japanese: "がくせい", romaji: "gakusee", slovak: "študent", starred: false },
            { id: 6, japanese: "〜ご", romaji: "...go", slovak: "...jazyk, napr. にほんご (nihongo) japončina", starred: false },
            { id: 7, japanese: "こうこう", romaji: "kookoo", slovak: "stredná škola", starred: false },
            { id: 8, japanese: "ごご", romaji: "gogo", slovak: "popoludní (P.M.)", starred: false },
            { id: 9, japanese: "ごぜん", romaji: "gozen", slovak: "dopoludnia (A.M.)", starred: false },
            { id: 10, japanese: "〜さい", romaji: "...sai", slovak: "...rokov", starred: false },
            { id: 11, japanese: "〜さん", romaji: "...san", slovak: "pán/pani/...", starred: false },
            { id: 12, japanese: "〜じ", romaji: "...ji", slovak: "hodina, napr. いちじ (ichiji) jedna hodina", starred: false },
            { id: 13, japanese: "〜じん", romaji: "...jin", slovak: "...ľudia, napr. にほんじん (nihonjin) Japonci", starred: false },
            { id: 14, japanese: "せんこう", romaji: "senkoo", slovak: "odbor (študijný)", starred: false },
            { id: 15, japanese: "せんせい", romaji: "sensee", slovak: "učiteľ; profesor...", starred: false },
            { id: 16, japanese: "そうです", romaji: "soo desu", slovak: "to je správne", starred: false },
            { id: 17, japanese: "そうですか", romaji: "soo desu ka", slovak: "chápem; je to tak?", starred: false },
            { id: 18, japanese: "だいがく", romaji: "daigaku", slovak: "vysoká škola; univerzita", starred: false },
            { id: 19, japanese: "でんわ", romaji: "denwa", slovak: "telefón", starred: false },
            { id: 20, japanese: "ともだち", romaji: "tomodachi", slovak: "priateľ", starred: false },
            { id: 21, japanese: "なまえ", romaji: "namae", slovak: "meno", starred: false },
            { id: 22, japanese: "なん/なに", romaji: "nan/nani", slovak: "čo", starred: false },
            { id: 23, japanese: "にほん", romaji: "Nihon", slovak: "Japonsko", starred: false },
            { id: 24, japanese: "〜ねんせい", romaji: "...nensee", slovak: "...ročný študent, napr. いちねんせい (ichinensee) prvák", starred: false },
            { id: 25, japanese: "はい", romaji: "hai", slovak: "áno", starred: false },
            { id: 26, japanese: "はん", romaji: "han", slovak: "pol, napr. にじはん (niji han) pol druhej", starred: false },
            { id: 27, japanese: "ばんごう", romaji: "bangoo", slovak: "číslo", starred: false },
            { id: 28, japanese: "りゅうがくせい", romaji: "ryuugakusee", slovak: "medzinárodný študent", starred: false },
            { id: 29, japanese: "わたし", romaji: "watashi", slovak: "ja", starred: false },
            { id: 30, japanese: "アメリカ", romaji: "Amerika", slovak: "USA", starred: false },
            { id: 31, japanese: "イギリス", romaji: "Igirisu", slovak: "Británia", starred: false },
            { id: 32, japanese: "オーストラリア", romaji: "Oosutoraria", slovak: "Austrália", starred: false },
            { id: 33, japanese: "カンコク", romaji: "Kankoku", slovak: "Kórea", starred: false },
            { id: 34, japanese: "スウェーデン", romaji: "Suweeden", slovak: "Švédsko", starred: false },
            { id: 35, japanese: "ちゅうごく", romaji: "Chuugoku", slovak: "Čína", starred: false },
            { id: 36, japanese: "かがく", romaji: "kagaku", slovak: "veda", starred: false },
            { id: 37, japanese: "アジアけんきゅう", romaji: "ajia kenkyuu", slovak: "ázijské štúdiá", starred: false },
            { id: 38, japanese: "けいざい", romaji: "keezai", slovak: "ekonómia", starred: false },
            { id: 39, japanese: "こくさいかんけい", romaji: "kokusaikankee", slovak: "medzinárodné vzťahy", starred: false },
            { id: 40, japanese: "じんるいがく", romaji: "jinruigaku", slovak: "antropológia", starred: false },
            { id: 41, japanese: "せいじ", romaji: "seeji", slovak: "politika", starred: false },
            { id: 42, japanese: "ビジネス", romaji: "bijinesu", slovak: "obchod", starred: false },
            { id: 43, japanese: "ぶんがく", romaji: "bungaku", slovak: "literatúra", starred: false },
            { id: 44, japanese: "れきし", romaji: "rekishi", slovak: "história", starred: false },
            { id: 45, japanese: "しごと", romaji: "shigoto", slovak: "práca; zamestnanie", starred: false },
            { id: 46, japanese: "いしゃ", romaji: "isha", slovak: "lekár", starred: false },
            { id: 47, japanese: "かいしゃいん", romaji: "kaishain", slovak: "kancelársky pracovník", starred: false },
            { id: 48, japanese: "こうこうせい", romaji: "kookoosee", slovak: "stredoškolák", starred: false },
            { id: 49, japanese: "しゅふ", romaji: "shufu", slovak: "žena v domácnosti", starred: false },
            { id: 50, japanese: "だいがくいんせい", romaji: "daigakuinsee", slovak: "postgraduálny študent", starred: false },
            { id: 51, japanese: "だいがくせい", romaji: "daigakusee", slovak: "vysokoškolák", starred: false },
            { id: 52, japanese: "べんごし", romaji: "bengoshi", slovak: "právnik", starred: false },
            { id: 53, japanese: "おかあさん", romaji: "okaasan", slovak: "matka", starred: false },
            { id: 54, japanese: "おとうさん", romaji: "otosan", slovak: "otec", starred: false },
            { id: 55, japanese: "おねえさん", romaji: "oneesan", slovak: "staršia sestra", starred: false },
            { id: 56, japanese: "おにいさん", romaji: "oniisan", slovak: "starší brat", starred: false },
            { id: 57, japanese: "いもうと", romaji: "imooto", slovak: "mladšia sestra", starred: false },
            { id: 58, japanese: "おとうと", romaji: "otooto", slovak: "mladší brat", starred: false }
        ],

        'lekcia2': [
            { id: 137, japanese: "これ", romaji: "kore", slovak: "toto", starred: false },
            { id: 138, japanese: "それ", romaji: "sore", slovak: "to", starred: false },
            { id: 139, japanese: "あれ", romaji: "are", slovak: "ono", starred: false },
            { id: 140, japanese: "どれ", romaji: "dore", slovak: "ktorý", starred: false },
            { id: 141, japanese: "この", romaji: "kono", slovak: "tento", starred: false },
            { id: 142, japanese: "その", romaji: "sono", slovak: "ten", starred: false },
            { id: 143, japanese: "あの", romaji: "ano", slovak: "onen", starred: false },
            { id: 144, japanese: "どの", romaji: "dono", slovak: "ktorý...", starred: false },
            { id: 145, japanese: "ここ", romaji: "koko", slovak: "tu", starred: false },
            { id: 146, japanese: "そこ", romaji: "soko", slovak: "tam", starred: false },
            { id: 147, japanese: "あそこ", romaji: "asoko", slovak: "onamo", starred: false },
            { id: 148, japanese: "どこ", romaji: "doko", slovak: "kde", starred: false },
            { id: 149, japanese: "だれ", romaji: "dare", slovak: "kto", starred: false },
            { id: 150, japanese: "おいしい", romaji: "oishii", slovak: "chutný", starred: false },
            { id: 151, japanese: "さかな", romaji: "sakana", slovak: "ryba", starred: false },
            { id: 152, japanese: "とんかつ", romaji: "tonkatsu", slovak: "bravčové rezňe", starred: false },
            { id: 153, japanese: "にく", romaji: "niku", slovak: "mäso", starred: false },
            { id: 154, japanese: "メニュー", romaji: "menyuu", slovak: "menu", starred: false },
            { id: 155, japanese: "やさい", romaji: "yasai", slovak: "zelenina", starred: false },
            { id: 156, japanese: "えんぴつ", romaji: "enpitsu", slovak: "ceruzka", starred: false },
            { id: 157, japanese: "かさ", romaji: "kasa", slovak: "dáždnik", starred: false },
            { id: 158, japanese: "かばん", romaji: "kaban", slovak: "taška", starred: false },
            { id: 159, japanese: "くつ", romaji: "kutsu", slovak: "topánky", starred: false },
            { id: 160, japanese: "さいふ", romaji: "saifu", slovak: "peňaženka", starred: false },
            { id: 161, japanese: "ジーンズ", romaji: "jiinzu", slovak: "rifle", starred: false },
            { id: 162, japanese: "じしょ", romaji: "jisho", slovak: "slovník", starred: false },
            { id: 163, japanese: "じてんしゃ", romaji: "jitensha", slovak: "bicykel", starred: false },
            { id: 164, japanese: "しんぶん", romaji: "shinbun", slovak: "noviny", starred: false },
            { id: 165, japanese: "てぃーしゃつ", romaji: "tiishatsu", slovak: "tričko", starred: false },
            { id: 166, japanese: "とけい", romaji: "tokee", slovak: "hodinky; hodiny", starred: false },
            { id: 167, japanese: "のーと", romaji: "nooto", slovak: "notebook", starred: false },
            { id: 168, japanese: "ぺん", romaji: "pen", slovak: "pero", starred: false },
            { id: 169, japanese: "ぼうし", romaji: "booshi", slovak: "klobúk", starred: false },
            { id: 170, japanese: "ほん", romaji: "hon", slovak: "kniha", starred: false },
            { id: 171, japanese: "きっさてん", romaji: "kissaten", slovak: "kaviareň", starred: false },
            { id: 172, japanese: "ぎんこう", romaji: "ginkoo", slovak: "banka", starred: false },
            { id: 173, japanese: "とぃれ", romaji: "toire", slovak: "toaleta; záchod", starred: false },
            { id: 174, japanese: "としょかん", romaji: "toshokan", slovak: "knižnica", starred: false },
            { id: 175, japanese: "ゆうびんきょく", romaji: "yubinkyoku", slovak: "pošta; úrad", starred: false },
            { id: 176, japanese: "アメリカ", romaji: "Amerika", slovak: "USA", starred: false },
            { id: 177, japanese: "イギリス", romaji: "Igirisu", slovak: "Británia", starred: false },
            { id: 178, japanese: "カンコク", romaji: "Kankoku", slovak: "Kórea", starred: false },
            { id: 179, japanese: "ちゅうごく", romaji: "Chuugoku", slovak: "Čína", starred: false },
            { id: 180, japanese: "けいざい", romaji: "keezai", slovak: "ekonómia", starred: false },
            { id: 181, japanese: "こんぴゅーたー", romaji: "konpyuutaa", slovak: "počítač", starred: false },
            { id: 182, japanese: "びじねす", romaji: "bijinesu", slovak: "obchod", starred: false },
            { id: 183, japanese: "れきし", romaji: "rekishi", slovak: "história", starred: false },
            { id: 184, japanese: "おかあさん", romaji: "okaasan", slovak: "mama", starred: false },
            { id: 185, japanese: "おとうさん", romaji: "otoosan", slovak: "otec", starred: false },
            { id: 186, japanese: "いくら", romaji: "ikura", slovak: "koľko", starred: false },
            { id: 187, japanese: "えん", romaji: "en", slovak: "jen", starred: false },
            { id: 188, japanese: "たかい", romaji: "takai", slovak: "drahý; vysoký", starred: false },
            { id: 189, japanese: "いらっしゃいませ", romaji: "irasshaimase", slovak: "vitajte (v obchode)", starred: false },
            { id: 190, japanese: "(お)おねがいします", romaji: "(o)onegaishimasu", slovak: "prosím (o to)", starred: false },
            { id: 191, japanese: "(お)ください", romaji: "(o)kudasai", slovak: "dajte mi...", starred: false },
            { id: 192, japanese: "じゃ", romaji: "jaa", slovak: "tak", starred: false },
            { id: 193, japanese: "どうぞ", romaji: "doozo", slovak: "prosím (tu to je)", starred: false },
            { id: 194, japanese: "どうも", romaji: "doomo", slovak: "ďakujem", starred: false }
        ],

        'hodiny': [
            { id: 59, japanese: "いちじ", romaji: "ichiji", slovak: "jedna hodina", starred: false },
            { id: 60, japanese: "にじ", romaji: "niji", slovak: "dve hodiny", starred: false },
            { id: 61, japanese: "さんじ", romaji: "sanji", slovak: "tri hodiny", starred: false },
            { id: 62, japanese: "よじ", romaji: "yoji", slovak: "štyri hodiny", starred: false },
            { id: 63, japanese: "ごじ", romaji: "goji", slovak: "päť hodín", starred: false },
            { id: 64, japanese: "ろくじ", romaji: "rokuji", slovak: "šesť hodín", starred: false },
            { id: 65, japanese: "しちじ", romaji: "shichiji", slovak: "sedem hodín", starred: false },
            { id: 66, japanese: "はちじ", romaji: "hachiji", slovak: "osem hodín", starred: false },
            { id: 67, japanese: "くじ", romaji: "kuji", slovak: "deväť hodín", starred: false },
            { id: 68, japanese: "じゅうじ", romaji: "juuji", slovak: "desať hodín", starred: false },
            { id: 69, japanese: "じゅういちじ", romaji: "juuichiji", slovak: "jedenásť hodín", starred: false },
            { id: 70, japanese: "じゅうにじ", romaji: "juuniji", slovak: "dvanásť hodín", starred: false },
            { id: 71, japanese: "いちじはん", romaji: "ichiji han", slovak: "jedna a pol hodiny", starred: false },
            { id: 72, japanese: "いっぷん", romaji: "ippun", slovak: "jedna minúta", starred: false },
            { id: 73, japanese: "にふん", romaji: "nifun", slovak: "dve minúty", starred: false },
            { id: 74, japanese: "さんぷん", romaji: "sanpun", slovak: "tri minúty", starred: false },
            { id: 75, japanese: "よんぷん", romaji: "yonpun", slovak: "štyri minúty", starred: false },
            { id: 76, japanese: "ごふん", romaji: "gofun", slovak: "päť minút", starred: false },
            { id: 77, japanese: "ろっぷん", romaji: "roppun", slovak: "šesť minút", starred: false },
            { id: 78, japanese: "ななふん", romaji: "nanafun", slovak: "sedem minút", starred: false },
            { id: 79, japanese: "はっぷん", romaji: "happun", slovak: "osem minút", starred: false },
            { id: 80, japanese: "きゅうふん", romaji: "kyuufun", slovak: "deväť minút", starred: false },
            { id: 81, japanese: "じゅっぷん", romaji: "juppun", slovak: "desať minút", starred: false },
            { id: 82, japanese: "じゅういっぷん", romaji: "juuippun", slovak: "jedenásť minút", starred: false },
            { id: 83, japanese: "じゅうにふん", romaji: "juunifun", slovak: "dvanásť minút", starred: false },
            { id: 84, japanese: "じゅうさんぷん", romaji: "juusanpun", slovak: "trinásť minút", starred: false },
            { id: 85, japanese: "じゅうよんぷん", romaji: "juuyonpun", slovak: "štrnásť minút", starred: false },
            { id: 86, japanese: "じゅうごふん", romaji: "juugofun", slovak: "pätnásť minút", starred: false },
            { id: 87, japanese: "じゅうろっぷん", romaji: "juuroppun", slovak: "šestnásť minút", starred: false },
            { id: 88, japanese: "じゅうななふん", romaji: "juunanafun", slovak: "sedemnásť minút", starred: false },
            { id: 89, japanese: "じゅうはっぷん", romaji: "juuhappun", slovak: "osemnásť minút", starred: false },
            { id: 90, japanese: "じゅうきゅうふん", romaji: "juukyuufun", slovak: "devätnásť minút", starred: false },
            { id: 91, japanese: "にじゅっぷん", romaji: "nijuppun", slovak: "dvadsať minút", starred: false },
            { id: 92, japanese: "さんじゅっぷん", romaji: "sanjuppun", slovak: "tridsať minút", starred: false }
        ],

        'cisla': [
            { id: 93, japanese: "ゼロ/れい", romaji: "zero/ree", slovak: "nula", starred: false },
            { id: 94, japanese: "いち", romaji: "ichi", slovak: "jeden", starred: false },
            { id: 95, japanese: "に", romaji: "ni", slovak: "dva", starred: false },
            { id: 96, japanese: "さん", romaji: "san", slovak: "tri", starred: false },
            { id: 97, japanese: "よん/し", romaji: "yon/shi", slovak: "štyri", starred: false },
            { id: 98, japanese: "ご", romaji: "go", slovak: "päť", starred: false },
            { id: 99, japanese: "ろく", romaji: "roku", slovak: "šesť", starred: false },
            { id: 100, japanese: "なな/しち", romaji: "nana/shichi", slovak: "sedem", starred: false },
            { id: 101, japanese: "はち", romaji: "hachi", slovak: "osem", starred: false },
            { id: 102, japanese: "きゅう/く", romaji: "kyuu/ku", slovak: "deväť", starred: false },
            { id: 103, japanese: "じゅう", romaji: "juu", slovak: "desať", starred: false },
            { id: 104, japanese: "じゅういち", romaji: "juuichi", slovak: "jedenásť", starred: false },
            { id: 105, japanese: "じゅうに", romaji: "juuni", slovak: "dvanásť", starred: false },
            { id: 106, japanese: "じゅうさん", romaji: "juusan", slovak: "trinásť", starred: false },
            { id: 107, japanese: "じゅうよん/じゅうし", romaji: "juuyon/juushi", slovak: "štrnásť", starred: false },
            { id: 108, japanese: "じゅうご", romaji: "juugo", slovak: "pätnásť", starred: false },
            { id: 109, japanese: "じゅうろく", romaji: "juuroku", slovak: "šestnásť", starred: false },
            { id: 110, japanese: "じゅうなな/じゅうしち", romaji: "juunana/juushichi", slovak: "sedemnásť", starred: false },
            { id: 111, japanese: "じゅうはち", romaji: "juuhachi", slovak: "osemnásť", starred: false },
            { id: 112, japanese: "じゅうきゅう/じゅうく", romaji: "juukyuu/juuku", slovak: "devätnásť", starred: false },
            { id: 113, japanese: "にじゅう", romaji: "nijuu", slovak: "dvadsať", starred: false },
            { id: 114, japanese: "さんじゅう", romaji: "sanjuu", slovak: "tridsať", starred: false },
            { id: 115, japanese: "よんじゅう", romaji: "yonjuu", slovak: "štyridsať", starred: false },
            { id: 116, japanese: "ごじゅう", romaji: "gojuu", slovak: "päťdesiat", starred: false },
            { id: 117, japanese: "ろくじゅう", romaji: "rokujuu", slovak: "šesťdesiat", starred: false },
            { id: 118, japanese: "ななじゅう", romaji: "nanajuu", slovak: "sedemdesiat", starred: false },
            { id: 119, japanese: "はちじゅう", romaji: "hachijuu", slovak: "osemdesiat", starred: false },
            { id: 120, japanese: "きゅうじゅう", romaji: "kyuujuu", slovak: "deväťdesiat", starred: false },
            { id: 121, japanese: "ひゃく", romaji: "hyaku", slovak: "sto", starred: false },
            { id: 195, japanese: "にひゃく", romaji: "nihyaku", slovak: "dvesto", starred: false },
            { id: 196, japanese: "さんびゃく", romaji: "sanbyaku", slovak: "tristo", starred: false },
            { id: 197, japanese: "よんひゃく", romaji: "yonhyaku", slovak: "štyristo", starred: false },
            { id: 198, japanese: "ごひゃく", romaji: "gohyaku", slovak: "päťsto", starred: false },
            { id: 199, japanese: "ろっぴゃく", romaji: "roppyaku", slovak: "šesťsto", starred: false },
            { id: 200, japanese: "ななひゃく", romaji: "nanahyaku", slovak: "sedemsto", starred: false },
            { id: 201, japanese: "はっぴゃく", romaji: "happyaku", slovak: "osemsto", starred: false },
            { id: 202, japanese: "きゅうひゃく", romaji: "kyuuhyaku", slovak: "deväťsto", starred: false },
            { id: 203, japanese: "せん", romaji: "sen", slovak: "tisíc", starred: false },
            { id: 204, japanese: "にせん", romaji: "nisen", slovak: "dvetisíc", starred: false },
            { id: 205, japanese: "さんぜん", romaji: "sanzen", slovak: "tritisíc", starred: false },
            { id: 206, japanese: "よんせん", romaji: "yonsen", slovak: "štyritisíc", starred: false },
            { id: 207, japanese: "ごせん", romaji: "gosen", slovak: "päťtisíc", starred: false },
            { id: 208, japanese: "ろくせん", romaji: "rokusen", slovak: "šesťtisíc", starred: false },
            { id: 209, japanese: "ななせん", romaji: "nanasen", slovak: "sedemtisíc", starred: false },
            { id: 210, japanese: "はっせん", romaji: "hasssen", slovak: "osemtisíc", starred: false },
            { id: 211, japanese: "きゅうせん", romaji: "kyuusen", slovak: "deväťtisíc", starred: false },
            { id: 212, japanese: "まん", romaji: "man", slovak: "desaťtisíc", starred: false },
            { id: 213, japanese: "いちまん", romaji: "ichiman", slovak: "desaťtisíc", starred: false },
            { id: 214, japanese: "にまん", romaji: "niman", slovak: "dvadsaťtisíc", starred: false },
            { id: 215, japanese: "さんまん", romaji: "sanman", slovak: "tridsaťtisíc", starred: false },
            { id: 216, japanese: "よんまん", romaji: "yonman", slovak: "štyridsaťtisíc", starred: false },
            { id: 217, japanese: "ごまん", romaji: "goman", slovak: "päťdesiattisíc", starred: false },
            { id: 218, japanese: "ろくまん", romaji: "rokuman", slovak: "šesťdesiattisíc", starred: false },
            { id: 219, japanese: "ななまん", romaji: "nanaman", slovak: "sedemdesiattisíc", starred: false },
            { id: 220, japanese: "はちまん", romaji: "hachiman", slovak: "osemdesiattisíc", starred: false },
            { id: 221, japanese: "きゅうまん", romaji: "kyuuman", slovak: "deväťdesiattisíc", starred: false },
            { id: 222, japanese: "じゅうまん", romaji: "juuman", slovak: "stotisíc", starred: false },
            { id: 223, japanese: "おく", romaji: "oku", slovak: "sto miliónov", starred: false }
        ],

        'vek': [
            { id: 122, japanese: "なんさいですか", romaji: "nan sai desu ka", slovak: "koľko máš rokov?", starred: false },
            { id: 123, japanese: "おいくつですか", romaji: "oikutsu desu ka", slovak: "koľko máte rokov? (zdvorilá forma)", starred: false },
            { id: 124, japanese: "さい", romaji: "sai", slovak: "rokov (počítadlo pre vek)", starred: false },
            { id: 125, japanese: "いっさい", romaji: "issai", slovak: "jeden rok", starred: false },
            { id: 126, japanese: "にさい", romaji: "nisai", slovak: "dva roky", starred: false },
            { id: 127, japanese: "さんさい", romaji: "sansai", slovak: "tri roky", starred: false },
            { id: 128, japanese: "よんさい", romaji: "yonsai", slovak: "štyri roky", starred: false },
            { id: 129, japanese: "ごさい", romaji: "gosai", slovak: "päť rokov", starred: false },
            { id: 130, japanese: "ろくさい", romaji: "rokusai", slovak: "šesť rokov", starred: false },
            { id: 131, japanese: "ななさい", romaji: "nanasai", slovak: "sedem rokov", starred: false },
            { id: 132, japanese: "はっさい", romaji: "hassai", slovak: "osem rokov", starred: false },
            { id: 133, japanese: "きゅうさい", romaji: "kyuusai", slovak: "deväť rokov", starred: false },
            { id: 134, japanese: "じゅっさい/じっさい", romaji: "jussai/jissai", slovak: "desať rokov", starred: false },
            { id: 135, japanese: "じゅういっさい", romaji: "juuissai", slovak: "jedenásť rokov", starred: false },
            { id: 136, japanese: "はたち", romaji: "hatachi", slovak: "dvadsať rokov", starred: false }
        ]
    };

    // --- DÁTA: Hiragana znaky ---
    const hiraganaData = [
        // Základné znaky
        { character: 'あ', romaji: 'a' }, { character: 'い', romaji: 'i' }, { character: 'う', romaji: 'u' }, { character: 'え', romaji: 'e' }, { character: 'お', romaji: 'o' },
        { character: 'か', romaji: 'ka' }, { character: 'き', romaji: 'ki' }, { character: 'く', romaji: 'ku' }, { character: 'け', romaji: 'ke' }, { character: 'こ', romaji: 'ko' },
        { character: 'が', romaji: 'ga' }, { character: 'ぎ', romaji: 'gi' }, { character: 'ぐ', romaji: 'gu' }, { character: 'げ', romaji: 'ge' }, { character: 'ご', romaji: 'go' },
        { character: 'さ', romaji: 'sa' }, { character: 'し', romaji: 'shi' }, { character: 'す', romaji: 'su' }, { character: 'せ', romaji: 'se' }, { character: 'そ', romaji: 'so' },
        { character: 'ざ', romaji: 'za' }, { character: 'じ', romaji: 'ji' }, { character: 'ず', romaji: 'zu' }, { character: 'ぜ', romaji: 'ze' }, { character: 'ぞ', romaji: 'zo' },
        { character: 'た', romaji: 'ta' }, { character: 'ち', romaji: 'chi' }, { character: 'つ', romaji: 'tsu' }, { character: 'て', romaji: 'te' }, { character: 'と', romaji: 'to' },
        { character: 'だ', romaji: 'da' }, { character: 'ぢ', romaji: 'di' }, { character: 'づ', romaji: 'du' }, { character: 'で', romaji: 'de' }, { character: 'ど', romaji: 'do' },
        { character: 'な', romaji: 'na' }, { character: 'に', romaji: 'ni' }, { character: 'ぬ', romaji: 'nu' }, { character: 'ね', romaji: 'ne' }, { character: 'の', romaji: 'no' },
        { character: 'は', romaji: 'ha' }, { character: 'ひ', romaji: 'hi' }, { character: 'ふ', romaji: 'fu' }, { character: 'へ', romaji: 'he' }, { character: 'ほ', romaji: 'ho' },
        { character: 'ば', romaji: 'ba' }, { character: 'び', romaji: 'bi' }, { character: 'ぶ', romaji: 'bu' }, { character: 'べ', romaji: 'be' }, { character: 'ぼ', romaji: 'bo' },
        { character: 'ぱ', romaji: 'pa' }, { character: 'ぴ', romaji: 'pi' }, { character: 'ぷ', romaji: 'pu' }, { character: 'ぺ', romaji: 'pe' }, { character: 'ぽ', romaji: 'po' },
        { character: 'ま', romaji: 'ma' }, { character: 'み', romaji: 'mi' }, { character: 'む', romaji: 'mu' }, { character: 'め', romaji: 'me' }, { character: 'も', romaji: 'mo' },
        { character: 'や', romaji: 'ya' }, { character: 'ゆ', romaji: 'yu' }, { character: 'よ', romaji: 'yo' },
        { character: 'ら', romaji: 'ra' }, { character: 'り', romaji: 'ri' }, { character: 'る', romaji: 'ru' }, { character: 'れ', romaji: 're' }, { character: 'ろ', romaji: 'ro' },
        { character: 'わ', romaji: 'wa' }, { character: 'を', romaji: 'wo' }, { character: 'ん', romaji: 'n' },
        // Kombinované znaky (yōon)
        { character: 'きゃ', romaji: 'kya' }, { character: 'きゅ', romaji: 'kyu' }, { character: 'きょ', romaji: 'kyo' },
        { character: 'ぎゃ', romaji: 'gya' }, { character: 'ぎゅ', romaji: 'gyu' }, { character: 'ぎょ', romaji: 'gyo' },
        { character: 'しゃ', romaji: 'sha' }, { character: 'しゅ', romaji: 'shu' }, { character: 'しょ', romaji: 'sho' },
        { character: 'じゃ', romaji: 'ja' }, { character: 'じゅ', romaji: 'ju' }, { character: 'じょ', romaji: 'jo' },
        { character: 'ちゃ', romaji: 'cha' }, { character: 'ちゅ', romaji: 'chu' }, { character: 'ちょ', romaji: 'cho' },
        { character: 'にゃ', romaji: 'nya' }, { character: 'にゅ', romaji: 'nyu' }, { character: 'にょ', romaji: 'nyo' },
        { character: 'ひゃ', romaji: 'hya' }, { character: 'ひゅ', romaji: 'hyu' }, { character: 'ひょ', romaji: 'hyo' },
        { character: 'びゃ', romaji: 'bya' }, { character: 'びゅ', romaji: 'byu' }, { character: 'びょ', romaji: 'byo' },
        { character: 'ぴゃ', romaji: 'pya' }, { character: 'ぴゅ', romaji: 'pyu' }, { character: 'ぴょ', romaji: 'pyo' },
        { character: 'みゃ', romaji: 'mya' }, { character: 'みゅ', romaji: 'myu' }, { character: 'みょ', romaji: 'myo' },
        { character: 'りゃ', romaji: 'rya' }, { character: 'りゅ', romaji: 'ryu' }, { character: 'りょ', romaji: 'ryo' }
    ];

    // --- Premenné pre stav aplikácie ---
    let currentView = 'vocab'; // 'vocab', 'flashcards', 'learn'
    let currentFilter = 'lekcia1'; // názov sekcie alebo 'starred'
    let currentCardIndex = 0;
    let currentLearnSection = 'hiragana'; // aktuálna sekcia učenia
    
    // Premenné pre nastavenia hlasu
    let japaneseVoices = [];
    let selectedVoice = null;

    // --- DOM Elementy ---
    const cardContainer = document.getElementById('card-container');
    const sectionNavContainer = document.getElementById('section-nav-container');
    const btnVocab = document.getElementById('btn-vocab');
    const btnFlashcards = document.getElementById('btn-flashcards');
    const btnLearn = document.getElementById('btn-learn');
    
    // Elementy pre zobrazenie jednej flashcard
    const flashcardView = document.getElementById('flashcard-view');
    const flashcardHolder = document.getElementById('flashcard-holder');
    const flashcardProgress = document.getElementById('flashcard-progress');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    // Elementy pre učenie sa
    const learnView = document.getElementById('learn-view');
    const learnNavContainer = document.getElementById('learn-nav-container');
    const learnContent = document.getElementById('learn-content');

    // Elementy pre nastavenia
    const btnSettings = document.getElementById('btn-settings');
    const settingsModal = document.getElementById('settings-modal');
    const closeSettingsBtn = document.getElementById('close-settings');
    const voiceSelect = document.getElementById('voice-select');
    const saveSettingsBtn = document.getElementById('save-settings');
    const testVoiceBtn = document.getElementById('test-voice');

    // --- Ikonky (SVG) ---
    const starIconSVG = `
        <svg class="icon star-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
        </svg>`;
    const speakerIconSVG = `
        <svg class="icon speaker-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
        </svg>`;

    // --- FUNKCIE PRE VYTVÁRANIE KARIET ---

    function createVocabCard(word) {
        const card = document.createElement('div');
        card.className = `vocab-card ${word.starred ? 'starred' : ''}`;
        card.dataset.id = word.id;
        
        card.innerHTML = `
            <div class="vocab-card-content">
                <div class="japanese">${word.japanese}</div>
                <div class="romaji">${word.romaji}</div>
                <div class="slovak">${word.slovak}</div>
            </div>
            <div class="card-footer">
                <div class="star-icon-container">${starIconSVG}</div>
                <div class="speaker-icon-container">${speakerIconSVG}</div>
            </div>
        `;
        return card;
    }

    function createFlashcard(word) {
        const fcContainer = document.createElement('div');
        fcContainer.className = `flashcard-container ${word.starred ? 'starred' : ''}`;
        fcContainer.dataset.id = word.id;
        
        fcContainer.innerHTML = `
            <div class="flashcard">
                <div class="flashcard-face flashcard-front">
                    <div class="japanese">${word.japanese}</div>
                </div>
                <div class="flashcard-face flashcard-back">
                    <div class="flashcard-back-content">
                        <div class="romaji">${word.romaji}</div>
                        <div class="slovak">${word.slovak}</div>
                    </div>
                    <div class="card-footer">
                        <div class="star-icon-container">${starIconSVG}</div>
                        <div class="speaker-icon-container">${speakerIconSVG}</div>
                    </div>
                </div>
            </div>
        `;
        // Pridanie listenera na otáčanie karty
        fcContainer.addEventListener('click', (e) => {
            if (!e.target.closest('.icon')) {
                fcContainer.classList.toggle('is-flipped');
            }
        });
        return fcContainer;
    }

    // --- HLAVNÁ FUNKCIA NA VYKRESLENIE OBSAHU ---

    function renderContent() {
        // Získanie dát podľa aktuálneho filtra
        const dataToRender = (currentFilter === 'starred') 
            ? getAllWords().filter(word => word.starred)
            : vocabularyData[currentFilter] || [];

        if (currentView === 'vocab' || currentView === 'flashcards') {
            sectionNavContainer.style.display = 'flex';
        } else {
            sectionNavContainer.style.display = 'none';
        }

        if (currentView === 'vocab') {
            // Zobrazenie zoznamu slovíčok
            cardContainer.style.display = 'grid';
            flashcardView.style.display = 'none';
            learnView.style.display = 'none';
            cardContainer.innerHTML = '';
            dataToRender.forEach(word => {
                const cardElement = createVocabCard(word);
                cardContainer.appendChild(cardElement);
            });
        } else if (currentView === 'flashcards') {
            // Zobrazenie jednej flashcard
            cardContainer.style.display = 'none';
            flashcardView.style.display = 'flex';
            learnView.style.display = 'none';
            renderSingleFlashcard(dataToRender);
        } else if (currentView === 'learn') {
            // Zobrazenie sekcie učenia
            cardContainer.style.display = 'none';
            flashcardView.style.display = 'none';
            learnView.style.display = 'flex';
            renderLearnContent();
        }
        
        updateSectionNav();
    }

    function getAllWords() {
        const allWords = [];
        Object.values(vocabularyData).forEach(section => {
            allWords.push(...section);
        });
        return allWords;
    }

    function renderSingleFlashcard(data) {
        flashcardHolder.innerHTML = '';

        if (data.length === 0) {
            flashcardProgress.textContent = 'Žiadne kartičky na zobrazenie.';
            btnPrev.style.display = 'none';
            btnNext.style.display = 'none';
            return;
        }

        btnPrev.style.display = 'inline-block';
        btnNext.style.display = 'inline-block';

        // Zabezpečenie, aby index bol vždy v platnom rozsahu
        if (currentCardIndex >= data.length) {
            currentCardIndex = data.length - 1;
        }
        if (currentCardIndex < 0) {
            currentCardIndex = 0;
        }

        const word = data[currentCardIndex];
        const cardElement = createFlashcard(word);
        flashcardHolder.appendChild(cardElement);

        flashcardProgress.textContent = `Kartička ${currentCardIndex + 1} z ${data.length}`;
    }

    // --- FUNKCIE PRE UČENIE SA ---

    function renderLearnContent() {
        updateLearnNav();
        
        if (currentLearnSection === 'hiragana') {
            renderHiragana();
        }
    }

    function updateLearnNav() {
        const learnSections = {
            'hiragana': 'Hiragana'
        };
        
        let html = '';
        Object.keys(learnSections).forEach(sectionKey => {
            html += `<button class="learn-section-btn ${currentLearnSection === sectionKey ? 'active' : ''}" data-section="${sectionKey}">${learnSections[sectionKey]}</button>`;
        });
        
        learnNavContainer.innerHTML = html;
    }

    function renderHiragana() {
        const html = `
            <div class="hiragana-grid">
                ${hiraganaData.map(char => `
                    <div class="hiragana-card" data-character="${char.character}" data-romaji="${char.romaji}">
                        <div class="hiragana-card-inner">
                            <div class="hiragana-card-face hiragana-card-front">
                                <div class="hiragana-character">${char.character}</div>
                                <svg class="hiragana-speaker" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                                </svg>
                            </div>
                            <div class="hiragana-card-face hiragana-card-back">
                                <div class="hiragana-romaji">${char.romaji}</div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        learnContent.innerHTML = html;
    }
    
    // --- FUNKCIA NA AKTUALIZÁCIU NAVIGÁCIE SEKCIÍ ---

    function updateSectionNav() {
        const sectionNames = {
            'lekcia1': 'Lekcia 1',
            'lekcia2': 'Lekcia 2',
            'hodiny': 'Hodiny',
            'cisla': 'Čísla',
            'vek': 'Vek'
        };
        
        let html = '';
        Object.keys(sectionNames).forEach(sectionKey => {
            html += `<button class="section-btn ${currentFilter === sectionKey ? 'active' : ''}" data-filter="${sectionKey}">${sectionNames[sectionKey]}</button>`;
        });
        html += `<button class="section-btn ${currentFilter === 'starred' ? 'active' : ''}" data-filter="starred">Zopakuj si ⭐</button>`;
        
        sectionNavContainer.innerHTML = html;
    }

    // --- EVENT LISTENERS (Ovládanie aplikácie) ---

    // Prepínanie hlavného menu (Slovíčka / Flashcards / Učiť sa)
    btnVocab.addEventListener('click', () => {
        currentView = 'vocab';
        btnVocab.classList.add('active');
        btnFlashcards.classList.remove('active');
        btnLearn.classList.remove('active');
        renderContent();
    });

    btnFlashcards.addEventListener('click', () => {
        currentView = 'flashcards';
        currentCardIndex = 0; // Reset na prvú kartu pri prepnutí
        btnFlashcards.classList.add('active');
        btnVocab.classList.remove('active');
        btnLearn.classList.remove('active');
        renderContent();
    });

    btnLearn.addEventListener('click', () => {
        currentView = 'learn';
        btnLearn.classList.add('active');
        btnVocab.classList.remove('active');
        btnFlashcards.classList.remove('active');
        renderContent();
    });

    // Prepínanie filtrov (sekcie slovíčok)
    sectionNavContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('section-btn')) {
            currentFilter = e.target.dataset.filter;
            currentCardIndex = 0; // Reset na prvú kartu pri zmene filtra
            renderContent();
        }
    });

    // Navigácia medzi flashcards
    btnPrev.addEventListener('click', () => {
        const dataToRender = (currentFilter === 'starred') 
            ? getAllWords().filter(word => word.starred)
            : vocabularyData[currentFilter] || [];
        
        if (dataToRender.length > 0) {
            currentCardIndex = (currentCardIndex - 1 + dataToRender.length) % dataToRender.length;
            renderSingleFlashcard(dataToRender);
        }
    });

    btnNext.addEventListener('click', () => {
        const dataToRender = (currentFilter === 'starred') 
            ? getAllWords().filter(word => word.starred)
            : vocabularyData[currentFilter] || [];

        if (dataToRender.length > 0) {
            currentCardIndex = (currentCardIndex + 1) % dataToRender.length;
            renderSingleFlashcard(dataToRender);
        }
    });

    // Prepínanie sekcií učenia
    learnNavContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('learn-section-btn')) {
            currentLearnSection = e.target.dataset.section;
            renderLearnContent();
        }
    });

    // Klikanie na hiragana karty
    learnContent.addEventListener('click', (e) => {
        const hiraganaCard = e.target.closest('.hiragana-card');
        const speaker = e.target.closest('.hiragana-speaker');
        
        if (speaker) {
            e.stopPropagation();
            const character = hiraganaCard.dataset.character;
            const romaji = hiraganaCard.dataset.romaji;
            playHiraganaAudio(character, romaji);
        } else if (hiraganaCard) {
            hiraganaCard.classList.toggle('flipped');
        }
    });

    // Klikanie na ikony na kartách (hviezda, reproduktor) pre slovíčka
    document.body.addEventListener('click', (e) => {
        const star = e.target.closest('.star-icon-container');
        const speaker = e.target.closest('.speaker-icon-container');
        
        if (star) {
            const card = e.target.closest('[data-id]');
            if (card) {
                const wordId = parseInt(card.dataset.id, 10);
                toggleStar(wordId);
            }
        }

        if (speaker) {
            const card = e.target.closest('[data-id]');
            if (card) {
                const wordId = parseInt(card.dataset.id, 10);
                playAudio(wordId);
            }
        }
    });

    // --- POMOCNÉ FUNKCIE ---

    function toggleStar(wordId) {
        const word = findWordById(wordId);
        if (word) {
            word.starred = !word.starred;
            // Prekreslíme obsah, aby sa zmena prejavila všade
            renderContent();
        }
    }

    function playAudio(wordId) {
        const word = findWordById(wordId);
        if (word && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(word.japanese);
            utterance.lang = 'ja-JP';
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
            speechSynthesis.speak(utterance);
        } else {
            alert('Prehrávanie zvuku nie je podporované v tomto prehliadači.');
        }
    }

    function findWordById(wordId) {
        for (const section of Object.values(vocabularyData)) {
            const word = section.find(w => w.id === wordId);
            if (word) return word;
        }
        return null;
    }

    function playHiraganaAudio(character /*, romaji */) {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(character);
            utterance.lang = 'ja-JP';
            utterance.rate = 0.8; // Pomalšie pre lepšie pochopenie
            if (selectedVoice) {
                utterance.voice = selectedVoice;
            }
            speechSynthesis.speak(utterance);
        } else {
            alert('Prehrávanie zvuku nie je podporované v tomto prehliadači.');
        }
    }

    // --- FUNKCIE PRE NASTAVENIA HLASU ---
    
    function populateVoiceList() {
        japaneseVoices = speechSynthesis.getVoices().filter(voice => voice.lang === 'ja-JP');
        voiceSelect.innerHTML = ''; 
        
        if (japaneseVoices.length > 0) {
            japaneseVoices.forEach((voice, index) => {
                const option = document.createElement('option');
                option.textContent = `${voice.name} (${voice.lang})`;
                option.setAttribute('data-name', voice.name);
                option.value = index;
                voiceSelect.appendChild(option);
            });
            
            // Obnovenie uloženej voľby
            const savedVoiceName = localStorage.getItem('selectedVoiceName');
            if (savedVoiceName) {
                const savedVoice = japaneseVoices.find(v => v.name === savedVoiceName);
                if (savedVoice) {
                    selectedVoice = savedVoice;
                    const savedIndex = japaneseVoices.findIndex(v => v.name === savedVoiceName);
                    if (savedIndex !== -1) {
                        voiceSelect.selectedIndex = savedIndex;
                    }
                }
            }
        } else {
            const option = document.createElement('option');
            option.textContent = 'Žiadne japonské hlasy nenájdené';
            option.value = '';
            voiceSelect.appendChild(option);
        }
    }

    function testSelectedVoice() {
        const selectedIndex = voiceSelect.selectedIndex;
        if (selectedIndex >= 0 && japaneseVoices[selectedIndex]) {
            const testVoice = japaneseVoices[selectedIndex];
            const utterance = new SpeechSynthesisUtterance('こんにちは');
            utterance.lang = 'ja-JP';
            utterance.voice = testVoice;
            speechSynthesis.speak(utterance);
        } else {
            alert('Prosím, vyberte platný hlas.');
        }
    }

    // --- INICIALIZÁCIA APLIKÁCIE ---
    function init() {
        console.log('Init started');
        console.log('btnSettings element:', document.getElementById('btn-settings'));
        
        // Jednoduchý event listener pre nastavenia
        document.getElementById('btn-settings').addEventListener('click', function() {
            console.log('Settings clicked!');
            alert('Klikli ste na nastavenia!'); // Test
            populateVoiceList();
            const modal = document.getElementById('settings-modal');
            modal.style.display = 'flex';
            modal.classList.add('visible');
        });

        document.getElementById('close-settings').addEventListener('click', function() {
            const modal = document.getElementById('settings-modal');
            modal.classList.remove('visible');
            setTimeout(() => {
                modal.style.display = 'none';
            }, 300);
        });

        document.getElementById('settings-modal').addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('visible');
                setTimeout(() => {
                    this.style.display = 'none';
                }, 300);
            }
        });

        document.getElementById('test-voice').addEventListener('click', testSelectedVoice);

        document.getElementById('save-settings').addEventListener('click', function() {
            const voiceSelect = document.getElementById('voice-select');
            const selectedIndex = voiceSelect.selectedIndex;
            if (selectedIndex >= 0 && japaneseVoices[selectedIndex]) {
                const voiceName = japaneseVoices[selectedIndex].name;
                selectedVoice = japaneseVoices[selectedIndex];
                localStorage.setItem('selectedVoiceName', voiceName);
                alert('Hlas bol úspešne uložený!');
                const modal = document.getElementById('settings-modal');
                modal.classList.remove('visible');
                setTimeout(() => {
                    modal.style.display = 'none';
                }, 300);
            } else {
                alert('Prosím, vyberte platný hlas.');
            }
        });
        
        // Načítanie hlasov pri štarte
        if (speechSynthesis.onvoiceschanged !== undefined) {
            speechSynthesis.onvoiceschanged = populateVoiceList;
        }
        populateVoiceList();

        btnVocab.classList.add('active');
        renderContent();
    }

    init(); // Spustenie aplikácie
});