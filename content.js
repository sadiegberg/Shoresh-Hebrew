// Content for the Learn, Journal and Crossword tabs. Plain data, safe to edit.
// Sentences: {man's form|woman's form}, for the person speaking.
const SETS=[
{en:'Meeting people',he:'היכרות',s:[
['שָׁלוֹם, מָה שְׁלוֹמְךָ?','shalom, ma shlomcha?','Hello, how are you? (to a man)'],
['שָׁלוֹם, מָה שְׁלוֹמֵךְ?','shalom, ma shlomech?','Hello, how are you? (to a woman)'],
['נָעִים מְאוֹד לְהַכִּיר','na\'im me\'od lehakir','Very nice to meet you'],
['אֲנִי {לוֹמֵד|לוֹמֶדֶת} עִבְרִית','ani {lomed|lomedet} ivrit','I am learning Hebrew'],
['אֲנִי {גָּר|גָּרָה} בָּעִיר','ani {gar|gara} ba\'ir','I live in the city'],
['מֵאֵיפֹה אַתֶּם?','me\'eifo atem?','Where are you all from?']]},
{en:'When you get stuck',he:'כשנתקעים',s:[
['אֲנִי לֹא {מֵבִין|מְבִינָה}','ani lo {mevin|mevina}','I don\'t understand'],
['אֶפְשָׁר לְדַבֵּר לְאַט?','efshar ledaber le\'at?','Is it possible to speak slowly?'],
['עוֹד פַּעַם, בְּבַקָּשָׁה','od pa\'am, bevakasha','One more time, please'],
['אֵיךְ אוֹמְרִים אֶת זֶה בְּעִבְרִית?','eich omrim et ze be\'ivrit?','How do you say this in Hebrew?'],
['מָה זֶה אוֹמֵר?','ma ze omer?','What does that mean?'],
['אֲנִי {מְדַבֵּר|מְדַבֶּרֶת} קְצָת עִבְרִית','ani {medaber|medaberet} ktzat ivrit','I speak a little Hebrew']]},
{en:'Food and cafés',he:'אוכל ובתי קפה',s:[
['אֲנִי {רוֹצֶה|רוֹצָה} קָפֶה, בְּבַקָּשָׁה','ani {rotze|rotza} kafe, bevakasha','I want a coffee, please'],
['אֶפְשָׁר לְקַבֵּל אֶת הַחֶשְׁבּוֹן?','efshar lekabel et hacheshbon?','Can I get the bill?'],
['כַּמָּה זֶה עוֹלֶה?','kama ze ole?','How much does it cost?'],
['הָאוֹכֶל טָעִים מְאוֹד','ha\'ochel ta\'im me\'od','The food is very tasty'],
['אֲנִי לֹא {אוֹכֵל|אוֹכֶלֶת} בָּשָׂר','ani lo {ochel|ochelet} basar','I don\'t eat meat'],
['יֵשׁ לָכֶם מַיִם קָרִים?','yesh lachem mayim karim?','Do you have cold water?']]},
{en:'Getting around',he:'בדרך',s:[
['אֵיפֹה הַתַּחֲנָה?','eifo hatachana?','Where is the station?'],
['אֲנִי {צָרִיךְ|צְרִיכָה} מוֹנִית','ani {tzarich|tzricha} monit','I need a taxi'],
['הָאוֹטוֹבּוּס מַגִּיעַ בְּשֵׁשׁ','ha\'otobus magia beshesh','The bus arrives at six'],
['זֶה רָחוֹק מִכָּאן?','ze rachok mikan?','Is it far from here?'],
['אֲנִי {נוֹסֵעַ|נוֹסַעַת} לִירוּשָׁלַיִם','ani {nosea|nosa\'at} lirushalayim','I am traveling to Jerusalem'],
['יָשָׁר וְאָז יָמִינָה','yashar ve\'az yamina','Straight and then right']]},
{en:'Daily life',he:'חיי היומיום',s:[
['קַמְתִּי מוּקְדָּם הַבּוֹקֶר','kamti mukdam haboker','I got up early this morning'],
['אֲנִי {הוֹלֵךְ|הוֹלֶכֶת} לַעֲבוֹדָה','ani {holech|holechet} la\'avoda','I am going to work'],
['אֵין לִי זְמַן עַכְשָׁיו','ein li zman achshav','I don\'t have time now'],
['אֶתְמוֹל יָשַׁנְתִּי טוֹב','etmol yashanti tov','Yesterday I slept well'],
['מָחָר אֲנִי אֶהְיֶה בַּבַּיִת','machar ani ehye babayit','Tomorrow I will be at home'],
['מָה הַשָּׁעָה?','ma hasha\'a?','What time is it?'],
['לָקַחְתִּי אֶת הַכֶּלֶב שֶׁלִּי לַפָּארְק','lakachti et hakelev sheli lapark','I took my dog to the park']]},
{en:'Feelings and opinions',he:'רגשות ודעות',s:[
['אֲנִי {עָיֵף|עֲיֵפָה} הַיּוֹם','ani {ayef|ayefa} hayom','I am tired today'],
['אֲנִי {חוֹשֵׁב|חוֹשֶׁבֶת} שֶׁזֶּה נָכוֹן','ani {choshev|choshevet} sheze nachon','I think that this is right'],
['אֲנִי {אוֹהֵב|אוֹהֶבֶת} אֶת הַשִּׁיר הַזֶּה','ani {ohev|ohevet} et hashir haze','I love this song'],
['אֲנִי {שָׂמֵחַ|שְׂמֵחָה} שֶׁבָּאתֶם','ani {sameach|smecha} shebatem','I am happy that you all came'],
['לֹא אִכְפַּת לִי','lo ichpat li','I don\'t care, I don\'t mind'],
['זֶה מְעַנְיֵין מְאוֹד','ze me\'anyen me\'od','This is very interesting']]},
{en:'Family and friends',he:'משפחה וחברים',s:[
['יֵשׁ לִי שְׁנֵי אַחִים','yesh li shnei achim','I have two brothers'],
['אִמָּא שֶׁלִּי מְבַשֶּׁלֶת','ima sheli mevashelet','My mother is cooking'],
['הֶחָבֵר שֶׁלִּי גָּר קָרוֹב','hechaver sheli gar karov','My friend lives nearby'],
['הַמִּשְׁפָּחָה שֶׁלִּי גְּדוֹלָה','hamishpacha sheli gdola','My family is big'],
['הֵם יָבוֹאוּ בְּשַׁבָּת','hem yavo\'u beshabat','They will come on Saturday'],
['נִפְגַּשְׁנוּ לִפְנֵי שָׁנָה','nifgashnu lifnei shana','We met a year ago']]},
{en:'Making plans',he:'תוכניות',s:[
['רוֹצִים לָלֶכֶת לַיָּם?','rotzim lalechet layam?','Do you all want to go to the sea?'],
['בּוֹאוּ נִיפָּגֵשׁ בָּעֶרֶב','bo\'u nipagesh ba\'erev','Let\'s meet in the evening'],
['אֲנִי לֹא {יָכוֹל|יְכוֹלָה} מָחָר','ani lo {yachol|yechola} machar','I can\'t tomorrow'],
['אֲנִי אֶתְקַשֵּׁר אַחַר כָּךְ','ani etkasher achar kach','I will call later'],
['נִתְרָאֶה בְּיוֹם שִׁישִׁי','nitra\'e beyom shishi','See you on Friday'],
['אִם יִהְיֶה חַם, נֵלֵךְ לַבְּרֵיכָה','im yihye cham, nelech labrecha','If it is hot, we will go to the pool']]},
{en:'Places in town',he:'מקומות בעיר',s:[
['אֲנִי {הוֹלֵךְ|הוֹלֶכֶת} לַמּוּזֵיאוֹן','ani {holech|holechet} lamuze\'on','I am going to the museum'],
['הַבְּרֵיכָה פְּתוּחָה הַיּוֹם','habrecha ptucha hayom','The pool is open today'],
['אֲנַחְנוּ בִּשְׂדֵה הַתְּעוּפָה','anachnu bisde hate\'ufa','We are at the airport'],
['הַתַּלְמִידִים בַּכִּיתָּה','hatalmidim bakita','The students are in the classroom'],
['אֵיפֹה תַּחֲנַת הָאוֹטוֹבּוּס?','eifo tachanat ha\'otobus?','Where is the bus stop?'],
['יֵשׁ בֵּית מִרְקַחַת קָרוֹב?','yesh beit mirkachat karov?','Is there a pharmacy nearby?'],
['בּוֹאוּ נִיפָּגֵשׁ בַּמִּסְעָדָה','bo\'u nipagesh bamis\'ada','Let\'s meet at the restaurant'],
['הַסִּפְרִיָּיה סְגוּרָה בְּשַׁבָּת','hasifriya sgura beshabat','The library is closed on Saturday'],
['הָיִיתִי אֶתְמוֹל בַּקּוֹלְנוֹעַ','hayiti etmol bakolno\'a','I was at the movies yesterday'],
['אֲנִי {צָרִיךְ|צְרִיכָה} לָלֶכֶת לַבַּנְק','ani {tzarich|tzricha} lalechet labank','I need to go to the bank']]},
{en:'My phrases',he:'הביטויים שלי',s:[
['הַיּוֹם לָקַחְתִּי אֶת הַכֶּלֶב שֶׁלִּי לַפָּארְק','hayom lakachti et hakelev sheli lapark','Today I took my dog to the park'],
['שֵׁם הַמּוּזֵיאוֹן הוּא מוּזֵיאוֹן יִשְׂרָאֵל','shem hamuze\'on hu muze\'on yisra\'el','The name of the museum is the Israel Museum'],
['הַשֵּׁם שֶׁלּוֹ הוּא מוּזֵיאוֹן יִשְׂרָאֵל','hashem shelo hu muze\'on yisra\'el','The name of it is the Israel Museum'],
['הַמְּעִיל שֶׁלִּי חוּם וְאָרוֹךְ','hame\'il sheli chum ve\'aroch','My coat is brown and long'],
['מָחָר אֲנִי {הוֹלֵךְ|הוֹלֶכֶת} לַאֲרוּחַת צָהֳרַיִים','machar ani {holech|holechet} la\'aruchat tzohorayim','Tomorrow I am going to lunch'],
['קוֹרְאִים לוֹ רָאלְף','kor\'im lo Ralf','His name is Ralph'],
['הוּא אָמַר לִי שֶׁהוּא עָיֵף','hu amar li shehu ayef','He said to me that he is tired'],
['יֵשׁ לוֹ מִסְעָדָה בָּרֹאשׁ','yesh lo mis\'ada barosh','He has a restaurant in mind'],
['הוּא אָמַר לִי שֶׁיֵּשׁ לוֹ מִסְעָדָה בָּרֹאשׁ','hu amar li sheyesh lo mis\'ada barosh','He said to me that he has a restaurant in mind'],
['הוּא מִשְׁתַּמֵּשׁ בַּכֶּסֶף שֶׁלּוֹ','hu mishtamesh bakesef shelo','He uses his money'],
['אֲנִי מַמָּשׁ {גָּרוּעַ|גְּרוּעָה} בְּהוֹדָעוֹת','ani mamash {garu\'a|gru\'a} behoda\'ot','I am very bad at texting']]},
{en:'Clothes',he:'בגדים',s:[
['אֲנִי {לוֹבֵשׁ|לוֹבֶשֶׁת} מְעִיל כִּי קַר','ani {lovesh|loveshet} me\'il ki kar','I am wearing a coat because it is cold'],
['אֵיפֹה הַגַּרְבַּיִים שֶׁלִּי?','eifo hagarbayim sheli?','Where are my socks?'],
['הַמִּכְנָסַיִים הָאֵלֶּה קְצָרִים מִדַּי','hamichnasayim ha\'ele ktzarim midai','These pants are too short'],
['הַנַּעֲלַיִים הָאֵלֶּה נוֹחוֹת','hana\'alayim ha\'ele nochot','These shoes are comfortable'],
['אֶפְשָׁר לִמְדּוֹד אֶת הַחוּלְצָה?','efshar limdod et hachultza?','Can I try on the shirt?'],
['אֲנִי {אוֹהֵב|אוֹהֶבֶת} אֶת הַכּוֹבַע הַזֶּה','ani {ohev|ohevet} et hakova haze','I love this hat'],
['הִיא לוֹבֶשֶׁת טַיְיץ לַחֲדַר הַכּוֹשֶׁר','hi loveshet taitz lachadar hakosher','She wears leggings to the gym'],
['יֵשׁ לָכֶם מִידָּה גְּדוֹלָה יוֹתֵר?','yesh lachem mida gdola yoter?','Do you have a bigger size?']]},
{en:'On the move',he:'בתנועה',s:[
['אֲנִי {הוֹלֵךְ|הוֹלֶכֶת} בָּרֶגֶל לָעֲבוֹדָה','ani {holech|holechet} baregel la\'avoda','I walk to work'],
['אֲנַחְנוּ מְטַיְּילִים בֶּהָרִים','anachnu metayelim beharim','We are hiking in the mountains'],
['הוּא רָץ כׇּל בּוֹקֶר','hu ratz kol boker','He runs every morning'],
['אֲנִי {נוֹהֵג|נוֹהֶגֶת} לְאַט','ani {noheg|noheget} le\'at','I drive slowly'],
['הָאוֹטוֹבּוּס יוֹצֵא בְּשֶׁבַע','ha\'otobus yotze besheva','The bus leaves at seven'],
['מָתַי אַתֶּם בָּאִים?','matai atem ba\'im?','When are you all coming?'],
['הֵם מִתְחָרִים בְּאוֹפַנַּיִים','hem mitcharim be\'ofanayim','They are racing on bicycles'],
['הִיא גּוֹלֶשֶׁת עִם הַגַּלְשָׁן הֶחָדָשׁ','hi goleshet im hagalshan hechadash','She surfs with the new surfboard'],
['יֵשׁ לוֹ קַטְנוֹעַ אָדוֹם','yesh lo katno\'a adom','He has a red scooter']]}
];
const PROMPTS=[
['What did you do today?','מה עשית היום?','היום אני '],['What did you eat today?','מה אכלת היום?','היום אכלתי '],['What will you do tomorrow?','מה תעשו מחר?','מחר אני '],
['Describe your home','איך נראה הבית?','בבית שלי יש '],['Write about someone you love','על מישהו אהוב','אני רוצה לכתוב על '],['What makes you happy?','מה משמח אותך?','אני אוהב/ת '],
['Where do you want to travel?','לאן בא לך לנסוע?','אני רוצה לנסוע ל'],['What did you learn this week?','מה למדת השבוע?','השבוע למדתי '],['How is the weather?','איך מזג האוויר?','היום מזג האוויר '],
['Describe a good memory','זיכרון טוב','אני זוכר/ת ש'],['What is hard about Hebrew?','מה קשה בעברית?','בעברית קשה לי '],['What are you thankful for?','על מה תודה?','תודה על ']];
// Crossword words: Hebrew (standard spelling) = English clue
const NOUNS=`בגדים=clothes;בגד ים=swimsuit;סנדלים=sandals;מגפיים=boots;חולצת טריקו=T-shirt;מכנסיים קצרים=shorts;ג'ינס=jeans;אופנוע=motorcycle;משאית=truck;מונית=taxi;סירה=boat;מוזיאון=museum;בריכה=pool;תחנת אוטובוס=bus stop;בית קפה=café;סופרמרקט=supermarket;קניון=shopping mall;קולנוע=movie theater;גן חיות=zoo;חווה=farm;בית=house;פארק=park;לקחתי=I took;דלת=door;חלון=window;שולחן=table;כיסא=chair;מיטה=bed;מטבח=kitchen;חדר=room;מקלחת=a shower;מפתח=key;מנורה=lamp;ספר=book;עיתון=newspaper;עט=pen;עיפרון=pencil;מחברת=notebook;מכתב=letter (mail);מילה=word;משפט=sentence;שפה=language;שאלה=question;תשובה=answer;שיעור=lesson;מורה=teacher;תלמיד=pupil;כיתה=classroom;מחשב=computer;טלפון=telephone;תמונה=picture;שעון=clock, watch;זמן=time;יום=day;לילה=night;בוקר=morning;ערב=evening;צהריים=noon;שבוע=week;חודש=month;שנה=year;היום=today;מחר=tomorrow;אתמול=yesterday;עכשיו=now;תמיד=always;לפעמים=sometimes;אבא=dad;אימא=mom;אח=brother;אחות=sister, nurse;ילד=boy, child;ילדה=girl;תינוק=baby;משפחה=family;חבר=friend, boyfriend;חברה=friend, girlfriend;איש=man, person;אישה=woman;אנשים=people;שכן=neighbor;רופא=doctor;מים=water;חלב=milk;קפה=coffee;תה=tea;יין=wine;לחם=bread;גבינה=cheese;חמאה=butter;ביצה=egg;בשר=meat;דג=fish;עוף=chicken;אורז=rice;מרק=soup;סלט=salad;מלח=salt;סוכר=sugar;שמן=oil;דבש=honey;עוגה=cake;גלידה=ice cream;שוקולד=chocolate;תפוח=apple;תפוז=orange (fruit);בננה=banana;ענבים=grapes;אבטיח=watermelon;לימון=lemon;תות=strawberry;זית=olive;עגבנייה=tomato;מלפפון=cucumber;גזר=carrot;בצל=onion;שום=garlic;פלפל=pepper;כוס=drinking glass;צלחת=plate;כף=spoon;מזלג=fork;סכין=knife;כלב=dog;חתול=cat;סוס=horse;פרה=cow;ציפור=bird;אריה=lion;פיל=elephant;קוף=monkey;דוב=bear;ארנב=rabbit;נחש=snake;פרפר=butterfly;דבורה=bee;עכבר=mouse;גמל=camel;ראש=head;עין=eye;אוזן=ear;אף=nose;פה=mouth;שן=tooth;לשון=tongue;יד=hand;רגל=leg, foot;אצבע=finger;לב=heart;בטן=belly;שיער=hair;פנים=face;גב=back (body);שמש=sun;ירח=moon;כוכב=star;שמיים=sky;ענן=cloud;גשם=rain;שלג=snow;רוח=wind;ים=sea;נהר=river;הר=mountain;חוף=beach;מדבר=desert;יער=forest;עץ=tree;פרח=flower;דשא=grass;אבן=stone;אש=fire;אדמה=earth, soil;עולם=world;עיר=city;כפר=village;רחוב=street;דרך=way, road;גשר=bridge;חנות=store;שוק=market;בנק=bank;מסעדה=restaurant;מלון=hotel;משרד=office;תחנה=station;רכבת=train;אוטובוס=bus;מכונית=car;מטוס=airplane;אופניים=bicycle;אונייה=ship;מפה=map;כרטיס=ticket, card;דרכון=passport;מזוודה=suitcase;כסף=money;חולצה=shirt;מכנסיים=pants;שמלה=dress;חצאית=skirt;נעליים=shoes;גרביים=socks;כובע=hat;מעיל=coat;משקפיים=glasses;טבעת=ring;אדום=red;כחול=blue;ירוק=green;צהוב=yellow;לבן=white;שחור=black;ורוד=pink;חום=brown;סגול=purple;גדול=big;קטן=small;חדש=new;ישן=old (thing);טוב=good;רע=bad;יפה=beautiful;חם=hot;קר=cold;מהיר=fast;איטי=slow;קל=easy, light;קשה=hard, difficult;ארוך=long;קצר=short;חזק=strong;חלש=weak;עצוב=sad;שמח=happy;עייף=tired;רעב=hungry;צמא=thirsty;חולה=sick;בריא=healthy;עשיר=rich;חכם=smart;מצחיק=funny;מעניין=interesting;טעים=tasty;מתוק=sweet;חריף=spicy;נקי=clean;מלוכלך=dirty;פתוח=open;סגור=closed;קרוב=near;רחוק=far;אחד=one (masculine);שתיים=two (feminine);שלוש=three (feminine);ארבע=four (feminine);חמש=five (feminine);שבע=seven (feminine);שמונה=eight (feminine);תשע=nine (feminine);עשר=ten (feminine);מאה=hundred;אלף=thousand;שלום=hello, peace;תודה=thank you;בבקשה=please;סליחה=sorry, excuse me;אהבה=love;חיים=life;חלום=dream;שיר=song, poem;מוזיקה=music;סרט=movie;משחק=game;כדור=ball;מתנה=gift;מסיבה=party;חתונה=wedding;חג=holiday;נר=candle;עבודה=work, job;בעיה=problem;רעיון=idea;אמת=truth;שקר=a lie;סיפור=story;שם=name;מספר=number;צבע=color;קול=voice;אור=light;חושך=darkness;קיץ=summer;חורף=winter;אביב=spring;סתיו=autumn;ימין=right (side);שמאל=left (side);צפון=north;דרום=south;מזרח=east;מערב=west;רצפה=floor;קיר=wall;גג=roof;מדרגות=stairs;גינה=garden;מגבת=towel;סבון=soap;מראה=mirror;שמיכה=blanket;כרית=pillow;תיק=bag;קופסה=box;מטרייה=umbrella`.split(';').map(x=>x.split('='));
// Crossword levels. NOUNS above are beginner words, except those listed in MOVE_UP.
const MOVE_UP='מזלג,מגבת,סבון,שמיכה,כרית,מטרייה,מזוודה,דרכון,חצאית,גרביים,טבעת,עגבנייה,מלפפון,אבטיח,ענבים,תות,זית,שום,דבורה,פרפר,ארנב,נחש,עכבר,גמל,אונייה,מפה,אדמה,ענן,יער,מדבר,מדרגות,תיק,קופסה,חושך,אמת,רעיון,מנורה,מחברת,משפט,צפון,דרום,מזרח,מערב,חריף,מלוכלך,מצחיק,מהיר,איטי,חלש,עשיר,בטן,לשון,אצבע,שמן,דבש,חמאה,שכן,רצפה,גג,מראה,גינה,סתיו,אביב,חתונה,אבן,סגול,ורוד,נר,דשא,מקלחת,משרד,אלף,שקר'.split(',');
const WORDS2=`טייץ=leggings;ז'קט=jacket;פיג'מה=pajamas;קפוצ'ון=hoodie;חליפה=suit;עניבה=tie, necktie;תחתונים=underwear;חזייה=bra;משקפי שמש=sunglasses;נעלי ספורט=sneakers;כפכפים=flip-flops;גופייה=tank top;עגילים=earrings;שרשרת=necklace;צמיד=bracelet;כפתור=button;רוכסן=zipper;קטנוע=scooter (motor);קורקינט=scooter (kick);גלשן=surfboard;סקייטבורד=skateboard;מסוק=helicopter;טרקטור=tractor;אמבולנס=ambulance;כבאית=fire truck;טנדר=pickup truck;רכבת קלה=light rail;רכב=vehicle;גלגל=wheel;קסדה=helmet;דלק=fuel, gas;קיאק=kayak;מירוץ=race;טיול=trip, hike;רישיון נהיגה=driver's license;ארוחת צהריים=lunch;מאפייה=bakery;דואר=post office, mail;תיאטרון=theater;גן ילדים=kindergarten;גן שעשועים=playground;מרפאה=clinic;בית כנסת=synagogue;כנסייה=church;מסגד=mosque;חדר כושר=gym;אצטדיון=stadium;תחנת רכבת=train station;תחנת דלק=gas station;תחנת משטרה=police station;חניון=parking lot;מספרה=hair salon;חמאת בוטנים=peanut butter;מכולת=grocery store;כפית=teaspoon;סיר=pot;מחבת=frying pan;תנור=oven;מקרר=refrigerator;כיור=sink;ארון=closet, cupboard;מגירה=drawer;וילון=curtain;שטיח=carpet;מסדרון=hallway;מרפסת=balcony;מעלית=elevator;שכונה=neighborhood;כיכר=town square;רמזור=traffic light;מדרכה=sidewalk;צומת=intersection;בית חולים=hospital;בית מרקחת=pharmacy;בית ספר=school;תרופה=medicine;כאב ראש=headache;שפעת=flu;רופא שיניים=dentist;כתף=shoulder;ברך=knee;מרפק=elbow;צוואר=neck;גרון=throat;חגורה=belt;כפפות=gloves;צעיף=scarf;סוודר=sweater;כיס=pocket;ארנק=wallet;קבלה=receipt;הנחה=discount;מחיר=price;עודף=change (money back);חשבון=bill, account;הזמנה=invitation, order;פגישה=meeting;ראיון=interview;משכורת=salary;מנהל=manager;עורך דין=lawyer;טבח=cook (a man);מלצר=waiter;נהג=driver;שוטר=police officer;שחקן=actor, player;סופר=writer;צלם=photographer;חופשה=vacation;טיסה=flight;שדה תעופה=airport;נוף=view, landscape;אי=island;נחל=stream;גבעה=hill;סערה=storm;ברק=lightning;ערפל=fog;לחות=humidity;מזג אוויר=weather;טמפרטורה=temperature;ירקות=vegetables;פירות=fruit (plural);תפוח אדמה=potato;חציל=eggplant;כרוב=cabbage;פטריות=mushrooms;תירס=corn;חסה=lettuce;אגוזים=nuts;אפרסק=peach;אגס=pear;דובדבן=cherry;אננס=pineapple;ריבה=jam;שמנת=cream;עוגייה=cookie;קמח=flour;חומוס=hummus;נקניק=sausage;ארוחת בוקר=breakfast;כבשה=sheep;עז=goat;תרנגולת=hen;ברווז=duck;צב=turtle;נמלה=ant;דולפין=dolphin;זאב=wolf;היסטוריה=history;מתמטיקה=math;מבחן=test, exam;ציון=grade, mark;אוניברסיטה=university;ספרייה=library;מילון=dictionary;טעות=mistake;ניסיון=experience, attempt;הצלחה=success;חדשות=news;תוכנית=plan, program;סיסמה=password;מסך=screen;מקלדת=keyboard;סוללה=battery;הודעה=message;אמיץ=brave;עצלן=lazy;חרוץ=hardworking;נחמד=nice;רציני=serious;עצבני=nervous, irritable;גאה=proud;סבלני=patient;כבד=heavy;עמוק=deep;רחב=wide;צר=narrow;ריק=empty;מלא=full;רטוב=wet;יבש=dry;שקט=quiet;רועש=noisy;חמוץ=sour;מלוח=salty;מר=bitter;פתאום=suddenly;אולי=maybe;בדרך כלל=usually;לפחות=at least;מספריים=scissors;מברשת שיניים=toothbrush;מסרק=comb;דוד=uncle;דודה=aunt;נכד=grandson;אחיין=nephew;זיכרון=memory`.split(';').map(x=>x.split('='));
const WORDS3=`הגה=steering wheel;מנוע=engine, motor;בלמים=brakes;צמיג=tire;מפרשית=sailboat;צוללת=submarine;חללית=spaceship;יאכטה=yacht;רכבל=cable car;נמל=port, harbor;מפעל=factory;עירייה=city hall;בית קברות=cemetery;מעבדה=laboratory;גלריה=gallery;שירה=poetry;מהנדס=engineer;בקתה=cottage;שימורים=canned food;אדריכל=architect;מדען=scientist;כלכלה=economy;ממשלה=government;חקלאות=agriculture;תעשייה=industry;תחבורה=transportation;תשתית=infrastructure;השקעה=investment;משכנתה=mortgage;ביטוח=insurance;ריבית=interest (on a loan);תקציב=budget;חוזה=contract;שגרירות=embassy;אזרחות=citizenship;בחירות=elections;חוקה=constitution;מדיניות=policy;משא ומתן=negotiation;בית משפט=court;שופט=judge;עדות=testimony;ראיה=evidence;חשד=suspicion;פשרה=compromise;סכסוך=conflict, dispute;אחריות=responsibility;עצמאות=independence;צדק=justice;שוויון=equality;חירות=liberty;כבוד=honor, respect;קנאה=jealousy;געגועים=longing;ייאוש=despair;תקווה=hope;חמלה=compassion;ענווה=humility;גאווה=pride;סקרנות=curiosity;אכזבה=disappointment;התלהבות=enthusiasm;חרדה=anxiety;נחישות=determination;השראה=inspiration;דמיון=imagination, similarity;תודעה=consciousness;מוסר=morality;פילוסופיה=philosophy;ספרות=literature;פסל=statue, sculptor;תערוכה=exhibition;מחזה=play (theater);עלילה=plot (of a story);משורר=poet;חריזה=rhyming;תרגום=translation;דקדוק=grammar;כתב יד=handwriting, manuscript;מחקר=research;ניסוי=experiment;תגלית=discovery;המצאה=invention;תופעה=phenomenon;תיאוריה=theory;השערה=hypothesis;תוצאה=result;סביבה=environment;אקלים=climate;זיהום=pollution;בצורת=drought;רעידת אדמה=earthquake;הר געש=volcano;מפל=waterfall;מערה=cave;עמק=valley;אופק=horizon;יבשת=continent;כוכב לכת=planet;חלל=outer space;לוויין=satellite;כוח משיכה=gravity;ארכאולוגיה=archaeology;מורשת=heritage;מסורת=tradition;מנהג=custom;דור=generation;מלכות=royalty, kingship;מצודה=fortress;מגדל=tower;טירה=castle;אסם=granary, barn;באר=water well;מחסן=storeroom, warehouse;מרתף=basement;נגר=carpenter;שרברב=plumber;חשמלאי=electrician;נפח=blacksmith;רוקח=pharmacist;מנתח=surgeon;אחיזה=grip;מחלה=illness;חיסון=vaccine;ניתוח=surgery, analysis;דלקת=inflammation;עמוד שדרה=spine;ריאות=lungs;כליה=kidney;כבד=liver;יתוש=mosquito;עטלף=bat (animal);קיפוד=hedgehog;ינשוף=owl;תנין=crocodile;נשר=vulture, eagle;חרק=insect;זחל=caterpillar;כינור=violin;חליל=flute;תזמורת=orchestra;מקהלה=choir;עקשן=stubborn;נדיב=generous;צנוע=modest;ערמומי=cunning;אדיש=indifferent;מסובך=complicated;יעיל=efficient;אמין=reliable;שברירי=fragile;נדיר=rare;זמני=temporary;נצחי=eternal;מופשט=abstract;מהותי=essential;לכאורה=seemingly;אף על פי כן=nevertheless;לעיתים רחוקות=rarely`.split(';').map(x=>x.split('='));
// Verbs by the ids in verbs.json. Everyday verbs not listed as easy are intermediate.
const EASY_VERBS=[4,13,15,19,21,31,35,48,93,112,130,131,140,172,180,196,201,210,215,217,225,228,264,270,271,276,281,282,283,284,287,293,298,299,305,317,330,331,332,342,344,346,351,352,376,380,385,408,415,438,489,507,517,572,622,624,638,653,695,703,709,721,722,743,745,747,748,766,768,797,819,825,844,845,846,856,891,892,893,894,956,961,975,992,999,1001,1003,1008,1014,1019,1020,1021,1022,1034,2000,2001,2005,2014,2031,2035].filter(i=>i!=140);
const HARD_VERBS=[67,72,74,75,76,77,98,100,102,132,156,162,177,182,183,184,195,204,222,226,230,248,250,267,268,274,285,286,288,291,306,313,316,321,322,324,326,327,333,337,345,356,360,361,363,370,371,372,373,377,383,399,404,406,410,423,425,429,431,456,457,460,461,471,472,480,481,488,495,496,504,518,520,521,522,529,540,546,551,553,554,560,574,575,582,585,589,590,592,594,599,607,610,611,612,613,614,616,627,628,630,631,640,644,647,649,665,678,686,689,690,691,698,704,717,727,728,742,746,750,752,771,773,778,780,793,813,865,867,871,872,873,874,875,877,878,879,882,883,887,888,890,897,907,908,916,917,919,920,921,929,931,933,936,948,952,955,958,967,969,970,971,986,987,989,990,994,1000,1006,1013,1016,1018,1023,1031,1033,1036,2022,2025,2026,2027];
