/* ============================================================
   KEY-F RESTAURANT & CAFE — MENÜ VERİSİ
   ============================================================
   Menüyü güncellemek için SADECE bu dosyayı düzenle.
   menu.html dosyasına ve tasarıma dokunmana gerek yok.

   FİYAT:   "p" alanı sadece sayıdır (kuruşsuz). Örn: p: 890
            Sayfada otomatik olarak "₺890" diye gösterilir.
   İSİM:    "tr" = Türkçe isim, "en" = İngilizce isim
   AÇIKLAMA:"dtr" = Türkçe açıklama, "den" = İngilizce açıklama
            Açıklama yoksa "" (boş) bırak.
   ETİKET:  "tag_tr" / "tag_en" = fiyatın yanındaki küçük not
            (örn. "Tek Kişi"). Gerekmiyorsa hiç yazma.

   BOYLAR:  Birden fazla boyu olan içkilerde "p" yerine "sizes" yazılır.
            Örn: sizes: [["4 cl", 260], ["8 cl", 480]]

   Yeni kalem eklemek: ilgili kategorinin "items" listesine
   yeni bir { ... } satırı ekle. Silmek için o satırı sil.
   Virgüllere dikkat et; her kalem } ile biter ve , ile ayrılır.
   ============================================================ */

window.MENU = {

  groups: [
    { id: "kahvalti-g",  tr: "Kahvaltı",     en: "Breakfast", cats: ["kahvalti"] },
    { id: "baslangic-g", tr: "Başlangıçlar", en: "Starters",  cats: ["corbalar","baslangiclar","deniz-baslangic","paylasim","salatalar"] },
    { id: "ana-g",       tr: "Ana Yemekler", en: "Mains",     cats: ["balik","sicak-deniz","et","tavuk","durumler","pizzalar","makarnalar"] },
    { id: "cocuk-g",     tr: "Çocuk",        en: "Kids",      cats: ["cocuk"] },
    { id: "tatli-g",     tr: "Tatlılar",     en: "Desserts",  cats: ["tatlilar"] },
    { id: "icecek-g",    tr: "İçecekler",    en: "Drinks",    cats: ["sicak","soguk","kokteyl","bira","raki","kadeh-sarap","kopuklu-sarap","beyaz-sarap","roze-sarap","kirmizi-sarap","import"] }
  ],

  categories: [

    { id: "kahvalti", tr: "Kahvaltı", en: "Breakfast", items: [
      { tr: "Key-f Serpme Kahvaltı", en: "Key-f Turkish Breakfast", p: 890, tag_tr: "Kişi Başı", tag_en: "Per Person",
        dtr: "Zengin serpme kahvaltı deneyimi; peynir çeşitleri, zeytin çeşitleri, söğüş tabağı, tereyağı, bal ve kahvaltılık tatlılar, menemen ve parmak patates gibi sıcak lezzetler ve sınırsız çay eşliğinde sunulur. En az 2 kişilik servis edilir. Masadaki kişi sayısından farklı sipariş verebilirsiniz; kahvaltıyı paylaşan her ek misafir için ₺200 paylaşım ücreti eklenir. İlaveler: Göz yumurta +₺60 · Taze portakal suyu +₺240",
        den: "A generous Turkish breakfast experience, featuring a selection of cheeses, olives, fresh vegetables, butter, honey, breakfast sweets, hot dishes such as menemen and French fries, and unlimited tea. Served for a minimum of 2 guests. You may order fewer portions than the number of guests at the table; a sharing charge of ₺200 applies for each additional guest sharing the breakfast. Extras: Fried egg (1 pc) +₺60 · Fresh orange juice +₺240" },
      { tr: "Key-f Kahvaltı Tabağı", en: "Key-f Breakfast Plate", p: 590,
        dtr: "Klasik Türk kahvaltısının tek kişilik pratik alternatifi. Peynir çeşitleri, zeytin, tereyağı, bal ve reçel, söğüş, göz yumurta, simit ve çay ile servis edilir.",
        den: "A practical single-person Turkish breakfast with cheeses, olives, butter, honey and jam, fresh vegetables, a fried egg, simit and tea." },
      { tr: "Menemen", en: "Menemen", p: 420,
        dtr: "Domates, yeşil biber ve zeytinyağı ile hazırlanır.",
        den: "Turkish-style scrambled eggs with tomatoes, green peppers and olive oil." },
      { tr: "Sucuklu Yumurta", en: "Scrambled Eggs with Sucuk", p: 540,
        dtr: "",
        den: "Sucuk (spiced Turkish beef sausage) pan-fried in sunflower oil and scrambled with eggs." },
      { tr: "Peynirli Omlet", en: "Cheese Omelette", p: 380, dtr: "Kaşar peynirli omlet.", den: "Omelette with melted kashar cheese." },
      { tr: "Peynirli & Mantarlı Omlet", en: "Cheese & Mushroom Omelette", p: 440,
        dtr: "Kaşar peyniri ve sote mantar ile hazırlanır.",
        den: "Omelette with kashar cheese and sautéed mushrooms." },
      { tr: "Karışık Omlet", en: "Mixed Omelette", p: 520,
        dtr: "Sucuk, mantar, yeşil biber ve kaşar peyniri ile hazırlanır.",
        den: "Omelette with sucuk (spiced Turkish beef sausage), mushrooms, green peppers and kashar cheese." }
    ]},

    { id: "corbalar", tr: "Çorba", en: "Soup", items: [
      { tr: "Günün Çorbası", en: "Soup of the Day", p: 290,
        dtr: "Günün çorbasını servis ekibimize sorunuz.",
        den: "Please ask our team for today's soup." }
    ]},

    { id: "baslangiclar", tr: "Sıcak Başlangıçlar", en: "Hot Starters",
      note_tr: "Günün meze seçenekleri için lütfen servis ekibimize danışınız.",
      note_en: "Please ask our team about today's meze selection.", items: [
      { tr: "Chicken in London", en: "Crispy Chicken Strips (Chicken in London)", p: 520,
        dtr: "İnce kesilmiş çıtır tavuk şeritleri, patates ve ballı hardal sos ile servis edilir.",
        den: "Crispy chicken strips served with fries and honey mustard sauce." },
      { tr: "Sarımsaklı Mantar", en: "Garlic Mushrooms", p: 460,
        dtr: "Tereyağı ve sarımsak ile sotelenmiş mantar, üzerine kaşar peyniri eklenerek servis edilir.",
        den: "Mushrooms sautéed in garlic butter, topped with melted kashar cheese." },
      { tr: "Izgara Hellim Peyniri", en: "Grilled Halloumi Cheese", p: 480,
        dtr: "Izgara hellim peyniri, domates dilimleri, roka ve zeytinyağı ile servis edilir.",
        den: "Grilled halloumi cheese served with tomato slices, arugula and olive oil." }
    ]},

    { id: "deniz-baslangic", tr: "Deniz Ürünleri Başlangıçları", en: "Seafood Starters", items: [
      { tr: "Tereyağlı Karides", en: "Shrimp in Garlic Butter", p: 950,
        dtr: "Sarımsaklı tereyağında sotelenmiş karides.",
        den: "Shrimp sautéed in garlic butter with a rich and aromatic finish." },
      { tr: "Kalamar Tava", en: "Fried Local Calamari", p: 1150,
        dtr: "Didim ve çevresinden yerli Ege kalamarı, tartar sos ile servis edilir.",
        den: "Local Aegean calamari from the Didim coast, served with tartar sauce." },
      { tr: "Izgara Ahtapot", en: "Grilled Local Octopus", p: 1250,
        dtr: "Didim ve çevresinden yerli Ege ahtapotu, zeytinyağı ve karabiber ile servis edilir.",
        den: "Local Aegean octopus from the Didim coast, grilled and finished with olive oil and black pepper." }
    ]},

    { id: "paylasim", tr: "Paylaşımlık", en: "For Sharing", items: [
      { tr: "Paçanga Böreği", en: "Crispy Paçanga Pastry", p: 650,
        dtr: "Pastırma ve kaşar peynirli çıtır börek.",
        den: "Crispy fried pastry filled with Turkish pastrami and cheese." },
      { tr: "Key-f Atıştırmalık Tabağı", en: "Key-f Sharing Plate", p: 620,
        dtr: "Paylaşım için hafif ve dengeli atıştırmalık seçkisi.",
        den: "A light and balanced selection of snacks, ideal for sharing before your main course." },
      { tr: "Parmesanlı Trüflü Patates", en: "Truffle Parmesan Fries", p: 340,
        dtr: "Trüf yağı ve parmesan ile tatlandırılmış çıtır parmak patates.",
        den: "Crispy fries finished with truffle oil and parmesan." }
    ]},

    { id: "salatalar", tr: "Salatalar", en: "Salads", items: [
      { tr: "Tavuklu Sezar Salata", en: "Chicken Caesar Salad", p: 560,
        dtr: "Izgara tavuk dilimleri, taze yeşillikler, kruton ve sezar sosu ile hazırlanır, üzerine parmesan ile servis edilir.",
        den: "Grilled chicken slices, fresh greens, croutons and Caesar dressing, finished with parmesan." },
      { tr: "Sıcak Karides Salatası", en: "Warm Shrimp Salad", p: 720,
        dtr: "Hafif zerdeçal ve krema ile sotelenen karides, mevsim yeşillikleri ile.",
        den: "Shrimp sautéed with a hint of turmeric and cream, served over seasonal greens." },
      { tr: "Izgara Hellim Salatası", en: "Grilled Halloumi Salad", p: 520,
        dtr: "Izgara hellim peyniri, taze yeşillikler ve ceviz parçalarıyla hazırlanan dengeli ve lezzetli bir salata.",
        den: "A well-balanced salad with grilled halloumi cheese, fresh greens and walnut pieces." },
      { tr: "Ton Balıklı Salata", en: "Tuna Salad", p: 540,
        dtr: "Ton balığı ve taze yeşilliklerle hazırlanan, hafif ve ferah bir salata.",
        den: "A fresh and light salad with tuna and seasonal greens." },
      { tr: "Mevsim Salata", en: "Seasonal Salad", p: 420,
        dtr: "Marul, roka, havuç, kırmızı lahana, mısır ve turşu; zeytinyağlı sos ile.",
        den: "Lettuce, arugula, carrot, red cabbage, corn and pickles with an olive oil dressing." },
      { tr: "Roka Salatası", en: "Arugula Salad", p: 420,
        dtr: "İnce doğranmış taze roka, rende beyaz peynir ve zeytinyağı ile hazırlanır.",
        den: "Finely chopped fresh arugula with grated white cheese and olive oil." }
    ]},

    { id: "durumler", tr: "Dürümler", en: "Wraps", items: [
      { tr: "Tavuk Wrap", en: "Chicken Wrap", p: 540,
        dtr: "Biber ve soğan ile sotelenen tavuk, kaşar peyniri ve krema ile hazırlanır, parmak patates ile servis edilir.",
        den: "Chicken strips sautéed with peppers and onions, kashar cheese and cream, served with fries." },
      { tr: "Et Wrap", en: "Beef Wrap", p: 690,
        dtr: "Biber ve soğan ile sotelenen biftek dilimleri, kaşar peyniri ve krema ile hazırlanır, parmak patates ile servis edilir.",
        den: "Beef strips sautéed with peppers and onions, kashar cheese and cream, served with fries." }
    ]},

    { id: "pizzalar", tr: "Pizzalar", en: "Pizzas", items: [
      { tr: "Key-f Special Pizza", en: "Key-f Special Pizza", p: 660,
        dtr: "Mozzarella, domates sos, salam, sosis, sucuk, mantar, biber, mısır ve siyah zeytin.",
        den: "Mozzarella, tomato sauce, salami, sausage, sucuk (Turkish sausage), mushrooms, peppers, corn and black olives." },
      { tr: "Key-f Karidesli Pizza", en: "Key-f Shrimp Pizza", p: 740,
        dtr: "Karides, mozzarella, domates sos, mantar ve hafif sarımsak aroması ile hazırlanır, roka ile servis edilir.",
        den: "Shrimp, mozzarella, tomato sauce, mushrooms and a hint of garlic, served with arugula." },
      { tr: "Akdeniz Tavuklu Pizza", en: "Mediterranean Chicken Pizza", p: 600,
        dtr: "Domates sos, mozzarella, tavuk, kırmızı ve yeşil biber, mantar, domates, mısır, zeytin ve kekik.",
        den: "Tomato sauce, mozzarella, chicken, red and green peppers, mushrooms, tomatoes, corn, olives and oregano." },
      { tr: "Margherita Pizza", en: "Margherita Pizza", p: 520,
        dtr: "Mozzarella peyniri ve domates sos ile sade bir lezzet.",
        den: "A simple yet delicious classic with mozzarella cheese and tomato sauce." }
    ]},

    { id: "makarnalar", tr: "Makarnalar", en: "Pasta",
      note_tr: "Ekstra parmesan (porsiyon başı) +₺100",
      note_en: "Extra parmesan (per serving) +₺100", items: [
      { tr: "Key-f Karidesli Linguine", en: "Key-f Shrimp Linguine", p: 820,
        dtr: "Napolitan sos ve sarımsakla sotelenen karides, üzerine maydanoz ile servis edilir.",
        den: "Shrimp sautéed in garlic and napolitana sauce, finished with parsley." },
      { tr: "Chicken Alfredo", en: "Chicken Alfredo", p: 590,
        dtr: "Linguine makarna, jülyen kesilmiş tavuk, mantar, krema ve pesto sos ile hazırlanır, üzerine parmesan ile servis edilir.",
        den: "Linguine with julienned chicken, mushrooms, cream and basil pesto, finished with parmesan." },
      { tr: "Linguine Arrabbiata", en: "Linguine Arrabbiata", p: 480, tag_tr: "🌶 Acılı", tag_en: "🌶 Spicy",
        dtr: "Arrabbiata soslu linguine, parmesan ile servis edilir.",
        den: "Linguine with arrabbiata sauce, finished with parmesan." }
    ]},

    { id: "balik", tr: "Balıklar", en: "Fish",
      note_tr: "Günün taze balık seçeneği için lütfen servis ekibimize danışınız.",
      note_en: "Please ask our team whether today's fresh fish selection is available.", items: [
      { tr: "Izgara Levrek (450–500 g)", en: "Grilled Sea Bass (450–500 g)", p: 1090,
        dtr: "Parmak patates ve mevsim yeşillikleri ile servis edilir.",
        den: "Served with fries and seasonal greens." }
    ]},

    { id: "sicak-deniz", tr: "Sıcak Deniz Ürünleri", en: "Hot Seafood", items: [
      { tr: "Karides Güveç", en: "Shrimp Casserole", p: 1150,
        dtr: "Tereyağında sotelenen karides; soğan, domates ve renkli biberler ile güveçte servis edilir.",
        den: "Shrimp sautéed in butter with onion, tomato and mixed peppers, served in a clay pot." }
    ]},

    { id: "et", tr: "Etler", en: "Meat", items: [
      { tr: "Çoban Kavurma", en: "Çoban Kavurma", p: 1290,
        dtr: "Kuşbaşı dana bonfile, biber ve domates ile sotelenir, döküm tavada servis edilir.",
        den: "Diced beef tenderloin sautéed with peppers and tomatoes, served in a hot cast iron pan." },
      { tr: "Izgara Köfte (250 g)", en: "Grilled Turkish Meatballs (250 g)", p: 890,
        dtr: "Parmak patates ve mevsim salata ile servis edilir.",
        den: "Served with fries and seasonal salad." }
    ]},

    { id: "tavuk", tr: "Tavuklar", en: "Chicken", items: [
      { tr: "Kremalı Mantarlı Tavuk", en: "Creamy Mushroom Chicken", p: 630,
        dtr: "Mantar ve krema ile sotelenmiş jülyen kesilmiş tavuk göğsü, sebze garnitürü ve parmak patates ile.",
        den: "Julienned chicken breast sautéed with mushrooms and cream, served with vegetable garnish and fries." },
      { tr: "Köri Soslu Tavuk", en: "Creamy Chicken Curry", p: 620,
        dtr: "Aromatik köri baharatları, yeşil biber, soğan ve krema ile sotelenen jülyen tavuk göğsü, sebze garnitürü ve parmak patates ile.",
        den: "Julienned chicken breast sautéed with aromatic curry spices, green peppers, onion and cream, served with vegetable garnish and fries." },
      { tr: "Tavuk Şinitzel", en: "Chicken Schnitzel", p: 650,
        dtr: "Altın renginde çıtır pane tavuk, parmak patates ile servis edilir.",
        den: "Golden crispy chicken schnitzel served with fries." },
      { tr: "Fajita Tavuk", en: "Chicken Fajitas", p: 700,
        dtr: "Yüksek ateşte renkli biberler ve soğan ile sotelenen jülyen kesilmiş tavuk göğsü, sıcak döküm tavada servis edilir.",
        den: "Julienned chicken breast sautéed over high heat with colorful peppers and onions, served in a hot cast iron pan." },
      { tr: "Izgara Tavuk (300 g)", en: "Grilled Chicken (300 g)", p: 610,
        dtr: "Baharatlar ile marine edilmiş ızgara tavuk göğsü, mevsim salata ve parmak patates ile servis edilir.",
        den: "Grilled chicken breast marinated with spices, served with seasonal salad and fries." }
    ]},

    { id: "cocuk", tr: "Çocuk Menüsü", en: "Kids Menu", items: [
      { tr: "Little Köfte", en: "Little Meatballs", p: 450,
        dtr: "3 adet ızgara köfte (120 g), parmak patates ile.",
        den: "3 grilled meatballs (120 g), served with fries." },
      { tr: "Little Pizza", en: "Little Pizza", p: 390,
        dtr: "Domates sos, mozzarella ve sucuk ile mini pizza.",
        den: "Mini pizza with tomato sauce, mozzarella and Turkish sausage." },
      { tr: "Tavuk Nugget", en: "Chicken Nuggets", p: 400,
        dtr: "Dışı çıtır, içi yumuşacık tavuk nugget, parmak patates ile.",
        den: "Crispy outside, tender inside, served with fries." }
    ]},

    { id: "tatlilar", tr: "Tatlılar", en: "Desserts", items: [
      { tr: "Çikolatalı Sufle", en: "Chocolate Soufflé", p: 520,
        dtr: "İçi akışkan, sıcak servis edilen yoğun çikolatalı tatlı, kaymak dondurma ile servis edilir.",
        den: "Warm molten chocolate dessert served with Turkish clotted cream ice cream." },
      { tr: "Meyve Tabağı", en: "Fruit Plate", p: 420,
        dtr: "Mevsim meyvelerinden oluşan hafif, ferahlatıcı ve paylaşım için ideal bir seçenek.",
        den: "Seasonal fresh fruits, light, refreshing and ideal for sharing." },
      { tr: "Çikolatalı Sufle + Latte / Cappuccino", en: "Chocolate Soufflé + Latte / Cappuccino", p: 660, tag_tr: "Tatlı & Kahve", tag_en: "Sweet Pairing",
        dtr: "Yoğun çikolata ve kremamsı kahve ile mükemmel bir uyum.",
        den: "A perfect pairing of rich chocolate and creamy coffee." }
    ]},

    { id: "kokteyl", tr: "Kokteyller", en: "Cocktails", items: [
      { tr: "Sunset Spritz (Aperol Spritz)", en: "Sunset Spritz (Aperol Spritz)", p: 680,
        dtr: "Aperol, Prosecco ve soda ile hazırlanan ferahlatıcı, hafif bir aperitif.",
        den: "A refreshing and light aperitif with Aperol, Prosecco and soda." },
      { tr: "Italian Bitter (Negroni)", en: "Italian Bitter (Negroni)", p: 650,
        dtr: "Cin, Campari ve vermut ile yoğun, bitter ve karakterli bir klasik.",
        den: "A bold and bitter classic with gin, Campari and vermouth." },
      { tr: "Whiskey Sour", en: "Whiskey Sour", p: 650,
        dtr: "Viski, taze limon suyu ve şeker şurubu ile ekşi ve dengeli bir klasik.",
        den: "A balanced sour classic with whisky, fresh lemon juice and sugar syrup." },
      { tr: "Tropical Colada (Piña Colada)", en: "Tropical Colada (Piña Colada)", p: 620,
        dtr: "Rom, Malibu, hindistan cevizi ve ananas ile tropikal, kremamsı ve yumuşak içimli.",
        den: "Tropical, creamy and smooth with rum, Malibu, coconut and pineapple." },
      { tr: "Cherry Fizz", en: "Cherry Fizz", p: 420, tag_tr: "Alkolsüz", tag_en: "Alcohol-free",
        dtr: "Vişne suyu ve Schweppes Tonic ile buz gibi, ferah ve alkolsüz bir içecek.",
        den: "Sour cherry juice topped with Schweppes Tonic. Alcohol-free." }
    ]},

    { id: "bira", tr: "Biralar", en: "Beers",
      note_tr: "Meksika usulü servis (taze limon suyu & tuzlu bardak) +₺60",
      note_en: "Mexican style serve (fresh lemon juice & salt rim) +₺60", items: [
      { tr: "Corona", en: "Corona", p: 360,
        dtr: "Meksika · Hafif ve ferahlatıcı bira.",
        den: "Mexico · Light & refreshing lager." },
      { tr: "Stella Artois", en: "Stella Artois", p: 320,
        dtr: "Belçika · Premium Avrupa birası.",
        den: "Belgium · Premium European lager." },
      { tr: "Bomonti Filtresiz", en: "Bomonti Unfiltered", p: 290,
        dtr: "Filtrelenmemiş, pürüzsüz ve aromatik.",
        den: "Unfiltered, smooth and aromatic." },
      { tr: "Efes Pilsen", en: "Efes Pilsen", p: 260, dtr: "Klasik Türk birası.", den: "Classic Turkish lager." },
      { tr: "Efes Özel Seri", en: "Efes Özel Seri", p: 280,
        dtr: "Daha zengin ve lezzetli bir lager birası.",
        den: "Richer and more flavorful lager." },
      { tr: "Efes Malt", en: "Efes Malt", p: 270, dtr: "Dolgun malt tadı.", den: "Full-bodied malt taste." },
      { tr: "Beck's", en: "Beck's", p: 310,
        dtr: "Almanya · Canlı ve dengeli bir lager birası.",
        den: "Germany · Crisp and balanced lager." },
      { tr: "Belfast", en: "Belfast", p: 290, dtr: "Yumuşak içimli İrlanda tarzı bira.", den: "Smooth Irish style lager." },
      { tr: "Bud", en: "Bud", p: 320, dtr: "ABD · Hafif ve kolay içimli.", den: "USA · Light and easy drinking." },
      { tr: "Miller", en: "Miller", p: 290, dtr: "ABD · Hafif ve ferahlatıcı.", den: "USA · Light and refreshing." },
      { tr: "Strongbow Apple Cider", en: "Strongbow Apple Cider", p: 580,
        dtr: "İngiltere · Hafif, ferahlatıcı elma şarabı. Bira için harika bir alternatif.",
        den: "UK · Light, refreshing apple cider. A great alternative to beer." }
    ]},

    { id: "kadeh-sarap", tr: "Kadeh Şaraplar (18,75 cl)", en: "Wines by the Glass (18.75 cl)", items: [
      { tr: "House Wine", en: "House Wine", p: 340, dtr: "Beyaz · Roze · Kırmızı", den: "White · Rosé · Red" },
      { tr: "Angora", en: "Angora", p: 520, dtr: "Türkiye · Beyaz · Kırmızı", den: "Türkiye · White · Red" },
      { tr: "Lal", en: "Lal", p: 520, dtr: "Türkiye · Canlı, ferah roze", den: "Türkiye · Vivid, fresh rosé" },
      { tr: "Prosecco Frizzante", en: "Prosecco Frizzante", p: 590,
        dtr: "La Tordera · İtalya · Hafif köpüklü, taze",
        den: "La Tordera · Italy · Light sparkling, fresh" }
    ]},

    { id: "kopuklu-sarap", tr: "Köpüklü Şarap", en: "Sparkling Wine", items: [
      { tr: "Alne Prosecco", en: "Alne Prosecco", p: 3750,
        dtr: "İtalya · Hafif gövdeli, dengeli",
        den: "Italy · Light-bodied, balanced" }
    ]},

    { id: "beyaz-sarap", tr: "Beyaz Şaraplar", en: "White Wines", items: [
      { tr: "Angora", en: "Angora", p: 1650,
        dtr: "Türkiye · Taze, dengeli, kolay içimli",
        den: "Türkiye · Fresh, balanced, easy-drinking" },
      { tr: "Çankaya", en: "Çankaya", p: 1750,
        dtr: "Türkiye · Taze, aromatik, hafif meyvemsi",
        den: "Türkiye · Fresh, aromatic, lightly fruity" },
      { tr: "Ancyra Sauvignon Blanc", en: "Ancyra Sauvignon Blanc", p: 1800,
        dtr: "Türkiye · Canlı asidite, narenciye aromaları",
        den: "Türkiye · Lively acidity, citrus notes" },
      { tr: "Sartori Pinot Grigio", en: "Sartori Pinot Grigio", p: 2350,
        dtr: "İtalya · Hafif, ferahlatıcı, zarif",
        den: "Italy · Light, refreshing, elegant" },
      { tr: "Montes Alpha Chardonnay", en: "Montes Alpha Chardonnay", p: 3450,
        dtr: "Şili · Zengin aromalı, dengeli, uzun bitiş",
        den: "Chile · Rich aroma, balanced, long finish" }
    ]},

    { id: "roze-sarap", tr: "Roze Şaraplar", en: "Rosé Wines", items: [
      { tr: "Lal", en: "Lal", p: 1750, dtr: "Türkiye · Taze, canlı", den: "Türkiye · Fresh, vibrant" },
      { tr: "Sartori Pinot Grigio Blush", en: "Sartori Pinot Grigio Blush", p: 2350,
        dtr: "İtalya · Hafif, zarif, çiçeksi aromalar",
        den: "Italy · Delicate, floral, refined" }
    ]},

    { id: "kirmizi-sarap", tr: "Kırmızı Şaraplar", en: "Red Wines", items: [
      { tr: "Angora", en: "Angora", p: 1650,
        dtr: "Türkiye · Hafif gövdeli, günlük içim için ideal",
        den: "Türkiye · Light-bodied, easy drinking" },
      { tr: "Yakut", en: "Yakut", p: 1750,
        dtr: "Türkiye · Pürüzsüz, dengeli · Türk üzümünün zarif yorumu",
        den: "Türkiye · Smooth, balanced · Elegant Turkish red" },
      { tr: "La Folie Merlot", en: "La Folie Merlot", p: 2250,
        dtr: "İtalya · Yumuşak, meyvemsi, kadifemsi doku",
        den: "Italy · Soft, fruity, velvety texture" },
      { tr: "Montes Cabernet Sauvignon", en: "Montes Cabernet Sauvignon", p: 2950,
        dtr: "Şili · Dolgun, karakterli, uzun bitiş",
        den: "Chile · Full-bodied, distinctive, long finish" },
      { tr: "Le Terre Chianti", en: "Le Terre Chianti", p: 2950,
        dtr: "İtalya · Dengeli, akıcı · Klasik İtalyan kırmızısı",
        den: "Italy · Balanced, smooth · Classic Italian red" },
      { tr: "Selection Öküzgözü & Boğazkere", en: "Selection Öküzgözü & Boğazkere", p: 3400,
        dtr: "Türkiye · Dolgun, yapılı · Seçkin Türk kırmızısı",
        den: "Türkiye · Full-bodied, structured · Fine Turkish red" },
      { tr: "Montes Alpha Syrah", en: "Montes Alpha Syrah", p: 3450,
        dtr: "Şili · Yoğun, baharatlı, dolgun gövdeli",
        den: "Chile · Intense, spiced, full-bodied" }
    ]},

    { id: "raki", tr: "Rakı", en: "Rakı",
      note_en: "Türkiye's traditional anise-flavoured spirit, served with chilled water and ice.", items: [
      { tr: "Yeni Rakı Yeni Seri", en: "Yeni Rakı Yeni Seri", sizes: [["4 cl", 280], ["8 cl", 520]], tag_tr: "Kadeh", tag_en: "By the Glass", dtr: "Klasik ve dengeli içim.", den: "Classic and well-balanced." },
      { tr: "Beylerbeyi Mavi", en: "Beylerbeyi Mavi", sizes: [["4 cl", 300], ["8 cl", 560]], tag_tr: "Kadeh", tag_en: "By the Glass", dtr: "Yumuşak ve aromatik içim.", den: "Smooth and aromatic." },
      { tr: "Yeni Rakı Yeni Seri", en: "Yeni Rakı Yeni Seri", sizes: [["20 cl", 1400], ["35 cl", 1950], ["50 cl", 2650], ["70 cl", 3200]], tag_tr: "Klasik Seçki", tag_en: "Classic Selection", dtr: "", den: "" },
      { tr: "Beylerbeyi Mavi", en: "Beylerbeyi Mavi", sizes: [["20 cl", 1500], ["35 cl", 2250], ["50 cl", 2900], ["70 cl", 3500]], tag_tr: "Klasik Seçki", tag_en: "Classic Selection", dtr: "", den: "" },
      { tr: "Efe Gold", en: "Efe Gold", sizes: [["20 cl", 1650], ["35 cl", 2400], ["50 cl", 3150], ["70 cl", 3750]], tag_tr: "Altın Seçki", tag_en: "Gold Selection",
        dtr: "Dengeli aroma ve karakterli içim.",
        den: "Balanced and more complex profile." },
      { tr: "Tekirdağ Rakısı Altın Seri", en: "Tekirdağ Rakısı Altın Seri", sizes: [["20 cl", 1650], ["35 cl", 2400], ["50 cl", 3150], ["70 cl", 3750]], tag_tr: "Altın Seçki", tag_en: "Gold Selection",
        dtr: "Dengeli aroma ve karakterli içim.",
        den: "Balanced and more complex profile." },
      { tr: "Beylerbeyi Göbek", en: "Beylerbeyi Göbek", sizes: [["20 cl", 1850], ["35 cl", 2900], ["50 cl", 3700], ["70 cl", 4400]], tag_tr: "Premium Seçki", tag_en: "Premium Selection",
        dtr: "Yoğun aromalı, uzun içimli özel seri.",
        den: "Rich, full-bodied premium selection." },
      { tr: "Sarı Zeybek 3 Meşe", en: "Sarı Zeybek 3 Meşe", sizes: [["20 cl", 1950], ["35 cl", 3100], ["50 cl", 3900], ["70 cl", 4600]], tag_tr: "Premium Seçki", tag_en: "Premium Selection",
        dtr: "Yoğun aromalı, uzun içimli özel seri.",
        den: "Rich, full-bodied premium selection." }
    ]},

    { id: "import", tr: "Import İçkiler", en: "Spirits & Liqueurs", items: [
      { tr: "Gordon's London Dry", en: "Gordon's London Dry", sizes: [["4 cl", 260], ["8 cl", 480]], dtr: "Cin", den: "Gin" },
      { tr: "Hendrick's", en: "Hendrick's", sizes: [["4 cl", 380], ["8 cl", 700]], dtr: "Cin", den: "Gin" },
      { tr: "Smirnoff", en: "Smirnoff", sizes: [["4 cl", 260], ["8 cl", 480]], dtr: "Votka", den: "Vodka" },
      { tr: "Absolut Blue", en: "Absolut Blue", sizes: [["4 cl", 300], ["8 cl", 550]], dtr: "Votka", den: "Vodka" },
      { tr: "Jameson Irish", en: "Jameson Irish", sizes: [["4 cl", 340], ["8 cl", 620]], dtr: "Viski", den: "Whiskey" },
      { tr: "Jack Daniel's Old No.7", en: "Jack Daniel's Old No.7", sizes: [["4 cl", 340], ["8 cl", 620]], dtr: "Viski", den: "Whiskey" },
      { tr: "J.W. Black Label", en: "J.W. Black Label", sizes: [["4 cl", 360], ["8 cl", 660]], dtr: "Viski", den: "Whisky" },
      { tr: "Chivas Regal 12 Y.O.", en: "Chivas Regal 12 Y.O.", sizes: [["4 cl", 380], ["8 cl", 700]], dtr: "Viski", den: "Whisky" },
      { tr: "Glenfiddich 12 Y.O.", en: "Glenfiddich 12 Y.O.", sizes: [["4 cl", 440], ["8 cl", 800]], dtr: "Viski · Single Malt", den: "Whisky · Single Malt" },
      { tr: "Bacardi", en: "Bacardi", sizes: [["4 cl", 280], ["8 cl", 520]], dtr: "Rom", den: "Rum" },
      { tr: "Captain Morgan Gold", en: "Captain Morgan Gold", sizes: [["4 cl", 320], ["8 cl", 580]], dtr: "Rom", den: "Rum" },
      { tr: "Courvoisier VS", en: "Courvoisier VS", sizes: [["4 cl", 420]], dtr: "Konyak", den: "Cognac" },
      { tr: "Courvoisier VSOP", en: "Courvoisier VSOP", sizes: [["4 cl", 660]], dtr: "Konyak", den: "Cognac" },
      { tr: "Baileys", en: "Baileys", p: 300, dtr: "Likör", den: "Liqueur" },
      { tr: "Malibu", en: "Malibu", p: 280, dtr: "Likör", den: "Liqueur" },
      { tr: "Disaronno", en: "Disaronno", p: 320, dtr: "Likör", den: "Liqueur" },
      { tr: "Martini Bianco", en: "Martini Bianco", p: 280, dtr: "Vermut", den: "Vermouth" },
      { tr: "Martini Rosso", en: "Martini Rosso", p: 280, dtr: "Vermut", den: "Vermouth" }
    ]},

    { id: "soguk", tr: "Soğuk İçecekler", en: "Cold Beverages", items: [
      { tr: "Coca Cola | Coca Cola Zero | Fanta | Sprite", en: "Coca Cola | Coca Cola Zero | Fanta | Sprite", p: 160, dtr: "", den: "" },
      { tr: "Didim Gazozu", en: "Didim Gazozu", p: 150,
        dtr: "Frambuaz veya mandalina aromalı yerel üretim klasik gazoz.",
        den: "A classic sweet Turkish fizzy drink, made locally. Raspberry or mandarin." },
      { tr: "Fuse Tea", en: "Fuse Tea", p: 180, dtr: "Limon, Şeftali", den: "Lemon, Peach" },
      { tr: "Cappy", en: "Cappy", p: 180,
        dtr: "Vişne, Portakal, Ananas, Şeftali, Elma, Karışık",
        den: "Sour Cherry, Orange, Pineapple, Peach, Apple, Mixed" },
      { tr: "Schweppes", en: "Schweppes", p: 220,
        dtr: "Tonik, Bitter Lemon, Mandalina",
        den: "Tonic Water, Bitter Lemon, Mandarin" },
      { tr: "Taze Portakal Suyu", en: "Fresh Orange Juice", p: 240, dtr: "", den: "" },
      { tr: "Churchill", en: "Churchill", p: 160,
        dtr: "Soda, taze limon suyu ve tuz.",
        den: "Soda with fresh lemon juice and a pinch of salt." },
      { tr: "Ayran", en: "Ayran", p: 90,
        dtr: "Tuzlu, soğuk yoğurt içeceği.",
        den: "Chilled, lightly salted yogurt drink." },
      { tr: "Şalgam", en: "Şalgam", p: 180,
        dtr: "Acılı veya acısız.",
        den: "Fermented black carrot drink. Spicy or mild." },
      { tr: "Red Bull (250 ml)", en: "Red Bull (250 ml)", p: 250, dtr: "", den: "" },
      { tr: "Su (750 ml)", en: "Still Water (750 ml)", p: 120, dtr: "Cam şişe.", den: "Glass bottle." },
      { tr: "Su (330 ml)", en: "Still Water (330 ml)", p: 60, dtr: "Cam şişe.", den: "Glass bottle." },
      { tr: "Damla Minera (330 ml)", en: "Mineral Water (330 ml)", p: 90, dtr: "", den: "" },
      { tr: "San Pellegrino (750 ml)", en: "San Pellegrino (750 ml)", p: 290, dtr: "Doğal maden suyu.", den: "Sparkling natural mineral water." }
    ]},

    { id: "sicak", tr: "Sıcak İçecekler", en: "Hot Beverages",
      note_tr: "Tüm kahvelere şurup ilavesi +₺40",
      note_en: "Add syrup to any coffee +₺40", items: [
      { tr: "Çay", en: "Turkish Tea", p: 50, dtr: "", den: "" },
      { tr: "Türk Kahvesi", en: "Turkish Coffee", p: 150, dtr: "", den: "" },
      { tr: "Espresso", en: "Espresso", p: 140, dtr: "", den: "" },
      { tr: "Americano", en: "Americano", p: 160, dtr: "", den: "" },
      { tr: "Latte", en: "Latte", p: 210, dtr: "", den: "" },
      { tr: "Cappuccino", en: "Cappuccino", p: 210, dtr: "", den: "" },
      { tr: "Irish Coffee", en: "Irish Coffee", p: 460,
        dtr: "Viski, kahve ve krema ile hazırlanan klasik sıcak kokteyl.",
        den: "Classic hot coffee cocktail with whiskey and cream." },
      { tr: "Baileys Coffee", en: "Baileys Coffee", p: 440,
        dtr: "Kahve ve Baileys ile hazırlanan kremamsı sıcak kahve.",
        den: "Hot coffee with creamy Baileys." }
    ]}

  ]
};
