"use strict";

// كل فئة فيها 6 أسئلة: سؤالان بـ200 وسؤالان بـ400 وسؤالان بـ600.
// المستوى موجه لمتابعين حقيقيين لكرة القدم، على روح أسئلة «تحدي الثلاثين».
// أسئلة مقاطع الأهداف تحمل حقل video وهو معرّف مقطع يوتيوب يُعرض داخل اللعبة.

const CATEGORIES = [
  {
    "icon": "🔨",
    "id": "auction",
    "name": "مزاد",
    "questions": [
      {
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي لم تهبط أبدًا من الدوري الإنجليزي الممتاز منذ انطلاقه عام 1992؟",
        "answer": "أرسنال، تشيلسي، إيفرتون، ليفربول، مانشستر يونايتد، توتنهام هوتسبير. يقيّم الحكّام القائمة يدويًا.",
        "points": 200
      },
      {
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي وصلت إلى نهائي كأس العالم ولم تفز باللقب أبدًا؟",
        "answer": "هولندا، المجر، تشيكوسلوفاكيا، السويد، كرواتيا. يقيّم الحكّام القائمة يدويًا.",
        "points": 200
      },
      {
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي حققت الثلاثية (الدوري والكأس المحلية ودوري أبطال أوروبا) في موسم واحد؟",
        "answer": "أمثلة صحيحة: سيلتيك 1967، أياكس 1972، آيندهوفن 1988، مانشستر يونايتد 1999، برشلونة 2009 و2015، إنتر ميلان 2010، بايرن ميونخ 2013 و2020، مانشستر سيتي 2023، باريس سان جيرمان 2025. يقيّم الحكّام القائمة يدويًا.",
        "points": 400
      },
      {
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بجائزة الحذاء الذهبي لهداف كأس العالم في نسخة من النسخ؟",
        "answer": "أمثلة صحيحة: أوزيبيو 1966، غيرد مولر 1970، غجيغوش لاتو 1974، ماريو كيمبس 1978، باولو روسي 1982، غاري لينيكر 1986، سالفاتوري سكيلاتشي 1990، أوليغ سالينكو وهريستو ستويتشكوف 1994، دافور شوكر 1998، رونالدو نازاريو 2002، ميروسلاف كلوزه 2006، توماس مولر 2010، خاميس رودريغيز 2014، هاري كين 2018، كيليان مبابي 2022. يقيّم الحكّام القائمة يدويًا.",
        "points": 400
      },
      {
        "question": "مزاد: كم ناديًا إنجليزيًا تقدر تذكر من الأندية التي فازت ببطولة أوروبية كبرى (كأس أوروبا/دوري الأبطال، أو كأس الاتحاد الأوروبي/الدوري الأوروبي، أو كأس الكؤوس الأوروبية)؟",
        "answer": "أمثلة صحيحة: مانشستر يونايتد، ليفربول، نوتنغهام فورست، أستون فيلا، تشيلسي، مانشستر سيتي، توتنهام هوتسبير، إيبسويتش تاون، أرسنال، وست هام يونايتد، إيفرتون. يقيّم الحكّام القائمة يدويًا.",
        "points": 600
      },
      {
        "question": "مزاد: كم حارس مرمى تقدر تذكر من الحراس الذين فازوا بكأس العالم وهم الحراس الأساسيون لمنتخباتهم في النهائي؟",
        "answer": "أمثلة صحيحة: إنريكي باييستيروس، جيانبييرو كومبي، ألدو أوليفييري، توني توريك، جيلمار، غوردون بانكس، فيليكس، سيب ماير، أوبالدو فيلول، دينو زوف، نيري بومبيدو، بودو إيلغنر، كلاوديو تافاريل، فابيان بارتيز، ماركوس، جانلويجي بوفون، إيكر كاسياس، مانويل نوير، هوغو لوريس، إيميليانو مارتينيز. يقيّم الحكّام القائمة يدويًا.",
        "points": 600
      }
    ]
  },
  {
    "icon": "🔔",
    "id": "buzzer",
    "name": "جرس",
    "questions": [
      {
        "question": "جرس: من صنع هدف فينيسيوس جونيور في نهائي دوري أبطال أوروبا 2022 ضد ليفربول؟",
        "answer": "فيديريكو فالفيردي",
        "points": 200,
        "playerName": "فيديريكو فالفيردي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Federico_Valverde_2021_%28cropped%29.jpg/500px-Federico_Valverde_2021_%28cropped%29.jpg"
      },
      {
        "question": "جرس: من سجّل ركلة الترجيح الحاسمة للأرجنتين في نهائي كأس العالم 2022 ضد فرنسا؟",
        "answer": "غونزالو مونتيل",
        "points": 200,
        "playerName": "غونزالو مونتيل",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg/500px-Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg"
      },
      {
        "question": "جرس: أي منتخب أقصى البرازيل بركلات الترجيح في ربع نهائي كأس العالم 2022؟",
        "answer": "كرواتيا",
        "points": 400
      },
      {
        "question": "جرس: من سجّل هدف إيطاليا الوحيد في نهائي يورو 2020 ضد إنجلترا؟",
        "answer": "ليوناردو بونوتشي",
        "points": 400,
        "playerName": "ليوناردو بونوتشي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Leonardo_Bonucci_%28cropped_2%29.jpg"
      },
      {
        "question": "جرس: من أول لاعب سجّل هاتريك في تاريخ كأس العالم؟",
        "answer": "بيرت باتينود",
        "points": 600,
        "playerName": "بيرت باتينود",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Bert_Patenaude.jpg"
      },
      {
        "question": "جرس: أي نادٍ خسر ثلاث نهائيات لدوري أبطال أوروبا دون أن يفوز باللقب أبدًا؟",
        "answer": "أتلتيكو مدريد",
        "points": 600
      }
    ]
  },
  {
    "icon": "🇮🇹",
    "id": "italian-league",
    "name": "دوري إيطالي",
    "questions": [
      {
        "question": "من سجّل هدف تعادل نابولي ضد أودينيزي عام 2023 الذي حسم لقب الدوري الإيطالي رسميًا؟",
        "answer": "فيكتور أوسيمين",
        "points": 200,
        "playerName": "فيكتور أوسيمين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Victor-osimhen-nigeria-2024-3-4.jpg/500px-Victor-osimhen-nigeria-2024-3-4.jpg"
      },
      {
        "question": "من كان مدرب نابولي الفائز بلقب الدوري الإيطالي موسم 2022-2023؟",
        "answer": "لوتشيانو سباليتي",
        "points": 200,
        "playerName": "لوتشيانو سباليتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Norway_Italy_-_June_2025_A_44_%28Luciano_Spalletti%29.jpg/500px-Norway_Italy_-_June_2025_A_44_%28Luciano_Spalletti%29.jpg"
      },
      {
        "question": "أي نادٍ فاز بلقب الدوري الإيطالي موسم 2000-2001 بقيادة المدرب فابيو كابيلو؟",
        "answer": "روما",
        "points": 400
      },
      {
        "question": "لاعبان تقاسما الرقم القياسي لأكبر عدد من الأهداف في موسم واحد بالدوري الإيطالي (36 هدفًا): من هما؟",
        "answer": "غونزالو هيغواين (2015-2016) وتشيرو إيموبيلي (2019-2020)",
        "points": 400
      },
      {
        "question": "أي نادٍ فاز بلقب الدوري الإيطالي الوحيد في تاريخه موسم 1984-1985؟",
        "answer": "هيلاس فيرونا",
        "points": 600
      },
      {
        "question": "من أكثر لاعب مشاركة في مباريات الدوري الإيطالي عبر التاريخ؟",
        "answer": "جانلويجي بوفون",
        "points": 600,
        "playerName": "جانلويجي بوفون",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg/500px-Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg"
      }
    ]
  },
  {
    "icon": "🏆",
    "id": "world-cup",
    "name": "كأس العالم",
    "questions": [
      {
        "question": "من صنع هدف فوز ألمانيا على الأرجنتين في نهائي كأس العالم 2014؟",
        "answer": "أندريه شورله",
        "points": 200,
        "playerName": "أندريه شورله",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Sch%C3%BCrrle_2019.jpg/500px-Sch%C3%BCrrle_2019.jpg"
      },
      {
        "question": "من كان حارس مرمى منتخب كرواتيا في نهائي كأس العالم 2018 ضد فرنسا؟",
        "answer": "دانييل سوباشيتش",
        "points": 200,
        "playerName": "دانييل سوباشيتش",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/63/Danijel_Suba%C5%A1i%C4%87_2018_2.jpg"
      },
      {
        "question": "من سجّل أسرع هدف في تاريخ كأس العالم بعد 11 ثانية فقط، في مباراة تحديد المركز الثالث عام 2002؟",
        "answer": "هاكان شوكور",
        "points": 400,
        "playerName": "هاكان شوكور",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Hakan.jpg"
      },
      {
        "question": "أي منتخب فاز بكأس العالم 1954 في «معجزة برن» بعد قلب تأخره بهدفين أمام المجر؟",
        "answer": "ألمانيا الغربية",
        "points": 400
      },
      {
        "question": "من اللاعب الوحيد الذي سجّل أهدافًا في خمس نسخ مختلفة من كأس العالم؟",
        "answer": "كريستيانو رونالدو",
        "points": 600,
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "question": "من أول لاعب طُرد في مباراة نهائية لكأس العالم، وكان ذلك في نهائي 1990؟",
        "answer": "بيدرو مونزون",
        "points": 600
      }
    ]
  },
  {
    "icon": "🇪🇺",
    "id": "euros",
    "name": "اليورو",
    "questions": [
      {
        "question": "من كان حارس مرمى منتخب البرتغال الأساسي في نهائي يورو 2016 ضد فرنسا؟",
        "answer": "روي باتريسيو",
        "points": 200,
        "playerName": "روي باتريسيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Rui_Patr%C3%ADcio_2018.jpg/500px-Rui_Patr%C3%ADcio_2018.jpg"
      },
      {
        "question": "من فاز بجائزة أفضل لاعب في بطولة يورو 2020؟",
        "answer": "جيانلويجي دوناروما",
        "points": 200,
        "playerName": "جيانلويجي دوناروما",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg/500px-Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg"
      },
      {
        "question": "من سجّل «الهدف الذهبي» لفرنسا في نهائي يورو 2000 ضد إيطاليا؟",
        "answer": "دافيد تريزيغيه",
        "points": 400,
        "playerName": "دافيد تريزيغيه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg/500px-David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg"
      },
      {
        "question": "من المهاجم الهولندي الذي سجّل هاتريك في فوز منتخبه 6-1 على يوغوسلافيا في ربع نهائي يورو 2000؟",
        "answer": "باتريك كلويفرت",
        "points": 400,
        "playerName": "باتريك كلويفرت",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Patrick_Kluivert_at_Web_Summit_2024_%28cropped_2%29.jpg/500px-Patrick_Kluivert_at_Web_Summit_2024_%28cropped_2%29.jpg"
      },
      {
        "question": "من الهداف التاريخي لبطولة أمم أوروبا (اليورو) برصيد 14 هدفًا؟",
        "answer": "كريستيانو رونالدو",
        "points": 600,
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "question": "من اللاعب التشيكوسلوفاكي الذي حسم نهائي يورو 1976 ضد ألمانيا الغربية بركلة الترجيح الشهيرة التي حملت اسمه؟",
        "answer": "أنتونين بانينكا",
        "points": 600,
        "playerName": "أنتونين بانينكا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Anton%C3%ADn_Panenka_2019_%28cropped%29.jpg/500px-Anton%C3%ADn_Panenka_2019_%28cropped%29.jpg"
      }
    ]
  },
  {
    "icon": "🇪🇸",
    "id": "spanish-league",
    "name": "دوري إسباني",
    "questions": [
      {
        "question": "من سجل هدف تعادل أتلتيكو مدريد برأسه ضد برشلونة في كامب نو في الجولة الأخيرة من موسم 2013-2014، ليحسم أتلتيكو لقب الدوري؟",
        "answer": "دييغو غودين",
        "points": 200,
        "playerName": "دييغو غودين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Diego_God%C3%ADn_2018_%28cropped%29.jpg"
      },
      {
        "question": "من سجل برأسه هدف فوز أتلتيكو مدريد على ريال مدريد في الوقت الإضافي لنهائي كأس الملك عام 2013؟",
        "answer": "جواو ميراندا",
        "points": 200,
        "playerName": "جواو ميراندا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Miranda_850_1585.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Miranda_850_1585.jpg"
      },
      {
        "question": "من صاحب أسرع هدف في تاريخ الكلاسيكو بين ريال مدريد وبرشلونة، وسجله بعد 21 ثانية عام 2011؟",
        "answer": "كريم بنزيما",
        "points": 400,
        "playerName": "كريم بنزيما",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg"
      },
      {
        "question": "من الهداف التاريخي لأتلتيك بلباو في الدوري الإسباني؟",
        "answer": "تيلمو زارا",
        "points": 400,
        "playerName": "تيلمو زارا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Telmo_Zarra%2C_Estadio%2C_1950-07-29_%28376%29.jpg/500px-Telmo_Zarra%2C_Estadio%2C_1950-07-29_%28376%29.jpg"
      },
      {
        "question": "من المهاجم المكسيكي الذي سجل 38 هدفًا لريال مدريد في موسم 1989-1990، معادلًا الرقم القياسي لعدد الأهداف في موسم واحد بالدوري الإسباني آنذاك؟",
        "answer": "هوغو سانشيز",
        "points": 600,
        "playerName": "هوغو سانشيز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Huguito.jpg"
      },
      {
        "question": "أي نادٍ حقق ثنائية الدوري الإسباني وكأس الملك في موسم 1983-1984؟",
        "answer": "أتلتيك بلباو",
        "points": 600
      }
    ]
  },
  {
    "icon": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "id": "english-football",
    "name": "كرة قدم إنجليزية",
    "questions": [
      {
        "question": "من سجل برأسه هدف فوز ويغان أتلتيك على مانشستر سيتي في نهائي كأس الاتحاد الإنجليزي عام 2013؟",
        "answer": "بن واتسون",
        "points": 200
      },
      {
        "question": "من صنع هدف سيرخيو أغويرو الحاسم لمانشستر سيتي ضد كوينز بارك رينجرز في الجولة الأخيرة من موسم 2011-2012؟",
        "answer": "ماريو بالوتيلي",
        "points": 200,
        "playerName": "ماريو بالوتيلي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Mario-Balotelli-Al-Ittifaq-2026.jpg/500px-Mario-Balotelli-Al-Ittifaq-2026.jpg"
      },
      {
        "question": "من صاحب أسرع هدف في تاريخ الدوري الإنجليزي الممتاز، وسجله بعد أقل من 8 ثوانٍ ضد واتفورد عام 2019؟",
        "answer": "شين لونغ",
        "points": 400,
        "playerName": "شين لونغ",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/FIFA_WC-qualification_2014_-_Austria_vs_Ireland_2013-09-10_-_Shane_Long_02.jpg/500px-FIFA_WC-qualification_2014_-_Austria_vs_Ireland_2013-09-10_-_Shane_Long_02.jpg"
      },
      {
        "question": "من المدرب الذي قاد بلاكبيرن روفرز للفوز بالدوري الإنجليزي الممتاز موسم 1994-1995؟",
        "answer": "كيني دالغليش",
        "points": 400,
        "playerName": "كيني دالغليش",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/64/Kenny_Dalglish_2009_Singapore.jpg"
      },
      {
        "question": "من كان هداف أول موسم للدوري الإنجليزي الممتاز 1992-1993؟",
        "answer": "تيدي شيرينغهام",
        "points": 600,
        "playerName": "تيدي شيرينغهام",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Teddy_Sheringham_-_53492983124_%28original%29.jpg/500px-Teddy_Sheringham_-_53492983124_%28original%29.jpg"
      },
      {
        "question": "من سجل هدف فوز أرسنال على ليفربول في أنفيلد في الجولة الأخيرة من موسم 1988-1989 ليخطف لقب الدوري الإنجليزي؟",
        "answer": "مايكل توماس",
        "points": 600,
        "playerName": "مايكل توماس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Michael_Thomas.JPG/500px-Michael_Thomas.JPG"
      }
    ]
  },
  {
    "icon": "🎭",
    "id": "who-am-i",
    "name": "من أنا",
    "questions": [
      {
        "question": "أنا لاعب وسط أرجنتيني، فزت بدوري أبطال أوروبا مع ريال مدريد عامي 1998 و2000، واشتهرت بلقطة كعب شهيرة ضد مانشستر يونايتد في أولد ترافورد. من أنا؟",
        "answer": "فرناندو ريدوندو",
        "points": 200,
        "playerName": "فرناندو ريدوندو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/3e/%D0%A4%D0%B5%D1%80%D0%BD%D0%B0%D0%BD%D0%B4%D0%BE_%D0%A0%D0%B5%D0%B4%D0%BE%D0%BD%D0%B4%D0%BE_2019.png"
      },
      {
        "question": "أنا ظهير أيسر إيطالي، سجلت ركلة الترجيح الحاسمة لمنتخب بلادي في نهائي كأس العالم 2006 ضد فرنسا. من أنا؟",
        "answer": "فابيو غروسو",
        "points": 200,
        "playerName": "فابيو غروسو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Frosinone_Calcio_-_Benito_Stirpe_-_vs_Genoa_14_5_2023_-_Fabio_Grosso_pugno_1_LAZ_5590_%28cropped%29.jpg/500px-Frosinone_Calcio_-_Benito_Stirpe_-_vs_Genoa_14_5_2023_-_Fabio_Grosso_pugno_1_LAZ_5590_%28cropped%29.jpg"
      },
      {
        "question": "أنا لاعب وسط هولندي، اللاعب الوحيد الذي فاز بدوري أبطال أوروبا مع ثلاثة أندية مختلفة: أياكس وريال مدريد وميلان. من أنا؟",
        "answer": "كلارنس سيدورف",
        "points": 400,
        "playerName": "كلارنس سيدورف",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg/500px-Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg"
      },
      {
        "question": "أنا مهاجم كاميروني، فزت بكأس أمم أفريقيا عامي 2000 و2002 وبذهبية أولمبياد 2000، ولعبت لريال مدريد ومايوركا وبرشلونة وإنتر ميلان. من أنا؟",
        "answer": "صامويل إيتو",
        "points": 400,
        "playerName": "صامويل إيتو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg"
      },
      {
        "question": "أنا حارس مرمى روماني، صدت ركلات الترجيح الأربع كلها في نهائي كأس أوروبا عام 1986، لأقود ستيوا بوخارست للفوز على برشلونة. من أنا؟",
        "answer": "هيلموت دوكادام",
        "points": 600
      },
      {
        "question": "أنا مهاجم مجري، سجلت 84 هدفًا في 85 مباراة دولية، وفزت بكأس أوروبا ثلاث مرات مع ريال مدريد. من أنا؟",
        "answer": "فيرينتس بوشكاش",
        "points": 600,
        "playerName": "فيرينتس بوشكاش",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/93/Ferenc_Puskas_en_1965.jpg"
      }
    ]
  },
  {
    "icon": "⭐",
    "id": "champions-league",
    "name": "دوري أبطال",
    "questions": [
      {
        "question": "من صنع من ركلة ركنية هدف كريستيانو رونالدو برأسه لريال مدريد ضد مانشستر يونايتد في ذهاب دور الـ16 عام 2013؟",
        "answer": "أنخيل دي ماريا",
        "points": 200,
        "playerName": "أنخيل دي ماريا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg"
      },
      {
        "question": "من صنع هدف ديفوك أوريغي الثاني لليفربول في نهائي دوري أبطال أوروبا 2019 ضد توتنهام هوتسبير؟",
        "answer": "جويل ماتيب",
        "points": 200,
        "playerName": "جويل ماتيب",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2092_by_Stepro_%28cropped%29.jpg/500px-2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2092_by_Stepro_%28cropped%29.jpg"
      },
      {
        "question": "من سجل هدف تعادل بورتو في أولد ترافورد ضد مانشستر يونايتد في دور الـ16 عام 2004، ليقصي بورتو أصحاب الأرض من البطولة؟",
        "answer": "كوستينيا",
        "points": 400,
        "playerName": "كوستينيا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/83/Costinha_%28footballer_born_1974%29.jpg"
      },
      {
        "question": "من كان هداف دوري أبطال أوروبا موسم 2003-2004، وكان يلعب معارًا لموناكو من ريال مدريد؟",
        "answer": "فرناندو مورينتس",
        "points": 400,
        "playerName": "فرناندو مورينتس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Fernando_Morientes_-_53822470816.jpg/500px-Fernando_Morientes_-_53822470816.jpg"
      },
      {
        "question": "من سجل الهدف الوحيد في نهائي دوري أبطال أوروبا عام 1995 بين أياكس وميلان؟",
        "answer": "باتريك كلويفرت",
        "points": 600,
        "playerName": "باتريك كلويفرت",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Patrick_Kluivert_at_Web_Summit_2024_%28cropped_2%29.jpg/500px-Patrick_Kluivert_at_Web_Summit_2024_%28cropped_2%29.jpg"
      },
      {
        "question": "من سجل برأسه هدف فوز أولمبيك مارسيليا على ميلان في نهائي دوري أبطال أوروبا عام 1993؟",
        "answer": "بازيل بولي",
        "points": 600,
        "playerName": "بازيل بولي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/a7/Basile_Boli.jpg"
      }
    ]
  },
  {
    "icon": "🛤️",
    "id": "player-career",
    "name": "مسيرة لاعب",
    "questions": [
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: ألباسيتي، ليفانتي، ريال مدريد، باريس سان جيرمان، نوتينغهام فورست، ثم نيولز أولد بويز. من هو؟",
        "answer": "كيلور نافاس",
        "points": 200,
        "playerName": "كيلور نافاس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Keylor_Navas_2018_%28cropped%29.jpg"
      },
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: ناسيونال، غرونينغن، أياكس، ليفربول، برشلونة، أتلتيكو مدريد، ثم غريميو. من هو؟",
        "answer": "لويس سواريز",
        "points": 200,
        "playerName": "لويس سواريز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Luis_Su%C3%A1rez_2026_%28cropped%29.jpg/500px-Luis_Su%C3%A1rez_2026_%28cropped%29.jpg"
      },
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: لوهافر، مانشستر يونايتد، يوفنتوس، مانشستر يونايتد مجددًا، ثم يوفنتوس مجددًا. من هو؟",
        "answer": "بول بوغبا",
        "points": 400,
        "playerName": "بول بوغبا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Paul_Pogba_Cannes_2025.jpg/500px-Paul_Pogba_Cannes_2025.jpg"
      },
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: أياكس، ميلان، يوفنتوس، برشلونة، إنتر ميلان، توتنهام هوتسبير، ثم أياكس مجددًا. من هو؟",
        "answer": "إدغار دافيدز",
        "points": 400,
        "playerName": "إدغار دافيدز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Edgar_Davids_%28cropped%29.jpg/500px-Edgar_Davids_%28cropped%29.jpg"
      },
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: دينامو تبليسي، دينامو كييف، ميلان، ثم جنوى. من هو؟",
        "answer": "كاخا كالادزه",
        "points": 600,
        "playerName": "كاخا كالادزه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Kakha_Kaladze_2021.png"
      },
      {
        "question": "أبرز محطات هذا اللاعب بالترتيب: نيويلز أولد بويز، ريفر بليت، بوكا جونيورز، فيورنتينا، روما، إنتر ميلان، ثم العربي القطري. من هو؟",
        "answer": "غابرييل باتيستوتا",
        "points": 600,
        "playerName": "غابرييل باتيستوتا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/13/Omar_Batistuta_%282%29.jpg"
      }
    ]
  },
  {
    "icon": "🔢",
    "id": "player-number",
    "name": "رقم لاعب",
    "questions": [
      {
        "question": "ما رقم القميص الذي ارتداه رونالدو «الظاهرة» في موسمه الأول مع ريال مدريد 2002-2003، قبل أن يأخذ الرقم 9؟",
        "answer": "11",
        "points": 200,
        "playerName": "رونالدو الظاهرة",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg"
      },
      {
        "question": "ما أول رقم قميص ارتداه ليونيل ميسي مع الفريق الأول لبرشلونة عند ظهوره عام 2004؟",
        "answer": "30",
        "points": 200,
        "playerName": "ليونيل ميسي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "question": "ما رقم قميص أندريس إنييستا مع منتخب إسبانيا في كأس العالم 2010؟",
        "answer": "6",
        "points": 400,
        "playerName": "أندريس إنييستا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg"
      },
      {
        "question": "ما رقم القميص الذي ارتداه رونالدينيو مع ميلان بعد انتقاله من برشلونة عام 2008؟",
        "answer": "80",
        "points": 400,
        "playerName": "رونالدينيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg"
      },
      {
        "question": "ما رقم القميص الذي ارتداه رونالدو «الظاهرة» مع ميلان عند انضمامه إليه عام 2007؟",
        "answer": "99",
        "points": 600,
        "playerName": "رونالدو الظاهرة",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg"
      },
      {
        "question": "ما رقم القميص الشهير الذي ارتداه المهاجم التشيلي إيفان زامورانو مع إنتر ميلان، وكيف كان مكتوبًا على ظهره؟",
        "answer": "18، وكان مكتوبًا بصيغة 1+8 لأن الرقم 9 كان مع رونالدو",
        "points": 600,
        "playerName": "إيفان زامورانو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Iv%C3%A1n_Zamorano.jpg"
      }
    ]
  },
  {
    "icon": "🇩🇪",
    "id": "german-league",
    "name": "دوري ألماني",
    "questions": [
      {
        "question": "من اللاعب الذي صنع هدف فوز بايرن ميونخ في نهائي دوري أبطال أوروبا 2013 ضد بوروسيا دورتموند بتمريرة بالكعب؟",
        "answer": "فرانك ريبيري، مرّر بالكعب لآريين روبن الذي سجّل هدف الفوز 2-1",
        "points": 200,
        "playerName": "فرانك ريبيري",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Franck_Ribery_2019_%28cropped%29.jpg/500px-Franck_Ribery_2019_%28cropped%29.jpg"
      },
      {
        "question": "أي نادٍ فاز بالدوري الألماني في موسم 1997-1998 مباشرة بعد صعوده من الدرجة الثانية؟",
        "answer": "كايزرسلاوترن",
        "points": 200
      },
      {
        "question": "من اللاعب الذي سجّل خمسة أهداف في تسع دقائق لبايرن ميونخ ضد فولفسبورغ عام 2015؟",
        "answer": "روبرت ليفاندوفسكي",
        "points": 400,
        "playerName": "روبرت ليفاندوفسكي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "question": "أي نادٍ فاز بالدوري الألماني في موسم 2006-2007 مفاجئًا الجميع في الجولة الأخيرة؟",
        "answer": "شتوتغارت",
        "points": 400
      },
      {
        "question": "من ثاني هدّافي الدوري الألماني عبر تاريخه بعد غيرد مولر؟",
        "answer": "روبرت ليفاندوفسكي",
        "points": 600,
        "playerName": "روبرت ليفاندوفسكي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "question": "من صاحب أسرع هدف في تاريخ الدوري الألماني، وسجّله بعد تسع ثوانٍ فقط عام 2014؟",
        "answer": "كريم بلعربي، مع باير ليفركوزن ضد بوروسيا دورتموند",
        "points": 600,
        "playerName": "كريم بلعربي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Karim-Bellarabi.jpg/500px-Karim-Bellarabi.jpg"
      }
    ]
  },
  {
    "icon": "🎬",
    "id": "goal-clips",
    "name": "مقاطع أهداف",
    "questions": [
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "ليونيل ميسي، هدفه الشهير ضد خيتافي في كأس ملك إسبانيا 2007",
        "points": 200,
        "video": "FtdoIg3Do-k",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "كريستيانو رونالدو، هدفه المقصي ضد يوفنتوس في دوري أبطال أوروبا 2018",
        "points": 200,
        "video": "BPgQTAJRzmw",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "دينيس بيركامب، هدفه ضد نيوكاسل يونايتد في الدوري الإنجليزي 2002",
        "points": 400,
        "video": "IicmCu47pMo",
        "playerName": "دينيس بيركامب",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/75/Dennis_Bergkamp_2014_%28cropped%29.jpg"
      },
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "زلاتان إبراهيموفيتش، هدفه المقصي البعيد ضد إنجلترا عام 2012",
        "points": 400,
        "video": "RM_5tJncHww",
        "playerName": "زلاتان إبراهيموفيتش",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg"
      },
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "ماركو فان باستن، هدفه الطائر في نهائي يورو 1988 ضد الاتحاد السوفيتي",
        "points": 600,
        "video": "D0U3pT-icnk",
        "playerName": "ماركو فان باستن",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marco_van_Basten_%282%29_%28cropped%29.jpg"
      },
      {
        "question": "شاهدوا مقطع الهدف، واللاعب مغبّش ما يبين: من سجّل هذا الهدف؟",
        "answer": "روبرتو كارلوس، ركلته الحرة الشهيرة ضد فرنسا عام 1997",
        "points": 600,
        "video": "crKwlbwvr88",
        "playerName": "روبرتو كارلوس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/500px-LS3_1288_%2853332367864%29_%28cropped%29.jpg"
      }
    ]
  },
  {
    "icon": "👑",
    "id": "legends",
    "name": "أساطير",
    "questions": [
      {
        "question": "من اللاعب الذي سجّل 13 هدفًا في نسخة واحدة من كأس العالم، وهو رقم قياسي لم يُكسر منذ عام 1958؟",
        "answer": "جوست فونتين، مع منتخب فرنسا في كأس العالم 1958",
        "points": 200,
        "playerName": "جوست فونتين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Just_Fontaine_en_1958.jpg/500px-Just_Fontaine_en_1958.jpg"
      },
      {
        "question": "من المهاجم الأرجنتيني الذي كان هدّاف كأس العالم 1978 وسجّل هدفين في المباراة النهائية؟",
        "answer": "ماريو كيمبس، ضد هولندا في النهائي",
        "points": 200,
        "playerName": "ماريو كيمبس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Mario_Kempes_Argentina_v_Spain_19_July_2026-036_%28cropped%29.jpg/500px-Mario_Kempes_Argentina_v_Spain_19_July_2026-036_%28cropped%29.jpg"
      },
      {
        "question": "من أول لاعب أفريقي يفوز بالكرة الذهبية، وكان ذلك عام 1995؟",
        "answer": "جورج وياه، من ليبيريا",
        "points": 400,
        "playerName": "جورج وياه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/53/Clar_Weah%2C_George_Weah%2C_Joe_Biden%2C_Jill_Biden_%28cropped%29.jpg"
      },
      {
        "question": "من هدّاف كأس العالم 1982 الذي قاد منتخب بلاده للقب بستة أهداف؟",
        "answer": "باولو روسي، مع منتخب إيطاليا",
        "points": 400,
        "playerName": "باولو روسي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg"
      },
      {
        "question": "من اللاعب الذي سجّل في كل مباريات منتخب بلاده الست في كأس العالم 1970؟",
        "answer": "جاييرزينيو، مع منتخب البرازيل",
        "points": 600,
        "playerName": "جاييرزينيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Jairzinho_1970s.jpg/500px-Jairzinho_1970s.jpg"
      },
      {
        "question": "من أول لاعب سجّل أهدافًا في مباراتين نهائيتين مختلفتين لكأس العالم، عامي 1958 و1962؟",
        "answer": "فافا، مع منتخب البرازيل",
        "points": 600,
        "playerName": "فافا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Vav%C3%A1_en_1962.jpg"
      }
    ]
  },
  {
    "icon": "📋",
    "id": "lineup",
    "name": "التشكيلة",
    "questions": [
      {
        "answer": "فابيان بارتيز",
        "points": 200,
        "question": "من كان حارس مرمى منتخب فرنسا الأساسي في نهائي كأس العالم 2006 ضد إيطاليا؟",
        "playerName": "فابيان بارتيز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Fabien_Barthez_at_OM.jpg"
      },
      {
        "answer": "نيكولاس تاغليافيكو",
        "points": 200,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب الأرجنتين في نهائي كأس العالم 2022 ضد فرنسا؟",
        "playerName": "نيكولاس تاغليافيكو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg/500px-Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg"
      },
      {
        "answer": "ستيف فينان",
        "points": 400,
        "question": "من كان الظهير الأيمن الأساسي لليفربول في نهائي دوري أبطال أوروبا 2005 ضد ميلان؟",
        "playerName": "ستيف فينان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/04/Finnan.jpg"
      },
      {
        "answer": "لوكا توني",
        "points": 400,
        "question": "من كان المهاجم الصريح الأساسي لمنتخب إيطاليا في نهائي كأس العالم 2006 ضد فرنسا؟",
        "playerName": "لوكا توني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg/500px-FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg"
      },
      {
        "answer": "أندرياس بريمه",
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب ألمانيا الغربية في نهائي كأس العالم 1990 ضد الأرجنتين، وسجل هدف الفوز من ركلة جزاء؟",
        "playerName": "أندرياس بريمه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/65/Andreas_Brehme_2008.jpg"
      },
      {
        "answer": "إدوين فان دير سار",
        "points": 600,
        "question": "من كان حارس مرمى أياكس الأساسي في نهائي دوري أبطال أوروبا 1995 ضد ميلان؟",
        "playerName": "إدوين فان دير سار",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Van_der_Sar.png/500px-Van_der_Sar.png"
      }
    ]
  },
  {
    "icon": "🧠",
    "id": "managers",
    "name": "مدربين",
    "questions": [
      {
        "answer": "إيميه جاكيه",
        "points": 200,
        "question": "من كان مدرب منتخب فرنسا الفائز بكأس العالم عام 1998؟",
        "playerName": "إيميه جاكيه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Aime_Jacquet_portrait.jpg"
      },
      {
        "answer": "روبرتو دي ماتيو",
        "points": 200,
        "question": "من كان مدرب تشيلسي الفائز بدوري أبطال أوروبا عام 2012؟",
        "playerName": "روبرتو دي ماتيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Roberto_Di_Matteo_S04_2015_%28cropped%29.jpg/500px-Roberto_Di_Matteo_S04_2015_%28cropped%29.jpg"
      },
      {
        "answer": "أوتمار هيتسفيلد",
        "points": 400,
        "question": "من كان مدرب بوروسيا دورتموند الفائز بدوري أبطال أوروبا عام 1997؟",
        "playerName": "أوتمار هيتسفيلد",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg/500px-Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg"
      },
      {
        "answer": "أوتو ريهاغل",
        "points": 400,
        "question": "من كان مدرب منتخب اليونان الفائز بكأس أمم أوروبا 2004؟",
        "playerName": "أوتو ريهاغل",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Otto_Rehhagel_01-2.jpg/500px-Otto_Rehhagel_01-2.jpg"
      },
      {
        "answer": "أرتور جورجي",
        "points": 600,
        "question": "من كان مدرب بورتو الفائز بكأس أوروبا عام 1987 ضد بايرن ميونخ؟"
      },
      {
        "answer": "سيزار لويس مينوتي",
        "points": 600,
        "question": "من كان مدرب منتخب الأرجنتين الفائز بكأس العالم عام 1978؟",
        "playerName": "سيزار لويس مينوتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/C%C3%A9sar_Luis_Menotti_in_Recoleta.jpg/500px-C%C3%A9sar_Luis_Menotti_in_Recoleta.jpg"
      }
    ]
  },
  {
    "icon": "💸",
    "id": "transfer-market",
    "name": "سوق انتقالات",
    "questions": [
      {
        "answer": "فولفسبورغ",
        "points": 200,
        "question": "من أي نادٍ انتقل كيفن دي بروين إلى مانشستر سيتي عام 2015؟"
      },
      {
        "answer": "بايرن ميونخ",
        "points": 200,
        "question": "إلى أي نادٍ أُعير فيليبي كوتينيو من برشلونة في موسم 2019-2020، وفاز معه بدوري أبطال أوروبا؟"
      },
      {
        "answer": "40 مليون جنيه إسترليني وجنيه واحد (40,000,001)",
        "points": 400,
        "question": "كم بلغ عرض أرسنال الشهير لضم لويس سواريز من ليفربول عام 2013، والذي أثار الجدل بسبب جنيه إسترليني واحد زائد؟"
      },
      {
        "answer": "أولمبيك مارسيليا",
        "points": 400,
        "question": "من أي نادٍ اشترى تشيلسي المهاجم ديدييه دروغبا عام 2004؟"
      },
      {
        "answer": "تريفور فرانسيس",
        "points": 600,
        "question": "من أول لاعب في بريطانيا تجاوزت قيمة انتقاله مليون جنيه إسترليني، عند انتقاله من برمنغهام سيتي إلى نوتنغهام فورست عام 1979؟",
        "playerName": "تريفور فرانسيس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Nottingham_Forest_FC_%28Amsterdam%2C_1980%29_-_Trevor_Francis.jpg/500px-Nottingham_Forest_FC_%28Amsterdam%2C_1980%29_-_Trevor_Francis.jpg"
      },
      {
        "answer": "ساو باولو",
        "points": 600,
        "question": "من أي نادٍ برازيلي اشترى ميلان اللاعب كاكا عام 2003 مقابل نحو 8.5 مليون يورو؟"
      }
    ]
  },
  {
    "icon": "🔢",
    "id": "match-score",
    "name": "نتيجة مباراة",
    "questions": [
      {
        "answer": "فوز اليونان 1-0",
        "points": 200,
        "question": "ما نتيجة نهائي يورو 2004 بين البرتغال واليونان؟"
      },
      {
        "answer": "فوز بورتو 3-0",
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2004 بين بورتو وموناكو؟"
      },
      {
        "answer": "فوز الأرجنتين 3-2",
        "points": 400,
        "question": "ما نتيجة نهائي كأس العالم 1986 بين الأرجنتين وألمانيا الغربية؟"
      },
      {
        "answer": "فوز إنجلترا 5-1",
        "points": 400,
        "question": "ما نتيجة مباراة ألمانيا وإنجلترا في ميونخ بتصفيات كأس العالم عام 2001، التي سجل فيها مايكل أوين ثلاثية؟"
      },
      {
        "answer": "فوز ريال مدريد 7-3",
        "points": 600,
        "question": "ما نتيجة نهائي كأس أوروبا عام 1960 بين ريال مدريد وآينتراخت فرانكفورت، التي سجل فيها فيرينتس بوشكاش أربعة أهداف؟"
      },
      {
        "answer": "فوز أستراليا 31-0",
        "points": 600,
        "question": "ما نتيجة مباراة أستراليا وساموا الأمريكية في تصفيات كأس العالم عام 2001، وهي أكبر نتيجة في مباراة دولية رسمية؟"
      }
    ]
  },
  {
    "icon": "✔️",
    "id": "true-or-false",
    "name": "صح أو خطأ",
    "questions": [
      {
        "answer": "صح",
        "points": 200,
        "question": "صح أو خطأ: شاركت الدنمارك في يورو 1992 بعد استبعاد يوغوسلافيا، وفازت بالبطولة."
      },
      {
        "answer": "خطأ، كان المدرب كارلوس بيلاردو، ومارادونا كان قائد الفريق ولاعبه",
        "points": 200,
        "question": "صح أو خطأ: كان دييغو مارادونا مدرب منتخب الأرجنتين الفائز بكأس العالم 1986."
      },
      {
        "answer": "صح",
        "points": 400,
        "question": "صح أو خطأ: أنهى ميلان موسم الدوري الإيطالي 1991-1992 دون أي هزيمة."
      },
      {
        "answer": "خطأ، لم يفز به أبدًا رغم وصوله إلى النهائي ثلاث مرات مع يوفنتوس",
        "points": 400,
        "question": "صح أو خطأ: فاز جيانلويجي بوفون بدوري أبطال أوروبا مرة واحدة مع يوفنتوس."
      },
      {
        "answer": "صح",
        "points": 600,
        "question": "صح أو خطأ: فاز نوتنغهام فورست بكأس أوروبا مرتين متتاليتين عامي 1979 و1980."
      },
      {
        "answer": "خطأ، لم يسجل؛ أهداف فرنسا الثلاثة سجلها زين الدين زيدان (هدفان) وإيمانويل بيتي",
        "points": 600,
        "question": "صح أو خطأ: سجل رونالدو الظاهرة هدفًا لمنتخب البرازيل في نهائي كأس العالم 1998 ضد فرنسا."
      }
    ]
  }
];
