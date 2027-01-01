"use strict";

// كل فئة فيها بنك أسئلة: سؤالان بـ200 وسؤالان بـ400 وسؤالان بـ600 يُختارون عشوائيًا في كل لعبة.
// المستوى موجه لمتابعين حقيقيين لكرة القدم، على روح أسئلة «تحدي الثلاثين» وKickBrain.

const CATEGORIES = [
  {
    "icon": "🔨",
    "id": "auction",
    "name": "مزاد",
    "img": "https://www.pngmart.com/files/15/Auction-Hammer-Transparent-PNG.png",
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
      },
      {
        "points": 200,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت ببطولة أمم أوروبا (اليورو)؟",
        "answer": "الاتحاد السوفيتي، إسبانيا، إيطاليا، تشيكوسلوفاكيا، ألمانيا الغربية/ألمانيا، فرنسا، هولندا، الدنمارك، اليونان، البرتغال. (10 منتخبات، وألمانيا الغربية وألمانيا تُحسبان منتخبًا واحدًا). يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الألماني منذ موسم 2000-2001 حتى موسم 2023-2024؟",
        "answer": "بايرن ميونخ، بوروسيا دورتموند، فيردر بريمن، شتوتغارت، فولفسبورغ، باير ليفركوزن. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 400,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكأس القارات قبل إلغاء البطولة؟",
        "answer": "الأرجنتين، الدنمارك، البرازيل، فرنسا، المكسيك، ألمانيا. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس أوروبا/دوري أبطال أوروبا أكثر من مرة حتى عام 2025؟",
        "answer": "ريال مدريد، ميلان، بايرن ميونخ، ليفربول، برشلونة، أياكس، مانشستر يونايتد، إنتر ميلان، يوفنتوس، بنفيكا، بورتو، نوتنغهام فورست، تشيلسي. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بالكرة الذهبية أكثر من مرة حتى عام 2025؟",
        "answer": "ألفريدو دي ستيفانو، فرانتس بكنباور، كيفن كيغان، كارل هاينز رومينيغه، ميشيل بلاتيني، ماركو فان باستن، يوهان كرويف، رونالدو الظاهرة، ليونيل ميسي، كريستيانو رونالدو. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 600,
        "question": "مزاد: كم مدربًا تقدر تذكر من المدربين الذين فازوا بكأس العالم حتى نسخة 2022؟",
        "answer": "ألبرتو سوبيتشي، فيتوريو بوتسو، خوان لوبيز، سيب هيربرغر، فيسنتي فيولا، ألف رامزي، ماريو زاغالو، هيلموت شون، سيزار لويس مينوتي، إنزو بيرزوت، كارلوس بيلاردو، فرانتس بكنباور، كارلوس ألبرتو باريرا، إيميه جاكيه، لويز فيليبي سكولاري، مارتشيلو ليبي، فيسنتي ديل بوسكي، يواخيم لوف، ديدييه ديشامب، ليونيل سكالوني. يقيّم الحكّام القائمة يدويًا."
      }
    ]
  },
  {
    "icon": "🔔",
    "id": "buzzer",
    "name": "جرس",
    "img": "https://pngimg.com/uploads/bell/bell_PNG53455.png",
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
      },
      {
        "points": 200,
        "question": "جرس: من سجّل أول هدف في تاريخ الدوري الإنجليزي الممتاز عام 1992؟",
        "answer": "برايان دين",
        "playerName": "برايان دين"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فوز تشيلسي على مانشستر سيتي في نهائي دوري أبطال أوروبا 2021؟",
        "answer": "كاي هافيرتز",
        "playerName": "كاي هافيرتز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg/500px-Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل برأسه هدف تعادل ريال مدريد ضد أتلتيكو مدريد في الوقت بدل الضائع لنهائي دوري أبطال أوروبا 2014؟",
        "answer": "سيرخيو راموس",
        "playerName": "سيرخيو راموس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من صاحب أسرع هاتريك في تاريخ الدوري الإنجليزي الممتاز، وسجّله في أقل من ثلاث دقائق ضد أستون فيلا عام 2015؟",
        "answer": "ساديو ماني",
        "playerName": "ساديو ماني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/500px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من اللاعب الذي سجّل الهدف رقم 1000 في تاريخ كأس العالم، وكان ذلك عام 1978؟",
        "answer": "روب رينسنبرينك",
        "playerName": "روب رينسنبرينك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Rob_Rensenbrink_%281978%29.jpg/500px-Rob_Rensenbrink_%281978%29.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من كان هدّاف أول نسخة من كأس العالم عام 1930 برصيد ثمانية أهداف؟",
        "answer": "غييرمو ستابيلي",
        "playerName": "غييرمو ستابيلي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/51/Guillermo_stabile_hincado.jpg"
      }
    ]
  },
  {
    "icon": "🇮🇹",
    "id": "italian-league",
    "name": "دوري إيطالي",
    "img": "https://crystalpng.com/wp-content/uploads/2026/05/Serie-A-Logo-PNG-600x600.png",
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
      },
      {
        "answer": "روميلو لوكاكو",
        "playerName": "روميلو لوكاكو",
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2020-2021 برصيد 29 هدفًا مع إنتر ميلان؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Romelu_Lukaku_Belgium_v_USA_6_July_2026-038.jpg/500px-Romelu_Lukaku_Belgium_v_USA_6_July_2026-038.jpg"
      },
      {
        "answer": "سفن غوران إريكسون",
        "playerName": "سفن غوران إريكسون",
        "points": 200,
        "question": "من كان مدرب لاتسيو الفائز بلقب الدوري الإيطالي في موسم 1999-2000؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Sven-Goran_Eriksson_2012.jpg/500px-Sven-Goran_Eriksson_2012.jpg"
      },
      {
        "answer": "فويادين بوشكوف",
        "playerName": "فويادين بوشكوف",
        "points": 400,
        "question": "من كان مدرب سامبدوريا الفائز بلقب الدوري الإيطالي الوحيد في تاريخ النادي موسم 1990-1991؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Vujadin_Bo%C5%A1kov_%281976%29.jpg/500px-Vujadin_Bo%C5%A1kov_%281976%29.jpg"
      },
      {
        "answer": "رافائيل لياو",
        "playerName": "رافائيل لياو",
        "points": 400,
        "question": "من سجّل لميلان ضد ساسوولو عام 2020 هدفًا بعد ست ثوانٍ فقط من بداية المباراة، وهو أسرع هدف في تاريخ الدوري الإيطالي؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rafael_Leao_Croatia_v_Portugal_2_July_2026-187_%28cropped%29.jpg/500px-Rafael_Leao_Croatia_v_Portugal_2_July_2026-187_%28cropped%29.jpg"
      },
      {
        "answer": "سيباستيانو روسي",
        "playerName": "سيباستيانو روسي",
        "points": 600,
        "question": "من حارس ميلان الذي بقي 929 دقيقة متتالية دون استقبال هدف في الدوري الإيطالي موسم 1993-1994، قبل أن يكسر جانلويجي بوفون رقمه عام 2016؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Sebastiano_Rossi.jpg"
      },
      {
        "answer": "غابرييل باتيستوتا",
        "playerName": "غابرييل باتيستوتا",
        "points": 600,
        "question": "في مباراة حسم روما للقب الدوري الإيطالي ضد بارما عام 2001، سجّل فرانشيسكو توتي وفينتشينزو مونتيلا أول هدفين؛ من سجّل الهدف الثالث لروما؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/13/Omar_Batistuta_%282%29.jpg"
      }
    ]
  },
  {
    "icon": "🏆",
    "id": "world-cup",
    "name": "كأس العالم",
    "img": "https://shouldiwatchsports.com/static/img/sports/logo_FIFA%20World%20Cup.png",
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
      },
      {
        "points": 200,
        "question": "من صنع هدف أندريس إنييستا الذي منح إسبانيا الفوز على هولندا في نهائي كأس العالم 2010؟",
        "answer": "سيسك فابريغاس",
        "playerName": "سيسك فابريغاس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2023_-_Cesc_Fabregas_%28cropped%29.jpg/500px-2023_-_Cesc_Fabregas_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الثاني لكوريا الجنوبية في مرمى ألمانيا الخالي، في فوزها 2-0 الذي أقصى حامل اللقب من دور المجموعات في كأس العالم 2018؟",
        "answer": "سون هيونغ مين",
        "playerName": "سون هيونغ مين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg/500px-Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg"
      },
      {
        "points": 400,
        "question": "من أول لاعب سجّل هاتريك في مباراة نهائية لكأس العالم، وكان ذلك في نهائي 1966 ضد ألمانيا الغربية؟",
        "answer": "جيف هيرست",
        "playerName": "جيف هيرست",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Geoff_Hurst_%282%29.jpg/500px-Geoff_Hurst_%282%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول شخص فاز بكأس العالم لاعبًا ثم مدربًا، بعدما فاز به مع البرازيل لاعبًا عامي 1958 و1962 ومدربًا عام 1970؟",
        "answer": "ماريو زاغالو",
        "playerName": "ماريو زاغالو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/M%C3%A1rio_Zagallo_1974.jpg/500px-M%C3%A1rio_Zagallo_1974.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول هدف في تاريخ كأس العالم، لمنتخب فرنسا ضد المكسيك في النسخة الأولى عام 1930؟",
        "answer": "لوسيان لوران",
        "playerName": "لوسيان لوران",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Lucien_Laurent.jpg"
      },
      {
        "points": 600,
        "question": "من حارس مرمى الأرجنتين الذي صدّ ركلتين في ربع نهائي كأس العالم 1990 ضد يوغوسلافيا، ثم ركلتين أخريين في نصف النهائي ضد إيطاليا؟",
        "answer": "سيرخيو غويكوتشيا",
        "playerName": "سيرخيو غويكوتشيا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Goycochea_tv_host_2015.jpg/500px-Goycochea_tv_host_2015.jpg"
      }
    ]
  },
  {
    "icon": "🇪🇺",
    "id": "euros",
    "name": "اليورو",
    "img": "https://i.pinimg.com/originals/7d/a3/ae/7da3ae511b3c2312953b60bd3e26340a.png",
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
      },
      {
        "points": 200,
        "question": "من صنع هدف إيدير الذي منح البرتغال الفوز على فرنسا في نهائي يورو 2016؟",
        "answer": "جواو موتينيو",
        "playerName": "جواو موتينيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/58/Jo%C3%A3o_Moutinho_2018_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف تعادل إنجلترا ضد إسبانيا في نهائي يورو 2024 بعد دخوله بديلًا؟",
        "answer": "كول بالمر",
        "playerName": "كول بالمر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Cole_Palmer_2025_FIFA_Club_World_Cup_Final.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل «الهدف الذهبي» لألمانيا في نهائي يورو 1996 ضد جمهورية التشيك؟",
        "answer": "أوليفر بيرهوف",
        "playerName": "أوليفر بيرهوف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/2018-11-30_DFB_presentation_of_the_new_head_coach_of_the_National_Womens_Team_StP_6868_LR10_by_Stepro.jpg/500px-2018-11-30_DFB_presentation_of_the_new_head_coach_of_the_National_Womens_Team_StP_6868_LR10_by_Stepro.jpg"
      },
      {
        "points": 400,
        "question": "من هدّاف يورو 1984 برصيد تسعة أهداف، وهو رقم قياسي لعدد الأهداف في نسخة واحدة من البطولة؟",
        "answer": "ميشيل بلاتيني، مع منتخب فرنسا",
        "playerName": "ميشيل بلاتيني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/66/Michel_Platini_2010_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الثاني للدنمارك في فوزها 2-0 على ألمانيا في نهائي يورو 1992؟",
        "answer": "كيم فيلفورت",
        "playerName": "كيم فيلفورت",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Kim_vilfort-2006.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب سجّل هاتريك في تاريخ بطولة أمم أوروبا، ودخل بديلًا في أول مباراة دولية له في نصف نهائي يورو 1976 ضد يوغوسلافيا؟",
        "answer": "ديتر مولر",
        "playerName": "ديتر مولر"
      }
    ]
  },
  {
    "icon": "🇪🇸",
    "id": "spanish-league",
    "name": "دوري إسباني",
    "img": "https://img.sporekrani.com/leagues/mSf4z0sUCs2qkntqYzKnJwrsx9juxCSnIkQuvark.png",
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
      },
      {
        "answer": "لويس سواريز",
        "playerName": "لويس سواريز",
        "points": 200,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2015-2016 برصيد 40 هدفًا مع برشلونة؟"
      },
      {
        "answer": "رافائيل بينيتيز",
        "playerName": "رافائيل بينيتيز",
        "points": 200,
        "question": "من كان مدرب فالنسيا الفائز بلقب الدوري الإسباني في موسم 2003-2004؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Shahter-Reak_M_2015_%282%29.jpg/500px-Shahter-Reak_M_2015_%282%29.jpg"
      },
      {
        "answer": "دوناتو",
        "playerName": "دوناتو",
        "points": 400,
        "question": "من سجّل الهدف الأول لديبورتيفو لاكورونيا في فوزه 2-0 على إسبانيول في الجولة الأخيرة من موسم 1999-2000، ليحسم لقب الدوري الإسباني الوحيد في تاريخه؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/DonatoGamadaSilva.jpg/500px-DonatoGamadaSilva.jpg"
      },
      {
        "answer": "أبيل ريسينو",
        "playerName": "أبيل ريسينو",
        "points": 400,
        "question": "من حارس أتلتيكو مدريد صاحب أطول سلسلة دون استقبال هدف في تاريخ الدوري الإسباني، بواقع 1275 دقيقة في موسم 1990-1991؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Resino.jpg/500px-Resino.jpg"
      },
      {
        "answer": "خيسوس ماريا زامورا",
        "playerName": "خيسوس ماريا زامورا",
        "points": 600,
        "question": "من سجّل هدف تعادل ريال سوسيداد القاتل 2-2 ضد سبورتينغ خيخون في الجولة الأخيرة من موسم 1980-1981، ليخطف أول لقب دوري إسباني في تاريخ النادي؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/82/Jesus_Mari_Zamora_1981.jpg"
      },
      {
        "answer": "باكو بينزوباس",
        "playerName": "باكو بينزوباس",
        "points": 600,
        "question": "من أول لاعب فاز بجائزة بيتشيتشي لهدّاف الدوري الإسباني، وكان ذلك في أول موسم للبطولة 1929 مع ريال سوسيداد؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Paco_Bienzobas.jpg"
      }
    ]
  },
  {
    "icon": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "id": "english-football",
    "name": "كرة قدم إنجليزية",
    "img": "https://images.seeklogo.com/logo-png/48/1/premier-league-logo-png_seeklogo-481554.png",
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
      },
      {
        "answer": "برايان دين",
        "playerName": "برايان دين",
        "points": 200,
        "question": "من سجّل أول هدف في تاريخ الدوري الإنجليزي الممتاز، لشيفيلد يونايتد ضد مانشستر يونايتد في أغسطس 1992؟"
      },
      {
        "answer": "لويس سواريز",
        "playerName": "لويس سواريز",
        "points": 200,
        "question": "من كان هدّاف الدوري الإنجليزي الممتاز في موسم 2013-2014 برصيد 31 هدفًا مع ليفربول؟"
      },
      {
        "answer": "ساديو ماني",
        "playerName": "ساديو ماني",
        "points": 400,
        "question": "من سجّل أسرع هاتريك في تاريخ الدوري الإنجليزي الممتاز، خلال دقيقتين و56 ثانية لساوثهامبتون ضد أستون فيلا عام 2015؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/500px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg"
      },
      {
        "answer": "ديف بيسانت",
        "playerName": "ديف بيسانت",
        "points": 400,
        "question": "من حارس ويمبلدون الذي تصدى لركلة جزاء جون ألدريدج في نهائي كأس الاتحاد الإنجليزي عام 1988 ضد ليفربول، في أول تصدٍّ لركلة جزاء في تاريخ نهائيات البطولة؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Beasant.jpg"
      },
      {
        "answer": "آندي كول",
        "playerName": "آندي كول",
        "points": 600,
        "question": "من أول لاعب سجّل خمسة أهداف في مباراة واحدة بالدوري الإنجليزي الممتاز، لمانشستر يونايتد ضد إيبسويتش تاون عام 1995؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Andy_Cole_in_2014.jpg/500px-Andy_Cole_in_2014.jpg"
      },
      {
        "answer": "تشارلي جورج",
        "playerName": "تشارلي جورج",
        "points": 600,
        "question": "من سجّل هدف فوز أرسنال على ليفربول في الوقت الإضافي لنهائي كأس الاتحاد الإنجليزي عام 1971، ليكمل أرسنال ثنائية الدوري والكأس؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/01/Charlie_George_%281970%29.png"
      }
    ]
  },
  {
    "icon": "🎭",
    "id": "who-am-i",
    "name": "من أنا",
    "img": "https://static.vecteezy.com/system/resources/thumbnails/082/485/566/small/silhouette-of-a-person-s-head-with-a-question-mark-in-place-of-the-face-silhouette-illustration-anonymous-uncertainty-identity-question-confusion-searching-guessing-pic-png.png",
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
      },
      {
        "points": 200,
        "question": "أنا مهاجم فرنسي، الهدّاف التاريخي لأرسنال، فزت بكأس العالم 1998 ويورو 2000 مع منتخب بلادي، وبدوري أبطال أوروبا مع برشلونة عام 2009. من أنا؟",
        "answer": "تييري هنري",
        "playerName": "تييري هنري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "أنا لاعب وسط إيطالي، فزت بكأس العالم 2006، وبدوري أبطال أوروبا مع ميلان عامي 2003 و2007، ثم انتقلت إلى يوفنتوس مجانًا عام 2011 وفزت معه بالدوري أربع مرات متتالية. من أنا؟",
        "answer": "أندريا بيرلو",
        "playerName": "أندريا بيرلو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "أنا مهاجم سويدي، فزت بالحذاء الذهبي الأوروبي عام 2001 مع سيلتيك، وفي نهائي دوري أبطال أوروبا 2006 دخلت بديلًا مع برشلونة وصنعت هدفي الفوز على أرسنال. من أنا؟",
        "answer": "هنريك لارسون",
        "playerName": "هنريك لارسون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Henrik_Larsson_in_Jan_2014.jpg/500px-Henrik_Larsson_in_Jan_2014.jpg"
      },
      {
        "points": 400,
        "question": "أنا لاعب وسط وُلدت في البرازيل ومثّلت منتخب البرتغال، وفزت بدوري أبطال أوروبا مع ناديين مختلفين: بورتو عام 2004 وبرشلونة عام 2006. من أنا؟",
        "answer": "ديكو",
        "playerName": "ديكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg/500px-Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "أنا صانع ألعاب صربي، فزت بكأس أوروبا مع النجم الأحمر بلغراد عام 1991 رغم أنني أضعت ركلة ترجيح في النهائي، ثم فزت بدوري الأبطال مع أولمبيك مارسيليا عام 1993. من أنا؟",
        "answer": "دراغان ستويكوفيتش",
        "playerName": "دراغان ستويكوفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Dragan_Stojkovic_Piksi_2024.png/500px-Dragan_Stojkovic_Piksi_2024.png"
      },
      {
        "points": 600,
        "question": "أنا لاعب وسط غاني، قائد منتخب بلادي، فزت بدوري أبطال أوروبا مع أولمبيك مارسيليا عام 1993، واختيرت أفضل لاعب في أفريقيا ثلاث سنوات متتالية. من أنا؟",
        "answer": "عبيدي بيليه",
        "playerName": "عبيدي بيليه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/85/Abedi_Pele_2007.jpg"
      }
    ]
  },
  {
    "icon": "⭐",
    "id": "champions-league",
    "name": "دوري أبطال",
    "img": "https://1000logos.net/wp-content/uploads/2022/01/UEFA-Champions-League-logo.png",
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
      },
      {
        "points": 200,
        "question": "من صنع هدف غاريث بيل بمقصية خلفية لريال مدريد ضد ليفربول في نهائي دوري أبطال أوروبا 2018؟",
        "answer": "مارسيلو",
        "playerName": "مارسيلو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marcelo_Vieira_in_2022.jpg/500px-Marcelo_Vieira_in_2022.jpg"
      },
      {
        "points": 200,
        "question": "من صنع هدف كاي هافيرتز الذي منح تشيلسي الفوز على مانشستر سيتي في نهائي دوري أبطال أوروبا 2021؟",
        "answer": "ميسون ماونت",
        "playerName": "ميسون ماونت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Mason_Mount_-_2021-12-08_-_FC_Zenit_Saint_Petersburg_v_Chelsea_F.C.jpg/500px-Mason_Mount_-_2021-12-08_-_FC_Zenit_Saint_Petersburg_v_Chelsea_F.C.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدف تعادل مانشستر يونايتد الأول في الوقت بدل الضائع من نهائي دوري أبطال أوروبا 1999 ضد بايرن ميونخ؟",
        "answer": "تيدي شيرينغهام",
        "playerName": "تيدي شيرينغهام",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Teddy_Sheringham_-_53492983124_%28original%29.jpg/500px-Teddy_Sheringham_-_53492983124_%28original%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس مرمى ليفربول الذي صدّ ركلة أندريه شيفشينكو الحاسمة في ركلات ترجيح نهائي دوري أبطال أوروبا 2005 ضد ميلان؟",
        "answer": "يرزي دوديك",
        "playerName": "يرزي دوديك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Jerzy_Dudek_%28cropped%29.jpg/500px-Jerzy_Dudek_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الوحيد لهامبورغ في فوزه على يوفنتوس في نهائي كأس أوروبا عام 1983؟",
        "answer": "فيليكس ماغات",
        "playerName": "فيليكس ماغات",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Felix_Magath_-_Kicken_mit_Herz_2024_01.jpg/500px-Felix_Magath_-_Kicken_mit_Herz_2024_01.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل ركلة الترجيح الحاسمة لريد ستار بلغراد ضد أولمبيك مارسيليا في نهائي كأس أوروبا عام 1991؟",
        "answer": "داركو بانشيف",
        "playerName": "داركو بانشيف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/%D0%94%D0%B0%D1%80%D0%BA%D0%BE_%D0%9F%D0%B0%D0%BD%D1%87%D0%B5%D0%B2_2020.png/500px-%D0%94%D0%B0%D1%80%D0%BA%D0%BE_%D0%9F%D0%B0%D0%BD%D1%87%D0%B5%D0%B2_2020.png"
      }
    ]
  },
  {
    "icon": "🛤️",
    "id": "player-career",
    "name": "مسيرة لاعب",
    "img": "https://cdn.explorechannels.com/en/602/6026/transfermarkt.png",
    "questions": [
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كيلور نافاس",
        "points": 200,
        "playerName": "كيلور نافاس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Keylor_Navas_2018_%28cropped%29.jpg",
        "career": [
          {
            "fee": "انتقال حر",
            "from": "سابريسا",
            "season": "10/11",
            "to": "ألباسيتي"
          },
          {
            "fee": "إعارة (€150k)",
            "from": "ألباسيتي",
            "season": "11/12",
            "to": "ليفانتي"
          },
          {
            "fee": "نهاية إعارة",
            "from": "ليفانتي",
            "season": "12/13",
            "to": "ألباسيتي"
          },
          {
            "fee": "€150k",
            "from": "ألباسيتي",
            "season": "12/13",
            "to": "ليفانتي"
          },
          {
            "fee": "€10.00m",
            "from": "ليفانتي",
            "season": "14/15",
            "to": "ريال مدريد"
          },
          {
            "fee": "€15.00m",
            "from": "ريال مدريد",
            "season": "19/20",
            "to": "باريس سان جيرمان"
          },
          {
            "fee": "إعارة",
            "from": "باريس سان جيرمان",
            "season": "22/23",
            "to": "نوتنغهام فورست"
          },
          {
            "fee": "نهاية إعارة",
            "from": "نوتنغهام فورست",
            "season": "22/23",
            "to": "باريس سان جيرمان"
          },
          {
            "fee": "-",
            "from": "باريس سان جيرمان",
            "season": "24/25",
            "to": "بدون نادٍ"
          },
          {
            "fee": "-",
            "from": "بدون نادٍ",
            "season": "24/25",
            "to": "نيولز أولد بويز"
          },
          {
            "fee": "€1.63m",
            "from": "نيولز أولد بويز",
            "season": "25/26",
            "to": "بوماس أونام"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "لويس سواريز",
        "points": 200,
        "playerName": "لويس سواريز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Luis_Su%C3%A1rez_2026_%28cropped%29.jpg/500px-Luis_Su%C3%A1rez_2026_%28cropped%29.jpg",
        "career": [
          {
            "fee": "€800k",
            "from": "ناسيونال",
            "season": "06/07",
            "to": "غرونينغن"
          },
          {
            "fee": "€7.50m",
            "from": "غرونينغن",
            "season": "07/08",
            "to": "أياكس"
          },
          {
            "fee": "€26.50m",
            "from": "أياكس",
            "season": "10/11",
            "to": "ليفربول"
          },
          {
            "fee": "€81.72m",
            "from": "ليفربول",
            "season": "14/15",
            "to": "برشلونة"
          },
          {
            "fee": "€9.00m",
            "from": "برشلونة",
            "season": "20/21",
            "to": "أتلتيكو مدريد"
          },
          {
            "fee": "-",
            "from": "أتلتيكو مدريد",
            "season": "22/23",
            "to": "بدون نادٍ"
          },
          {
            "fee": "-",
            "from": "بدون نادٍ",
            "season": "22/23",
            "to": "ناسيونال"
          },
          {
            "fee": "انتقال حر",
            "from": "ناسيونال",
            "season": "23/24",
            "to": "غريميو"
          },
          {
            "fee": "انتقال حر",
            "from": "غريميو",
            "season": "23/24",
            "to": "إنتر ميامي"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "بول بوغبا",
        "points": 400,
        "playerName": "بول بوغبا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Paul_Pogba_Cannes_2025.jpg/500px-Paul_Pogba_Cannes_2025.jpg",
        "career": [
          {
            "fee": "انتقال حر",
            "from": "مانشستر يونايتد",
            "season": "12/13",
            "to": "يوفنتوس"
          },
          {
            "fee": "€105.00m",
            "from": "يوفنتوس",
            "season": "16/17",
            "to": "مانشستر يونايتد"
          },
          {
            "fee": "انتقال حر",
            "from": "مانشستر يونايتد",
            "season": "22/23",
            "to": "يوفنتوس"
          },
          {
            "fee": "-",
            "from": "يوفنتوس",
            "season": "24/25",
            "to": "بدون نادٍ"
          },
          {
            "fee": "-",
            "from": "بدون نادٍ",
            "season": "25/26",
            "to": "موناكو"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "إدغار دافيدز",
        "points": 400,
        "playerName": "إدغار دافيدز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Edgar_Davids_%28cropped%29.jpg/500px-Edgar_Davids_%28cropped%29.jpg",
        "career": [
          {
            "fee": "انتقال حر",
            "from": "أياكس",
            "season": "96/97",
            "to": "ميلان"
          },
          {
            "fee": "€8.00m",
            "from": "ميلان",
            "season": "97/98",
            "to": "يوفنتوس"
          },
          {
            "fee": "إعارة",
            "from": "يوفنتوس",
            "season": "03/04",
            "to": "برشلونة"
          },
          {
            "fee": "نهاية إعارة",
            "from": "برشلونة",
            "season": "03/04",
            "to": "يوفنتوس"
          },
          {
            "fee": "انتقال حر",
            "from": "يوفنتوس",
            "season": "04/05",
            "to": "إنتر ميلان"
          },
          {
            "fee": "انتقال حر",
            "from": "إنتر ميلان",
            "season": "05/06",
            "to": "توتنهام هوتسبير"
          },
          {
            "fee": "انتقال حر",
            "from": "توتنهام هوتسبير",
            "season": "06/07",
            "to": "أياكس"
          },
          {
            "fee": "-",
            "from": "أياكس",
            "season": "08/09",
            "to": "توقف مؤقت"
          },
          {
            "fee": "-",
            "from": "توقف مؤقت",
            "season": "10/11",
            "to": "كريستال بالاس"
          },
          {
            "fee": "-",
            "from": "كريستال بالاس",
            "season": "10/11",
            "to": "توقف مؤقت"
          },
          {
            "fee": "-",
            "from": "توقف مؤقت",
            "season": "12/13",
            "to": "بارنت"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كاخا كالادزه",
        "points": 600,
        "playerName": "كاخا كالادزه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Kakha_Kaladze_2021.png",
        "career": [
          {
            "fee": "€280k",
            "from": "دينامو تبليسي",
            "season": "97/98",
            "to": "دينامو كييف"
          },
          {
            "fee": "€16.00m",
            "from": "دينامو كييف",
            "season": "00/01",
            "to": "ميلان"
          },
          {
            "fee": "انتقال حر",
            "from": "ميلان",
            "season": "10/11",
            "to": "جنوى"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "غابرييل باتيستوتا",
        "points": 600,
        "playerName": "غابرييل باتيستوتا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/13/Omar_Batistuta_%282%29.jpg",
        "career": [
          {
            "fee": "انتقال حر",
            "from": "نيولز أولد بويز",
            "season": "89/90",
            "to": "ريفر بليت"
          },
          {
            "fee": "انتقال حر",
            "from": "ريفر بليت",
            "season": "90/91",
            "to": "بوكا جونيورز"
          },
          {
            "fee": "€2.50m",
            "from": "بوكا جونيورز",
            "season": "91/92",
            "to": "فيورنتينا"
          },
          {
            "fee": "€36.20m",
            "from": "فيورنتينا",
            "season": "00/01",
            "to": "روما"
          },
          {
            "fee": "إعارة",
            "from": "روما",
            "season": "02/03",
            "to": "إنتر ميلان"
          },
          {
            "fee": "نهاية إعارة",
            "from": "إنتر ميلان",
            "season": "02/03",
            "to": "روما"
          },
          {
            "fee": "انتقال حر",
            "from": "روما",
            "season": "03/04",
            "to": "العربي"
          }
        ]
      },
      {
        "answer": "كريستيانو رونالدو",
        "career": [
          {
            "fee": "€19.00m",
            "from": "سبورتينغ لشبونة",
            "season": "03/04",
            "to": "مانشستر يونايتد"
          },
          {
            "fee": "€94.00m",
            "from": "مانشستر يونايتد",
            "season": "09/10",
            "to": "ريال مدريد"
          },
          {
            "fee": "€117.00m",
            "from": "ريال مدريد",
            "season": "18/19",
            "to": "يوفنتوس"
          },
          {
            "fee": "€17.00m",
            "from": "يوفنتوس",
            "season": "21/22",
            "to": "مانشستر يونايتد"
          },
          {
            "fee": "-",
            "from": "مانشستر يونايتد",
            "season": "22/23",
            "to": "بدون نادٍ"
          },
          {
            "fee": "انتقال حر",
            "from": "بدون نادٍ",
            "season": "22/23",
            "to": "النصر"
          }
        ],
        "playerName": "كريستيانو رونالدو",
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "answer": "نيمار",
        "career": [
          {
            "fee": "€88.20m",
            "from": "سانتوس",
            "season": "13/14",
            "to": "برشلونة"
          },
          {
            "fee": "€222.00m",
            "from": "برشلونة",
            "season": "17/18",
            "to": "باريس سان جيرمان"
          },
          {
            "fee": "€90.00m",
            "from": "باريس سان جيرمان",
            "season": "23/24",
            "to": "الهلال"
          },
          {
            "fee": "انتقال حر",
            "from": "الهلال",
            "season": "24/25",
            "to": "سانتوس"
          }
        ],
        "playerName": "نيمار",
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg"
      },
      {
        "answer": "أنخيل دي ماريا",
        "career": [
          {
            "fee": "-",
            "from": "روزاريو سنترال",
            "season": "07/08",
            "to": "بنفيكا"
          },
          {
            "fee": "€33.00m",
            "from": "بنفيكا",
            "season": "10/11",
            "to": "ريال مدريد"
          },
          {
            "fee": "€75.00m",
            "from": "ريال مدريد",
            "season": "14/15",
            "to": "مانشستر يونايتد"
          },
          {
            "fee": "€63.00m",
            "from": "مانشستر يونايتد",
            "season": "15/16",
            "to": "باريس سان جيرمان"
          },
          {
            "fee": "انتقال حر",
            "from": "باريس سان جيرمان",
            "season": "22/23",
            "to": "يوفنتوس"
          },
          {
            "fee": "انتقال حر",
            "from": "يوفنتوس",
            "season": "23/24",
            "to": "بنفيكا"
          },
          {
            "fee": "انتقال حر",
            "from": "بنفيكا",
            "season": "25/26",
            "to": "روزاريو سنترال"
          }
        ],
        "playerName": "أنخيل دي ماريا",
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg"
      },
      {
        "answer": "أنطوان غريزمان",
        "career": [
          {
            "fee": "€30.00m",
            "from": "ريال سوسيداد",
            "season": "14/15",
            "to": "أتلتيكو مدريد"
          },
          {
            "fee": "€120.00m",
            "from": "أتلتيكو مدريد",
            "season": "19/20",
            "to": "برشلونة"
          },
          {
            "fee": "إعارة (€10.00m)",
            "from": "برشلونة",
            "season": "21/22",
            "to": "أتلتيكو مدريد"
          },
          {
            "fee": "€20.00m",
            "from": "برشلونة",
            "season": "22/23",
            "to": "أتلتيكو مدريد"
          }
        ],
        "playerName": "أنطوان غريزمان",
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg"
      },
      {
        "answer": "صامويل إيتو",
        "career": [
          {
            "fee": "إعارة",
            "from": "ريال مدريد",
            "season": "97/98",
            "to": "إسبانيول"
          },
          {
            "fee": "نهاية إعارة",
            "from": "إسبانيول",
            "season": "98/99",
            "to": "ريال مدريد"
          },
          {
            "fee": "إعارة",
            "from": "ريال مدريد",
            "season": "99/00",
            "to": "ريال مايوركا"
          },
          {
            "fee": "-",
            "from": "ريال مدريد",
            "season": "00/01",
            "to": "ريال مايوركا"
          },
          {
            "fee": "€27.00m",
            "from": "ريال مايوركا",
            "season": "04/05",
            "to": "برشلونة"
          },
          {
            "fee": "€20.00m",
            "from": "برشلونة",
            "season": "09/10",
            "to": "إنتر ميلان"
          },
          {
            "fee": "€27.00m",
            "from": "إنتر ميلان",
            "season": "11/12",
            "to": "أنجي محج قلعة"
          },
          {
            "fee": "انتقال حر",
            "from": "أنجي محج قلعة",
            "season": "13/14",
            "to": "تشيلسي"
          },
          {
            "fee": "انتقال حر",
            "from": "تشيلسي",
            "season": "14/15",
            "to": "إيفرتون"
          },
          {
            "fee": "-",
            "from": "إيفرتون",
            "season": "14/15",
            "to": "سامبدوريا"
          },
          {
            "fee": "انتقال حر",
            "from": "سامبدوريا",
            "season": "15/16",
            "to": "أنطاليا سبور"
          },
          {
            "fee": "انتقال حر",
            "from": "أنطاليا سبور",
            "season": "17/18",
            "to": "قونيا سبور"
          },
          {
            "fee": "انتقال حر",
            "from": "قونيا سبور",
            "season": "18/19",
            "to": "قطر"
          }
        ],
        "playerName": "صامويل إيتو",
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg"
      },
      {
        "answer": "دافيد تريزيغيه",
        "career": [
          {
            "fee": "-",
            "from": "بلاتينسي",
            "season": "95/96",
            "to": "موناكو"
          },
          {
            "fee": "€23.00m",
            "from": "موناكو",
            "season": "00/01",
            "to": "يوفنتوس"
          },
          {
            "fee": "انتقال حر",
            "from": "يوفنتوس",
            "season": "10/11",
            "to": "هيركوليس"
          },
          {
            "fee": "انتقال حر",
            "from": "هيركوليس",
            "season": "11/12",
            "to": "بني ياس"
          },
          {
            "fee": "انتقال حر",
            "from": "بني ياس",
            "season": "11/12",
            "to": "ريفر بليت"
          },
          {
            "fee": "إعارة",
            "from": "ريفر بليت",
            "season": "13/14",
            "to": "نيولز أولد بويز"
          },
          {
            "fee": "نهاية إعارة",
            "from": "نيولز أولد بويز",
            "season": "14/15",
            "to": "ريفر بليت"
          },
          {
            "fee": "انتقال حر",
            "from": "ريفر بليت",
            "season": "14/15",
            "to": "بوني سيتي"
          }
        ],
        "playerName": "دافيد تريزيغيه",
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg/500px-David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg"
      }
    ]
  },
  {
    "icon": "🔢",
    "id": "player-number",
    "name": "رقم لاعب",
    "img": "https://images.fineartamerica.com/images/artworkimages/medium/3/vibrant-soccer-jersey-no-10-joanna-redesiuk-transparent.png",
    "questions": [
      {
        "question": "ما رقم القميص الذي ارتداه رونالدو «الظاهرة» في موسمه الأول مع ريال مدريد 2002-2003، قبل أن يأخذ الرقم 9؟",
        "answer": "11",
        "points": 200,
        "playerName": "رونالدو الظاهرة",
        "playerImg": "https://centrecircleshirts.com/cdn/shop/files/IMG_4818.jpg?v=1771357267&width=533"
      },
      {
        "question": "ما أول رقم قميص ارتداه ليونيل ميسي مع الفريق الأول لبرشلونة عند ظهوره عام 2004؟",
        "answer": "30",
        "points": 200,
        "playerName": "ليونيل ميسي",
        "playerImg": "https://cdn.ecommercedns.uk/files/5/268465/7/53853387/002879-f.jpg"
      },
      {
        "question": "ما رقم قميص أندريس إنييستا مع منتخب إسبانيا في كأس العالم 2010؟",
        "answer": "6",
        "points": 400,
        "playerName": "أندريس إنييستا",
        "playerImg": "https://lm-trikots.com/cdn/shop/files/EED3CDC5-1A1B-4D5E-B40C-FF31C8795622.jpg?v=1788856971&width=1200"
      },
      {
        "question": "ما رقم القميص الذي ارتداه رونالدينيو مع ميلان بعد انتقاله من برشلونة عام 2008؟",
        "answer": "80",
        "points": 400,
        "playerName": "رونالدينيو",
        "playerImg": "https://doublekick.shop/cdn/shop/files/0E029E0D-0FA8-4C87-86CE-E5E9DAA1B27F.jpg"
      },
      {
        "question": "ما رقم القميص الذي ارتداه رونالدو «الظاهرة» مع ميلان عند انضمامه إليه عام 2007؟",
        "answer": "99",
        "points": 600,
        "playerName": "رونالدو الظاهرة",
        "playerImg": "https://thejerseyculture.com/cdn/shop/files/ronaldo-nazario-ac-milan-2006-2007-retro-jersey-trikot-maillot.jpg?v=1745104110"
      },
      {
        "question": "ما رقم القميص الشهير الذي ارتداه المهاجم التشيلي إيفان زامورانو مع إنتر ميلان، وكيف كان مكتوبًا على ظهره؟",
        "answer": "18، وكان مكتوبًا بصيغة 1+8 لأن الرقم 9 كان مع رونالدو",
        "points": 600,
        "playerName": "إيفان زامورانو",
        "playerImg": "https://saturdaysfootball.com/cdn/shop/products/2D9A0605_3ea7d516-c862-4971-8acb-d1a987039650.jpg?v=1675095856&width=960"
      },
      {
        "answer": "23",
        "playerName": "ديفيد بيكهام",
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه ديفيد بيكهام مع ريال مدريد بعد انتقاله من مانشستر يونايتد عام 2003، لأن الرقم 7 كان مع راؤول؟",
        "playerImg": "https://vicefootballstore.com/cdn/shop/files/4_5bd615df-1515-4ea9-a093-eace989d70a1.jpg?v=1778667781&width=1346"
      },
      {
        "answer": "15",
        "playerName": "محمد صلاح",
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه محمد صلاح مع تشيلسي عند انضمامه إليه عام 2014؟",
        "playerImg": "https://www.soccerfollowers.org/images/Chelsea/Chelsea-14-15-M-SALAH-15-Home-Soccer-Jersey.jpg"
      },
      {
        "answer": "19",
        "playerName": "لوكا مودريتش",
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه لوكا مودريتش في موسمه الأول مع ريال مدريد 2012-2013، قبل أن يأخذ الرقم 10؟",
        "playerImg": "https://static.futbolfactory.es/products/173681_1.jpg"
      },
      {
        "answer": "6",
        "playerName": "تييري هنري",
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه تييري هنري مع يوفنتوس في فترته القصيرة بإيطاليا عام 1999؟",
        "playerImg": "https://www.le7sorelle.it/cdn/shop/files/0b75f26ee463024eb711431a51baa053.jpg?v=1769969752&width=1100"
      },
      {
        "answer": "9",
        "playerName": "خورخي كامبوس",
        "points": 600,
        "question": "حارس مرمى المكسيك خورخي كامبوس اشتهر بقمصانه الملونة، لكن ما الرقم الغريب على حارس الذي ارتداه في كأس العالم 1994؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Jorge_Campos_in_2016.jpg/500px-Jorge_Campos_in_2016.jpg"
      },
      {
        "answer": "1",
        "playerName": "أوسفالدو أرديليس",
        "points": 600,
        "question": "في كأس العالم 1982 وُزّعت أرقام منتخب الأرجنتين أبجديًا تقريبًا، فما الرقم الذي ارتداه لاعب الوسط أوسفالدو أرديليس؟",
        "playerImg": "https://cdn1.uksoccershop.com/images/cache/oa0005_1_29092025-650x0.jpg"
      }
    ]
  },
  {
    "icon": "🇩🇪",
    "id": "german-league",
    "name": "دوري ألماني",
    "img": "https://logospng.org/download/bundesliga/logo-bundesliga-2048.png",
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
      },
      {
        "answer": "فيردر بريمن",
        "points": 200,
        "question": "أي نادٍ فاز بلقب الدوري الألماني في موسم 2003-2004 بقيادة المدرب توماس شاف؟"
      },
      {
        "answer": "نيكلاس فولكروغ (فيردر بريمن) وكريستوفر نكونكو (لايبزيغ)",
        "points": 200,
        "question": "لاعبان تقاسما لقب هدّاف الدوري الألماني في موسم 2022-2023 برصيد 16 هدفًا لكل منهما: من هما؟"
      },
      {
        "answer": "فيليكس ماغات",
        "playerName": "فيليكس ماغات",
        "points": 400,
        "question": "من كان مدرب فولفسبورغ الفائز بلقب الدوري الألماني الوحيد في تاريخ النادي موسم 2008-2009؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Felix_Magath_-_Kicken_mit_Herz_2024_01.jpg/500px-Felix_Magath_-_Kicken_mit_Herz_2024_01.jpg"
      },
      {
        "answer": "كولن",
        "points": 400,
        "question": "أي نادٍ فاز بأول نسخة من الدوري الألماني «البوندسليغا» في موسم 1963-1964؟"
      },
      {
        "answer": "تيمو كونييتزكا",
        "playerName": "تيمو كونييتزكا",
        "points": 600,
        "question": "من سجّل أول هدف في تاريخ البوندسليغا، لبوروسيا دورتموند ضد فيردر بريمن في الدقيقة الأولى من موسم 1963-1964؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Timo_Konietzka_Brunner_Fasnacht_2012.JPG/500px-Timo_Konietzka_Brunner_Fasnacht_2012.JPG"
      },
      {
        "answer": "تيمو هيلدبراند",
        "playerName": "تيمو هيلدبراند",
        "points": 600,
        "question": "من حارس شتوتغارت صاحب أطول سلسلة دون استقبال هدف في تاريخ البوندسليغا، بواقع 884 دقيقة عام 2003؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Timo_Hildebrand_%E2%80%93_Tag_der_Legenden_2016_02.jpg/500px-Timo_Hildebrand_%E2%80%93_Tag_der_Legenden_2016_02.jpg"
      }
    ]
  },
  {
    "icon": "👑",
    "id": "legends",
    "name": "أساطير",
    "img": "https://pngimg.com/uploads/golden_cup/golden_cup_PNG14571.png",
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
      },
      {
        "points": 200,
        "question": "من جناح منتخب البرازيل الذي قاده للفوز بكأس العالم 1962 بعد إصابة بيليه، وتقاسم لقب هدّاف البطولة؟",
        "answer": "غارينشا",
        "playerName": "غارينشا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Manoel_Francisco_dos_Santos-Garrincha.jpg/500px-Manoel_Francisco_dos_Santos-Garrincha.jpg"
      },
      {
        "points": 200,
        "question": "من قائد بايرن ميونخ الذي قاده للفوز بكأس أوروبا ثلاث مرات متتالية أعوام 1974 و1975 و1976، ولُقّب بـ«القيصر»؟",
        "answer": "فرانز بيكنباور",
        "playerName": "فرانز بيكنباور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Franz_Beckenbauer_%281975%29.jpg/500px-Franz_Beckenbauer_%281975%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول حارس مرمى يفوز بالكرة الذهبية، وكان ذلك عام 1963؟",
        "answer": "ليف ياشين، حارس الاتحاد السوفيتي ودينامو موسكو",
        "playerName": "ليف ياشين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LevYashin.JPG/500px-LevYashin.JPG"
      },
      {
        "points": 400,
        "question": "من المهاجم البرتغالي الذي سجّل أربعة أهداف ضد كوريا الشمالية في ربع نهائي كأس العالم 1966، بعد تأخر منتخبه بثلاثة أهداف؟",
        "answer": "أوزيبيو",
        "playerName": "أوزيبيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Eusebio_en_1973.jpg/500px-Eusebio_en_1973.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم المجري الذي سجّل 11 هدفًا في كأس العالم 1954، قبل أن يخسر منتخبه النهائي أمام ألمانيا الغربية؟",
        "answer": "ساندور كوتشيش",
        "playerName": "ساندور كوتشيش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/69/Kocsis_S%C3%A1ndor_Fortepan_261526.jpg/500px-Kocsis_S%C3%A1ndor_Fortepan_261526.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز الاتحاد السوفيتي على يوغوسلافيا في الوقت الإضافي لنهائي أول بطولة أمم أوروبا عام 1960؟",
        "answer": "فيكتور بونيدلنيك",
        "playerName": "فيكتور بونيدلنيك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ponedelnik.jpg/500px-Ponedelnik.jpg"
      }
    ]
  },
  {
    "icon": "📋",
    "id": "lineup",
    "name": "التشكيلة",
    "img": "https://static.vecteezy.com/system/resources/thumbnails/080/770/908/small/3d-football-formation-tactical-coaching-board-icon-png.png",
    "questions": [
      {
        "answer": "فابيان بارتيز",
        "points": 200,
        "question": "من كان حارس مرمى منتخب فرنسا الأساسي في نهائي كأس العالم 2006 ضد إيطاليا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "فابيان بارتيز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Fabien_Barthez_at_OM.jpg",
        "lineupTitle": "تشكيلة فرنسا في نهائي كأس العالم 2006",
        "lineup": [
          "؟؟؟",
          "ويلي سانيول",
          "ليليان تورام",
          "ويليام غالاس",
          "إريك أبيدال",
          "فرانك ريبيري",
          "باتريك فييرا",
          "كلود ماكيليلي",
          "فلوران مالودا",
          "زين الدين زيدان",
          "تييري هنري"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            82,
            38
          ],
          [
            62,
            55
          ],
          [
            38,
            55
          ],
          [
            18,
            38
          ],
          [
            50,
            35
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "ويلي سانيول": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Willy_Sagnol_2007.jpg/330px-Willy_Sagnol_2007.jpg",
          "ليليان تورام": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Lilian_Thuram_-_001.jpg/330px-Lilian_Thuram_-_001.jpg",
          "ويليام غالاس": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/William_Gallas.jpg/330px-William_Gallas.jpg",
          "إريك أبيدال": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/%C3%89ric_Abidal_-_001.jpg/250px-%C3%89ric_Abidal_-_001.jpg",
          "فرانك ريبيري": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Franck_Ribery_2008.jpg/330px-Franck_Ribery_2008.jpg",
          "باتريك فييرا": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Patrick_Vieira_-_Inter_Mailand_%281%29.jpg/330px-Patrick_Vieira_-_Inter_Mailand_%281%29.jpg",
          "كلود ماكيليلي": "https://upload.wikimedia.org/wikipedia/commons/0/03/Claude_Mak%C3%A9l%C3%A9l%C3%A9.jpg",
          "فلوران مالودا": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Florent_Malouda_18-10-2008_1.jpg/330px-Florent_Malouda_18-10-2008_1.jpg",
          "زين الدين زيدان": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Zinedine_zidane_wcf_2006-edit.jpg/330px-Zinedine_zidane_wcf_2006-edit.jpg",
          "تييري هنري": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Thierry_Henry.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Thierry_Henry.jpg"
        }
      },
      {
        "answer": "نيكولاس تاغليافيكو",
        "points": 200,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب الأرجنتين في نهائي كأس العالم 2022 ضد فرنسا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "نيكولاس تاغليافيكو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg/500px-Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg",
        "lineupTitle": "تشكيلة الأرجنتين في نهائي كأس العالم 2022",
        "lineup": [
          "إيميليانو مارتينيز",
          "ناهويل مولينا",
          "كريستيان روميرو",
          "نيكولاس أوتامندي",
          "؟؟؟",
          "رودريغو دي بول",
          "إنزو فرنانديز",
          "أليكسيس ماك أليستر",
          "ليونيل ميسي",
          "خوليان ألفاريز",
          "أنخيل دي ماريا"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            68,
            50
          ],
          [
            50,
            58
          ],
          [
            32,
            50
          ],
          [
            82,
            25
          ],
          [
            50,
            16
          ],
          [
            18,
            25
          ]
        ],
        "lineupImgs": {
          "إيميليانو مارتينيز": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Emiliano_Mart%C3%ADnez_vs_Colombia%2C_1-2-2022.jpg/330px-Emiliano_Mart%C3%ADnez_vs_Colombia%2C_1-2-2022.jpg",
          "ناهويل مولينا": "https://upload.wikimedia.org/wikipedia/commons/6/69/Nahuel_Molina_WC2022.jpg",
          "كريستيان روميرو": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Cristian_Romero_WC2022.jpg/330px-Cristian_Romero_WC2022.jpg",
          "نيكولاس أوتامندي": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Nicol%C3%A1s_Otamendi_Copa_del_Mundo_2022.jpg/330px-Nicol%C3%A1s_Otamendi_Copa_del_Mundo_2022.jpg",
          "رودريغو دي بول": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Rodrigo_de_Paul_%282022%29.jpg/330px-Rodrigo_de_Paul_%282022%29.jpg",
          "إنزو فرنانديز": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Enzo_Fern%C3%A1ndez_WC2022.jpg/330px-Enzo_Fern%C3%A1ndez_WC2022.jpg",
          "أليكسيس ماك أليستر": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/49/Alexis_Mac_Allister_WC_2022.jpg/330px-Alexis_Mac_Allister_WC_2022.jpg",
          "ليونيل ميسي": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg/330px-Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg",
          "خوليان ألفاريز": "https://upload.wikimedia.org/wikipedia/commons/0/03/Argentina_national_football_team_-_2_-_2022_%28Juli%C3%A1n_%C3%81lvarez%29.jpg",
          "أنخيل دي ماريا": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/250px-NIG-ARG_%285%29.jpg"
        }
      },
      {
        "answer": "ستيف فينان",
        "points": 400,
        "question": "من كان الظهير الأيمن الأساسي لليفربول في نهائي دوري أبطال أوروبا 2005 ضد ميلان؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "ستيف فينان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/04/Finnan.jpg",
        "lineupTitle": "تشكيلة ليفربول في نهائي دوري أبطال أوروبا 2005",
        "lineup": [
          "يرزي دوديك",
          "؟؟؟",
          "جيمي كاراغر",
          "سامي هيبيا",
          "جيمي تراوري",
          "لويس غارسيا",
          "ستيفن جيرارد",
          "تشابي ألونسو",
          "يون آرنه ريسه",
          "هاري كيويل",
          "ميلان باروش"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            82,
            44
          ],
          [
            62,
            52
          ],
          [
            38,
            52
          ],
          [
            18,
            44
          ],
          [
            50,
            31
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "يرزي دوديك": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Jerzy_Dudek_2006_%28rotated_and_cropped%29.jpg/330px-Jerzy_Dudek_2006_%28rotated_and_cropped%29.jpg",
          "جيمي كاراغر": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Jamie_Carragher_2005.jpg/330px-Jamie_Carragher_2005.jpg",
          "سامي هيبيا": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Hyypia.jpg/330px-Hyypia.jpg",
          "لويس غارسيا": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Luis_Garcia_Sanz_2010.jpg/330px-Luis_Garcia_Sanz_2010.jpg",
          "ستيفن جيرارد": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Steven_Gerrard_2006.jpg/330px-Steven_Gerrard_2006.jpg",
          "تشابي ألونسو": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Xabi_Alonso_2007.jpg/330px-Xabi_Alonso_2007.jpg",
          "يون آرنه ريسه": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Riise_in_Liverpool_FC.jpg/330px-Riise_in_Liverpool_FC.jpg",
          "هاري كيويل": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Harry_Kewell.jpg/330px-Harry_Kewell.jpg",
          "ميلان باروش": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Milan_Baros.JPG/330px-Milan_Baros.JPG"
        }
      },
      {
        "answer": "لوكا توني",
        "points": 400,
        "question": "من كان المهاجم الصريح الأساسي لمنتخب إيطاليا في نهائي كأس العالم 2006 ضد فرنسا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "لوكا توني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg/500px-FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg",
        "lineupTitle": "تشكيلة إيطاليا في نهائي كأس العالم 2006",
        "lineup": [
          "جانلويجي بوفون",
          "جانلوكا زامبروتا",
          "فابيو كانافارو",
          "ماركو ماتيراتزي",
          "فابيو غروسو",
          "ماورو كامورانيزي",
          "جينارو غاتوزو",
          "أندريا بيرلو",
          "سيموني بيروتا",
          "فرانشيسكو توتي",
          "؟؟؟"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            82,
            44
          ],
          [
            62,
            52
          ],
          [
            38,
            52
          ],
          [
            18,
            44
          ],
          [
            50,
            31
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "جانلويجي بوفون": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gianluigi_Buffon.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gianluigi_Buffon.jpg",
          "جانلوكا زامبروتا": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gianluca_Zambrotta.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gianluca_Zambrotta.jpg",
          "فابيو كانافارو": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Fabio_Cannavaro_in_world_cup_2006.jpg/330px-Fabio_Cannavaro_in_world_cup_2006.jpg",
          "ماركو ماتيراتزي": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Club_Am%C3%A9rica_v_Inter_Milan_-_2009_-_Marco_Materazzi_%28edited%29.jpg/330px-Club_Am%C3%A9rica_v_Inter_Milan_-_2009_-_Marco_Materazzi_%28edited%29.jpg",
          "فابيو غروسو": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Fabio_Grosso.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Fabio_Grosso.jpg",
          "ماورو كامورانيزي": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mauro_Camoranesi_2010.jpg/330px-Mauro_Camoranesi_2010.jpg",
          "جينارو غاتوزو": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gennaro_Gattuso.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Gennaro_Gattuso.jpg",
          "أندريا بيرلو": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Andrea_Pirlo_in_2008.jpg/330px-Andrea_Pirlo_in_2008.jpg",
          "سيموني بيروتا": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Simone_Perrotta_-_Italia_-_2006_FIFA_World_Cup.jpg/250px-Simone_Perrotta_-_Italia_-_2006_FIFA_World_Cup.jpg",
          "فرانشيسكو توتي": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Francesco_Totti.jpg/330px-Italy_vs_France_-_FIFA_World_Cup_2006_final_-_Francesco_Totti.jpg"
        }
      },
      {
        "answer": "أندرياس بريمه",
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب ألمانيا الغربية في نهائي كأس العالم 1990 ضد الأرجنتين، وسجل هدف الفوز من ركلة جزاء؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "أندرياس بريمه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/65/Andreas_Brehme_2008.jpg",
        "lineupTitle": "تشكيلة ألمانيا الغربية في نهائي كأس العالم 1990",
        "lineup": [
          "بودو إيلغنر",
          "توماس برتهولد",
          "غيدو بوخفالد",
          "يورغن كولر",
          "كلاوس أوغنتالر",
          "؟؟؟",
          "توماس هاسلر",
          "لوتار ماتيوس",
          "بيير ليتبارسكي",
          "رودي فولر",
          "يورغن كلينسمان"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            86,
            67
          ],
          [
            68,
            74
          ],
          [
            50,
            78
          ],
          [
            32,
            74
          ],
          [
            14,
            67
          ],
          [
            72,
            46
          ],
          [
            50,
            54
          ],
          [
            28,
            46
          ],
          [
            64,
            19
          ],
          [
            36,
            19
          ]
        ],
        "lineupImgs": {
          "بودو إيلغنر": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Bodo_Illgner.jpg/330px-Bodo_Illgner.jpg",
          "توماس برتهولد": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Thomas_Berthold_2014.JPG/250px-Thomas_Berthold_2014.JPG",
          "غيدو بوخفالد": "https://upload.wikimedia.org/wikipedia/commons/5/58/Guido_Buchwald_cropped.jpg",
          "يورغن كولر": "https://upload.wikimedia.org/wikipedia/commons/1/10/J%C3%BCrgen_Kohler_2005.jpg",
          "كلاوس أوغنتالر": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Klaus_Augenthaler.jpg/330px-Klaus_Augenthaler.jpg",
          "توماس هاسلر": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/ThomasHaessler.jpg/330px-ThomasHaessler.jpg",
          "لوتار ماتيوس": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Lothar_Matth%C3%A4us_1995.jpg/330px-Lothar_Matth%C3%A4us_1995.jpg",
          "بيير ليتبارسكي": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Germany_v_chile_1982_02.jpg/330px-Germany_v_chile_1982_02.jpg",
          "رودي فولر": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Rudi_Voeller_Stadtbuch_%28cropped%29.jpg",
          "يورغن كلينسمان": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Bundesarchiv_Bild_183-1989-0419-044%2C_Uefa-Cup%2C_Dynamo_Dresden_-_VFB_Stuttgart_1-1.jpg/330px-Bundesarchiv_Bild_183-1989-0419-044%2C_Uefa-Cup%2C_Dynamo_Dresden_-_VFB_Stuttgart_1-1.jpg"
        }
      },
      {
        "answer": "إدوين فان دير سار",
        "points": 600,
        "question": "من كان حارس مرمى أياكس الأساسي في نهائي دوري أبطال أوروبا 1995 ضد ميلان؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "playerName": "إدوين فان دير سار",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Van_der_Sar.png/500px-Van_der_Sar.png",
        "lineupTitle": "تشكيلة أياكس في نهائي دوري أبطال أوروبا 1995",
        "lineup": [
          "؟؟؟",
          "ميشائيل رايزيغر",
          "داني بليند",
          "فرانك ريكارد",
          "فرانك دي بور",
          "كلارنس سيدورف",
          "إدغار دافيدز",
          "رونالد دي بور",
          "فينيدي جورج",
          "ياري ليتمانن",
          "مارك أوفرمارس"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            75,
            72
          ],
          [
            50,
            77
          ],
          [
            50,
            63
          ],
          [
            25,
            72
          ],
          [
            64,
            50
          ],
          [
            36,
            50
          ],
          [
            70,
            26
          ],
          [
            86,
            40
          ],
          [
            50,
            15
          ],
          [
            14,
            40
          ]
        ],
        "lineupImgs": {
          "ميشائيل رايزيغر": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Michael_Reiziger.JPG/330px-Michael_Reiziger.JPG",
          "داني بليند": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/Aankomst_Ajax_op_Schiphol_na_finale_Europa_Cup_II_in_Straatsburg_Danny_Blind%2C_Bestanddeelnr_934-2465.jpg/330px-Aankomst_Ajax_op_Schiphol_na_finale_Europa_Cup_II_in_Straatsburg_Danny_Blind%2C_Bestanddeelnr_934-2465.jpg",
          "فرانك ريكارد": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Frank_Rijkaard_1988_crop.jpg",
          "فرانك دي بور": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/De_kist_wordt_naar_het_graf_gedragen%2C_Bestanddeelnr_934-4731_%28Frank_de_Boer_cropped%29.jpg/330px-De_kist_wordt_naar_het_graf_gedragen%2C_Bestanddeelnr_934-4731_%28Frank_de_Boer_cropped%29.jpg",
          "كلارنس سيدورف": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Clarence_Seedorf_Emirates_Cup_2010.jpg/330px-Clarence_Seedorf_Emirates_Cup_2010.jpg",
          "إدغار دافيدز": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Edgar_Davids_2008.jpg",
          "رونالد دي بور": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Ronald_de_Boer%2C_Bestanddeelnr_934-4783.jpg/330px-Ronald_de_Boer%2C_Bestanddeelnr_934-4783.jpg",
          "ياري ليتمانن": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Jari_Litmanen.jpg/330px-Jari_Litmanen.jpg",
          "مارك أوفرمارس": "https://upload.wikimedia.org/wikipedia/commons/2/20/Marc_Overmars.jpg"
        }
      },
      {
        "points": 200,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب إسبانيا في نهائي كأس العالم 2010 ضد هولندا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "خوان كابديفيلا",
        "playerName": "خوان كابديفيلا",
        "lineupTitle": "تشكيلة إسبانيا في نهائي كأس العالم 2010",
        "lineup": [
          "إيكر كاسياس",
          "سيرخيو راموس",
          "جيرارد بيكيه",
          "كارليس بويول",
          "؟؟؟",
          "سيرخيو بوسكيتس",
          "تشابي ألونسو",
          "تشافي هيرنانديز",
          "أندريس إنييستا",
          "بيدرو رودريغيز",
          "دافيد فيا"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            62,
            56
          ],
          [
            38,
            56
          ],
          [
            50,
            42
          ],
          [
            68,
            28
          ],
          [
            24,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "إيكر كاسياس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/500px-Iker-Casillas-SportsTrade-2021-cropped.jpg",
          "سيرخيو راموس": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
          "جيرارد بيكيه": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg",
          "كارليس بويول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg",
          "سيرخيو بوسكيتس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg/500px-Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg",
          "تشابي ألونسو": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg",
          "تشافي هيرنانديز": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg",
          "أندريس إنييستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
          "بيدرو رودريغيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Bar%C3%A7a_-_Napoli_-_20140806_-_Pedro_Rodriguez_%28cropped%29.jpg/500px-Bar%C3%A7a_-_Napoli_-_20140806_-_Pedro_Rodriguez_%28cropped%29.jpg",
          "دافيد فيا": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Joan_Capdevila_2013_Catalonia.jpg/500px-Joan_Capdevila_2013_Catalonia.jpg"
      },
      {
        "points": 200,
        "question": "من لعب قلبَ دفاع أساسيًا لبرشلونة بجانب جيرارد بيكيه في نهائي دوري أبطال أوروبا 2011 ضد مانشستر يونايتد، رغم أنه لاعب وسط أصلًا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "خافيير ماسكيرانو",
        "playerName": "خافيير ماسكيرانو",
        "lineupTitle": "تشكيلة برشلونة في نهائي دوري أبطال أوروبا 2011",
        "lineup": [
          "فيكتور فالديز",
          "داني ألفيس",
          "؟؟؟",
          "جيرارد بيكيه",
          "إريك أبيدال",
          "سيرخيو بوسكيتس",
          "تشافي هيرنانديز",
          "أندريس إنييستا",
          "بيدرو رودريغيز",
          "ليونيل ميسي",
          "دافيد فيا"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            50,
            58
          ],
          [
            68,
            44
          ],
          [
            32,
            44
          ],
          [
            82,
            24
          ],
          [
            50,
            18
          ],
          [
            18,
            24
          ]
        ],
        "lineupImgs": {
          "فيكتور فالديز": "https://upload.wikimedia.org/wikipedia/commons/4/4d/V%C3%ADctor_Vald%C3%A9s_%282010%29.jpg",
          "داني ألفيس": "https://upload.wikimedia.org/wikipedia/commons/d/dd/07_07_2019_Final_da_Copa_Am%C3%A9rica_2019_%2848226649586%29_%28cropped%29.jpg",
          "جيرارد بيكيه": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg",
          "إريك أبيدال": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/%C3%89ric_Abidal_-_001.jpg/500px-%C3%89ric_Abidal_-_001.jpg",
          "سيرخيو بوسكيتس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg/500px-Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg",
          "تشافي هيرنانديز": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg",
          "أندريس إنييستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
          "بيدرو رودريغيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Bar%C3%A7a_-_Napoli_-_20140806_-_Pedro_Rodriguez_%28cropped%29.jpg/500px-Bar%C3%A7a_-_Napoli_-_20140806_-_Pedro_Rodriguez_%28cropped%29.jpg",
          "ليونيل ميسي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
          "دافيد فيا": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg/500px-Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان لاعب الوسط الأساسي لمنتخب البرازيل بجانب جيلبرتو سيلفا في نهائي كأس العالم 2002 ضد ألمانيا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كليبرسون",
        "playerName": "كليبرسون",
        "lineupTitle": "تشكيلة البرازيل في نهائي كأس العالم 2002",
        "lineup": [
          "ماركوس",
          "لوسيو",
          "إدميلسون",
          "روكي جونيور",
          "كافو",
          "جيلبرتو سيلفا",
          "؟؟؟",
          "روبرتو كارلوس",
          "رونالدينيو",
          "ريفالدو",
          "رونالدو نازاريو"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            68,
            74
          ],
          [
            50,
            78
          ],
          [
            32,
            74
          ],
          [
            86,
            58
          ],
          [
            62,
            54
          ],
          [
            38,
            54
          ],
          [
            14,
            58
          ],
          [
            64,
            30
          ],
          [
            36,
            30
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "ماركوس": "https://upload.wikimedia.org/wikipedia/commons/7/7f/Marcos-history-channel-3_%28cropped%29.png",
          "لوسيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Lucio_2019_%28cropped%29.jpg/500px-Lucio_2019_%28cropped%29.jpg",
          "إدميلسون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Edm%C3%ADlson_-_002.jpg/500px-Edm%C3%ADlson_-_002.jpg",
          "روكي جونيور": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Roque_J%C3%BAnior_em_2002.jpg",
          "كافو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg/500px-Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg",
          "جيلبرتو سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/2021_-_Press_conferences_SM7_0168_%2851649502936%29_%28cropped%29.jpg/500px-2021_-_Press_conferences_SM7_0168_%2851649502936%29_%28cropped%29.jpg",
          "روبرتو كارلوس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/500px-LS3_1288_%2853332367864%29_%28cropped%29.jpg",
          "رونالدينيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg",
          "ريفالدو": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rivaldo.jpg",
          "رونالدو نازاريو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Kleberson_Fla_2010.jpg/500px-Kleberson_Fla_2010.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيسر الأساسي لريال مدريد في نهائي دوري أبطال أوروبا 2014 ضد أتلتيكو مدريد، قبل دخول مارسيلو بديلًا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "فابيو كوينتراو",
        "playerName": "فابيو كوينتراو",
        "lineupTitle": "تشكيلة ريال مدريد في نهائي دوري أبطال أوروبا 2014",
        "lineup": [
          "إيكر كاسياس",
          "داني كارفاخال",
          "سيرخيو راموس",
          "رافاييل فاران",
          "؟؟؟",
          "لوكا مودريتش",
          "سامي خضيرة",
          "أنخيل دي ماريا",
          "غاريث بيل",
          "كريم بنزيما",
          "كريستيانو رونالدو"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            68,
            50
          ],
          [
            50,
            58
          ],
          [
            32,
            50
          ],
          [
            82,
            24
          ],
          [
            50,
            16
          ],
          [
            18,
            24
          ]
        ],
        "lineupImgs": {
          "إيكر كاسياس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/500px-Iker-Casillas-SportsTrade-2021-cropped.jpg",
          "داني كارفاخال": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg",
          "سيرخيو راموس": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
          "رافاييل فاران": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Liver-RM_%288%29_%28Varane%29.jpg",
          "لوكا مودريتش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg",
          "سامي خضيرة": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Sami_Khedira_-_Juventus_%28cropped%29.jpg",
          "أنخيل دي ماريا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg",
          "غاريث بيل": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg",
          "كريم بنزيما": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg",
          "كريستيانو رونالدو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/4F%C3%A1bio_Coentr%C3%A3o.jpg/500px-4F%C3%A1bio_Coentr%C3%A3o.jpg"
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب هولندا في نهائي يورو 1988 ضد الاتحاد السوفيتي؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "أدري فان تيغيلين",
        "playerName": "أدري فان تيغيلين",
        "lineupTitle": "تشكيلة هولندا في نهائي يورو 1988",
        "lineup": [
          "هانس فان بروكيلين",
          "بيري فان آيرله",
          "فرانك ريكارد",
          "رونالد كومان",
          "؟؟؟",
          "يان ووترز",
          "أرنولد موهرين",
          "جيرالد فانينبورغ",
          "رود خوليت",
          "إروين كومان",
          "ماركو فان باستن"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            62,
            54
          ],
          [
            38,
            54
          ],
          [
            82,
            34
          ],
          [
            50,
            30
          ],
          [
            18,
            34
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "هانس فان بروكيلين": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Hans_van_Breukelen_2011.jpg/500px-Hans_van_Breukelen_2011.jpg",
          "بيري فان آيرله": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/PSV_koppen_12%2C_13_Barry_van_Aerle_%2C_14_Frank_Arensen%2C_Bestanddeelnr_934-0447.jpg/500px-PSV_koppen_12%2C_13_Barry_van_Aerle_%2C_14_Frank_Arensen%2C_Bestanddeelnr_934-0447.jpg",
          "فرانك ريكارد": "https://upload.wikimedia.org/wikipedia/commons/4/4a/FrankRijkaard2.jpg",
          "رونالد كومان": "https://upload.wikimedia.org/wikipedia/commons/2/29/%D0%9C%D0%B0%D1%82%D1%87_%C2%AB%D0%94%D0%B8%D0%BD%D0%B0%D0%BC%D0%BE%C2%BB_-_%C2%AB%D0%91%D0%B0%D1%80%D1%81%D0%B5%D0%BB%D0%BE%D0%BD%D0%B0%C2%BB_0-4._24_%D0%BD%D0%BE%D1%8F%D0%B1%D1%80%D1%8F_2020_%D0%B3%D0%BE%D0%B4%D0%B0_%E2%80%94_1166990_%28Ronald_Koeman%29.jpg",
          "يان ووترز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/JanWouters.jpg/500px-JanWouters.jpg",
          "أرنولد موهرين": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Arnold_M%C3%BChren.jpg/500px-Arnold_M%C3%BChren.jpg",
          "جيرالد فانينبورغ": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Ajax_selectie_seizoen_1981_1982_nr._18a_S._Storm%2C_speler%2C_nr._19a_Gerald._Vanenburg%2C_Bestanddeelnr_253-8569.jpg/500px-Ajax_selectie_seizoen_1981_1982_nr._18a_S._Storm%2C_speler%2C_nr._19a_Gerald._Vanenburg%2C_Bestanddeelnr_253-8569.jpg",
          "رود خوليت": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg",
          "إروين كومان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Erwin-koeman.jpg/500px-Erwin-koeman.jpg",
          "ماركو فان باستن": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marco_van_Basten_%282%29_%28cropped%29.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/2/26/Adri_van_Tiggelen_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان الجناح الأيسر الأساسي لمانشستر يونايتد في نهائي دوري أبطال أوروبا 1999 ضد بايرن ميونخ، في غياب بول سكولز الموقوف؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "يسبير بلومكفيست",
        "playerName": "يسبير بلومكفيست",
        "lineupTitle": "تشكيلة مانشستر يونايتد في نهائي دوري أبطال أوروبا 1999",
        "lineup": [
          "بيتر شمايكل",
          "غاري نيفيل",
          "روني يونسن",
          "ياب ستام",
          "دينيس إروين",
          "رايان غيغز",
          "نيكي بات",
          "ديفيد بيكهام",
          "؟؟؟",
          "دوايت يورك",
          "أندي كول"
        ],
        "lineupPositions": [
          [
            50,
            88
          ],
          [
            82,
            72
          ],
          [
            62,
            76
          ],
          [
            38,
            76
          ],
          [
            18,
            72
          ],
          [
            82,
            44
          ],
          [
            62,
            52
          ],
          [
            38,
            52
          ],
          [
            18,
            44
          ],
          [
            64,
            16
          ],
          [
            36,
            16
          ]
        ],
        "lineupImgs": {
          "بيتر شمايكل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Peter_Schmeichel_2012-01-25_001.jpg/500px-Peter_Schmeichel_2012-01-25_001.jpg",
          "غاري نيفيل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Gary_Neville_2014_%28cropped%29.jpg/500px-Gary_Neville_2014_%28cropped%29.jpg",
          "روني يونسن": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Ronny_Johnsen_%282017-07-29_img02%29.jpg/500px-Ronny_Johnsen_%282017-07-29_img02%29.jpg",
          "ياب ستام": "https://upload.wikimedia.org/wikipedia/commons/1/18/Jaap_Stam_-_1.jpg",
          "دينيس إروين": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Denis_Irwin_%282017-07-29_img06%29_%28cropped%29.jpg/500px-Denis_Irwin_%282017-07-29_img06%29_%28cropped%29.jpg",
          "رايان غيغز": "https://upload.wikimedia.org/wikipedia/commons/1/13/Ryan_Giggs_2015_%28cropped%29.jpg",
          "نيكي بات": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Cropped_Butt_by_nyaa_birdies_perch.jpg",
          "ديفيد بيكهام": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/David_Beckham_UNICEF_%28cropped2%29.jpg/500px-David_Beckham_UNICEF_%28cropped2%29.jpg",
          "دوايت يورك": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Dwight_Yorke_in_Chennai.jpg/500px-Dwight_Yorke_in_Chennai.jpg",
          "أندي كول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Andy_Cole_in_2014.jpg/500px-Andy_Cole_in_2014.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Jesper_Blomqvist.jpg"
      }
    ]
  },
  {
    "icon": "🧠",
    "id": "managers",
    "name": "مدربين",
    "img": "https://cdn3d.iconscout.com/3d/premium/thumb/sifflet-de-lentraineur-3d-icon-png-download-15143672.png",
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
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب إسبانيا الفائز ببطولة أمم أوروبا عام 2008؟",
        "answer": "لويس أراغونيس",
        "playerName": "لويس أراغونيس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Luis_Aragones_2011.jpg/500px-Luis_Aragones_2011.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ليفربول الفائز بدوري أبطال أوروبا عام 2005 ضد ميلان؟",
        "answer": "رافائيل بينيتيز",
        "playerName": "رافائيل بينيتيز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Shahter-Reak_M_2015_%282%29.jpg/500px-Shahter-Reak_M_2015_%282%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب الدنمارك الفائز ببطولة أمم أوروبا عام 1992؟",
        "answer": "ريتشارد مولر نيلسن",
        "playerName": "ريتشارد مولر نيلسن",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Richard_M%C3%B8ller_Nielsen_2010-10-01.JPG"
      },
      {
        "points": 400,
        "question": "من أول مدرب فاز بكأس أوروبا مع ناديين مختلفين: فينورد عام 1970 وهامبورغ عام 1983؟",
        "answer": "إرنست هابل",
        "playerName": "إرنست هابل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ernst-Happel-01_%28cropped%29.jpg/500px-Ernst-Happel-01_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب منتخب أوروغواي الفائز بأول نسخة من كأس العالم عام 1930؟",
        "answer": "ألبرتو سوبيتشي",
        "playerName": "ألبرتو سوبيتشي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Suppici.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب ريد ستار بلغراد الفائز بكأس أوروبا عام 1991 ضد أولمبيك مارسيليا؟",
        "answer": "ليوبكو بتروفيتش",
        "playerName": "ليوبكو بتروفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Lupko_petrovich_in_2019.jpg/500px-Lupko_petrovich_in_2019.jpg"
      }
    ]
  },
  {
    "icon": "💸",
    "id": "transfer-market",
    "name": "سوق انتقالات",
    "img": "https://purepng.com/public/uploads/medium/purepng.com-money-bagobjectsmoney-bagmoney-cash-dollar-object-gold-currency-6315223256951zedn.png",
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
      },
      {
        "points": 200,
        "question": "كم بلغ الشرط الجزائي الذي دفعه باريس سان جيرمان لضم نيمار من برشلونة عام 2017، ليصبح أغلى انتقال في التاريخ؟",
        "answer": "222 مليون يورو"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى ليفربول المدافع فيرجيل فان دايك في يناير 2018 مقابل 75 مليون جنيه إسترليني؟",
        "answer": "ساوثهامبتون"
      },
      {
        "points": 400,
        "question": "من اللاعب الذي انتقل من يوفنتوس إلى ريال مدريد عام 2001 مقابل نحو 77.5 مليون يورو، رقم قياسي عالمي آنذاك؟",
        "answer": "زين الدين زيدان",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg"
      },
      {
        "points": 400,
        "question": "كم دفع تشيلسي لأتلتيك بلباو عام 2018 لضم الحارس كيبا أريزابالاغا، ليصبح أغلى حارس في العالم وقتها؟",
        "answer": "80 مليون يورو (71.6 مليون جنيه إسترليني)"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي اشتراه ليفربول من نيوكاسل يونايتد في آخر يوم من سوق يناير 2011 مقابل 35 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "أندي كارول",
        "playerName": "أندي كارول",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/AndyCarrollSeptember2015.JPG/500px-AndyCarrollSeptember2015.JPG"
      },
      {
        "points": 600,
        "question": "كم بلغت قيمة الشرط الجزائي الذي دفعه ريال مدريد لبرشلونة عام 2000 لضم لويس فيغو؟",
        "answer": "60 مليون يورو (10 مليارات بيزيتا)"
      }
    ]
  },
  {
    "icon": "🔢",
    "id": "match-score",
    "name": "نتيجة مباراة",
    "img": "https://i.pinimg.com/originals/80/ea/82/80ea8223c8ba3a4dfc56a109aed108b2.jpg",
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
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2012 بين بايرن ميونخ وتشيلسي؟",
        "answer": "التعادل 1-1، وفاز تشيلسي بركلات الترجيح 4-3"
      },
      {
        "points": 200,
        "question": "ما نتيجة مباراة الكلاسيكو بين برشلونة وريال مدريد في كامب نو في نوفمبر 2010؟",
        "answer": "فوز برشلونة 5-0"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي كأس العالم 1970 بين البرازيل وإيطاليا؟",
        "answer": "فوز البرازيل 4-1"
      },
      {
        "points": 400,
        "question": "ما نتيجة إياب نصف نهائي دوري أبطال أوروبا 2019 بين ليفربول وبرشلونة في أنفيلد؟",
        "answer": "فوز ليفربول 4-0"
      },
      {
        "points": 600,
        "question": "ما نتيجة نصف نهائي كأس العالم 1970 بين إيطاليا وألمانيا الغربية، المعروفة باسم «مباراة القرن»؟",
        "answer": "فوز إيطاليا 4-3 بعد الوقت الإضافي"
      },
      {
        "points": 600,
        "question": "ما نتيجة نهائي كأس أوروبا عام 1988 بين آيندهوفن وبنفيكا؟",
        "answer": "التعادل 0-0، وفاز آيندهوفن بركلات الترجيح 6-5"
      }
    ]
  },
  {
    "icon": "✔️",
    "id": "true-or-false",
    "name": "صح أو خطأ",
    "img": "https://static.vecteezy.com/system/resources/thumbnails/017/197/456/small/red-and-green-check-marks-isolated-on-transparent-free-png.png",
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
      },
      {
        "points": 200,
        "question": "صح أو خطأ: أنهى أرسنال موسم الدوري الإنجليزي الممتاز 2003-2004 دون أي هزيمة.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فازت هولندا بكأس العالم عام 1974 بقيادة يوهان كرويف.",
        "answer": "خطأ: فازت ألمانيا الغربية على هولندا 2-1 في النهائي"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز ليستر سيتي بالدوري الإنجليزي الممتاز موسم 2015-2016 بعد أن نجا بصعوبة من الهبوط في الموسم الذي قبله.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: سجّل ليونيل ميسي هدفًا لبرشلونة في نهائي دوري أبطال أوروبا 2006 ضد أرسنال.",
        "answer": "خطأ: لم يلعب ميسي النهائي بسبب الإصابة، وسجّل هدفي برشلونة صامويل إيتو وجوليانو بيليتي"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فاز سيلتيك بكأس أوروبا عام 1967 بتشكيلة أساسية جميع لاعبيها اسكتلنديون.",
        "answer": "صح"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: كان فيرينتس بوشكاش هدّاف كأس العالم 1954.",
        "answer": "خطأ: الهدّاف كان زميله في منتخب المجر ساندور كوتشيس برصيد 11 هدفًا"
      }
    ]
  }
];
