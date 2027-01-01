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
        "points": 600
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
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بالكرة الذهبية أكثر من مرة حتى عام 2025؟",
        "answer": "ألفريدو دي ستيفانو، فرانتس بكنباور، كيفن كيغان، كارل هاينز رومينيغه، ميشيل بلاتيني، ماركو فان باستن، يوهان كرويف، رونالدو الظاهرة، ليونيل ميسي، كريستيانو رونالدو. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 600,
        "question": "مزاد: كم مدربًا تقدر تذكر من المدربين الذين فازوا بكأس العالم حتى نسخة 2022؟",
        "answer": "ألبرتو سوبيتشي، فيتوريو بوتسو، خوان لوبيز، سيب هيربرغر، فيسنتي فيولا، ألف رامزي، ماريو زاغالو، هيلموت شون، سيزار لويس مينوتي، إنزو بيرزوت، كارلوس بيلاردو، فرانتس بكنباور، كارلوس ألبرتو باريرا، إيميه جاكيه، لويز فيليبي سكولاري، مارتشيلو ليبي، فيسنتي ديل بوسكي، يواخيم لوف، ديدييه ديشامب، ليونيل سكالوني. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 200,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكأس العالم؟",
        "answer": "البرازيل، ألمانيا، إيطاليا، الأرجنتين، فرنسا، أوروغواي، إنجلترا، إسبانيا. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الإنجليزي الممتاز منذ انطلاقه عام 1992 حتى موسم 2024-2025؟",
        "answer": "مانشستر يونايتد، بلاكبيرن روفرز، أرسنال، تشيلسي، مانشستر سيتي، ليستر سيتي، ليفربول. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الإيطالي منذ موسم 2000-2001 حتى موسم 2023-2024؟",
        "answer": "روما، يوفنتوس، ميلان، إنتر ميلان، نابولي. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الإسباني منذ موسم 1989-1990 حتى موسم 2023-2024؟",
        "answer": "ريال مدريد، برشلونة، أتلتيكو مدريد، ديبورتيفو لاكورونيا، فالنسيا. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 400,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكوبا أمريكا حتى نسخة 2024؟",
        "answer": "أوروغواي، الأرجنتين، البرازيل، باراغواي، بيرو، تشيلي، كولومبيا، بوليفيا. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 400,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكأس أمم أفريقيا حتى نسخة 2023؟",
        "answer": "مصر، الكاميرون، غانا، نيجيريا، ساحل العاج، الجزائر، الكونغو الديمقراطية، زامبيا، تونس، السودان، إثيوبيا، المغرب، جنوب أفريقيا، الكونغو، السنغال. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 400,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكأس آسيا حتى نسخة 2023؟",
        "answer": "إيران، السعودية، اليابان، كوريا الجنوبية، العراق، قطر، أستراليا، إسرائيل، الكويت. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 600,
        "question": "مزاد: كم دولة تقدر تذكر من الدول التي استضافت كأس العالم حتى نسخة 2022؟",
        "answer": "أوروغواي، إيطاليا، فرنسا، البرازيل، سويسرا، السويد، تشيلي، إنجلترا، المكسيك، ألمانيا الغربية، الأرجنتين، إسبانيا، الولايات المتحدة، كوريا الجنوبية، اليابان، ألمانيا، جنوب أفريقيا، روسيا، قطر. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "points": 600,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي وصلت إلى نصف نهائي كأس العالم ولم تصل إلى النهائي أبدًا حتى نسخة 2022؟",
        "answer": "الولايات المتحدة، يوغوسلافيا، النمسا، البرتغال، الاتحاد السوفيتي، تشيلي، بولندا، بلجيكا، بلغاريا، كوريا الجنوبية، تركيا، المغرب. يقيّم الحكّام القائمة يدويًا."
      },
      {
        "answer": "نانت، ليون، بوردو، مارسيليا، ليل، مونبلييه، باريس سان جيرمان، موناكو. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الفرنسي منذ موسم 2000-2001 حتى موسم 2024-2025؟"
      },
      {
        "answer": "أرسنال، تشيلسي، توتنهام هوتسبير، وست هام يونايتد، فولهام، كريستال بالاس، برينتفورد. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم ناديًا لندنيًا تقدر تذكر من أندية الدوري الإنجليزي الممتاز في موسم 2024-2025؟"
      },
      {
        "answer": "الكويت، العراق، السعودية، قطر، عُمان، الإمارات، البحرين. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بكأس الخليج حتى خليجي 27 عام 2026؟"
      },
      {
        "answer": "مصر، المغرب، تونس، الجزائر، السعودية، الكويت، العراق، الإمارات، قطر، الأردن. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم منتخبًا عربيًا تقدر تذكر من المنتخبات التي تأهلت إلى كأس العالم حتى نسخة 2026؟"
      },
      {
        "answer": "آيندهوفن، أياكس، ألكمار، تفينتي، فينورد. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الهولندي منذ موسم 2000-2001 حتى موسم 2024-2025؟"
      },
      {
        "answer": "تشيلسي، ليفربول، أرسنال، مانشستر يونايتد، بورتسموث، مانشستر سيتي، ويغان أتلتيك، ليستر سيتي، كريستال بالاس. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس الاتحاد الإنجليزي منذ عام 2000 حتى عام 2025؟"
      },
      {
        "answer": "إسبانيا، نيجيريا، الكاميرون، الأرجنتين، المكسيك، البرازيل. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم منتخبًا تقدر تذكر من المنتخبات التي فازت بذهبية كرة القدم في الأولمبياد منذ أولمبياد 1992 حتى أولمبياد 2024؟"
      },
      {
        "answer": "إسبانيول، سرقسطة، ديبورتيفو لاكورونيا، مايوركا، ريال بيتيس، إشبيلية، فالنسيا، برشلونة، ريال مدريد، أتلتيكو مدريد، ريال سوسيداد، أتلتيك بلباو. يقيّم الحكّام القائمة يدويًا.",
        "points": 200,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس ملك إسبانيا منذ عام 2000 حتى عام 2025؟"
      },
      {
        "answer": "غلطة سراي، ليفربول، فينورد، بورتو، فالنسيا، سيسكا موسكو، إشبيلية، زينيت، شاختار دونيتسك، أتلتيكو مدريد، تشيلسي، مانشستر يونايتد، فياريال، آينتراخت فرانكفورت، أتالانتا، توتنهام هوتسبير. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بالدوري الأوروبي أو كأس الاتحاد الأوروبي منذ عام 2000 حتى عام 2025؟"
      },
      {
        "answer": "كورينثيانز، ساو باولو، إنترناسيونال، ميلان، مانشستر يونايتد، برشلونة، إنتر ميلان، بايرن ميونخ، ريال مدريد، ليفربول، تشيلسي، مانشستر سيتي. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس العالم للأندية حتى عام 2025؟"
      },
      {
        "answer": "كارلوس تيفيز، ديميتار برباتوف، روبن فان بيرسي، لويس سواريز، سيرخيو أغويرو، هاري كين، محمد صلاح، بيير إيميريك أوباميانغ، ساديو ماني، جيمي فاردي، سون هيونغ مين، إيرلينغ هالاند. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بلقب هداف الدوري الإنجليزي الممتاز منذ موسم 2010-2011 حتى موسم 2024-2025؟"
      },
      {
        "answer": "أليكس فيرغسون، كيني دالغليش، أرسين فينغر، جوزيه مورينيو، كارلو أنشيلوتي، روبرتو مانشيني، مانويل بيليغريني، كلاوديو رانييري، أنطونيو كونتي، بيب غوارديولا، يورغن كلوب، أرني سلوت. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم مدربًا تقدر تذكر من المدربين الذين فازوا بالدوري الإنجليزي الممتاز منذ انطلاقه عام 1992 حتى موسم 2024-2025؟"
      },
      {
        "answer": "غلطة سراي، ليفربول، ريال مدريد، ميلان، فالنسيا، إشبيلية، زينيت، برشلونة، أتلتيكو مدريد، بايرن ميونخ، تشيلسي، مانشستر سيتي، باريس سان جيرمان. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس السوبر الأوروبي منذ عام 2000 حتى عام 2025؟"
      },
      {
        "answer": "ميشيل برودوم، فابيان بارتيز، أوليفر كان، جانلويجي بوفون، إيكر كاسياس، مانويل نوير، تيبو كورتوا، إيميليانو مارتينيز. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم حارس مرمى تقدر تذكر من الحراس الذين فازوا بجائزة القفاز الذهبي في كأس العالم منذ نسخة 1994 حتى نسخة 2022؟"
      },
      {
        "answer": "العين، الاتحاد، جونبوك هيونداي، أوراوا ريد دايموندز، غامبا أوساكا، بوهانغ ستيلرز، سيونغنام، السد، أولسان هيونداي، غوانغجو إفرغراند، وسترن سيدني واندررز، الهلال، كاشيما أنتلرز، الأهلي السعودي. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بدوري أبطال آسيا أو دوري أبطال آسيا للنخبة منذ عام 2003 حتى عام 2025؟"
      },
      {
        "answer": "هارتس أوف أوك، الأهلي، الزمالك، إنيمبا، النجم الساحلي، مازيمبي، الترجي، وفاق سطيف، ماميلودي صن داونز، الوداد، بيراميدز. يقيّم الحكّام القائمة يدويًا.",
        "points": 400,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بدوري أبطال أفريقيا منذ عام 2000 حتى عام 2025؟"
      },
      {
        "answer": "فيورنتينا، أتلتيكو مدريد، توتنهام هوتسبير، سبورتنغ لشبونة، وست هام يونايتد، بوروسيا دورتموند، بايرن ميونخ، ميلان، مانشستر سيتي، تشيلسي، رينجرز، ماغديبورغ، دينامو كييف، أندرلخت، هامبورغ، يوفنتوس، إيفرتون، أياكس، ميشيلين، برشلونة، مانشستر يونايتد، فيردر بريمن، سامبدوريا، أرسنال، سرقسطة، باريس سان جيرمان، لاتسيو. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم ناديًا تقدر تذكر من الأندية التي فازت بكأس الكؤوس الأوروبية قبل إلغائها عام 1999؟"
      },
      {
        "answer": "فافا، بيليه، بول برايتنر، زين الدين زيدان، كيليان مبابي. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين سجّلوا أهدافًا في نهائيين مختلفين لكأس العالم حتى نسخة 2022؟"
      },
      {
        "answer": "أوزيبيو، غيرد مولر، دودو جورجيسكو، فرناندو غوميز، ألي مكويست، ماريو جاردل، تييري هنري، دييغو فورلان، ليونيل ميسي، كريستيانو رونالدو، لويس سواريز. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بالحذاء الذهبي الأوروبي أكثر من مرة حتى عام 2025؟"
      },
      {
        "answer": "أندي كول، آلان شيرر، جيرمين ديفو، ديميتار برباتوف، سيرخيو أغويرو. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين سجّلوا خمسة أهداف في مباراة واحدة بالدوري الإنجليزي الممتاز حتى موسم 2024-2025؟"
      },
      {
        "answer": "ستانلي ماتيوس، دينيس لو، بوبي تشارلتون، جورج بست، مايكل أوين، كريستيانو رونالدو، رودري. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم لاعبًا تقدر تذكر من اللاعبين الذين فازوا بالكرة الذهبية وهم يلعبون في الدوري الإنجليزي حتى عام 2025؟"
      },
      {
        "answer": "غافريل كاتشالين، خوسيه فيلالونغا، فيروتشو فالكاريجي، هيلموت شون، فاتسلاف ييجيك، يوب ديرفال، ميشيل هيدالغو، رينوس ميشيلز، ريتشارد مولر نيلسن، بيرتي فوغتس، روجيه لومير، أوتو ريهاغل، لويس أراغونيس، فيسنتي ديل بوسكي، فرناندو سانتوس، روبرتو مانشيني، لويس دي لا فوينتي. يقيّم الحكّام القائمة يدويًا.",
        "points": 600,
        "question": "مزاد: كم مدربًا تقدر تذكر من المدربين الذين فازوا ببطولة أمم أوروبا (اليورو) حتى نسخة 2024؟"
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
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فوز إسبانيا على إنجلترا في نهائي يورو 2024؟",
        "answer": "ميكيل أويارزابال",
        "playerName": "ميكيل أويارزابال",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Mikel_Oyarzabal_France_v_Spain_7.24.26-161_%28cropped%29.jpg/500px-Mikel_Oyarzabal_France_v_Spain_7.24.26-161_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فوز مانشستر سيتي على إنتر ميلان في نهائي دوري أبطال أوروبا 2023؟",
        "answer": "رودري",
        "playerName": "رودري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg/500px-Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من صنع هدف أنخيل دي ماريا للأرجنتين في نهائي كأس العالم 2022 ضد فرنسا؟",
        "answer": "أليكسيس ماك أليستر",
        "playerName": "أليكسيس ماك أليستر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg/500px-Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من صدّ ركلة ترجيح بوكايو ساكا الحاسمة لإيطاليا في نهائي يورو 2020 ضد إنجلترا؟",
        "answer": "جانلويجي دوناروما",
        "playerName": "جانلويجي دوناروما",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg/500px-Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من صاحب أسرع هدف في تاريخ كأس العالم، وسجّله بعد 11 ثانية ضد كوريا الجنوبية عام 2002؟",
        "answer": "هاكان شوكور",
        "playerName": "هاكان شوكور",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Hakan.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف فوز ألمانيا على الأرجنتين في نهائي كأس العالم 2014؟",
        "answer": "ماريو غوتزه",
        "playerName": "ماريو غوتزه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Mario_G%C3%B6tze%2C_Germany_national_football_team_%2807%29.jpg/500px-Mario_G%C3%B6tze%2C_Germany_national_football_team_%2807%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من اللاعب الوحيد الذي سجّل خمسة أهداف في مباراة واحدة بكأس العالم، وكان ذلك ضد الكاميرون عام 1994؟",
        "answer": "أوليغ سالينكو",
        "playerName": "أوليغ سالينكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/O.Salenko.JPG/500px-O.Salenko.JPG"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل الهدف الثاني لليفربول ضد توتنهام في نهائي دوري أبطال أوروبا 2019؟",
        "answer": "ديفوك أوريغي",
        "playerName": "ديفوك أوريغي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/47/LFC_Parade_2019_01_Divock_Origi.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من أول لاعب طُرد في نهائي كأس العالم، وكان ذلك عام 1990؟",
        "answer": "بيدرو مونزون",
        "playerName": "بيدرو مونزون"
      },
      {
        "points": 600,
        "question": "جرس: من أول لاعب سجّل أهدافًا في نهائيين مختلفين لكأس العالم، عامي 1958 و1962؟",
        "answer": "فافا",
        "playerName": "فافا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Vav%C3%A1_en_1962.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل هدف فوز الاتحاد السوفيتي على يوغوسلافيا في نهائي أول يورو عام 1960؟",
        "answer": "فيكتور بونيديلنيك",
        "playerName": "فيكتور بونيديلنيك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ponedelnik.jpg/500px-Ponedelnik.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل أول هدف في تاريخ دوري أبطال أوروبا بصيغته الجديدة عام 1992، وكان مع كلوب بروج ضد سسكا موسكو؟",
        "answer": "دانييل أموكاشي",
        "playerName": "دانييل أموكاشي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Daniel_Amokachi.jpg/500px-Daniel_Amokachi.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف تعادل ليفربول الثالث ضد ميلان في نهائي دوري أبطال أوروبا 2005 بعد متابعة ركلة جزائه المصدودة؟",
        "answer": "تشابي ألونسو",
        "playerName": "تشابي ألونسو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف إسبانيا الأول ضد إنجلترا في نهائي يورو 2024؟",
        "answer": "نيكو ويليامز",
        "playerName": "نيكو ويليامز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg/500px-Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف ريال مدريد الأول ضد بوروسيا دورتموند في نهائي دوري أبطال أوروبا 2024؟",
        "answer": "داني كارفاخال",
        "playerName": "داني كارفاخال",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فرنسا الثاني من ركلة جزاء ضد كرواتيا في نهائي كأس العالم 2018؟",
        "answer": "أنطوان غريزمان",
        "playerName": "أنطوان غريزمان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من حارس الأرجنتين الذي صدّ ركلتي ترجيح ضد هولندا في ربع نهائي كأس العالم 2022؟",
        "answer": "إيميليانو مارتينيز",
        "playerName": "إيميليانو مارتينيز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg/500px-Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف البرازيل الوحيد ضد ألمانيا في نصف نهائي كأس العالم 2014؟",
        "answer": "أوسكار",
        "playerName": "أوسكار",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/c/c5/20141118_AUTBRA_5022.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف إنجلترا الوحيد من ركلة حرة ضد كرواتيا في نصف نهائي كأس العالم 2018؟",
        "answer": "كيران تريبيير",
        "playerName": "كيران تريبيير",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/d8/Kieran_Trippier_2018-07-14_1.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف تعادل هولندا الثاني في الوقت بدل الضائع ضد الأرجنتين في ربع نهائي كأس العالم 2022؟",
        "answer": "فاوت فيغهورست",
        "playerName": "فاوت فيغهورست",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Wout_Weghorst_2026_Twente.jpg/500px-Wout_Weghorst_2026_Twente.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف فوز ريال مدريد على يوفنتوس في نهائي دوري أبطال أوروبا 1998؟",
        "answer": "بريدراغ مياتوفيتش",
        "playerName": "بريدراغ مياتوفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Predrag_Mijatovi%C4%87_2007_b.jpg/500px-Predrag_Mijatovi%C4%87_2007_b.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدفي إنتر ميلان ضد بايرن ميونخ في نهائي دوري أبطال أوروبا 2010؟",
        "answer": "دييغو ميليتو",
        "playerName": "دييغو ميليتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Diego_Milito_%2822677058983%29_%28cropped%29.jpg/500px-Diego_Milito_%2822677058983%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل بمقصية هدف يوفنتوس الوحيد ضد ريال مدريد في نهائي دوري أبطال أوروبا 2017؟",
        "answer": "ماريو ماندزوكيتش",
        "playerName": "ماريو ماندزوكيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mario_Mand%C5%BEuki%C4%87_in_2018.jpg/500px-Mario_Mand%C5%BEuki%C4%87_in_2018.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل برأسه هدف فوز إسبانيا على ألمانيا في نصف نهائي كأس العالم 2010؟",
        "answer": "كارليس بويول",
        "playerName": "كارليس بويول",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف هولندا الأول بتسديدة بعيدة ضد أوروغواي في نصف نهائي كأس العالم 2010؟",
        "answer": "جيوفاني فان برونكهورست",
        "playerName": "جيوفاني فان برونكهورست",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Giovanni_van_Brocnkhorst_20240803.jpg/500px-Giovanni_van_Brocnkhorst_20240803.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف غانا الوحيد ضد أوروغواي في ربع نهائي كأس العالم 2010؟",
        "answer": "سولي مونتاري",
        "playerName": "سولي مونتاري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Sulley_Muntari_-_Inter_Mailand_%281%29.jpg/500px-Sulley_Muntari_-_Inter_Mailand_%281%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف فوز أمريكا القاتل على الجزائر في كأس العالم 2010؟",
        "answer": "لاندون دونوفان",
        "playerName": "لاندون دونوفان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/NC_Courage_vs_SD_Wave_%28Oct_2024%29_045.jpg/500px-NC_Courage_vs_SD_Wave_%28Oct_2024%29_045.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف بلجيكا الثاني ضد البرازيل في ربع نهائي كأس العالم 2018؟",
        "answer": "كيفين دي بروين",
        "playerName": "كيفين دي بروين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل أول هدف ذهبي في تاريخ كأس العالم، وكان لفرنسا ضد باراغواي عام 1998؟",
        "answer": "لوران بلان",
        "playerName": "لوران بلان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Laurent_blanc_11_11_2013_reves_de_Clara.jpg/500px-Laurent_blanc_11_11_2013_reves_de_Clara.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من أول حارس صدّ ركلة ترجيح في نهائي كأس العالم، وكان ذلك عام 1994؟",
        "answer": "جانلوكا باليوكا",
        "playerName": "جانلوكا باليوكا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/1e/Gianluca_Pagliuca.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من صاحب أسرع هدف في نهائي دوري أبطال أوروبا، وسجّله بعد أقل من دقيقة عام 2005؟",
        "answer": "باولو مالديني",
        "playerName": "باولو مالديني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من صاحب أسرع هدف في تاريخ دوري أبطال أوروبا، وسجّله بعد نحو عشر ثوانٍ ضد ريال مدريد عام 2007؟",
        "answer": "روي ماكاي",
        "playerName": "روي ماكاي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Roy_Makaay_001.jpg/500px-Roy_Makaay_001.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل بتسديدة ساقطة هدف بوروسيا دورتموند الثالث ضد يوفنتوس في نهائي دوري أبطال أوروبا 1997؟",
        "answer": "لارس ريكن",
        "playerName": "لارس ريكن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/10._Tag_der_Legenden_2014_55.JPG/500px-10._Tag_der_Legenden_2014_55.JPG"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل هدف فوز التشيك على هولندا 3-2 في يورو 2004 بعد التأخر بهدفين؟",
        "answer": "فلاديمير سميتشر",
        "playerName": "فلاديمير سميتشر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Vladim%C3%ADr_%C5%A0micer_-_53690670918.jpg/500px-Vladim%C3%ADr_%C5%A0micer_-_53690670918.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل هدف ويلز الثاني الشهير ضد بلجيكا في ربع نهائي يورو 2016؟",
        "answer": "هال روبسون-كانو",
        "playerName": "هال روبسون-كانو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/AUT_vs._WAL_2016-10-06_%28192%29.jpg/500px-AUT_vs._WAL_2016-10-06_%28192%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف إسبانيا الوحيد ضد هولندا في نهائي كأس العالم 2010؟",
        "answer": "أندريس إنييستا",
        "playerName": "أندريس إنييستا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فوز البرتغال على فرنسا في نهائي يورو 2016؟",
        "answer": "إيدر",
        "playerName": "إيدر"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدفين لريال مدريد ضد ليفربول في نهائي دوري أبطال أوروبا 2018؟",
        "answer": "غاريث بيل",
        "playerName": "غاريث بيل",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف ليفربول الأول من ركلة جزاء ضد توتنهام في نهائي دوري أبطال أوروبا 2019؟",
        "answer": "محمد صلاح",
        "playerName": "محمد صلاح",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من صنع هدف أندريس إنييستا لإسبانيا ضد هولندا في نهائي كأس العالم 2010؟",
        "answer": "سيسك فابريغاس",
        "playerName": "سيسك فابريغاس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2023_-_Cesc_Fabregas_%28cropped%29.jpg/500px-2023_-_Cesc_Fabregas_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف فوز بايرن ميونخ على بوروسيا دورتموند في نهائي دوري أبطال أوروبا 2013؟",
        "answer": "آريين روبن",
        "playerName": "آريين روبن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg/500px-2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل برأسه هدف فوز اليونان على البرتغال في نهائي يورو 2004؟",
        "answer": "أنجيلوس خاريستياس",
        "playerName": "أنجيلوس خاريستياس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Charisteas_2008.jpg/500px-Charisteas_2008.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من حارس مانشستر يونايتد الذي صدّ ركلة نيكولا أنيلكا الحاسمة ضد تشيلسي في نهائي دوري أبطال أوروبا 2008؟",
        "answer": "إدوين فان دير سار",
        "playerName": "إدوين فان دير سار",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Van_der_Sar.png/500px-Van_der_Sar.png"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل الهدف الثاني للدنمارك ضد ألمانيا في نهائي يورو 1992؟",
        "answer": "كيم فيلفورت",
        "playerName": "كيم فيلفورت",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Kim_vilfort-2006.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل هدف تعادل ألمانيا الغربية 2-2 ضد إنجلترا في الدقيقة الأخيرة من نهائي كأس العالم 1966؟",
        "answer": "فولفغانغ فيبر",
        "playerName": "فولفغانغ فيبر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Wolfgang_Weber_%281968%29.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من لاعب ألمانيا الغربية الوحيد الذي أضاع ركلته في ركلات ترجيح نهائي يورو 1976 ضد تشيكوسلوفاكيا؟",
        "answer": "أولي هونيس",
        "playerName": "أولي هونيس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Uli_Hoene%C3%9F_2019.jpg/500px-Uli_Hoene%C3%9F_2019.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من الهدّاف التاريخي للدوري الإسباني برصيد 474 هدفًا؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 200,
        "question": "جرس: أي نادٍ فاز بأول نسخة من الدوري الإنجليزي الممتاز موسم 1992-1993؟",
        "answer": "مانشستر يونايتد"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل خمسة أهداف في تسع دقائق لبايرن ميونخ ضد فولفسبورغ عام 2015؟",
        "answer": "روبرت ليفاندوفسكي",
        "playerName": "روبرت ليفاندوفسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "points": 200,
        "question": "جرس: أي نادٍ إيطالي لم يهبط أبدًا من الدرجة الأولى منذ تأسيس الدوري بنظامه الحالي؟",
        "answer": "إنتر ميلان"
      },
      {
        "points": 400,
        "question": "جرس: من صنع هدف سيرخيو أغويرو الشهير في الدقيقة 93:20 ضد كوينز بارك رينجرز عام 2012؟",
        "answer": "ماريو بالوتيلي",
        "playerName": "ماريو بالوتيلي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Mario-Balotelli-Al-Ittifaq-2026.jpg/500px-Mario-Balotelli-Al-Ittifaq-2026.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من صاحب الرقم القياسي لأهداف موسم واحد في الدوري الإنجليزي الممتاز برصيد 36 هدفًا؟",
        "answer": "إرلينغ هالاند",
        "playerName": "إرلينغ هالاند",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
      },
      {
        "points": 400,
        "question": "جرس: أي نادٍ فرنسي فاز بالدوري موسم 2011-2012 قبل بداية هيمنة باريس سان جيرمان؟",
        "answer": "مونبلييه"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل في 11 مباراة متتالية بالدوري الإنجليزي الممتاز مع ليستر سيتي عام 2015؟",
        "answer": "جيمي فاردي",
        "playerName": "جيمي فاردي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Jamie_Vardy_2018_%28cropped%29.jpg/500px-Jamie_Vardy_2018_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل هدف بلاكبيرن روفرز الوحيد ضد ليفربول في يوم حسم لقب الدوري عام 1995 رغم الخسارة 2-1؟",
        "answer": "آلان شيرر",
        "playerName": "آلان شيرر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Alan_Shearer_2008.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من هدّاف الدوري الإيطالي موسم 1950-1951 برصيد 38 هدفًا مع ميلان؟",
        "answer": "غونار نوردال",
        "playerName": "غونار نوردال",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/09/Gunnar_Nordahl_-_AC_Milan.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من صاحب أسرع هدف في تاريخ الدوري الإسباني، وسجّله بعد نحو سبع ثوانٍ مع بلد الوليد عام 2008؟",
        "answer": "خوسيبا يورينتي",
        "playerName": "خوسيبا يورينتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Joseba_Llorente_en_Valladolid.jpg"
      },
      {
        "points": 600,
        "question": "جرس: أي نادٍ فاز بالدوري الفرنسي موسم 1997-1998 بفارق الأهداف عن ميتز؟",
        "answer": "لانس"
      },
      {
        "points": 200,
        "question": "جرس: من انتقل من برشلونة إلى باريس سان جيرمان عام 2017 في أغلى صفقة في تاريخ كرة القدم؟",
        "answer": "نيمار",
        "playerName": "نيمار",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من درّب ريال مدريد للفوز بدوري أبطال أوروبا ثلاث مرات متتالية بين 2016 و2018؟",
        "answer": "زين الدين زيدان",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من فاز بالكرة الذهبية عام 2023 بعد قيادته الأرجنتين لكأس العالم؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 200,
        "question": "جرس: من انتقل من بوروسيا دورتموند إلى مانشستر سيتي عام 2022؟",
        "answer": "إيرلينغ هالاند",
        "playerName": "إيرلينغ هالاند",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من انتقل من أياكس إلى برشلونة عام 1973 في صفقة قياسية عالمية وقتها؟",
        "answer": "يوهان كرويف",
        "playerName": "يوهان كرويف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Johan_Cruijff_%281974%29.jpg/500px-Johan_Cruijff_%281974%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من أول مدرب فاز بدوري أبطال أوروبا مع ثلاثة أندية مختلفة؟",
        "answer": "كارلو أنشيلوتي",
        "playerName": "كارلو أنشيلوتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg/500px-Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من فاز بالكرة الذهبية عام 2007، آخر فائز بها قبل عصر ميسي ورونالدو؟",
        "answer": "كاكا",
        "playerName": "كاكا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/500px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من انتقل من ليفربول إلى تشيلسي في يناير 2011 مقابل خمسين مليون جنيه إسترليني؟",
        "answer": "فرناندو توريس",
        "playerName": "فرناندو توريس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/57/Fernando_Torres_2017.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من أول لاعب انتقل بمليون جنيه إسترليني في إنجلترا، من برمنغهام سيتي إلى نوتنغهام فورست عام 1979؟",
        "answer": "تريفور فرانسيس",
        "playerName": "تريفور فرانسيس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Nottingham_Forest_FC_%28Amsterdam%2C_1980%29_-_Trevor_Francis.jpg/500px-Nottingham_Forest_FC_%28Amsterdam%2C_1980%29_-_Trevor_Francis.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من فاز بكأس العالم مع ألمانيا لاعبًا عام 1974 ومدربًا عام 1990؟",
        "answer": "فرانز بيكنباور",
        "playerName": "فرانز بيكنباور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Franz_Beckenbauer_%281975%29.jpg/500px-Franz_Beckenbauer_%281975%29.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من فاز بأول نسخة من جائزة أفضل لاعب في العالم من فيفا عام 1991؟",
        "answer": "لوثار ماتيوس",
        "playerName": "لوثار ماتيوس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2019_Lothar_Matth%C3%A4us.jpg/500px-2019_Lothar_Matth%C3%A4us.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من حارس المرمى الوحيد الفائز بالكرة الذهبية، وكان ذلك عام 1963؟",
        "answer": "ليف ياشين",
        "playerName": "ليف ياشين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LevYashin.JPG/500px-LevYashin.JPG"
      },
      {
        "points": 200,
        "question": "جرس: أي منتخب هو الأكثر تتويجًا بلقب كوبا أمريكا عبر التاريخ؟",
        "answer": "الأرجنتين"
      },
      {
        "points": 200,
        "question": "جرس: أي منتخب هو الأكثر تتويجًا بلقب كأس آسيا؟",
        "answer": "اليابان"
      },
      {
        "points": 200,
        "question": "جرس: أي منتخب هو الأكثر تتويجًا بلقب كأس أمم أفريقيا؟",
        "answer": "مصر"
      },
      {
        "points": 200,
        "question": "جرس: من سجّل هدف فوز الأرجنتين على البرازيل في نهائي كوبا أمريكا 2021؟",
        "answer": "أنخيل دي ماريا",
        "playerName": "أنخيل دي ماريا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg"
      },
      {
        "points": 400,
        "question": "جرس: من هو الهدّاف التاريخي لكأس أمم أفريقيا برصيد 18 هدفًا؟",
        "answer": "صامويل إيتو",
        "playerName": "صامويل إيتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg"
      },
      {
        "points": 400,
        "question": "جرس: أي منتخب فاز بأول نسخة من كأس آسيا عام 1956؟",
        "answer": "كوريا الجنوبية"
      },
      {
        "points": 400,
        "question": "جرس: من سجّل هدف فوز العراق على السعودية في نهائي كأس آسيا 2007؟",
        "answer": "يونس محمود",
        "playerName": "يونس محمود",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Younis_Mahmoud_2012_2.jpg/500px-Younis_Mahmoud_2012_2.jpg"
      },
      {
        "points": 400,
        "question": "جرس: أي منتخب فاز بذهبية كرة القدم في أولمبياد باريس 2024؟",
        "answer": "إسبانيا"
      },
      {
        "points": 600,
        "question": "جرس: من سجّل أول هدف في تاريخ كأس أمم أفريقيا، وكان لمصر ضد السودان عام 1957؟",
        "answer": "رأفت عطية",
        "playerName": "رأفت عطية",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Raafat_Attia.jpg/500px-Raafat_Attia.jpg"
      },
      {
        "points": 600,
        "question": "جرس: من هو اللاعب الأرجنتيني الذي يتقاسم صدارة هدّافي كوبا أمريكا التاريخيين برصيد 17 هدفًا؟",
        "answer": "نوربرتو مينديز",
        "playerName": "نوربرتو مينديز"
      },
      {
        "points": 600,
        "question": "جرس: أي منتخب فاز بأول ذهبية رسمية لكرة القدم في أولمبياد لندن 1908؟",
        "answer": "بريطانيا العظمى"
      },
      {
        "points": 600,
        "question": "جرس: من هو الهدّاف التاريخي لكأس آسيا برصيد 14 هدفًا؟",
        "answer": "علي دائي",
        "playerName": "علي دائي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Ali_Daei%2C_Saipa_vs._Al-Rayyan_pre-match_conference.jpg/500px-Ali_Daei%2C_Saipa_vs._Al-Rayyan_pre-match_conference.jpg"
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
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2023-2024 برصيد 24 هدفًا مع إنتر ميلان؟",
        "answer": "لاوتارو مارتينيز",
        "playerName": "لاوتارو مارتينيز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg/500px-Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب إنتر ميلان الفائز بلقب الدوري الإيطالي في موسم 2020-2021، منهيًا هيمنة يوفنتوس؟",
        "answer": "أنطونيو كونتي",
        "playerName": "أنطونيو كونتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/20150616_Antonio_Conte.jpg/500px-20150616_Antonio_Conte.jpg"
      },
      {
        "points": 200,
        "question": "من الهدّاف التاريخي للدوري الإيطالي برصيد 274 هدفًا؟",
        "answer": "سيلفيو بيولا",
        "playerName": "سيلفيو بيولا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Silvio_Piola_%28Pro_Vercelli%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ميلان الفائز بلقب الدوري الإيطالي في موسم 2010-2011؟",
        "answer": "ماسيميليانو أليغري",
        "playerName": "ماسيميليانو أليغري",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/90/Incontro_con_le_squadre_finaliste_della_Coppa_Italia_di_calcio_Frecciarossa_Atalanta_-_Juventus_01_-_Massimiliano_Allegri_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب نابولي الفائز بأول لقب دوري إيطالي في تاريخ النادي موسم 1986-1987؟",
        "answer": "أوتافيو بيانكي",
        "playerName": "أوتافيو بيانكي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/96/Ottavio_Bianchi.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2009-2010 برصيد 29 هدفًا مع أودينيزي، رغم فوز إنتر بالثلاثية؟",
        "answer": "أنطونيو دي ناتالي",
        "playerName": "أنطونيو دي ناتالي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/37/Antonio_di_natale.JPG"
      },
      {
        "points": 400,
        "question": "من اللاعب الوحيد الذي سجّل 250 هدفًا في الدوري الإيطالي بقميص روما؟",
        "answer": "فرانشيسكو توتي",
        "playerName": "فرانشيسكو توتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/42/KL-2018_%284%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب يوفنتوس الذي قاده للصعود من الدرجة الثانية في موسم 2006-2007 بعد فضيحة الكالتشوبولي؟",
        "answer": "ديدييه ديشامب",
        "playerName": "ديدييه ديشامب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ فاز بأول نسخة من الدوري الإيطالي بنظام المجموعة الواحدة في موسم 1929-1930؟",
        "answer": "إنتر ميلان (أمبروزيانا إنتر آنذاك)"
      },
      {
        "points": 600,
        "question": "من كان قائد فريق تورينو العظيم «غراندي تورينو» الذي لقي حتفه مع زملائه في كارثة سوبرغا الجوية عام 1949؟",
        "answer": "فالنتينو ماتسولا",
        "playerName": "فالنتينو ماتسولا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/en/0/0e/Valentino_mazzola.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب كالياري الفائز بلقب الدوري الإيطالي الوحيد في تاريخ النادي موسم 1969-1970؟",
        "answer": "مانليو سكوبينيو",
        "playerName": "مانليو سكوبينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Cagliari_-_Gigi_Riva_e_Manlio_Scopigno.jpg/500px-Cagliari_-_Gigi_Riva_e_Manlio_Scopigno.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ فاز بأول بطولة دوري إيطالي في التاريخ عام 1898؟",
        "answer": "جنوى"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2018-2019 برصيد 26 هدفًا مع سامبدوريا، وهو في السادسة والثلاثين من عمره؟",
        "answer": "فابيو كوالياريلا",
        "playerName": "فابيو كوالياريلا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Zenit-Torino_%287%29.jpg/500px-Zenit-Torino_%287%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2016-2017 برصيد 29 هدفًا مع روما؟",
        "answer": "إدين دجيكو",
        "playerName": "إدين دجيكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/20150331_2026_AUT_BIH_2177_Edin_D%C5%BEeko_%28cropped%29.jpg/500px-20150331_2026_AUT_BIH_2177_Edin_D%C5%BEeko_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ميلان الفائز بلقب الدوري الإيطالي في موسم 2021-2022؟",
        "answer": "ستيفانو بيولي",
        "playerName": "ستيفانو بيولي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Persepolis_F.C._v_Al_Nassr_FC%2C_17_February_2025%2C_Stefano_Pioli.jpg/500px-Persepolis_F.C._v_Al_Nassr_FC%2C_17_February_2025%2C_Stefano_Pioli.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب إنتر ميلان في موسم الثلاثية 2009-2010 الذي فاز فيه بلقب الدوري الإيطالي؟",
        "answer": "جوزيه مورينيو",
        "playerName": "جوزيه مورينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Jos%C3%A9_Mourinho_20250206_%281%29.jpg/500px-Jos%C3%A9_Mourinho_20250206_%281%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل برأسه هدف إنتر ميلان الوحيد ضد ميلان في ديربي حسم لقب الدوري الإيطالي في أبريل 2024؟",
        "answer": "فرانشيسكو أتشيربي",
        "playerName": "فرانشيسكو أتشيربي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Francesco_Acerbi_2021.jpg/500px-Francesco_Acerbi_2021.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الأول لميلان في فوزه 3-0 على ساسوولو في الجولة الأخيرة من موسم 2021-2022 ليحسم لقب الدوري؟",
        "answer": "أوليفييه جيرو",
        "playerName": "أوليفييه جيرو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/96/Olivier_Giroud_December_2024.png"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2024-2025 برصيد 25 هدفًا مع أتالانتا؟",
        "answer": "ماتيو ريتيغي",
        "playerName": "ماتيو ريتيغي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Norway_Italy_-_June_2025_A_21_%28cropped%29.jpg/500px-Norway_Italy_-_June_2025_A_21_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2012-2013 برصيد 29 هدفًا مع نابولي قبل انتقاله إلى باريس سان جيرمان؟",
        "answer": "إدينسون كافاني",
        "playerName": "إدينسون كافاني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/PALMEIRAS_X_BOCA_JUNIORS_-_COPA_LIBERTADORES_2023_-_53286889335_%28cropped_2%29.jpg/500px-PALMEIRAS_X_BOCA_JUNIORS_-_COPA_LIBERTADORES_2023_-_53286889335_%28cropped_2%29.jpg"
      },
      {
        "points": 400,
        "question": "من الهدّاف الأجنبي التاريخي للدوري الإيطالي برصيد 225 هدفًا، معظمها بقميص ميلان؟",
        "answer": "غونار نوردال",
        "playerName": "غونار نوردال",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/09/Gunnar_Nordahl_-_AC_Milan.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب هيلاس فيرونا الفائز بلقب الدوري الإيطالي الوحيد في تاريخ النادي موسم 1984-1985؟",
        "answer": "أوزفالدو بانيولي",
        "playerName": "أوزفالدو بانيولي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Osvaldo_Bagnoli%2C_Hellas_Verona_1985.jpg/500px-Osvaldo_Bagnoli%2C_Hellas_Verona_1985.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الذي لعب للأندية الإيطالية الثلاثة الكبرى إنتر وميلان ويوفنتوس، وفاز بلقب الدوري مع ميلان ويوفنتوس؟",
        "answer": "أندريا بيرلو",
        "playerName": "أندريا بيرلو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب نابولي الفائز بلقب الدوري الإيطالي في موسم 1989-1990 بقيادة مارادونا؟",
        "answer": "ألبرتو بيغون",
        "playerName": "ألبرتو بيغون",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/bb/Alberto_Bigon.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2005-2006 برصيد 31 هدفًا مع فيورنتينا؟",
        "answer": "لوكا توني",
        "playerName": "لوكا توني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg/500px-FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_33_%28Luca_Toni%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2004-2005 برصيد 24 هدفًا مع ليفورنو الصاعد حديثًا آنذاك؟",
        "answer": "كريستيانو لوكاريللي",
        "playerName": "كريستيانو لوكاريللي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Lucarelli_2011_%28cropped%29.jpg/500px-Lucarelli_2011_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "لاعبان تقاسما لقب هدّاف الدوري الإيطالي في موسم 2001-2002 برصيد 24 هدفًا، أحدهما دافيد تريزيغيه مع يوفنتوس؛ من الآخر الذي كان مع بياتشنزا؟",
        "answer": "داريو هوبنر",
        "playerName": "داريو هوبنر"
      },
      {
        "points": 400,
        "question": "من كان مدرب لاتسيو الفائز بأول لقب دوري إيطالي في تاريخ النادي موسم 1973-1974؟",
        "answer": "توماسو مايستريللي",
        "playerName": "توماسو مايستريللي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f8/Tommaso_Maestrelli_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من أصغر لاعب سجّل هدفًا في تاريخ الدوري الإيطالي، وكان عمره 15 عامًا و287 يومًا مع روما عام 1937؟",
        "answer": "أميديو أماديي",
        "playerName": "أميديو أماديي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Amedeo_Amadei_Roma.jpg/500px-Amedeo_Amadei_Roma.jpg"
      },
      {
        "points": 600,
        "question": "من أكبر لاعب سجّل هدفًا في تاريخ الدوري الإيطالي، بعمر 41 عامًا و166 يومًا مع ميلان ضد أودينيزي عام 2023؟",
        "answer": "زلاتان إبراهيموفيتش",
        "playerName": "زلاتان إبراهيموفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ صاحب أطول سلسلة دون هزيمة في تاريخ الدوري الإيطالي بواقع 58 مباراة بين عامي 1991 و1993؟",
        "answer": "ميلان"
      },
      {
        "points": 600,
        "question": "أي نادٍ حقق الرقم القياسي بـ17 فوزًا متتاليًا في الدوري الإيطالي في موسم 2006-2007؟",
        "answer": "إنتر ميلان"
      },
      {
        "points": 600,
        "question": "من اللاعب الوحيد الذي فاز بلقب هدّاف الدوري الإيطالي مع ثلاثة أندية مختلفة: يوفنتوس وإنتر ميلان وميلان؟",
        "answer": "زلاتان إبراهيموفيتش",
        "playerName": "زلاتان إبراهيموفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg"
      },
      {
        "points": 600,
        "question": "من أول حارس مرمى سجّل هدفًا في تاريخ الدوري الإيطالي، وكان برأسية ليوفنتوس ضد أتالانتا عام 1992؟",
        "answer": "ميكيلانجيلو رامبولا",
        "playerName": "ميكيلانجيلو رامبولا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Michelangelo_Rampulla_-_Varese_Calcio_1982-83.jpg/500px-Michelangelo_Rampulla_-_Varese_Calcio_1982-83.jpg"
      },
      {
        "points": 600,
        "question": "من أكثر لاعب أجنبي مشاركة في مباريات الدوري الإيطالي عبر التاريخ برصيد 615 مباراة مع إنتر ميلان؟",
        "answer": "خافيير زانيتي",
        "playerName": "خافيير زانيتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Metalist-Inter_%282%29.jpg/500px-Metalist-Inter_%282%29.jpg"
      },
      {
        "points": 600,
        "question": "من أكثر مدرب فاز بلقب الدوري الإيطالي عبر التاريخ برصيد سبعة ألقاب مع يوفنتوس وإنتر ميلان؟",
        "answer": "جيوفاني تراباتوني",
        "playerName": "جيوفاني تراباتوني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/FIFA_WC-qualification_2014_-_Austria_vs_Ireland_2013-09-10_-_Giovanni_Trapattoni_03_%28cropped%29.JPG/500px-FIFA_WC-qualification_2014_-_Austria_vs_Ireland_2013-09-10_-_Giovanni_Trapattoni_03_%28cropped%29.JPG"
      },
      {
        "points": 200,
        "question": "أي نادٍ هو الأكثر فوزًا بلقب الدوري الإيطالي عبر التاريخ؟",
        "answer": "يوفنتوس"
      },
      {
        "points": 200,
        "question": "من المدافع الإيطالي الذي قضى مسيرته الاحترافية كاملة بقميص ميلان واعتزل عام 2009؟",
        "answer": "باولو مالديني",
        "playerName": "باولو مالديني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg"
      },
      {
        "points": 200,
        "question": "من الهدّاف التاريخي لنادي يوفنتوس في جميع البطولات؟",
        "answer": "أليساندرو دل بييرو",
        "playerName": "أليساندرو دل بييرو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "ما اسم الدرع الصغير الذي يضعه بطل الدوري الإيطالي على قميصه في الموسم التالي لفوزه باللقب؟",
        "answer": "السكوديتو"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإيطالي في موسم 2006-2007 برصيد 26 هدفًا مع روما، وهو الموسم الذي غاب فيه يوفنتوس عن البطولة بسبب هبوطه إلى الدرجة الثانية؟",
        "answer": "فرانشيسكو توتي",
        "playerName": "فرانشيسكو توتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/42/KL-2018_%284%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب ميلان الفائز بلقب الدوري الإيطالي في موسم 2003-2004؟",
        "answer": "كارلو أنشيلوتي",
        "playerName": "كارلو أنشيلوتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg/500px-Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg"
      },
      {
        "points": 400,
        "question": "من المدرب الذي فاز بلقب الدوري الإيطالي مع ثلاثة أندية مختلفة، آخرها نابولي في موسم 2024-2025 بعد يوفنتوس وإنتر ميلان؟",
        "answer": "أنطونيو كونتي",
        "playerName": "أنطونيو كونتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/20150616_Antonio_Conte.jpg/500px-20150616_Antonio_Conte.jpg"
      },
      {
        "points": 400,
        "question": "من المهاجم الهولندي الذي تصدّر هدّافي الدوري الإيطالي في موسم 1991-1992 برصيد 25 هدفًا مع ميلان؟",
        "answer": "ماركو فان باستن",
        "playerName": "ماركو فان باستن",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marco_van_Basten_%282%29_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الألماني الذي سجّل خمسة أهداف في مباراة واحدة للاتسيو ضد بولونيا في الدوري الإيطالي عام 2013؟",
        "answer": "ميروسلاف كلوزه",
        "playerName": "ميروسلاف كلوزه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg/500px-2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الأرجنتيني الذي سجّل في أول 11 مباراة متتالية من موسم 1994-1995 مع فيورنتينا، وهو رقم قياسي لبداية موسم في الدوري الإيطالي؟",
        "answer": "غابرييل باتيستوتا",
        "playerName": "غابرييل باتيستوتا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/13/Omar_Batistuta_%282%29.jpg"
      },
      {
        "points": 600,
        "question": "من أصغر لاعب شارك في مباراة بالدوري الإيطالي عبر التاريخ، بعمر 15 عامًا و274 يومًا مع بولونيا ضد جنوى عام 2021؟",
        "answer": "ويزدوم أمي",
        "playerName": "ويزدوم أمي"
      },
      {
        "points": 600,
        "question": "أي نادٍ حقق أكبر فوز في تاريخ الدوري الإيطالي بفوزه 10-0 على أليساندريا عام 1948؟",
        "answer": "تورينو"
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
      },
      {
        "points": 200,
        "question": "من صنع هدف أنخيل دي ماريا الثاني للأرجنتين في نهائي كأس العالم 2022 ضد فرنسا؟",
        "answer": "أليكسيس ماك أليستر",
        "playerName": "أليكسيس ماك أليستر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg/500px-Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف فرنسا الأول في نهائي كأس العالم 2018 ضد كرواتيا، وكان هدفًا بالخطأ في مرماه؟",
        "answer": "ماريو مانزوكيتش",
        "playerName": "ماريو مانزوكيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mario_Mand%C5%BEuki%C4%87_in_2018.jpg/500px-Mario_Mand%C5%BEuki%C4%87_in_2018.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف تعادل كرواتيا ضد إنجلترا في نصف نهائي كأس العالم 2018 قبل الفوز في الوقت الإضافي؟",
        "answer": "إيفان بيريشيتش",
        "playerName": "إيفان بيريشيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Ivan_Perisic_Croatia_v_Portugal_2_July_2026-033.jpg/500px-Ivan_Perisic_Croatia_v_Portugal_2_July_2026-033.jpg"
      },
      {
        "points": 200,
        "question": "من صنع هدف كيليان مبابي لفرنسا في نهائي كأس العالم 2018 ضد كرواتيا؟",
        "answer": "ثيو هيرنانديز",
        "playerName": "ثيو هيرنانديز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Theo_Hernandez_France_v_Sweden_6.30.26-245.jpg/500px-Theo_Hernandez_France_v_Sweden_6.30.26-245.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدف فوز المغرب على البرتغال في ربع نهائي كأس العالم 2022 برأسية؟",
        "answer": "يوسف النصيري",
        "playerName": "يوسف النصيري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Ennesyri.jpg/500px-Ennesyri.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الوحيد الذي سجّل خمسة أهداف في مباراة واحدة بكأس العالم، ضد الكاميرون عام 1994؟",
        "answer": "أوليغ سالينكو",
        "playerName": "أوليغ سالينكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/O.Salenko.JPG/500px-O.Salenko.JPG"
      },
      {
        "points": 400,
        "question": "من أصغر لاعب سجّل هدفًا في تاريخ كأس العالم، وكان عمره 17 عامًا ضد ويلز عام 1958؟",
        "answer": "بيليه",
        "playerName": "بيليه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Pele_con_brasil_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من صنع برأسية طويلة هدف روبن فان بيرسي الشهير بالطيران لهولندا ضد إسبانيا في كأس العالم 2014؟",
        "answer": "دالي بليند",
        "playerName": "دالي بليند",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Zarya-MU_%286%29_%E2%80%94_%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول هدف في مباراة نهائية لكأس العالم، لمنتخب أوروغواي ضد الأرجنتين عام 1930؟",
        "answer": "بابلو دورادو",
        "playerName": "بابلو دورادو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/31/Pablo_Dorado_%28cropped%29.JPG"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز إيطاليا على تشيكوسلوفاكيا في الوقت الإضافي لنهائي كأس العالم 1934؟",
        "answer": "أنجيلو سكيافيو",
        "playerName": "أنجيلو سكيافيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Angelo_Schiavio_-_1925_-_Bologna_FC.jpg/500px-Angelo_Schiavio_-_1925_-_Bologna_FC.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب بديل يسجّل هدفًا في نهائي كأس العالم، عندما عادل لهولندا ضد الأرجنتين عام 1978؟",
        "answer": "ديك نانينغا",
        "playerName": "ديك نانينغا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Dick_Nanninga_1978color.jpg/500px-Dick_Nanninga_1978color.jpg"
      },
      {
        "points": 600,
        "question": "من صاحب أسرع هاتريك في تاريخ كأس العالم، وسجّله في سبع دقائق للمجر ضد السلفادور عام 1982؟",
        "answer": "لاسلو كيس",
        "playerName": "لاسلو كيس"
      },
      {
        "points": 200,
        "question": "من سجّل هدف ألمانيا الأول في فوزها الشهير 7-1 على البرازيل في نصف نهائي كأس العالم 2014؟",
        "answer": "توماس مولر",
        "playerName": "توماس مولر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg/500px-Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان حارس مرمى منتخب إسبانيا في نهائي كأس العالم 2010 ضد هولندا؟",
        "answer": "إيكر كاسياس",
        "playerName": "إيكر كاسياس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/500px-Iker-Casillas-SportsTrade-2021-cropped.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل برأسية طائرة هدف تعادل هولندا ضد إسبانيا في كأس العالم 2014؟",
        "answer": "روبن فان بيرسي",
        "playerName": "روبن فان بيرسي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/65/Loco-Fener_%2810%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد منتخب إيطاليا الفائز بكأس العالم 2006؟",
        "answer": "فابيو كانافارو",
        "playerName": "فابيو كانافارو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Fabio_Cannavaro_2011.jpg/500px-Fabio_Cannavaro_2011.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الثاني لفرنسا في فوزها على البرازيل في نهائي كأس العالم 1998؟",
        "answer": "زين الدين زيدان",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg"
      },
      {
        "points": 200,
        "question": "من فاز بالحذاء الذهبي لهداف كأس العالم 2018 برصيد ستة أهداف؟",
        "answer": "هاري كين",
        "playerName": "هاري كين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف فوز كرواتيا على إنجلترا في الوقت الإضافي لنصف نهائي كأس العالم 2018؟",
        "answer": "ماريو مانزوكيتش",
        "playerName": "ماريو مانزوكيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mario_Mand%C5%BEuki%C4%87_in_2018.jpg/500px-Mario_Mand%C5%BEuki%C4%87_in_2018.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل من ركلة جزاء هدف الأرجنتين الأول في نهائي كأس العالم 2022 ضد فرنسا؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 400,
        "question": "أي منتخب كان أول منتخب أفريقي يصل إلى ربع نهائي كأس العالم، وكان ذلك عام 1990؟",
        "answer": "الكاميرون"
      },
      {
        "points": 400,
        "question": "من سجّل برأسه هدف تعادل إيطاليا ضد فرنسا في نهائي كأس العالم 2006؟",
        "answer": "ماركو ماتيراتزي",
        "playerName": "ماركو ماتيراتزي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Marco_Materazzi_2020.jpg/500px-Marco_Materazzi_2020.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الفرنسي الوحيد الذي أضاع ركلته في ركلات ترجيح نهائي كأس العالم 2006 ضد إيطاليا؟",
        "answer": "دافيد تريزيغيه",
        "playerName": "دافيد تريزيغيه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg/500px-David_Trezeguet_became_Save_the_Dream_Ambassador%2C_2017_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس مرمى ألمانيا الذي صدّ ركلتين في ركلات ترجيح ربع نهائي كأس العالم 2006 ضد الأرجنتين؟",
        "answer": "ينس ليمان",
        "playerName": "ينس ليمان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg/500px-Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدف فوز السنغال على فرنسا حاملة اللقب في المباراة الافتتاحية لكأس العالم 2002؟",
        "answer": "بابا بوبا ديوب",
        "playerName": "بابا بوبا ديوب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Papa_Bouba_Diop_en_mai_2014.JPG/500px-Papa_Bouba_Diop_en_mai_2014.JPG"
      },
      {
        "points": 400,
        "question": "من اللاعب الذي سجّل في كل مباريات منتخبه الست في كأس العالم 1970، من دور المجموعات حتى النهائي؟",
        "answer": "جاييرزينيو",
        "playerName": "جاييرزينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Jairzinho_1970s.jpg/500px-Jairzinho_1970s.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدف إنجلترا الذي عادل به النتيجة ضد ألمانيا الغربية في نصف نهائي كأس العالم 1990؟",
        "answer": "غاري لينيكر",
        "playerName": "غاري لينيكر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Prime_Minister_Keir_Starmer_hosts_St_George%27s_Day_Reception_%2854470857860%29_%28cropped%29.jpg/500px-Prime_Minister_Keir_Starmer_hosts_St_George%27s_Day_Reception_%2854470857860%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من المدرب الذي فاز بكأس العالم مع فرنسا لاعبًا عام 1998 ومدربًا عام 2018؟",
        "answer": "ديدييه ديشامب",
        "playerName": "ديدييه ديشامب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول أهداف إيطاليا في نهائي كأس العالم 1982 ضد ألمانيا الغربية؟",
        "answer": "باولو روسي",
        "playerName": "باولو روسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول أهداف إيطاليا في نهائي كأس العالم 1982 ضد ألمانيا الغربية؟",
        "answer": "باولو روسي",
        "playerName": "باولو روسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg"
      },
      {
        "points": 600,
        "question": "من اللاعب الوحيد الذي شارك في ثلاث مباريات نهائية لكأس العالم، أعوام 1994 و1998 و2002؟",
        "answer": "كافو",
        "playerName": "كافو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg/500px-Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل برأسه الهدف الأول للبرازيل في نهائي كأس العالم 1970 ضد إيطاليا؟",
        "answer": "بيليه",
        "playerName": "بيليه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Pele_con_brasil_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز أوروغواي على البرازيل في مباراة «الماراكانازو» الحاسمة لكأس العالم 1950؟",
        "answer": "ألسيدس غيغيا",
        "playerName": "ألسيدس غيغيا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/AS_Roma_-_Alcides_Ghiggia.jpg/500px-AS_Roma_-_Alcides_Ghiggia.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول للسويد في نهائي كأس العالم 1958 ضد البرازيل؟",
        "answer": "نيلس ليدهولم",
        "playerName": "نيلس ليدهولم",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Nils_Liedholm-1959.jpg/500px-Nils_Liedholm-1959.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب يُطرد في تاريخ كأس العالم، وكان ذلك مع بيرو ضد رومانيا عام 1930؟",
        "answer": "بلاسيدو غاليندو",
        "playerName": "بلاسيدو غاليندو"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول لإيطاليا في فوزها على ألمانيا الغربية في نهائي كأس العالم 1982؟",
        "answer": "باولو روسي",
        "playerName": "باولو روسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg"
      },
      {
        "points": 200,
        "question": "أي منتخب فاز بأول نسخة من كأس العالم عام 1930؟",
        "answer": "أوروغواي"
      },
      {
        "points": 200,
        "question": "من الهدّاف التاريخي لكأس العالم برصيد 16 هدفًا؟",
        "answer": "ميروسلاف كلوزه",
        "playerName": "ميروسلاف كلوزه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg/500px-2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg"
      },
      {
        "points": 200,
        "question": "أي منتخب هو الأكثر فوزًا بكأس العالم برصيد خمسة ألقاب؟",
        "answer": "البرازيل"
      },
      {
        "points": 200,
        "question": "في أي دولة أُقيمت كأس العالم عام 2018؟",
        "answer": "روسيا"
      },
      {
        "points": 400,
        "question": "من سجّل هدف فوز ألمانيا على الأرجنتين في الوقت الإضافي لنهائي كأس العالم 2014؟",
        "answer": "ماريو غوتزه",
        "playerName": "ماريو غوتزه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Mario_G%C3%B6tze%2C_Germany_national_football_team_%2807%29.jpg/500px-Mario_G%C3%B6tze%2C_Germany_national_football_team_%2807%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس مرمى الأرجنتين الذي تصدّى لركلتين في ركلات ترجيح نهائي كأس العالم 2022 ضد فرنسا؟",
        "answer": "إيميليانو مارتينيز",
        "playerName": "إيميليانو مارتينيز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg/500px-Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg"
      },
      {
        "points": 400,
        "question": "أي منتخب كان أول منتخب آسيوي يصل إلى نصف نهائي كأس العالم، وكان ذلك عام 2002؟",
        "answer": "كوريا الجنوبية"
      },
      {
        "points": 400,
        "question": "من كان قائد منتخب فرنسا الذي رفع كأس العالم عام 2018؟",
        "answer": "هوغو لوريس",
        "playerName": "هوغو لوريس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Hugo_Lloris_NYCFC_v_LAFC_17_October_2026-053_%28cropped%29.jpg/500px-Hugo_Lloris_NYCFC_v_LAFC_17_October_2026-053_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل من ركلة جزاء أسرع هدف في تاريخ نهائيات كأس العالم، بعد دقيقة واحدة فقط من بداية نهائي 1974؟",
        "answer": "يوهان نيسكنز",
        "playerName": "يوهان نيسكنز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Johan_Neeskens_1974.jpg/500px-Johan_Neeskens_1974.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب سجّل أهدافًا في مباراتين نهائيتين متتاليتين لكأس العالم، عامي 1958 و1962؟",
        "answer": "فافا",
        "playerName": "فافا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Vav%C3%A1_en_1962.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف تعادل ألمانيا الغربية ضد إيطاليا في نهائي كأس العالم 1982 قبل أن تخسر 3-1؟",
        "answer": "كارل هاينز رومينيغه",
        "playerName": "كارل هاينز رومينيغه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/2015-02-06_Rummenigge_0370_%28cropped%29.JPG/500px-2015-02-06_Rummenigge_0370_%28cropped%29.JPG"
      },
      {
        "points": 600,
        "question": "من كان مدرب منتخب البرازيل الفائز بكأس العالم عام 2002؟",
        "answer": "لويز فيليبي سكولاري",
        "playerName": "لويز فيليبي سكولاري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Felip%C3%A3o_cropped.jpg/500px-Felip%C3%A3o_cropped.jpg"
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
      },
      {
        "points": 200,
        "question": "من صنع هدف ميكيل أويارزابال الذي منح إسبانيا الفوز على إنجلترا في نهائي يورو 2024؟",
        "answer": "مارك كوكوريا",
        "playerName": "مارك كوكوريا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Marc_Cucurella_Argentina_v_Spain_19_July_2026-064_%28cropped%29.jpg/500px-Marc_Cucurella_Argentina_v_Spain_19_July_2026-064_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان حارس مرمى منتخب اليونان الأساسي في نهائي يورو 2004 ضد البرتغال؟",
        "answer": "أنطونيوس نيكوبوليدس",
        "playerName": "أنطونيوس نيكوبوليدس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Antonios_Nikopolidis_2018.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل أول هدف في بطولة يورو 2024، لألمانيا ضد اسكتلندا في المباراة الافتتاحية؟",
        "answer": "فلوريان فيرتز",
        "playerName": "فلوريان فيرتز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg/500px-Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد منتخب الدنمارك الفائز ببطولة أمم أوروبا عام 1992؟",
        "answer": "لارس أولسن",
        "playerName": "لارس أولسن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/FIFA_WC-qualification_2014_-_Austria_vs_Faroe_Islands_2013-03-22_%2830%29.jpg/500px-FIFA_WC-qualification_2014_-_Austria_vs_Faroe_Islands_2013-03-22_%2830%29.jpg"
      },
      {
        "points": 400,
        "question": "من صنع هدف ماركو فان باستن الشهير من زاوية ضيقة لهولندا في نهائي يورو 1988 ضد الاتحاد السوفيتي؟",
        "answer": "أرنولد مورين",
        "playerName": "أرنولد مورين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/18/Arnold_M%C3%BChren.jpg/500px-Arnold_M%C3%BChren.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الإنجليزي الذي أضاع ركلة الترجيح الأخيرة والحاسمة ضد إيطاليا في نهائي يورو 2020؟",
        "answer": "بوكايو ساكا",
        "playerName": "بوكايو ساكا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg/500px-Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل بتسديدة ساقطة شهيرة من فوق الحارس هدف جمهورية التشيك الوحيد ضد البرتغال في ربع نهائي يورو 1996؟",
        "answer": "كاريل بوبورسكي",
        "playerName": "كاريل بوبورسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Karel_Poborsk%C3%BD_%282012%29.jpg/500px-Karel_Poborsk%C3%BD_%282012%29.jpg"
      },
      {
        "points": 400,
        "question": "من نفّذ الركلة الركنية التي سجّل منها أنجيلوس خاريستياس هدف فوز اليونان على البرتغال في نهائي يورو 2004؟",
        "answer": "أنجيلوس باسيناس",
        "playerName": "أنجيلوس باسيناس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/de/Basinas_2008.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول هدف في مباراة نهائية لبطولة أمم أوروبا، ليوغوسلافيا ضد الاتحاد السوفيتي عام 1960؟",
        "answer": "ميلان غاليتش",
        "playerName": "ميلان غاليتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Milan_Gali%C4%87.png/500px-Milan_Gali%C4%87.png"
      },
      {
        "points": 600,
        "question": "من سجّل برأسه هدف فوز إسبانيا على الاتحاد السوفيتي في نهائي أمم أوروبا عام 1964؟",
        "answer": "مارسيلينو مارتينيز",
        "playerName": "مارسيلينو مارتينيز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/56/Marcelino_Mart%C3%ADnez.png"
      },
      {
        "points": 600,
        "question": "من أول لاعب سجّل في نهائيين مختلفين لبطولة أمم أوروبا، عامي 2008 و2012؟",
        "answer": "فرناندو توريس",
        "playerName": "فرناندو توريس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/57/Fernando_Torres_2017.jpg"
      },
      {
        "points": 600,
        "question": "من صاحب أسرع هدف في تاريخ بطولة أمم أوروبا، وسجّله بعد 23 ثانية لألبانيا ضد إيطاليا في يورو 2024؟",
        "answer": "نيديم بايرامي",
        "playerName": "نيديم بايرامي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Rangers_v_Tottenham_Hotspur_-_54202812415_%28Nedim_Bajrami%29.jpg/500px-Rangers_v_Tottenham_Hotspur_-_54202812415_%28Nedim_Bajrami%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الأول لإسبانيا في فوزها على إنجلترا في نهائي يورو 2024؟",
        "answer": "نيكو ويليامز",
        "playerName": "نيكو ويليامز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg/500px-Nico_Williams_Argentina_v_Spain_19_July_2026-196_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان حارس مرمى منتخب إنجلترا في نهائي يورو 2024 ضد إسبانيا؟",
        "answer": "جوردان بيكفورد",
        "playerName": "جوردان بيكفورد",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg/500px-Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد منتخب البرتغال الفائز ببطولة يورو 2016؟",
        "answer": "كريستيانو رونالدو",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف تعادل فرنسا المتأخر ضد إيطاليا في نهائي يورو 2000؟",
        "answer": "سيلفان ويلتورد",
        "playerName": "سيلفان ويلتورد",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Sylvain_Wiltord_Rennes_081229.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب اليونان الفائز ببطولة يورو 2004؟",
        "answer": "أوتو ريهاغل",
        "playerName": "أوتو ريهاغل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Otto_Rehhagel_01-2.jpg/500px-Otto_Rehhagel_01-2.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الأول لهولندا في فوزها على الاتحاد السوفيتي في نهائي يورو 1988؟",
        "answer": "رود خوليت",
        "playerName": "رود خوليت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من فاز بالحذاء الذهبي لهداف يورو 2016 برصيد ستة أهداف؟",
        "answer": "أنطوان غريزمان",
        "playerName": "أنطوان غريزمان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل الهدف الأول لإسبانيا في فوزها على إيطاليا في نهائي يورو 2012؟",
        "answer": "دافيد سيلفا",
        "playerName": "دافيد سيلفا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/David_Silva_2017.jpg/500px-David_Silva_2017.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل من ركلة جزاء الهدف الأول لجمهورية التشيك ضد ألمانيا في نهائي يورو 1996؟",
        "answer": "باتريك بيرغر",
        "playerName": "باتريك بيرغر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Patrik_Berger_-_53690895485.jpg/500px-Patrik_Berger_-_53690895485.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الإنجليزي الذي أضاع ركلة الترجيح الحاسمة ضد ألمانيا في نصف نهائي يورو 1996؟",
        "answer": "غاريث ساوثغيت",
        "playerName": "غاريث ساوثغيت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Southgate_2023.jpg/500px-Southgate_2023.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل الهدف الأول للدنمارك في فوزها على ألمانيا في نهائي يورو 1992؟",
        "answer": "جون ينسن",
        "playerName": "جون ينسن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/John-faxe-jensen-2002.jpg/500px-John-faxe-jensen-2002.jpg"
      },
      {
        "points": 400,
        "question": "من كان حارس مرمى منتخب جمهورية التشيك في نهائي يورو 1996 ضد ألمانيا؟",
        "answer": "بيتر كوبا",
        "playerName": "بيتر كوبا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Petr_Kouba.jpg/500px-Petr_Kouba.jpg"
      },
      {
        "points": 400,
        "question": "من صنع هدف فرناندو توريس الذي منح إسبانيا الفوز على ألمانيا في نهائي يورو 2008؟",
        "answer": "تشافي هيرنانديز",
        "playerName": "تشافي هيرنانديز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "أي منتخب كان أول من فاز ببطولة أمم أوروبا مرتين متتاليتين، عامي 2008 و2012؟",
        "answer": "إسبانيا"
      },
      {
        "points": 400,
        "question": "من سجّل مباشرة من ركلة ركنية هدف البرتغال الثاني ضد هولندا في نصف نهائي يورو 2004؟",
        "answer": "مانيش",
        "playerName": "مانيش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/KL_2015_Final_%284%29.jpg/500px-KL_2015_Final_%284%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هاتريك إسبانيا في فوزها على روسيا في دور مجموعات يورو 2008؟",
        "answer": "دافيد فيا",
        "playerName": "دافيد فيا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل في الوقت الإضافي هدف فوز الاتحاد السوفيتي على يوغوسلافيا في نهائي أمم أوروبا 1960؟",
        "answer": "فيكتور بونيدلنيك",
        "playerName": "فيكتور بونيدلنيك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Ponedelnik.jpg/500px-Ponedelnik.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول لإسبانيا في فوزها على الاتحاد السوفيتي في نهائي أمم أوروبا 1964؟",
        "answer": "تشوس بيريدا",
        "playerName": "تشوس بيريدا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/80/Pereda.gif"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول لإيطاليا في مباراة إعادة نهائي أمم أوروبا 1968 ضد يوغوسلافيا؟",
        "answer": "لويجي ريفا",
        "playerName": "لويجي ريفا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Gigi_Riva%2C_Italia%2C_1968_%28cropped%29.JPG"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول لألمانيا الغربية في فوزها على الاتحاد السوفيتي في نهائي أمم أوروبا 1972؟",
        "answer": "غيرد مولر",
        "playerName": "غيرد مولر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Gerd_M%C3%BCller_c1973_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الأول لتشيكوسلوفاكيا في نهائي أمم أوروبا 1976 ضد ألمانيا الغربية؟",
        "answer": "يان شفيهليك",
        "playerName": "يان شفيهليك"
      },
      {
        "points": 600,
        "question": "من سجّل برأسه هدف تعادل ألمانيا الغربية الثاني ضد تشيكوسلوفاكيا في نهائي أمم أوروبا 1976؟",
        "answer": "بيرند هولتسينباين",
        "playerName": "بيرند هولتسينباين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/2018-09-17_Eintracht_Frankfurt_Golf_Open_Bernd_H%C3%B6lzenbein-8819.jpg/500px-2018-09-17_Eintracht_Frankfurt_Golf_Open_Bernd_H%C3%B6lzenbein-8819.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل من ركلة حرة الهدف الأول لفرنسا في فوزها على إسبانيا في نهائي أمم أوروبا 1984؟",
        "answer": "ميشيل بلاتيني",
        "playerName": "ميشيل بلاتيني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/66/Michel_Platini_2010_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من صاحب أول هدف بالخطأ في مرماه في تاريخ بطولة أمم أوروبا، وكان ذلك مع تشيكوسلوفاكيا ضد هولندا عام 1976؟",
        "answer": "أنتون أوندروش",
        "playerName": "أنتون أوندروش"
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
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2021-2022 برصيد 27 هدفًا مع ريال مدريد؟",
        "answer": "كريم بنزيما",
        "playerName": "كريم بنزيما",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ديبورتيفو لاكورونيا الفائز بلقب الدوري الإسباني في موسم 1999-2000؟",
        "answer": "خافيير إروريتا",
        "playerName": "خافيير إروريتا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Javier_Irureta_1973.jpg/500px-Javier_Irureta_1973.jpg"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2019-2020 برصيد 25 هدفًا مع برشلونة؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ريال مدريد الفائز بلقب الدوري الإسباني في موسم 2016-2017؟",
        "answer": "زين الدين زيدان",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب أتلتيك بلباو الفائز بثنائية الدوري والكأس في موسم 1983-1984؟",
        "answer": "خافيير كليمنتي",
        "playerName": "خافيير كليمنتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/0d/JaviClemente.jpg"
      },
      {
        "points": 400,
        "question": "في أي موسم فاز إشبيلية بلقب الدوري الإسباني الوحيد في تاريخه؟",
        "answer": "موسم 1945-1946"
      },
      {
        "points": 400,
        "question": "من الهدّاف التاريخي لفالنسيا في الدوري الإسباني برصيد 195 هدفًا؟",
        "answer": "إدموندو سواريز «موندو»",
        "playerName": "إدموندو سواريز"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسم 1993-1994 برصيد 27 هدفًا مع برشلونة؟",
        "answer": "روماريو",
        "playerName": "روماريو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg/500px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ فاز بأول نسخة من الدوري الإسباني «لاليغا» في موسم 1929؟",
        "answer": "برشلونة"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي سجّل 27 هدفًا في 17 مباراة فقط مع أتلتيك بلباو في موسم 1930-1931؟",
        "answer": "أغوستين ساوتو «باتا»",
        "playerName": "أغوستين ساوتو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Foto_Bata.png"
      },
      {
        "points": 600,
        "question": "من كان مدرب لاس بالماس الذي قاده لوصافة الدوري الإسباني في موسم 1968-1969، وهو أفضل مركز في تاريخ النادي؟",
        "answer": "لويس مولوني",
        "playerName": "لويس مولوني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Spain_national_football_team_at_1950_FIFA_World_Cup_qualifications.jpg/500px-Spain_national_football_team_at_1950_FIFA_World_Cup_qualifications.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب ريال بيتيس الفائز بلقب الدوري الإسباني الوحيد في تاريخ النادي موسم 1934-1935؟",
        "answer": "باتريك أوكونيل",
        "playerName": "باتريك أوكونيل"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2023-2024 برصيد 24 هدفًا مع جيرونا؟",
        "answer": "أرتيم دوفبيك",
        "playerName": "أرتيم دوفبيك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Artem_Dovbyk_2025_%28cropped%29.jpeg/500px-Artem_Dovbyk_2025_%28cropped%29.jpeg"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإسباني في موسمه الأول مع برشلونة 2022-2023 برصيد 23 هدفًا؟",
        "answer": "روبرت ليفاندوفسكي",
        "playerName": "روبرت ليفاندوفسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب أتلتيكو مدريد الفائز بلقب الدوري الإسباني في موسم 2020-2021؟",
        "answer": "دييغو سيميوني",
        "playerName": "دييغو سيميوني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Diego_Simeone_-_240422_192621-2_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Diego_Simeone_-_240422_192621-2_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب برشلونة الفائز بلقب الدوري الإسباني في موسم 2022-2023؟",
        "answer": "تشافي هيرنانديز",
        "playerName": "تشافي هيرنانديز"
      },
      {
        "points": 200,
        "question": "من كان مدرب ريال مدريد الفائز بلقب الدوري الإسباني في موسم 2021-2022؟",
        "answer": "كارلو أنشيلوتي",
        "playerName": "كارلو أنشيلوتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg/500px-Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب برشلونة الفائز بلقب الدوري الإسباني في موسمي 2017-2018 و2018-2019؟",
        "answer": "إرنستو فالفيردي",
        "playerName": "إرنستو فالفيردي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Valverde_2014.jpg/500px-Valverde_2014.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل 48 هدفًا في الدوري الإسباني في موسم 2014-2015، وهو أعلى رصيد في موسم واحد بتاريخ ريال مدريد؟",
        "answer": "كريستيانو رونالدو",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف تعادل أتلتيكو مدريد ضد ريال بلد الوليد في الجولة الأخيرة من موسم 2020-2021 قبل هدف الحسم؟",
        "answer": "أنخيل كوريا",
        "playerName": "أنخيل كوريا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Argentina_national_football_team_-_2_-_2022_%28%C3%81ngel_Correa%29.jpg"
      },
      {
        "points": 400,
        "question": "من صاحب الرقم القياسي لأكبر عدد من الأهداف في موسم واحد بالدوري الإسباني برصيد 50 هدفًا في موسم 2011-2012؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2008-2009 برصيد 32 هدفًا مع أتلتيكو مدريد؟",
        "answer": "دييغو فورلان",
        "playerName": "دييغو فورلان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/U10_Diego_Forl%C3%A1n_7524.jpg/500px-U10_Diego_Forl%C3%A1n_7524.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2007-2008 برصيد 27 هدفًا مع ريال مايوركا؟",
        "answer": "داني غويزا",
        "playerName": "داني غويزا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Danig.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسمه الأول مع ريال مدريد 2006-2007 برصيد 25 هدفًا؟",
        "answer": "رود فان نيستلروي",
        "playerName": "رود فان نيستلروي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Ruud_van_Nistelrooy_2017.jpg/500px-Ruud_van_Nistelrooy_2017.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2005-2006 برصيد 26 هدفًا مع برشلونة؟",
        "answer": "صامويل إيتو",
        "playerName": "صامويل إيتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف الدوري الإسباني في موسم 2002-2003 برصيد 29 هدفًا مع ديبورتيفو لاكورونيا؟",
        "answer": "روي ماكاي",
        "playerName": "روي ماكاي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Roy_Makaay_001.jpg/500px-Roy_Makaay_001.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب ريال سوسيداد الفائز بلقبي الدوري الإسباني المتتاليين في موسمي 1980-1981 و1981-1982؟",
        "answer": "ألبرتو أورمايتشيا",
        "playerName": "ألبرتو أورمايتشيا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/ea/San_Sebasti%C3%A1n_-_Estadio_de_Anoeta_2_%28Ormaetxea%29.jpg"
      },
      {
        "points": 400,
        "question": "لاعبان يتقاسمان الرقم القياسي لأكبر عدد من المباريات في تاريخ الدوري الإسباني برصيد 622 مباراة؛ من هما؟",
        "answer": "أندوني زوبيزاريتا وخواكين سانشيز"
      },
      {
        "points": 600,
        "question": "من أصغر لاعب سجّل هدفًا في تاريخ الدوري الإسباني، بعمر 16 عامًا و87 يومًا مع برشلونة عام 2023؟",
        "answer": "لامين يامال",
        "playerName": "لامين يامال",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/Lamine_Yamal_France_v_Spain_7.24.26-142.jpg/500px-Lamine_Yamal_France_v_Spain_7.24.26-142.jpg"
      },
      {
        "points": 600,
        "question": "من أكبر لاعب سجّل هدفًا في تاريخ الدوري الإسباني، بعمر 40 عامًا و138 يومًا مع ديبورتيفو لاكورونيا عام 2003؟",
        "answer": "دوناتو غاما",
        "playerName": "دوناتو غاما",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/DonatoGamadaSilva.jpg/500px-DonatoGamadaSilva.jpg"
      },
      {
        "points": 600,
        "question": "من صاحب أسرع هدف في تاريخ الدوري الإسباني، وسجّله بعد 7.22 ثانية فقط لبلد الوليد ضد إسبانيول عام 2008؟",
        "answer": "خوسيبا يورينتي",
        "playerName": "خوسيبا يورينتي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Joseba_Llorente_en_Valladolid.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ صاحب أطول سلسلة دون هزيمة في تاريخ الدوري الإسباني بواقع 43 مباراة بين عامي 2017 و2018؟",
        "answer": "برشلونة"
      },
      {
        "points": 600,
        "question": "من أكثر مدرب فاز بلقب الدوري الإسباني عبر التاريخ برصيد تسعة ألقاب مع ريال مدريد؟",
        "answer": "ميغيل مونيوز",
        "playerName": "ميغيل مونيوز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Training_Real_Madrid_in_Amsterdam%2C_trainer_Munoz_%28kop%29.jpg/500px-Training_Real_Madrid_in_Amsterdam%2C_trainer_Munoz_%28kop%29.jpg"
      },
      {
        "points": 600,
        "question": "من أكثر لاعب فاز بلقب الدوري الإسباني عبر التاريخ برصيد 12 لقبًا مع ريال مدريد؟",
        "answer": "فرانسيسكو خينتو",
        "playerName": "فرانسيسكو خينتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/V.l.n.r._Amancio%2C_Miguel_Mu%C3%B1oz_%28trainer%29%2C_Gento%2C_Bestanddeelnr_924-4486_%28Gento_cropped%29.jpg/500px-V.l.n.r._Amancio%2C_Miguel_Mu%C3%B1oz_%28trainer%29%2C_Gento%2C_Bestanddeelnr_924-4486_%28Gento_cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "لاعبان يتقاسمان الرقم القياسي لأكبر عدد من الأهداف في مباراة واحدة بالدوري الإسباني برصيد سبعة أهداف: أغوستين ساوتو «باتا» ضد برشلونة عام 1931؛ من الآخر الذي سجّل سبعة ضد سبورتينغ خيخون عام 1952؟",
        "answer": "لاديسلاو كوبالا",
        "playerName": "لاديسلاو كوبالا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Kubala.jpg/500px-Kubala.jpg"
      },
      {
        "points": 600,
        "question": "ناديان فقط وصلا إلى 100 نقطة في موسم واحد بالدوري الإسباني: ريال مدريد في 2011-2012؛ من النادي الآخر وفي أي موسم؟",
        "answer": "برشلونة في موسم 2012-2013"
      },
      {
        "points": 200,
        "question": "أي نادٍ هو الأكثر فوزًا بلقب الدوري الإسباني عبر التاريخ؟",
        "answer": "ريال مدريد"
      },
      {
        "points": 200,
        "question": "من الهدّاف التاريخي للدوري الإسباني برصيد 474 هدفًا؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد برشلونة عندما فاز بلقب الدوري الإسباني في موسم 2008-2009 ضمن ثلاثيته التاريخية؟",
        "answer": "كارليس بويول",
        "playerName": "كارليس بويول",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg"
      },
      {
        "points": 200,
        "question": "ثلاثة أندية فقط لم تهبط أبدًا من الدوري الإسباني: ريال مدريد وبرشلونة؛ من النادي الثالث؟",
        "answer": "أتلتيك بلباو"
      },
      {
        "points": 400,
        "question": "جائزة هدّاف الدوري الإسباني تحمل اسم «بيتشيتشي»؛ ما الاسم الحقيقي للمهاجم الذي لُقّب بهذا اللقب؟",
        "answer": "رافائيل مورينو أرانزادي",
        "playerName": "رافائيل مورينو أرانزادي"
      },
      {
        "points": 400,
        "question": "من المهاجم البرازيلي الذي تصدّر هدّافي الدوري الإسباني في موسمه الوحيد مع برشلونة 1996-1997 برصيد 34 هدفًا؟",
        "answer": "رونالدو نازاريو",
        "playerName": "رونالدو نازاريو"
      },
      {
        "points": 400,
        "question": "من كان مدرب أتلتيكو مدريد الفائز بثنائية الدوري الإسباني وكأس الملك في موسم 1995-1996؟",
        "answer": "رادومير أنتيتش",
        "playerName": "رادومير أنتيتش",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Radomir_Anti%C4%87.jpg"
      },
      {
        "points": 400,
        "question": "من مدافع ديبورتيفو لاكورونيا الذي أضاع ركلة جزاء في الوقت بدل الضائع ضد فالنسيا في الجولة الأخيرة من موسم 1993-1994، ليذهب لقب الدوري إلى برشلونة؟",
        "answer": "ميروسلاف دوكيتش",
        "playerName": "ميروسلاف دوكيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Miroslav_%C4%90uki%C4%87.jpg/500px-Miroslav_%C4%90uki%C4%87.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ حقق أكبر فوز في تاريخ الدوري الإسباني بفوزه 12-1 على برشلونة عام 1931؟",
        "answer": "أتلتيك بلباو"
      },
      {
        "points": 600,
        "question": "من اللاعب الذي سجّل في 21 مباراة متتالية بالدوري الإسباني خلال موسم 2012-2013، وهو رقم قياسي في تاريخ البطولة؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الكولومبي الذي سجّل خمسة أهداف في مباراة واحدة لأتلتيكو مدريد ضد ديبورتيفو لاكورونيا في الدوري الإسباني عام 2012؟",
        "answer": "راداميل فالكاو",
        "playerName": "راداميل فالكاو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg/500px-Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg"
      },
      {
        "points": 600,
        "question": "من المدرب الذي فاز بلقب الدوري الإسباني مع أتلتيكو مدريد في مطلع الخمسينيات، ثم مع برشلونة في أواخر الخمسينيات؟",
        "answer": "هيلينيو هيريرا",
        "playerName": "هيلينيو هيريرا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/1973%E2%80%9374_Inter_Milan_-_Helenio_Herrera_%28cropped%29.jpg/500px-1973%E2%80%9374_Inter_Milan_-_Helenio_Herrera_%28cropped%29.jpg"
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
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإنجليزي الممتاز في موسم 2022-2023 برصيد 36 هدفًا، وهو رقم قياسي لموسم واحد؟",
        "answer": "إرلينغ هالاند",
        "playerName": "إرلينغ هالاند",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ليستر سيتي الفائز بلقب الدوري الإنجليزي الممتاز في موسم 2015-2016؟",
        "answer": "كلاوديو رانييري",
        "playerName": "كلاوديو رانييري",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/df/Ranieri2023_%28cropped%29.png"
      },
      {
        "points": 200,
        "question": "من كان قائد أرسنال في موسم «اللا هزيمة» 2003-2004؟",
        "answer": "باتريك فييرا",
        "playerName": "باتريك فييرا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Patrick_Vieira_NYCFC_%28cropped%29.JPG/500px-Patrick_Vieira_NYCFC_%28cropped%29.JPG"
      },
      {
        "points": 200,
        "question": "من سجّل هدف فوز مانشستر يونايتد القاتل على بايرن ميونخ في نهائي دوري أبطال أوروبا 1999؟",
        "answer": "أولي غونار سولشاير",
        "playerName": "أولي غونار سولشاير",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/69/Ole_Gunnar_Solskjaer_Trondheim2011-1_crop.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب ليدز يونايتد الفائز بآخر نسخة من دوري الدرجة الأولى الإنجليزي قبل انطلاق البريميرليغ، موسم 1991-1992؟",
        "answer": "هوارد ويلكنسون",
        "playerName": "هوارد ويلكنسون"
      },
      {
        "points": 400,
        "question": "من كان مدرب توتنهام هوتسبير الفائز بثنائية الدوري والكأس في موسم 1960-1961؟",
        "answer": "بيل نيكلسون",
        "playerName": "بيل نيكلسون"
      },
      {
        "points": 400,
        "question": "من كان مدرب إيبسويتش تاون الفائز بلقب الدوري الإنجليزي في موسم 1961-1962 مباشرة بعد الصعود؟",
        "answer": "ألف رامزي",
        "playerName": "ألف رامزي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/2/20/Alf_Ramsey_%281969%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل برأسه هدف فوز وست هام يونايتد على أرسنال في نهائي كأس الاتحاد الإنجليزي عام 1980؟",
        "answer": "تريفور بروكينغ",
        "playerName": "تريفور بروكينغ",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Sir_Trevor_Brooking_in_2014.jpg/500px-Sir_Trevor_Brooking_in_2014.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي سجّل 60 هدفًا في موسم واحد بالدوري الإنجليزي 1927-1928 مع إيفرتون، وهو رقم لم يُكسر؟",
        "answer": "ديكسي دين",
        "playerName": "ديكسي دين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Dixie_Dean_%281931%29.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ فاز بأول نسخة من كأس الاتحاد الإنجليزي عام 1872؟",
        "answer": "واندررز"
      },
      {
        "points": 600,
        "question": "من كان مدرب بورتسموث الفائز بلقبي الدوري الإنجليزي المتتاليين في موسمي 1948-1949 و1949-1950؟",
        "answer": "بوب جاكسون",
        "playerName": "بوب جاكسون"
      },
      {
        "points": 600,
        "question": "من كان مدرب هدرسفيلد تاون الفائز بثالث ألقابه الثلاثة المتتالية في الدوري الإنجليزي موسم 1925-1926؟",
        "answer": "سيسيل بوتر",
        "playerName": "سيسيل بوتر"
      },
      {
        "points": 200,
        "question": "من سجّل أول هاتريك في تاريخ الدوري الإنجليزي الممتاز، لليدز يونايتد ضد توتنهام في أغسطس 1992؟",
        "answer": "إريك كانتونا",
        "playerName": "إريك كانتونا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Eric_Cantona_Cannes_2009.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفي تشيلسي في الفوز على بولتون عام 2005 الذي حسم أول لقب دوري في عهد البريميرليغ للنادي؟",
        "answer": "فرانك لامبارد",
        "playerName": "فرانك لامبارد",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Frank_Lampard_2019.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف فوز أرسنال على ليستر سيتي في آخر مباراة من موسم «اللا هزيمة» 2003-2004؟",
        "answer": "باتريك فييرا",
        "playerName": "باتريك فييرا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Patrick_Vieira_NYCFC_%28cropped%29.JPG/500px-Patrick_Vieira_NYCFC_%28cropped%29.JPG"
      },
      {
        "points": 200,
        "question": "من كان هدّاف الدوري الإنجليزي الممتاز في موسم 2020-2021 برصيد 23 هدفًا مع توتنهام؟",
        "answer": "هاري كين",
        "playerName": "هاري كين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بورتسموث الفائز بكأس الاتحاد الإنجليزي عام 2008 ضد كارديف سيتي؟",
        "answer": "هاري ريدناب",
        "playerName": "هاري ريدناب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Harry_Redknapp_2011_%28cropped%29.jpg/500px-Harry_Redknapp_2011_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف تعادل تشيلسي ضد توتنهام في مايو 2016، وهي النتيجة التي منحت ليستر سيتي لقب الدوري رسميًا؟",
        "answer": "إيدين هازارد",
        "playerName": "إيدين هازارد",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/46/Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد بلاكبيرن روفرز الذي رفع كأس الدوري الإنجليزي الممتاز في موسم 1994-1995؟",
        "answer": "تيم شيروود",
        "playerName": "تيم شيروود",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Sherwood_1_%28cropped%29.jpg/500px-Sherwood_1_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "ثلاثة لاعبين تقاسموا لقب هدّاف الدوري الإنجليزي الممتاز في موسم 2018-2019 برصيد 22 هدفًا: من هم؟",
        "answer": "محمد صلاح وساديو ماني (ليفربول) وبيير إيميريك أوباميانغ (أرسنال)"
      },
      {
        "points": 400,
        "question": "من أول لاعب طُرد في تاريخ الدوري الإنجليزي الممتاز، مع مانشستر سيتي ضد ميدلزبره في أغسطس 1992؟",
        "answer": "نيال كوين",
        "playerName": "نيال كوين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Niall_Quinn_2011_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدف فوز إيفرتون الوحيد على مانشستر يونايتد في نهائي كأس الاتحاد الإنجليزي عام 1995؟",
        "answer": "بول رايداوت",
        "playerName": "بول رايداوت"
      },
      {
        "points": 400,
        "question": "من المدرب الذي قاد ديربي كاونتي للفوز بلقب الدوري الإنجليزي في موسم 1971-1972؟",
        "answer": "براين كلوف",
        "playerName": "براين كلوف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Aankomst_Nottingham_Forrest_op_Schiphol%2C_Ajax_1_tegenstanders_voor_de_Europa_Cup%2C_Bestanddeelnr_930-7831.jpg/500px-Aankomst_Nottingham_Forrest_op_Schiphol%2C_Ajax_1_tegenstanders_voor_de_Europa_Cup%2C_Bestanddeelnr_930-7831.jpg"
      },
      {
        "points": 400,
        "question": "من أول مدرب من خارج بريطانيا وأيرلندا يفوز بلقب الدوري الإنجليزي الممتاز، مع أرسنال في موسم 1997-1998؟",
        "answer": "أرسين فينغر",
        "playerName": "أرسين فينغر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Ars%C3%A8ne_Wenger_-_240422_192850_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Ars%C3%A8ne_Wenger_-_240422_192850_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من المهاجم الإيطالي الذي سجّل هاتريك في أول مباراة له بالدوري الإنجليزي الممتاز، مع ميدلزبره ضد ليفربول عام 1996؟",
        "answer": "فابريتسيو رافانيلي",
        "playerName": "فابريتسيو رافانيلي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Fabrizio_Ravanelli_maggio_2012.jpg"
      },
      {
        "points": 400,
        "question": "نهائي كأس الاتحاد الإنجليزي 1987 بين كوفنتري سيتي وتوتنهام حُسم بهدف عكسي في الوقت الإضافي: من اللاعب الذي سجّله في مرمى فريقه؟",
        "answer": "غاري مابوت",
        "playerName": "غاري مابوت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Gary_Mabbutt_%28cropped%29.jpg/500px-Gary_Mabbutt_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول مدرب أسود في تاريخ الدوري الإنجليزي الممتاز، تولى تدريب تشيلسي عام 1996 وفاز معه بكأس الاتحاد 1997؟",
        "answer": "رود خوليت",
        "playerName": "رود خوليت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس ستوك سيتي الذي سجّل هدفًا من داخل منطقة جزائه ضد ساوثهامبتون في الدوري الإنجليزي عام 2013؟",
        "answer": "أسمير بيغوفيتش",
        "playerName": "أسمير بيغوفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/20150331_2026_AUT_BIH_2176.jpg/500px-20150331_2026_AUT_BIH_2176.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ فاز بأول نسخة من الدوري الإنجليزي لكرة القدم في موسم 1888-1889 دون أي هزيمة؟",
        "answer": "بريستون نورث إند"
      },
      {
        "points": 600,
        "question": "من كان هدّاف أول موسم في تاريخ الدوري الإنجليزي 1888-1889 برصيد 21 هدفًا مع بريستون؟",
        "answer": "جون غودال",
        "playerName": "جون غودال",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/36/John_Goodall%2C_Preston_north_end_art.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل الهدف الوحيد في أول نهائي لكأس الاتحاد الإنجليزي عام 1872، لواندررز ضد رويال إنجينيرز؟",
        "answer": "مورتون بيتس",
        "playerName": "مورتون بيتس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/61/Morton_Betts.jpg"
      },
      {
        "points": 600,
        "question": "من اللاعب الذي فاز بكأس الاتحاد الإنجليزي سبع مرات، ثلاثًا مع أرسنال وأربعًا مع تشيلسي؟",
        "answer": "آشلي كول",
        "playerName": "آشلي كول",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/d5/ACole.JPG"
      },
      {
        "points": 600,
        "question": "من سجّل آخر هدف في تاريخ ملعب هايبري، بهاتريك لأرسنال ضد ويغان في مايو 2006؟",
        "answer": "تييري هنري",
        "playerName": "تييري هنري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل أول هدف في تاريخ ملعب الإمارات، وكان لاعبًا في أستون فيلا ضد أرسنال عام 2006؟",
        "answer": "أولوف ميلبيرغ",
        "playerName": "أولوف ميلبيرغ",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Olof_Mellberg%2713.JPG/500px-Olof_Mellberg%2713.JPG"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي سجّل هاتريك كاملًا بضربات الرأس لإيفرتون ضد بولتون في الدوري الإنجليزي عام 1997؟",
        "answer": "دنكان فيرغسون",
        "playerName": "دنكان فيرغسون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Duncan_Ferguson%2C_November_2019.jpg/500px-Duncan_Ferguson%2C_November_2019.jpg"
      },
      {
        "points": 600,
        "question": "من أكبر لاعب سنًا سجّل هدفًا في تاريخ الدوري الإنجليزي الممتاز، بعمر تجاوز الأربعين مع وست هام عام 2006؟",
        "answer": "تيدي شيرينغهام",
        "playerName": "تيدي شيرينغهام",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Teddy_Sheringham_-_53492983124_%28original%29.jpg/500px-Teddy_Sheringham_-_53492983124_%28original%29.jpg"
      },
      {
        "points": 200,
        "question": "من المدرب الذي قاد تشيلسي للفوز بأول لقب له في الدوري الإنجليزي الممتاز موسم 2004-2005؟",
        "answer": "جوزيه مورينيو",
        "playerName": "جوزيه مورينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Jos%C3%A9_Mourinho_20250206_%281%29.jpg/500px-Jos%C3%A9_Mourinho_20250206_%281%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد مانشستر يونايتد في موسم الثلاثية التاريخية 1998-1999؟",
        "answer": "روي كين",
        "playerName": "روي كين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Roy_keane_2014.jpg/500px-Roy_keane_2014.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفي أرسنال في فوزه على تشيلسي بنهائي كأس الاتحاد الإنجليزي عام 2020؟",
        "answer": "بيير إيميريك أوباميانغ",
        "playerName": "بيير إيميريك أوباميانغ",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/1_Pierre-Emerick_Aubameyang_%28cropped%29.jpg/500px-1_Pierre-Emerick_Aubameyang_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من المدرب الذي قاد ليفربول للفوز بالدوري الإنجليزي موسم 2019-2020 بعد غياب 30 عامًا عن اللقب؟",
        "answer": "يورغن كلوب",
        "playerName": "يورغن كلوب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg/500px-2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول لاعب أفريقي يفوز بجائزة أفضل لاعب في إنجلترا من رابطة اللاعبين المحترفين، وذلك عام 2016 مع ليستر سيتي؟",
        "answer": "رياض محرز",
        "playerName": "رياض محرز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Mahrez_2021.jpg/500px-Mahrez_2021.jpg"
      },
      {
        "points": 400,
        "question": "من أول لاعب وصل إلى 100 هدف في تاريخ الدوري الإنجليزي الممتاز؟",
        "answer": "آلان شيرر",
        "playerName": "آلان شيرر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Alan_Shearer_2008.jpg"
      },
      {
        "points": 400,
        "question": "من مهاجم توتنهام الذي سجّل خمسة أهداف في الفوز الشهير 9-1 على ويغان أتلتيك في الدوري الإنجليزي عام 2009؟",
        "answer": "جيرمين ديفو",
        "playerName": "جيرمين ديفو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Jermain-Defoe_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس سندرلاند صاحب التصدي المزدوج الشهير ضد ليدز يونايتد في نهائي كأس الاتحاد الإنجليزي عام 1973؟",
        "answer": "جيم مونتغومري",
        "playerName": "جيم مونتغومري"
      },
      {
        "points": 600,
        "question": "من سجّل هاتريك لبلاكبول في نهائي كأس الاتحاد الإنجليزي عام 1953 الشهير بـ«نهائي ماثيوز» ضد بولتون واندررز؟",
        "answer": "ستان مورتينسن",
        "playerName": "ستان مورتينسن"
      },
      {
        "points": 600,
        "question": "من أول لاعب طُرد في تاريخ نهائيات كأس الاتحاد الإنجليزي، وكان مدافع مانشستر يونايتد ضد إيفرتون عام 1985؟",
        "answer": "كيفن موران",
        "playerName": "كيفن موران"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز لوتون تاون القاتل على أرسنال في نهائي كأس الرابطة الإنجليزية عام 1988؟",
        "answer": "برايان شتاين",
        "playerName": "برايان شتاين"
      },
      {
        "points": 600,
        "question": "من المدرب الذي قاد وولفرهامبتون واندررز للفوز بثلاثة ألقاب في الدوري الإنجليزي خلال الخمسينيات؟",
        "answer": "ستان كوليس",
        "playerName": "ستان كوليس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/StanCullisStatue.jpg/500px-StanCullisStatue.jpg"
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
        "question": "أنا لاعب وسط غاني، قائد منتخب بلادي، فزت بدوري أبطال أوروبا مع أولمبيك مارسيليا عام 1993، واختيرت أفضل لاعب في أفريقيا ثلاث سنوات متتالية. من أنا؟",
        "answer": "عبيدي بيليه",
        "playerName": "عبيدي بيليه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/85/Abedi_Pele_2007.jpg"
      },
      {
        "points": 200,
        "question": "أنا لاعب وسط كرواتي، لعبت لدينامو زغرب وتوتنهام هوتسبير، ثم فزت بدوري أبطال أوروبا مع ريال مدريد، وفزت بالكرة الذهبية عام 2018 بعد وصولي لنهائي كأس العالم. من أنا؟",
        "answer": "لوكا مودريتش",
        "playerName": "لوكا مودريتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg"
      },
      {
        "points": 200,
        "question": "أنا جناح مصري، لعبت لبازل وتشيلسي، وأُعرت لفيورنتينا، ثم تألقت مع روما قبل انتقالي لليفربول وفوزي معه بدوري أبطال أوروبا عام 2019. من أنا؟",
        "answer": "محمد صلاح",
        "playerName": "محمد صلاح",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "أنا مدافع هولندي، لعبت لغرونينغن وسيلتيك وساوثهامبتون، ثم انتقلت لليفربول وفزت معه بدوري أبطال أوروبا عام 2019. من أنا؟",
        "answer": "فيرجيل فان دايك",
        "playerName": "فيرجيل فان دايك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/500px-20160604_AUT_NED_8876_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "أنا حارس مرمى ألماني، بدأت مع شالكه، وفزت بكأس العالم 2014 وبجائزة القفاز الذهبي فيها، واشتهرت بالخروج من مرماي كمدافع إضافي. من أنا؟",
        "answer": "مانويل نوير",
        "playerName": "مانويل نوير",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg/500px-Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg"
      },
      {
        "points": 400,
        "question": "أنا صانع ألعاب برازيلي، فزت بالكرة الذهبية عام 1999 مع برشلونة، وبكأس العالم 2002، ولعبت أيضًا لديبورتيفو لاكورونيا وميلان وأولمبياكوس. من أنا؟",
        "answer": "ريفالدو",
        "playerName": "ريفالدو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rivaldo.jpg"
      },
      {
        "points": 400,
        "question": "أنا لاعب وسط تشيكي، فزت بالكرة الذهبية عام 2003 مع يوفنتوس، لكنني غبت عن نهائي دوري أبطال أوروبا في العام نفسه بسبب الإيقاف، ولعبت قبلها لسبارتا براغ ولاتسيو. من أنا؟",
        "answer": "بافيل نيدفيد",
        "playerName": "بافيل نيدفيد",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Pavel_Nedv%C4%9Bd.jpg/500px-Pavel_Nedv%C4%9Bd.jpg"
      },
      {
        "points": 400,
        "question": "أنا لاعب ارتكاز فرنسي، لعبت لنانت وسيلتا فيغو وريال مدريد وتشيلسي وباريس سان جيرمان، وصار مركزي في وسط الملعب يُعرف باسمي. من أنا؟",
        "answer": "كلود ماكيليلي",
        "playerName": "كلود ماكيليلي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg/500px-Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "أنا مهاجم أرجنتيني، فزت بكأس الاتحاد الأوروبي مع بارما، وبالدوري الإيطالي مع لاتسيو وإنتر ميلان، ولعبت أيضًا لتشيلسي وميلان على سبيل الإعارة. من أنا؟",
        "answer": "هيرنان كريسبو",
        "playerName": "هيرنان كريسبو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg/500px-Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg"
      },
      {
        "points": 600,
        "question": "أنا جناح برازيلي، سجّلت في كل مباريات منتخب بلادي في كأس العالم 1970 التي فزنا بها، ولعبت لبوتافوغو وأولمبيك مارسيليا. من أنا؟",
        "answer": "جايرزينيو",
        "playerName": "جايرزينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Jairzinho_1970s.jpg/500px-Jairzinho_1970s.jpg"
      },
      {
        "points": 600,
        "question": "أنا مهاجم كاميروني، خطفت الأضواء في كأس العالم 1990 وأنا في الثامنة والثلاثين، وسجّلت في كأس العالم 1994 وأنا في الثانية والأربعين فصرت أكبر هدّاف في تاريخ البطولة. من أنا؟",
        "answer": "روجيه ميلا",
        "playerName": "روجيه ميلا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Milla2008cropped.jpg/500px-Milla2008cropped.jpg"
      },
      {
        "points": 600,
        "question": "أنا جناح مجري من الجيل الذهبي، سجّلت في نهائي كأس العالم 1954 ضد ألمانيا الغربية، ثم لعبت لبرشلونة وفزت معه بكأس المعارض. من أنا؟",
        "answer": "زولتان تسيبور",
        "playerName": "زولتان تسيبور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Czibor_Zolt%C3%A1n_Fortepan_261528.jpg/500px-Czibor_Zolt%C3%A1n_Fortepan_261528.jpg"
      },
      {
        "answer": "تشافي هيرنانديز",
        "playerName": "تشافي هيرنانديز",
        "points": 200,
        "question": "أنا لاعب وسط إسباني، كنت عقل برشلونة في حقبة غوارديولا، وفزت مع منتخب بلادي بكأس العالم 2010 وباليورو عامي 2008 و2012، وأنهيت مسيرتي لاعبًا في السد القطري. من أنا؟"
      },
      {
        "answer": "سيرخيو راموس",
        "playerName": "سيرخيو راموس",
        "points": 200,
        "question": "أنا مدافع إسباني، سجّلت برأسي هدف التعادل لريال مدريد في الدقيقة 93 من نهائي دوري أبطال أوروبا 2014 ضد أتلتيكو مدريد، وفزت بكأس العالم 2010، ولعبت لإشبيلية وباريس سان جيرمان أيضًا. من أنا؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg"
      },
      {
        "answer": "روبرت ليفاندوفسكي",
        "playerName": "روبرت ليفاندوفسكي",
        "points": 200,
        "question": "أنا مهاجم بولندي، سجّلت خمسة أهداف في تسع دقائق فقط مع بايرن ميونخ ضد فولفسبورغ عام 2015، ولعبت لبوروسيا دورتموند وبرشلونة أيضًا. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "answer": "كيفين دي بروين",
        "playerName": "كيفين دي بروين",
        "points": 200,
        "question": "أنا صانع ألعاب بلجيكي، تألقت مع فولفسبورغ في ألمانيا قبل انتقالي إلى مانشستر سيتي عام 2015، وقُدت منتخب بلادي إلى المركز الثالث في كأس العالم 2018. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg"
      },
      {
        "answer": "توني كروس",
        "playerName": "توني كروس",
        "points": 200,
        "question": "أنا لاعب وسط ألماني، فزت بكأس العالم 2014، وبدوري أبطال أوروبا مع بايرن ميونخ مرة ومع ريال مدريد خمس مرات، واعتزلت بعد يورو 2024. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/500px-Toni_Kroos_Real_Madrid_2021.jpg"
      },
      {
        "answer": "أنطوان غريزمان",
        "playerName": "أنطوان غريزمان",
        "points": 200,
        "question": "أنا مهاجم فرنسي، فزت بكأس العالم 2018، وكنت هدّاف يورو 2016، ولعبت لريال سوسيداد وأتلتيكو مدريد وبرشلونة. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg"
      },
      {
        "answer": "سون هيونغ مين",
        "playerName": "سون هيونغ مين",
        "points": 200,
        "question": "أنا جناح كوري جنوبي، لعبت لهامبورغ وباير ليفركوزن قبل انتقالي إلى توتنهام هوتسبير، وفزت بجائزة بوشكاش 2020 عن هدفي الفردي ضد بيرنلي. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg/500px-Son_Heung-min_NYCFC_v_LAFC_17_October_2026-057.jpg"
      },
      {
        "answer": "أليسون بيكر",
        "playerName": "أليسون بيكر",
        "points": 200,
        "question": "أنا حارس مرمى برازيلي، انتقلت من روما إلى ليفربول عام 2018، وسجّلت برأسي هدف فوز قاتلًا ضد وست بروميتش عام 2021، وفزت بكوبا أمريكا 2019. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/500px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg"
      },
      {
        "answer": "دافيد فيا",
        "playerName": "دافيد فيا",
        "points": 400,
        "question": "أنا مهاجم إسباني، الهدّاف التاريخي لمنتخب بلادي، فزت بكأس العالم 2010 ويورو 2008، ولعبت لفالنسيا وبرشلونة وأتلتيكو مدريد. من أنا؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg"
      },
      {
        "answer": "ويسلي شنايدر",
        "playerName": "ويسلي شنايدر",
        "points": 400,
        "question": "أنا صانع ألعاب هولندي، حققت الثلاثية مع إنتر ميلان عام 2010 ووصلت في العام نفسه إلى نهائي كأس العالم، ولعبت لأياكس وريال مدريد وغلطة سراي أيضًا. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Wesley_Sneijder_at_Sports_Festival_2025.jpg/500px-Wesley_Sneijder_at_Sports_Festival_2025.jpg"
      },
      {
        "answer": "آريين روبن",
        "playerName": "آريين روبن",
        "points": 400,
        "question": "أنا جناح هولندي أيسر القدم ألعب على اليمين، سجّلت هدف فوز بايرن ميونخ في نهائي دوري أبطال أوروبا 2013، وأضعت انفرادًا شهيرًا في نهائي كأس العالم 2010 ضد إسبانيا. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg/500px-2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg"
      },
      {
        "answer": "يايا توريه",
        "playerName": "يايا توريه",
        "points": 400,
        "question": "أنا لاعب وسط إيفواري، فزت بدوري أبطال أوروبا مع برشلونة عام 2009، ثم صرت ركيزة مانشستر سيتي، وقُدت منتخب بلادي للفوز بكأس أمم أفريقيا 2015. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Yaya_Tour%C3%A9_%28cropped%29.jpg/500px-Yaya_Tour%C3%A9_%28cropped%29.jpg"
      },
      {
        "answer": "ماريو ماندجوكيتش",
        "playerName": "ماريو ماندجوكيتش",
        "points": 400,
        "question": "أنا مهاجم كرواتي، سجّلت هدفًا بمقصية في نهائي دوري أبطال أوروبا 2017 مع يوفنتوس، وفي نهائي كأس العالم 2018 سجّلت هدفًا في مرمى فرنسا وهدفًا بالخطأ في مرمى منتخب بلادي. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Mario_Mand%C5%BEuki%C4%87_in_2018.jpg/500px-Mario_Mand%C5%BEuki%C4%87_in_2018.jpg"
      },
      {
        "answer": "خاميس رودريغيز",
        "playerName": "خاميس رودريغيز",
        "points": 400,
        "question": "أنا صانع ألعاب كولومبي، فزت بالحذاء الذهبي لهدّاف كأس العالم 2014، ولعبت لموناكو وريال مدريد وبايرن ميونخ وإيفرتون. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg/500px-Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg"
      },
      {
        "answer": "أنخيل دي ماريا",
        "playerName": "أنخيل دي ماريا",
        "points": 400,
        "question": "أنا جناح أرجنتيني، سجّلت هدف الفوز في نهائي كوبا أمريكا 2021 ضد البرازيل وهدفًا في نهائي كأس العالم 2022 ضد فرنسا، ولعبت لبنفيكا وريال مدريد ومانشستر يونايتد وباريس سان جيرمان. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg"
      },
      {
        "answer": "ماتس هوملس",
        "playerName": "ماتس هوملس",
        "points": 400,
        "question": "أنا مدافع ألماني، سجّلت برأسي هدف الفوز على فرنسا في ربع نهائي كأس العالم 2014 التي فزنا بها، وتنقّلت بين بوروسيا دورتموند وبايرن ميونخ. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg"
      },
      {
        "answer": "جوست فونتين",
        "playerName": "جوست فونتين",
        "points": 600,
        "question": "أنا مهاجم فرنسي، سجّلت 13 هدفًا في نسخة واحدة من كأس العالم عام 1958، وهو رقم قياسي لم يُكسر حتى اليوم، ولعبت لستاد ريمس وريال مدريد. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Just_Fontaine_en_1958.jpg/500px-Just_Fontaine_en_1958.jpg"
      },
      {
        "answer": "أوليغ سالينكو",
        "playerName": "أوليغ سالينكو",
        "points": 600,
        "question": "أنا مهاجم روسي، سجّلت خمسة أهداف في مباراة واحدة ضد الكاميرون في كأس العالم 1994، وتقاسمت الحذاء الذهبي لهدّاف تلك النسخة رغم خروج منتخب بلادي من دور المجموعات. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/O.Salenko.JPG/500px-O.Salenko.JPG"
      },
      {
        "answer": "ألسيدس غيغيا",
        "playerName": "ألسيدس غيغيا",
        "points": 600,
        "question": "أنا جناح أوروغوياني، سجّلت هدف الفوز على البرازيل في ملعب ماراكانا عام 1950 الذي منح منتخب بلادي كأس العالم، في المباراة الشهيرة باسم «الماراكانازو». من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/AS_Roma_-_Alcides_Ghiggia.jpg/500px-AS_Roma_-_Alcides_Ghiggia.jpg"
      },
      {
        "answer": "أنتونين بانينكا",
        "playerName": "أنتونين بانينكا",
        "points": 600,
        "question": "أنا لاعب وسط تشيكوسلوفاكي، سجّلت ركلة الترجيح الحاسمة في نهائي يورو 1976 ضد ألمانيا الغربية بتسديدة خفيفة من تحت الكرة صارت تحمل اسمي حتى اليوم. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Anton%C3%ADn_Panenka_2019_%28cropped%29.jpg/500px-Anton%C3%ADn_Panenka_2019_%28cropped%29.jpg"
      },
      {
        "answer": "دافور شوكر",
        "playerName": "دافور شوكر",
        "points": 600,
        "question": "أنا مهاجم كرواتي، فزت بالحذاء الذهبي لهدّاف كأس العالم 1998 بستة أهداف قادت منتخب بلادي للمركز الثالث في أول مشاركة له، ولعبت لإشبيلية وريال مدريد وأرسنال. من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Football_against_poverty_2014_-_Davor_%C5%A0uker_%28cropped%29.jpg/500px-Football_against_poverty_2014_-_Davor_%C5%A0uker_%28cropped%29.jpg"
      },
      {
        "answer": "خريستو ستويتشكوف",
        "playerName": "خريستو ستويتشكوف",
        "points": 600,
        "question": "أنا مهاجم بلغاري، فزت بالكرة الذهبية عام 1994 وقُدت منتخب بلادي للمركز الرابع في كأس العالم في العام نفسه، وتألقت مع برشلونة في حقبة «فريق الأحلام». من أنا؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Stoichkov_in_2016.jpg/500px-Stoichkov_in_2016.jpg"
      },
      {
        "answer": "براين لاودروب",
        "playerName": "براين لاودروب",
        "points": 600,
        "question": "أنا جناح دنماركي، فزت بيورو 1992 مع منتخب بلادي، ولعبت لبايرن ميونخ وفيورنتينا ورينجرز الاسكتلندي، وأخي الأكبر مايكل كان نجمًا في برشلونة وريال مدريد. من أنا؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/15/Brian-Laudrup-Darren-Laver-Lars-Hogh_%28cropped%29.jpg"
      },
      {
        "answer": "توماس رافيلي",
        "playerName": "توماس رافيلي",
        "points": 600,
        "question": "أنا حارس مرمى سويدي، قُدت منتخب بلادي للمركز الثالث في كأس العالم 1994 وتصدّيت لركلات ترجيح حاسمة ضد رومانيا في ربع النهائي، واعتزلت وأنا صاحب الرقم القياسي لعدد المباريات الدولية مع السويد. من أنا؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/41/Thomas_Ravelli_in_January_2014.jpg"
      },
      {
        "points": 200,
        "question": "أنا مهاجم برازيلي، بدأت مع سانتوس ثم لعبت لبرشلونة، وانتقلت إلى باريس سان جيرمان عام 2017 في أغلى صفقة في تاريخ كرة القدم، ثم لعبت للهلال السعودي. من أنا؟",
        "answer": "نيمار",
        "playerName": "نيمار",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/500px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg"
      },
      {
        "points": 200,
        "question": "أنا مهاجم نرويجي، تألقت مع بوروسيا دورتموند ثم انتقلت إلى مانشستر سيتي عام 2022 وحققت معه الثلاثية في موسمي الأول. من أنا؟",
        "answer": "إرلينغ هالاند",
        "playerName": "إرلينغ هالاند",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
      },
      {
        "points": 200,
        "question": "أنا مهاجم فرنسي، لعبت لليون ثم قضيت 14 عامًا مع ريال مدريد، وفزت بالكرة الذهبية عام 2022 قبل انتقالي إلى الاتحاد السعودي. من أنا؟",
        "answer": "كريم بنزيما",
        "playerName": "كريم بنزيما",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg"
      },
      {
        "points": 200,
        "question": "أنا لاعب وسط إنجليزي، لعبت لبوروسيا دورتموند ثم انتقلت إلى ريال مدريد عام 2023 وفزت معه بدوري أبطال أوروبا في موسمي الأول. من أنا؟",
        "answer": "جود بيلينغهام",
        "playerName": "جود بيلينغهام",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/500px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "أنا جناح فرنسي، لعبت لمارسيليا ثم قضيت 12 عامًا مع بايرن ميونخ فزت فيها بدوري أبطال أوروبا عام 2013، ووصلت مع منتخب بلادي إلى نهائي كأس العالم 2006. من أنا؟",
        "answer": "فرانك ريبيري",
        "playerName": "فرانك ريبيري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Franck_Ribery_2019_%28cropped%29.jpg/500px-Franck_Ribery_2019_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "أنا صانع ألعاب إسباني، لعبت لفالنسيا ثم صرت أسطورة في مانشستر سيتي، وفزت مع منتخب بلادي بكأس العالم 2010 وباليورو عامي 2008 و2012. من أنا؟",
        "answer": "دافيد سيلفا",
        "playerName": "دافيد سيلفا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/David_Silva_2017.jpg/500px-David_Silva_2017.jpg"
      },
      {
        "points": 400,
        "question": "أنا مدافع إسباني، بدأت مع برشلونة ثم لعبت لمانشستر يونايتد وفزت معه بدوري أبطال أوروبا 2008، ثم عدت لبرشلونة وفزت معه بالبطولة ثلاث مرات أخرى وبكأس العالم 2010. من أنا؟",
        "answer": "جيرارد بيكيه",
        "playerName": "جيرارد بيكيه",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg"
      },
      {
        "points": 400,
        "question": "أنا مهاجم كولومبي، فزت بالدوري الأوروبي مع بورتو عام 2011 ثم مع أتلتيكو مدريد عام 2012، ولعبت أيضًا لموناكو ومانشستر يونايتد وتشيلسي. من أنا؟",
        "answer": "راداميل فالكاو",
        "playerName": "راداميل فالكاو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg/500px-Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg"
      },
      {
        "points": 600,
        "question": "أنا حارس مرمى سوفيتي قضيت مسيرتي كلها مع دينامو موسكو، وأنا الحارس الوحيد في التاريخ الذي فاز بالكرة الذهبية، وكان ذلك عام 1963. من أنا؟",
        "answer": "ليف ياشين",
        "playerName": "ليف ياشين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/LevYashin.JPG/500px-LevYashin.JPG"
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
        "points": 200,
        "question": "من صنع هدف رودري الذي منح مانشستر سيتي الفوز على إنتر ميلان في نهائي دوري أبطال أوروبا 2023؟",
        "answer": "برناردو سيلفا",
        "playerName": "برناردو سيلفا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg/500px-Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل من ركلة جزاء هدف تعادل بوروسيا دورتموند ضد بايرن ميونخ في نهائي دوري أبطال أوروبا 2013؟",
        "answer": "إلكاي غوندوغان",
        "playerName": "إلكاي غوندوغان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg/500px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان حارس مرمى بورتو الأساسي في نهائي دوري أبطال أوروبا 2004 ضد موناكو؟",
        "answer": "فيتور بايا",
        "playerName": "فيتور بايا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Vitor_baia_in_2016.jpg/500px-Vitor_baia_in_2016.jpg"
      },
      {
        "points": 200,
        "question": "من صنع بعرضية هدف كينغسلي كومان الذي منح بايرن ميونخ الفوز على باريس سان جيرمان في نهائي دوري أبطال أوروبا 2020؟",
        "answer": "يوشوا كيميش",
        "playerName": "يوشوا كيميش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg/500px-Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg"
      },
      {
        "points": 400,
        "question": "من حارس مرمى بايرن ميونخ الذي صدّ ثلاث ركلات ترجيح ضد فالنسيا في نهائي دوري أبطال أوروبا 2001؟",
        "answer": "أوليفر كان",
        "playerName": "أوليفر كان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3179_by_Stepro.jpg/500px-2022-07-30_Fu%C3%9Fball%2C_M%C3%A4nner%2C_DFL-Supercup%2C_RB_Leipzig_-_FC_Bayern_M%C3%BCnchen_1DX_3179_by_Stepro.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل برأسه هدف تعادل باير ليفركوزن ضد ريال مدريد في نهائي دوري أبطال أوروبا 2002؟",
        "answer": "لوسيو",
        "playerName": "لوسيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Lucio_2019_%28cropped%29.jpg/500px-Lucio_2019_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب طُرد في نهائي دوري أبطال أوروبا، وكان حارس أرسنال ضد برشلونة عام 2006؟",
        "answer": "ينس ليمان",
        "playerName": "ينس ليمان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg/500px-Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفين لريال مدريد في فوزه على يوفنتوس في نهائي دوري أبطال أوروبا 2017؟",
        "answer": "كريستيانو رونالدو",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من افتتح التسجيل لبرشلونة ضد مانشستر يونايتد في نهائي دوري أبطال أوروبا 2011؟",
        "answer": "بيدرو رودريغيز",
        "playerName": "بيدرو رودريغيز"
      },
      {
        "points": 200,
        "question": "من سجّل هدفي إنتر ميلان في فوزه على بايرن ميونخ في نهائي دوري أبطال أوروبا 2010؟",
        "answer": "دييغو ميليتو",
        "playerName": "دييغو ميليتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Diego_Milito_%2822677058983%29_%28cropped%29.jpg/500px-Diego_Milito_%2822677058983%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل برأسه الهدف الثاني لبرشلونة ضد مانشستر يونايتد في نهائي دوري أبطال أوروبا 2009؟",
        "answer": "ليونيل ميسي",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "points": 200,
        "question": "من انزلق وأضاع ركلة الترجيح التي كانت ستمنح تشيلسي اللقب ضد مانشستر يونايتد في نهائي دوري أبطال أوروبا 2008؟",
        "answer": "جون تيري",
        "playerName": "جون تيري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg/500px-John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من افتتح التسجيل برأسه لريال مدريد ضد بوروسيا دورتموند في نهائي دوري أبطال أوروبا 2024؟",
        "answer": "داني كارفاخال",
        "playerName": "داني كارفاخال",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل برأسه هدف تعادل تشيلسي ضد بايرن ميونخ في نهائي دوري أبطال أوروبا 2012؟",
        "answer": "ديدييه دروغبا",
        "playerName": "ديدييه دروغبا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Didier_Drogba_%282019%29_%28cropped2%29.jpg/500px-Didier_Drogba_%282019%29_%28cropped2%29.jpg"
      },
      {
        "points": 200,
        "question": "من افتتح التسجيل لباريس سان جيرمان ضد إنتر ميلان في نهائي دوري أبطال أوروبا 2025؟",
        "answer": "أشرف حكيمي",
        "playerName": "أشرف حكيمي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg/500px-Achraf_Hakimi_Morocco_v_Norway_7_June_2026-32.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل هدفي ميلان في فوزه على ليفربول في نهائي دوري أبطال أوروبا 2007؟",
        "answer": "فيليبو إنزاغي",
        "playerName": "فيليبو إنزاغي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Filippo_Inzaghi_2011.jpg/500px-Filippo_Inzaghi_2011.jpg"
      },
      {
        "points": 400,
        "question": "من افتتح التسجيل لبورتو ضد موناكو في نهائي دوري أبطال أوروبا 2004؟",
        "answer": "كارلوس ألبرتو",
        "playerName": "كارلوس ألبرتو"
      },
      {
        "points": 400,
        "question": "من سجّل هدف ريال مدريد الوحيد ضد يوفنتوس في نهائي دوري أبطال أوروبا 1998؟",
        "answer": "بريدراغ مياتوفيتش",
        "playerName": "بريدراغ مياتوفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Predrag_Mijatovi%C4%87_2007_b.jpg/500px-Predrag_Mijatovi%C4%87_2007_b.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل أول هدفين لبوروسيا دورتموند في فوزه على يوفنتوس في نهائي دوري أبطال أوروبا 1997؟",
        "answer": "كارل هاينتس ريدله",
        "playerName": "كارل هاينتس ريدله",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Karl-Heinz_Riedle%2C_2012.jpg/500px-Karl-Heinz_Riedle%2C_2012.jpg"
      },
      {
        "points": 400,
        "question": "من نفّذ الركلة الركنية التي جاء منها هدف تعادل ريال مدريد القاتل ضد أتلتيكو مدريد في نهائي دوري أبطال أوروبا 2014؟",
        "answer": "لوكا مودريتش",
        "playerName": "لوكا مودريتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg"
      },
      {
        "points": 400,
        "question": "من صنع بعرضية هدف زين الدين زيدان الطائر لريال مدريد ضد باير ليفركوزن في نهائي دوري أبطال أوروبا 2002؟",
        "answer": "روبرتو كارلوس",
        "playerName": "روبرتو كارلوس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/500px-LS3_1288_%2853332367864%29_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل ركلة الترجيح الحاسمة ليوفنتوس ضد أياكس في نهائي دوري أبطال أوروبا عام 1996؟",
        "answer": "فلاديمير يوغوفيتش",
        "playerName": "فلاديمير يوغوفيتش",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jugovic_2019.jpg/500px-Jugovic_2019.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل ركلة الترجيح الحاسمة لريال مدريد ضد أتلتيكو مدريد في نهائي دوري أبطال أوروبا عام 2016؟",
        "answer": "كريستيانو رونالدو",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من مدرب برشلونة الفائز بدوري أبطال أوروبا عام 2009 ضد مانشستر يونايتد في موسم السداسية؟",
        "answer": "بيب غوارديولا",
        "playerName": "بيب غوارديولا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Josep_Guardiola_2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg/500px-Josep_Guardiola_2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد ليفربول الذي رفع كأس دوري أبطال أوروبا عام 2019 بعد الفوز على توتنهام؟",
        "answer": "جوردان هندرسون",
        "playerName": "جوردان هندرسون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Jordan_Henderson_England_v_Ghana_23_June_2026-029_%28cropped%29.jpg/500px-Jordan_Henderson_England_v_Ghana_23_June_2026-029_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل أسرع هدف في تاريخ نهائيات دوري أبطال أوروبا، بعد 52 ثانية لميلان ضد ليفربول عام 2005؟",
        "answer": "باولو مالديني",
        "playerName": "باولو مالديني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الوحيد الفائز بدوري أبطال أوروبا مع ثلاثة أندية مختلفة: أياكس وريال مدريد وميلان؟",
        "answer": "كلارنس سيدورف",
        "playerName": "كلارنس سيدورف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg/500px-Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس تشيلسي الذي تصدى لركلة جزاء أريين روبن في الوقت الإضافي لنهائي دوري أبطال أوروبا عام 2012 ضد بايرن ميونخ؟",
        "answer": "بيتر تشيك",
        "playerName": "بيتر تشيك",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/75/Arsenal_players_training_before_2019_UEFA_Europa_League_final_07_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل برأسه هدف تقدّم أتلتيكو مدريد على ريال مدريد في نهائي دوري أبطال أوروبا عام 2014؟",
        "answer": "دييغو غودين",
        "playerName": "دييغو غودين",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/c/c6/Diego_God%C3%ADn_2018_%28cropped%29.jpg"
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
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ليونيل ميسي",
        "points": 200,
        "playerName": "ليونيل ميسي",
        "career": [
          {
            "season": "21/22",
            "from": "برشلونة",
            "to": "باريس سان جيرمان",
            "fee": "انتقال حر"
          },
          {
            "season": "23/24",
            "from": "باريس سان جيرمان",
            "to": "إنتر ميامي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كيليان مبابي",
        "points": 200,
        "playerName": "كيليان مبابي",
        "career": [
          {
            "season": "17/18",
            "from": "موناكو",
            "to": "باريس سان جيرمان",
            "fee": "إعارة"
          },
          {
            "season": "18/19",
            "from": "موناكو",
            "to": "باريس سان جيرمان",
            "fee": "€180.00m"
          },
          {
            "season": "24/25",
            "from": "باريس سان جيرمان",
            "to": "ريال مدريد",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "إرلينغ هالاند",
        "points": 200,
        "playerName": "إرلينغ هالاند",
        "career": [
          {
            "season": "16/17",
            "from": "برينه",
            "to": "مولده",
            "fee": "-"
          },
          {
            "season": "18/19",
            "from": "مولده",
            "to": "ريد بول سالزبورغ",
            "fee": "€8.00m"
          },
          {
            "season": "19/20",
            "from": "ريد بول سالزبورغ",
            "to": "بوروسيا دورتموند",
            "fee": "€20.00m"
          },
          {
            "season": "22/23",
            "from": "بوروسيا دورتموند",
            "to": "مانشستر سيتي",
            "fee": "€60.00m"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "محمد صلاح",
        "points": 200,
        "playerName": "محمد صلاح",
        "career": [
          {
            "season": "12/13",
            "from": "المقاولون العرب",
            "to": "بازل",
            "fee": "€2.50m"
          },
          {
            "season": "13/14",
            "from": "بازل",
            "to": "تشيلسي",
            "fee": "€16.50m"
          },
          {
            "season": "14/15",
            "from": "تشيلسي",
            "to": "فيورنتينا",
            "fee": "إعارة"
          },
          {
            "season": "15/16",
            "from": "فيورنتينا",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "15/16",
            "from": "تشيلسي",
            "to": "روما",
            "fee": "إعارة (€5.00m)"
          },
          {
            "season": "16/17",
            "from": "روما",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "16/17",
            "from": "تشيلسي",
            "to": "روما",
            "fee": "€15.00m"
          },
          {
            "season": "17/18",
            "from": "روما",
            "to": "ليفربول",
            "fee": "€42.00m"
          },
          {
            "season": "26/27",
            "from": "ليفربول",
            "to": "طرابزون سبور",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "زلاتان إبراهيموفيتش",
        "points": 400,
        "playerName": "زلاتان إبراهيموفيتش",
        "career": [
          {
            "season": "01/02",
            "from": "مالمو",
            "to": "أياكس",
            "fee": "€7.80m"
          },
          {
            "season": "04/05",
            "from": "أياكس",
            "to": "يوفنتوس",
            "fee": "€16.00m"
          },
          {
            "season": "06/07",
            "from": "يوفنتوس",
            "to": "إنتر ميلان",
            "fee": "€24.80m"
          },
          {
            "season": "09/10",
            "from": "إنتر ميلان",
            "to": "برشلونة",
            "fee": "€69.50m"
          },
          {
            "season": "10/11",
            "from": "برشلونة",
            "to": "ميلان",
            "fee": "إعارة (€6.00m)"
          },
          {
            "season": "11/12",
            "from": "ميلان",
            "to": "برشلونة",
            "fee": "نهاية إعارة"
          },
          {
            "season": "11/12",
            "from": "برشلونة",
            "to": "ميلان",
            "fee": "€24.00m"
          },
          {
            "season": "12/13",
            "from": "ميلان",
            "to": "باريس سان جيرمان",
            "fee": "€21.00m"
          },
          {
            "season": "16/17",
            "from": "باريس سان جيرمان",
            "to": "مانشستر يونايتد",
            "fee": "انتقال حر"
          },
          {
            "season": "17/18",
            "from": "مانشستر يونايتد",
            "to": "لوس أنجلوس غالاكسي",
            "fee": "انتقال حر"
          },
          {
            "season": "19/20",
            "from": "لوس أنجلوس غالاكسي",
            "to": "ميلان",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/500px-Zlatan_Ibrahimovi%C4%87_nyc.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "لوكا مودريتش",
        "points": 400,
        "playerName": "لوكا مودريتش",
        "career": [
          {
            "season": "03/04",
            "from": "دينامو زغرب",
            "to": "زرينسكي موستار",
            "fee": "إعارة"
          },
          {
            "season": "04/05",
            "from": "زرينسكي موستار",
            "to": "دينامو زغرب",
            "fee": "نهاية إعارة"
          },
          {
            "season": "04/05",
            "from": "دينامو زغرب",
            "to": "إنتر زابريشيتش",
            "fee": "إعارة"
          },
          {
            "season": "05/06",
            "from": "إنتر زابريشيتش",
            "to": "دينامو زغرب",
            "fee": "نهاية إعارة"
          },
          {
            "season": "08/09",
            "from": "دينامو زغرب",
            "to": "توتنهام هوتسبير",
            "fee": "€21.00m"
          },
          {
            "season": "12/13",
            "from": "توتنهام هوتسبير",
            "to": "ريال مدريد",
            "fee": "€35.00m"
          },
          {
            "season": "25/26",
            "from": "ريال مدريد",
            "to": "ميلان",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كيفين دي بروين",
        "points": 400,
        "playerName": "كيفين دي بروين",
        "career": [
          {
            "season": "11/12",
            "from": "غينك",
            "to": "تشيلسي",
            "fee": "€8.00m"
          },
          {
            "season": "12/13",
            "from": "تشيلسي",
            "to": "فيردر بريمن",
            "fee": "إعارة"
          },
          {
            "season": "13/14",
            "from": "فيردر بريمن",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "13/14",
            "from": "تشيلسي",
            "to": "فولفسبورغ",
            "fee": "€22.00m"
          },
          {
            "season": "15/16",
            "from": "فولفسبورغ",
            "to": "مانشستر سيتي",
            "fee": "€76.00m"
          },
          {
            "season": "25/26",
            "from": "مانشستر سيتي",
            "to": "نابولي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "روبرت ليفاندوفسكي",
        "points": 400,
        "playerName": "روبرت ليفاندوفسكي",
        "career": [
          {
            "season": "08/09",
            "from": "زنيتش بروشكوف",
            "to": "ليخ بوزنان",
            "fee": "-"
          },
          {
            "season": "10/11",
            "from": "ليخ بوزنان",
            "to": "بوروسيا دورتموند",
            "fee": "€4.75m"
          },
          {
            "season": "14/15",
            "from": "بوروسيا دورتموند",
            "to": "بايرن ميونخ",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "بايرن ميونخ",
            "to": "برشلونة",
            "fee": "€45.00m"
          },
          {
            "season": "26/27",
            "from": "برشلونة",
            "to": "شيكاغو فاير",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "خاميس رودريغيز",
        "points": 600,
        "playerName": "خاميس رودريغيز",
        "career": [
          {
            "season": "07/08",
            "from": "إنفيغادو",
            "to": "بانفيلد",
            "fee": "€280k"
          },
          {
            "season": "10/11",
            "from": "بانفيلد",
            "to": "بورتو",
            "fee": "€7.35m"
          },
          {
            "season": "13/14",
            "from": "بورتو",
            "to": "موناكو",
            "fee": "€45.00m"
          },
          {
            "season": "14/15",
            "from": "موناكو",
            "to": "ريال مدريد",
            "fee": "€75.00m"
          },
          {
            "season": "17/18",
            "from": "ريال مدريد",
            "to": "بايرن ميونخ",
            "fee": "إعارة (€13.00m)"
          },
          {
            "season": "19/20",
            "from": "بايرن ميونخ",
            "to": "ريال مدريد",
            "fee": "نهاية إعارة"
          },
          {
            "season": "20/21",
            "from": "ريال مدريد",
            "to": "إيفرتون",
            "fee": "انتقال حر"
          },
          {
            "season": "21/22",
            "from": "إيفرتون",
            "to": "الريان",
            "fee": "€8.00m"
          },
          {
            "season": "22/23",
            "from": "الريان",
            "to": "أولمبياكوس",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "أولمبياكوس",
            "to": "بدون نادٍ",
            "fee": "-"
          },
          {
            "season": "23/24",
            "from": "بدون نادٍ",
            "to": "ساو باولو",
            "fee": "انتقال حر"
          },
          {
            "season": "24/25",
            "from": "ساو باولو",
            "to": "رايو فايكانو",
            "fee": "انتقال حر"
          },
          {
            "season": "24/25",
            "from": "رايو فايكانو",
            "to": "ليون",
            "fee": "انتقال حر"
          },
          {
            "season": "25/26",
            "from": "ليون",
            "to": "مينيسوتا يونايتد",
            "fee": "انتقال حر"
          },
          {
            "season": "26/27",
            "from": "مينيسوتا يونايتد",
            "to": "أتلتيكو ناسيونال",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg/500px-Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "نيكولا أنيلكا",
        "points": 600,
        "playerName": "نيكولا أنيلكا",
        "career": [
          {
            "season": "96/97",
            "from": "باريس سان جيرمان",
            "to": "أرسنال",
            "fee": "€760k"
          },
          {
            "season": "99/00",
            "from": "أرسنال",
            "to": "ريال مدريد",
            "fee": "€35.00m"
          },
          {
            "season": "00/01",
            "from": "ريال مدريد",
            "to": "باريس سان جيرمان",
            "fee": "€34.50m"
          },
          {
            "season": "01/02",
            "from": "باريس سان جيرمان",
            "to": "ليفربول",
            "fee": "إعارة (€1.40m)"
          },
          {
            "season": "02/03",
            "from": "ليفربول",
            "to": "باريس سان جيرمان",
            "fee": "نهاية إعارة"
          },
          {
            "season": "02/03",
            "from": "باريس سان جيرمان",
            "to": "مانشستر سيتي",
            "fee": "€15.00m"
          },
          {
            "season": "04/05",
            "from": "مانشستر سيتي",
            "to": "فنربخشة",
            "fee": "€7.20m"
          },
          {
            "season": "06/07",
            "from": "فنربخشة",
            "to": "بولتون واندررز",
            "fee": "€12.00m"
          },
          {
            "season": "07/08",
            "from": "بولتون واندررز",
            "to": "تشيلسي",
            "fee": "€18.00m"
          },
          {
            "season": "11/12",
            "from": "تشيلسي",
            "to": "شنغهاي شينهوا",
            "fee": "انتقال حر"
          },
          {
            "season": "12/13",
            "from": "شنغهاي شينهوا",
            "to": "يوفنتوس",
            "fee": "إعارة"
          },
          {
            "season": "13/14",
            "from": "يوفنتوس",
            "to": "وست بروميتش ألبيون",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "وست بروميتش ألبيون",
            "to": "مومباي سيتي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/36/Nicolas_Anelka_4720.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ويسلي شنايدر",
        "points": 600,
        "playerName": "ويسلي شنايدر",
        "career": [
          {
            "season": "07/08",
            "from": "أياكس",
            "to": "ريال مدريد",
            "fee": "€27.00m"
          },
          {
            "season": "09/10",
            "from": "ريال مدريد",
            "to": "إنتر ميلان",
            "fee": "€15.00m"
          },
          {
            "season": "12/13",
            "from": "إنتر ميلان",
            "to": "غلطة سراي",
            "fee": "€7.50m"
          },
          {
            "season": "17/18",
            "from": "غلطة سراي",
            "to": "نيس",
            "fee": "انتقال حر"
          },
          {
            "season": "17/18",
            "from": "نيس",
            "to": "الغرافة",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Wesley_Sneijder_at_Sports_Festival_2025.jpg/500px-Wesley_Sneijder_at_Sports_Festival_2025.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "روبينيو",
        "points": 600,
        "playerName": "روبينيو",
        "career": [
          {
            "season": "05/06",
            "from": "سانتوس",
            "to": "ريال مدريد",
            "fee": "€24.00m"
          },
          {
            "season": "08/09",
            "from": "ريال مدريد",
            "to": "مانشستر سيتي",
            "fee": "€43.00m"
          },
          {
            "season": "09/10",
            "from": "مانشستر سيتي",
            "to": "سانتوس",
            "fee": "إعارة"
          },
          {
            "season": "10/11",
            "from": "سانتوس",
            "to": "مانشستر سيتي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "10/11",
            "from": "مانشستر سيتي",
            "to": "ميلان",
            "fee": "€21.00m"
          },
          {
            "season": "14/15",
            "from": "ميلان",
            "to": "سانتوس",
            "fee": "إعارة"
          },
          {
            "season": "15/16",
            "from": "سانتوس",
            "to": "ميلان",
            "fee": "نهاية إعارة"
          },
          {
            "season": "15/16",
            "from": "ميلان",
            "to": "غوانغتشو إيفرغراند",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "غوانغتشو إيفرغراند",
            "to": "أتلتيكو مينيرو",
            "fee": "انتقال حر"
          },
          {
            "season": "17/18",
            "from": "أتلتيكو مينيرو",
            "to": "سيفاس سبور",
            "fee": "انتقال حر"
          },
          {
            "season": "18/19",
            "from": "سيفاس سبور",
            "to": "إسطنبول باشاك شهير",
            "fee": "€2.00m"
          },
          {
            "season": "20/21",
            "from": "إسطنبول باشاك شهير",
            "to": "سانتوس",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Robinho061115-2_%28cropped_2%29.jpg/500px-Robinho061115-2_%28cropped_2%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "رونالدو نازاريو",
        "points": 200,
        "playerName": "رونالدو نازاريو",
        "career": [
          {
            "season": "94/95",
            "from": "كروزيرو",
            "to": "آيندهوفن",
            "fee": "€5.48m"
          },
          {
            "season": "96/97",
            "from": "آيندهوفن",
            "to": "برشلونة",
            "fee": "€15.00m"
          },
          {
            "season": "97/98",
            "from": "برشلونة",
            "to": "إنتر ميلان",
            "fee": "€28.00m"
          },
          {
            "season": "02/03",
            "from": "إنتر ميلان",
            "to": "ريال مدريد",
            "fee": "€45.00m"
          },
          {
            "season": "06/07",
            "from": "ريال مدريد",
            "to": "ميلان",
            "fee": "€7.50m"
          },
          {
            "season": "08/09",
            "from": "ميلان",
            "to": "كورينثيانز",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "رونالدينيو",
        "points": 200,
        "playerName": "رونالدينيو",
        "career": [
          {
            "season": "01/02",
            "from": "غريميو",
            "to": "باريس سان جيرمان",
            "fee": "-"
          },
          {
            "season": "03/04",
            "from": "باريس سان جيرمان",
            "to": "برشلونة",
            "fee": "€32.25m"
          },
          {
            "season": "08/09",
            "from": "برشلونة",
            "to": "ميلان",
            "fee": "€24.10m"
          },
          {
            "season": "10/11",
            "from": "ميلان",
            "to": "فلامنغو",
            "fee": "انتقال حر"
          },
          {
            "season": "11/12",
            "from": "فلامنغو",
            "to": "أتلتيكو مينيرو",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "أتلتيكو مينيرو",
            "to": "كيريتارو",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "كيريتارو",
            "to": "فلومينينسي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "جاريث بيل",
        "points": 200,
        "playerName": "جاريث بيل",
        "career": [
          {
            "season": "07/08",
            "from": "ساوثهامبتون",
            "to": "توتنهام هوتسبير",
            "fee": "€14.70m"
          },
          {
            "season": "13/14",
            "from": "توتنهام هوتسبير",
            "to": "ريال مدريد",
            "fee": "€101.00m"
          },
          {
            "season": "20/21",
            "from": "ريال مدريد",
            "to": "توتنهام هوتسبير",
            "fee": "إعارة"
          },
          {
            "season": "21/22",
            "from": "توتنهام هوتسبير",
            "to": "ريال مدريد",
            "fee": "نهاية إعارة"
          },
          {
            "season": "22/23",
            "from": "ريال مدريد",
            "to": "لوس أنجلوس إف سي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/1e/2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "إيدن هازارد",
        "points": 200,
        "playerName": "إيدن هازارد",
        "career": [
          {
            "season": "12/13",
            "from": "ليل",
            "to": "تشيلسي",
            "fee": "€35.00m"
          },
          {
            "season": "19/20",
            "from": "تشيلسي",
            "to": "ريال مدريد",
            "fee": "€115.00m"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/46/Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "أندريا بيرلو",
        "points": 200,
        "playerName": "أندريا بيرلو",
        "career": [
          {
            "season": "98/99",
            "from": "بريشيا",
            "to": "إنتر ميلان",
            "fee": "-"
          },
          {
            "season": "99/00",
            "from": "إنتر ميلان",
            "to": "ريجينا",
            "fee": "إعارة"
          },
          {
            "season": "00/01",
            "from": "ريجينا",
            "to": "إنتر ميلان",
            "fee": "نهاية إعارة"
          },
          {
            "season": "00/01",
            "from": "إنتر ميلان",
            "to": "بريشيا",
            "fee": "إعارة"
          },
          {
            "season": "01/02",
            "from": "بريشيا",
            "to": "إنتر ميلان",
            "fee": "نهاية إعارة"
          },
          {
            "season": "01/02",
            "from": "إنتر ميلان",
            "to": "ميلان",
            "fee": "€17.50m"
          },
          {
            "season": "11/12",
            "from": "ميلان",
            "to": "يوفنتوس",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "يوفنتوس",
            "to": "نيويورك سيتي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "داني ألفيس",
        "points": 200,
        "playerName": "داني ألفيس",
        "career": [
          {
            "season": "02/03",
            "from": "باهيا",
            "to": "إشبيلية",
            "fee": "إعارة"
          },
          {
            "season": "03/04",
            "from": "باهيا",
            "to": "إشبيلية",
            "fee": "-"
          },
          {
            "season": "08/09",
            "from": "إشبيلية",
            "to": "برشلونة",
            "fee": "€35.50m"
          },
          {
            "season": "16/17",
            "from": "برشلونة",
            "to": "يوفنتوس",
            "fee": "انتقال حر"
          },
          {
            "season": "17/18",
            "from": "يوفنتوس",
            "to": "باريس سان جيرمان",
            "fee": "انتقال حر"
          },
          {
            "season": "19/20",
            "from": "باريس سان جيرمان",
            "to": "ساو باولو",
            "fee": "انتقال حر"
          },
          {
            "season": "21/22",
            "from": "ساو باولو",
            "to": "برشلونة",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "برشلونة",
            "to": "بوماس أونام",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/dd/07_07_2019_Final_da_Copa_Am%C3%A9rica_2019_%2848226649586%29_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "واين روني",
        "points": 200,
        "playerName": "واين روني",
        "career": [
          {
            "season": "04/05",
            "from": "إيفرتون",
            "to": "مانشستر يونايتد",
            "fee": "€37.00m"
          },
          {
            "season": "17/18",
            "from": "مانشستر يونايتد",
            "to": "إيفرتون",
            "fee": "انتقال حر"
          },
          {
            "season": "17/18",
            "from": "إيفرتون",
            "to": "دي سي يونايتد",
            "fee": "انتقال حر"
          },
          {
            "season": "19/20",
            "from": "دي سي يونايتد",
            "to": "ديربي كاونتي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg/500px-Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "لويس فيغو",
        "points": 200,
        "playerName": "لويس فيغو",
        "career": [
          {
            "season": "95/96",
            "from": "سبورتينغ لشبونة",
            "to": "برشلونة",
            "fee": "€2.50m"
          },
          {
            "season": "00/01",
            "from": "برشلونة",
            "to": "ريال مدريد",
            "fee": "€60.00m"
          },
          {
            "season": "05/06",
            "from": "ريال مدريد",
            "to": "إنتر ميلان",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Luis_Figo_2023.jpg/500px-Luis_Figo_2023.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كاكا",
        "points": 400,
        "playerName": "كاكا",
        "career": [
          {
            "season": "03/04",
            "from": "ساو باولو",
            "to": "ميلان",
            "fee": "€8.50m"
          },
          {
            "season": "09/10",
            "from": "ميلان",
            "to": "ريال مدريد",
            "fee": "€67.00m"
          },
          {
            "season": "13/14",
            "from": "ريال مدريد",
            "to": "ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "ميلان",
            "to": "أورلاندو سيتي",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "أورلاندو سيتي",
            "to": "ساو باولو",
            "fee": "إعارة"
          },
          {
            "season": "14/15",
            "from": "ساو باولو",
            "to": "أورلاندو سيتي",
            "fee": "نهاية إعارة"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/500px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "فرناندو توريس",
        "points": 400,
        "playerName": "فرناندو توريس",
        "career": [
          {
            "season": "07/08",
            "from": "أتلتيكو مدريد",
            "to": "ليفربول",
            "fee": "€38.00m"
          },
          {
            "season": "10/11",
            "from": "ليفربول",
            "to": "تشيلسي",
            "fee": "€58.50m"
          },
          {
            "season": "14/15",
            "from": "تشيلسي",
            "to": "ميلان",
            "fee": "إعارة"
          },
          {
            "season": "14/15",
            "from": "تشيلسي",
            "to": "ميلان",
            "fee": "€1.00m"
          },
          {
            "season": "14/15",
            "from": "ميلان",
            "to": "أتلتيكو مدريد",
            "fee": "إعارة"
          },
          {
            "season": "16/17",
            "from": "ميلان",
            "to": "أتلتيكو مدريد",
            "fee": "انتقال حر"
          },
          {
            "season": "18/19",
            "from": "أتلتيكو مدريد",
            "to": "ساغان توسو",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/5/57/Fernando_Torres_2017.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "فرانك ريبيري",
        "points": 400,
        "playerName": "فرانك ريبيري",
        "career": [
          {
            "season": "01/02",
            "from": "بولوني",
            "to": "أليس",
            "fee": "-"
          },
          {
            "season": "02/03",
            "from": "أليس",
            "to": "بريست",
            "fee": "-"
          },
          {
            "season": "04/05",
            "from": "بريست",
            "to": "ميتز",
            "fee": "انتقال حر"
          },
          {
            "season": "04/05",
            "from": "ميتز",
            "to": "غلطة سراي",
            "fee": "إعارة"
          },
          {
            "season": "05/06",
            "from": "غلطة سراي",
            "to": "مارسيليا",
            "fee": "€4.50m"
          },
          {
            "season": "07/08",
            "from": "مارسيليا",
            "to": "بايرن ميونخ",
            "fee": "€30.00m"
          },
          {
            "season": "19/20",
            "from": "بايرن ميونخ",
            "to": "فيورنتينا",
            "fee": "انتقال حر"
          },
          {
            "season": "21/22",
            "from": "فيورنتينا",
            "to": "ساليرنيتانا",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Franck_Ribery_2019_%28cropped%29.jpg/500px-Franck_Ribery_2019_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "أريين روبن",
        "points": 400,
        "playerName": "أريين روبن",
        "career": [
          {
            "season": "02/03",
            "from": "غرونينغن",
            "to": "آيندهوفن",
            "fee": "€3.90m"
          },
          {
            "season": "04/05",
            "from": "آيندهوفن",
            "to": "تشيلسي",
            "fee": "€18.00m"
          },
          {
            "season": "07/08",
            "from": "تشيلسي",
            "to": "ريال مدريد",
            "fee": "€36.00m"
          },
          {
            "season": "09/10",
            "from": "ريال مدريد",
            "to": "بايرن ميونخ",
            "fee": "€24.00m"
          },
          {
            "season": "19/20",
            "from": "بايرن ميونخ",
            "to": "بدون نادٍ",
            "fee": "-"
          },
          {
            "season": "20/21",
            "from": "بدون نادٍ",
            "to": "غرونينغن",
            "fee": "-"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg/500px-2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "مسعود أوزيل",
        "points": 400,
        "playerName": "مسعود أوزيل",
        "career": [
          {
            "season": "07/08",
            "from": "شالكه",
            "to": "فيردر بريمن",
            "fee": "€4.30m"
          },
          {
            "season": "10/11",
            "from": "فيردر بريمن",
            "to": "ريال مدريد",
            "fee": "€18.00m"
          },
          {
            "season": "13/14",
            "from": "ريال مدريد",
            "to": "أرسنال",
            "fee": "€47.00m"
          },
          {
            "season": "20/21",
            "from": "أرسنال",
            "to": "فنربخشة",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "فنربخشة",
            "to": "إسطنبول باشاك شهير",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/500px-Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "غونزالو هيغواين",
        "points": 400,
        "playerName": "غونزالو هيغواين",
        "career": [
          {
            "season": "06/07",
            "from": "ريفر بليت",
            "to": "ريال مدريد",
            "fee": "€12.00m"
          },
          {
            "season": "13/14",
            "from": "ريال مدريد",
            "to": "نابولي",
            "fee": "€39.00m"
          },
          {
            "season": "16/17",
            "from": "نابولي",
            "to": "يوفنتوس",
            "fee": "€90.00m"
          },
          {
            "season": "18/19",
            "from": "يوفنتوس",
            "to": "ميلان",
            "fee": "إعارة"
          },
          {
            "season": "18/19",
            "from": "ميلان",
            "to": "يوفنتوس",
            "fee": "نهاية إعارة"
          },
          {
            "season": "18/19",
            "from": "يوفنتوس",
            "to": "تشيلسي",
            "fee": "إعارة"
          },
          {
            "season": "19/20",
            "from": "تشيلسي",
            "to": "يوفنتوس",
            "fee": "نهاية إعارة"
          },
          {
            "season": "20/21",
            "from": "يوفنتوس",
            "to": "إنتر ميامي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/NIG-ARG_%2822%29.jpg/500px-NIG-ARG_%2822%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كارلوس تيفيز",
        "points": 400,
        "playerName": "كارلوس تيفيز",
        "career": [
          {
            "season": "04/05",
            "from": "بوكا جونيورز",
            "to": "كورينثيانز",
            "fee": "-"
          },
          {
            "season": "06/07",
            "from": "كورينثيانز",
            "to": "وست هام يونايتد",
            "fee": "إعارة"
          },
          {
            "season": "07/08",
            "from": "وست هام يونايتد",
            "to": "مانشستر يونايتد",
            "fee": "إعارة"
          },
          {
            "season": "09/10",
            "from": "مانشستر يونايتد",
            "to": "مانشستر سيتي",
            "fee": "€29.00m"
          },
          {
            "season": "13/14",
            "from": "مانشستر سيتي",
            "to": "يوفنتوس",
            "fee": "€9.00m"
          },
          {
            "season": "15/16",
            "from": "يوفنتوس",
            "to": "بوكا جونيورز",
            "fee": "€6.50m"
          },
          {
            "season": "16/17",
            "from": "بوكا جونيورز",
            "to": "شنغهاي شينهوا",
            "fee": "€10.50m"
          },
          {
            "season": "17/18",
            "from": "شنغهاي شينهوا",
            "to": "بوكا جونيورز",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg/500px-Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ديدييه دروغبا",
        "points": 400,
        "playerName": "ديدييه دروغبا",
        "career": [
          {
            "season": "01/02",
            "from": "لومان",
            "to": "غانغان",
            "fee": "-"
          },
          {
            "season": "03/04",
            "from": "غانغان",
            "to": "مارسيليا",
            "fee": "€6.00m"
          },
          {
            "season": "04/05",
            "from": "مارسيليا",
            "to": "تشيلسي",
            "fee": "€38.50m"
          },
          {
            "season": "12/13",
            "from": "تشيلسي",
            "to": "شنغهاي شينهوا",
            "fee": "انتقال حر"
          },
          {
            "season": "12/13",
            "from": "شنغهاي شينهوا",
            "to": "غلطة سراي",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "غلطة سراي",
            "to": "تشيلسي",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "تشيلسي",
            "to": "مونتريال إمباكت",
            "fee": "انتقال حر"
          },
          {
            "season": "16/17",
            "from": "مونتريال إمباكت",
            "to": "بدون نادٍ",
            "fee": "-"
          },
          {
            "season": "17/18",
            "from": "بدون نادٍ",
            "to": "فينيكس رايزينغ",
            "fee": "-"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Didier_Drogba_%282019%29_%28cropped2%29.jpg/500px-Didier_Drogba_%282019%29_%28cropped2%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كريستيان فييري",
        "points": 600,
        "playerName": "كريستيان فييري",
        "career": [
          {
            "season": "91/92",
            "from": "تورينو",
            "to": "بيزا",
            "fee": "إعارة"
          },
          {
            "season": "92/93",
            "from": "بيزا",
            "to": "تورينو",
            "fee": "نهاية إعارة"
          },
          {
            "season": "92/93",
            "from": "تورينو",
            "to": "رافينا",
            "fee": "إعارة"
          },
          {
            "season": "93/94",
            "from": "رافينا",
            "to": "تورينو",
            "fee": "نهاية إعارة"
          },
          {
            "season": "94/95",
            "from": "تورينو",
            "to": "فينيتسيا",
            "fee": "-"
          },
          {
            "season": "95/96",
            "from": "فينيتسيا",
            "to": "أتالانتا",
            "fee": "-"
          },
          {
            "season": "96/97",
            "from": "أتالانتا",
            "to": "يوفنتوس",
            "fee": "-"
          },
          {
            "season": "97/98",
            "from": "يوفنتوس",
            "to": "أتلتيكو مدريد",
            "fee": "-"
          },
          {
            "season": "98/99",
            "from": "أتلتيكو مدريد",
            "to": "لاتسيو",
            "fee": "-"
          },
          {
            "season": "99/00",
            "from": "لاتسيو",
            "to": "إنتر ميلان",
            "fee": "€46.48m"
          },
          {
            "season": "05/06",
            "from": "إنتر ميلان",
            "to": "ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "05/06",
            "from": "ميلان",
            "to": "موناكو",
            "fee": "انتقال حر"
          },
          {
            "season": "06/07",
            "from": "موناكو",
            "to": "أتالانتا",
            "fee": "انتقال حر"
          },
          {
            "season": "07/08",
            "from": "أتالانتا",
            "to": "فيورنتينا",
            "fee": "انتقال حر"
          },
          {
            "season": "08/09",
            "from": "فيورنتينا",
            "to": "أتالانتا",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/42/Christian_Vieri_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "هرنان كريسبو",
        "points": 600,
        "playerName": "هرنان كريسبو",
        "career": [
          {
            "season": "96/97",
            "from": "ريفر بليت",
            "to": "بارما",
            "fee": "-"
          },
          {
            "season": "00/01",
            "from": "بارما",
            "to": "لاتسيو",
            "fee": "€56.81m"
          },
          {
            "season": "02/03",
            "from": "لاتسيو",
            "to": "إنتر ميلان",
            "fee": "€36.00m"
          },
          {
            "season": "03/04",
            "from": "إنتر ميلان",
            "to": "تشيلسي",
            "fee": "€26.50m"
          },
          {
            "season": "04/05",
            "from": "تشيلسي",
            "to": "ميلان",
            "fee": "إعارة"
          },
          {
            "season": "05/06",
            "from": "ميلان",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "06/07",
            "from": "تشيلسي",
            "to": "إنتر ميلان",
            "fee": "إعارة"
          },
          {
            "season": "08/09",
            "from": "إنتر ميلان",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "08/09",
            "from": "تشيلسي",
            "to": "جنوى",
            "fee": "انتقال حر"
          },
          {
            "season": "09/10",
            "from": "جنوى",
            "to": "بارما",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg/500px-Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "أدريانو",
        "points": 600,
        "playerName": "أدريانو",
        "career": [
          {
            "season": "00/01",
            "from": "فلامنغو",
            "to": "إنتر ميلان",
            "fee": "€13.18m"
          },
          {
            "season": "01/02",
            "from": "إنتر ميلان",
            "to": "فيورنتينا",
            "fee": "إعارة"
          },
          {
            "season": "01/02",
            "from": "فيورنتينا",
            "to": "بارما",
            "fee": "-"
          },
          {
            "season": "03/04",
            "from": "بارما",
            "to": "إنتر ميلان",
            "fee": "€23.40m"
          },
          {
            "season": "07/08",
            "from": "إنتر ميلان",
            "to": "ساو باولو",
            "fee": "إعارة"
          },
          {
            "season": "08/09",
            "from": "ساو باولو",
            "to": "إنتر ميلان",
            "fee": "نهاية إعارة"
          },
          {
            "season": "08/09",
            "from": "إنتر ميلان",
            "to": "فلامنغو",
            "fee": "انتقال حر"
          },
          {
            "season": "10/11",
            "from": "فلامنغو",
            "to": "روما",
            "fee": "انتقال حر"
          },
          {
            "season": "10/11",
            "from": "روما",
            "to": "كورينثيانز",
            "fee": "انتقال حر"
          },
          {
            "season": "13/14",
            "from": "كورينثيانز",
            "to": "أتلتيكو باراناينسي",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "أتلتيكو باراناينسي",
            "to": "ميامي يونايتد",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ألكسندر باتو",
        "points": 600,
        "playerName": "ألكسندر باتو",
        "career": [
          {
            "season": "07/08",
            "from": "إنترناسيونال",
            "to": "ميلان",
            "fee": "€24.00m"
          },
          {
            "season": "12/13",
            "from": "ميلان",
            "to": "كورينثيانز",
            "fee": "€15.00m"
          },
          {
            "season": "13/14",
            "from": "كورينثيانز",
            "to": "ساو باولو",
            "fee": "إعارة"
          },
          {
            "season": "15/16",
            "from": "ساو باولو",
            "to": "كورينثيانز",
            "fee": "نهاية إعارة"
          },
          {
            "season": "15/16",
            "from": "كورينثيانز",
            "to": "تشيلسي",
            "fee": "إعارة"
          },
          {
            "season": "16/17",
            "from": "كورينثيانز",
            "to": "فياريال",
            "fee": "€3.00m"
          },
          {
            "season": "16/17",
            "from": "فياريال",
            "to": "تيانجين كوانجيان",
            "fee": "€18.00m"
          },
          {
            "season": "19/20",
            "from": "تيانجين كوانجيان",
            "to": "ساو باولو",
            "fee": "انتقال حر"
          },
          {
            "season": "20/21",
            "from": "ساو باولو",
            "to": "أورلاندو سيتي",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "أورلاندو سيتي",
            "to": "ساو باولو",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/3/33/Alexandre_Pato_Real_Madrid-Milan.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "يايا توريه",
        "points": 600,
        "playerName": "يايا توريه",
        "career": [
          {
            "season": "01/02",
            "from": "أسيك ميموزا",
            "to": "بيفيرين",
            "fee": "-"
          },
          {
            "season": "03/04",
            "from": "بيفيرين",
            "to": "ميتالوره دونيتسك",
            "fee": "-"
          },
          {
            "season": "05/06",
            "from": "ميتالوره دونيتسك",
            "to": "أولمبياكوس",
            "fee": "-"
          },
          {
            "season": "06/07",
            "from": "أولمبياكوس",
            "to": "موناكو",
            "fee": "€5.50m"
          },
          {
            "season": "07/08",
            "from": "موناكو",
            "to": "برشلونة",
            "fee": "€9.00m"
          },
          {
            "season": "10/11",
            "from": "برشلونة",
            "to": "مانشستر سيتي",
            "fee": "€30.00m"
          },
          {
            "season": "18/19",
            "from": "مانشستر سيتي",
            "to": "أولمبياكوس",
            "fee": "انتقال حر"
          },
          {
            "season": "18/19",
            "from": "أولمبياكوس",
            "to": "تشينغداو هوانغهاي",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Yaya_Tour%C3%A9_%28cropped%29.jpg/500px-Yaya_Tour%C3%A9_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "مايكل إيسيان",
        "points": 600,
        "playerName": "مايكل إيسيان",
        "career": [
          {
            "season": "00/01",
            "from": "ليبرتي بروفيشنالز",
            "to": "باستيا",
            "fee": "-"
          },
          {
            "season": "03/04",
            "from": "باستيا",
            "to": "ليون",
            "fee": "€7.80m"
          },
          {
            "season": "05/06",
            "from": "ليون",
            "to": "تشيلسي",
            "fee": "€38.00m"
          },
          {
            "season": "12/13",
            "from": "تشيلسي",
            "to": "ريال مدريد",
            "fee": "إعارة"
          },
          {
            "season": "13/14",
            "from": "ريال مدريد",
            "to": "تشيلسي",
            "fee": "نهاية إعارة"
          },
          {
            "season": "13/14",
            "from": "تشيلسي",
            "to": "ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "15/16",
            "from": "ميلان",
            "to": "باناثينايكوس",
            "fee": "انتقال حر"
          },
          {
            "season": "16/17",
            "from": "باناثينايكوس",
            "to": "بيرسيب باندونغ",
            "fee": "انتقال حر"
          },
          {
            "season": "18/19",
            "from": "بيرسيب باندونغ",
            "to": "صبايل",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Chelsea_Legends_1_Inter_Forever_4_%2828453496098%29_%28cropped%29.jpg/500px-Chelsea_Legends_1_Inter_Forever_4_%2828453496098%29_%28cropped%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ليوناردو بونوتشي",
        "points": 600,
        "playerName": "ليوناردو بونوتشي",
        "career": [
          {
            "season": "07/08",
            "from": "إنتر ميلان",
            "to": "تريفيزو",
            "fee": "إعارة"
          },
          {
            "season": "08/09",
            "from": "تريفيزو",
            "to": "بيزا",
            "fee": "-"
          },
          {
            "season": "09/10",
            "from": "بيزا",
            "to": "جنوى",
            "fee": "-"
          },
          {
            "season": "09/10",
            "from": "جنوى",
            "to": "باري",
            "fee": "إعارة"
          },
          {
            "season": "10/11",
            "from": "باري",
            "to": "يوفنتوس",
            "fee": "€15.50m"
          },
          {
            "season": "17/18",
            "from": "يوفنتوس",
            "to": "ميلان",
            "fee": "€42.00m"
          },
          {
            "season": "18/19",
            "from": "ميلان",
            "to": "يوفنتوس",
            "fee": "€35.00m"
          },
          {
            "season": "23/24",
            "from": "يوفنتوس",
            "to": "أونيون برلين",
            "fee": "انتقال حر"
          },
          {
            "season": "23/24",
            "from": "أونيون برلين",
            "to": "فنربخشة",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/6b/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Leonardo_Bonucci_%28cropped_2%29.jpg"
      },
      {
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "إيفان راكيتيتش",
        "points": 600,
        "playerName": "إيفان راكيتيتش",
        "career": [
          {
            "season": "07/08",
            "from": "بازل",
            "to": "شالكه",
            "fee": "€5.00m"
          },
          {
            "season": "10/11",
            "from": "شالكه",
            "to": "إشبيلية",
            "fee": "€2.50m"
          },
          {
            "season": "14/15",
            "from": "إشبيلية",
            "to": "برشلونة",
            "fee": "€18.00m"
          },
          {
            "season": "20/21",
            "from": "برشلونة",
            "to": "إشبيلية",
            "fee": "€1.50m"
          },
          {
            "season": "23/24",
            "from": "إشبيلية",
            "to": "الشباب",
            "fee": "انتقال حر"
          },
          {
            "season": "24/25",
            "from": "الشباب",
            "to": "هايدوك سبليت",
            "fee": "انتقال حر"
          }
        ],
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Ivan_Rakiti%C4%87_2020_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "تييري هنري",
        "playerName": "تييري هنري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg",
        "career": [
          {
            "season": "98/99",
            "from": "موناكو",
            "to": "يوفنتوس",
            "fee": "-"
          },
          {
            "season": "99/00",
            "from": "يوفنتوس",
            "to": "أرسنال",
            "fee": "€16.10m"
          },
          {
            "season": "07/08",
            "from": "أرسنال",
            "to": "برشلونة",
            "fee": "€24.00m"
          },
          {
            "season": "10/11",
            "from": "برشلونة",
            "to": "نيويورك ريد بولز",
            "fee": "انتقال حر"
          },
          {
            "season": "11/12",
            "from": "نيويورك ريد بولز",
            "to": "أرسنال",
            "fee": "إعارة"
          },
          {
            "season": "11/12",
            "from": "أرسنال",
            "to": "نيويورك ريد بولز",
            "fee": "عودة من إعارة"
          }
        ]
      },
      {
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "سيرخيو راموس",
        "playerName": "سيرخيو راموس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
        "career": [
          {
            "season": "05/06",
            "from": "إشبيلية",
            "to": "ريال مدريد",
            "fee": "€27.00m"
          },
          {
            "season": "21/22",
            "from": "ريال مدريد",
            "to": "باريس سان جيرمان",
            "fee": "انتقال حر"
          },
          {
            "season": "23/24",
            "from": "باريس سان جيرمان",
            "to": "إشبيلية",
            "fee": "انتقال حر"
          },
          {
            "season": "24/25",
            "from": "إشبيلية",
            "to": "مونتيري",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "توني كروس",
        "playerName": "توني كروس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/500px-Toni_Kroos_Real_Madrid_2021.jpg",
        "career": [
          {
            "season": "08/09",
            "from": "بايرن ميونخ",
            "to": "باير ليفركوزن",
            "fee": "إعارة"
          },
          {
            "season": "10/11",
            "from": "باير ليفركوزن",
            "to": "بايرن ميونخ",
            "fee": "عودة من إعارة"
          },
          {
            "season": "14/15",
            "from": "بايرن ميونخ",
            "to": "ريال مدريد",
            "fee": "€25.00m"
          }
        ]
      },
      {
        "points": 200,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "هاري كين",
        "playerName": "هاري كين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg",
        "career": [
          {
            "season": "10/11",
            "from": "توتنهام هوتسبير",
            "to": "ليتون أورينت",
            "fee": "إعارة"
          },
          {
            "season": "11/12",
            "from": "ليتون أورينت",
            "to": "توتنهام هوتسبير",
            "fee": "عودة من إعارة"
          },
          {
            "season": "11/12",
            "from": "توتنهام هوتسبير",
            "to": "ميلوول",
            "fee": "إعارة"
          },
          {
            "season": "12/13",
            "from": "ميلوول",
            "to": "توتنهام هوتسبير",
            "fee": "عودة من إعارة"
          },
          {
            "season": "12/13",
            "from": "توتنهام هوتسبير",
            "to": "نورويتش سيتي",
            "fee": "إعارة"
          },
          {
            "season": "12/13",
            "from": "نورويتش سيتي",
            "to": "توتنهام هوتسبير",
            "fee": "عودة من إعارة"
          },
          {
            "season": "12/13",
            "from": "توتنهام هوتسبير",
            "to": "ليستر سيتي",
            "fee": "إعارة"
          },
          {
            "season": "13/14",
            "from": "ليستر سيتي",
            "to": "توتنهام هوتسبير",
            "fee": "عودة من إعارة"
          },
          {
            "season": "23/24",
            "from": "توتنهام هوتسبير",
            "to": "بايرن ميونخ",
            "fee": "€95.00m"
          }
        ]
      },
      {
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "روميلو لوكاكو",
        "playerName": "روميلو لوكاكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Romelu_Lukaku_Belgium_v_USA_6_July_2026-038.jpg/500px-Romelu_Lukaku_Belgium_v_USA_6_July_2026-038.jpg",
        "career": [
          {
            "season": "11/12",
            "from": "أندرلخت",
            "to": "تشيلسي",
            "fee": "€15.00m"
          },
          {
            "season": "12/13",
            "from": "تشيلسي",
            "to": "وست بروميتش ألبيون",
            "fee": "إعارة"
          },
          {
            "season": "13/14",
            "from": "وست بروميتش ألبيون",
            "to": "تشيلسي",
            "fee": "عودة من إعارة"
          },
          {
            "season": "13/14",
            "from": "تشيلسي",
            "to": "إيفرتون",
            "fee": "إعارة"
          },
          {
            "season": "14/15",
            "from": "تشيلسي",
            "to": "إيفرتون",
            "fee": "€35.36m"
          },
          {
            "season": "17/18",
            "from": "إيفرتون",
            "to": "مانشستر يونايتد",
            "fee": "€84.70m"
          },
          {
            "season": "19/20",
            "from": "مانشستر يونايتد",
            "to": "إنتر ميلان",
            "fee": "€74.00m"
          },
          {
            "season": "21/22",
            "from": "إنتر ميلان",
            "to": "تشيلسي",
            "fee": "€113.00m"
          },
          {
            "season": "22/23",
            "from": "تشيلسي",
            "to": "إنتر ميلان",
            "fee": "إعارة"
          },
          {
            "season": "23/24",
            "from": "إنتر ميلان",
            "to": "تشيلسي",
            "fee": "عودة من إعارة"
          },
          {
            "season": "23/24",
            "from": "تشيلسي",
            "to": "روما",
            "fee": "إعارة"
          },
          {
            "season": "24/25",
            "from": "روما",
            "to": "تشيلسي",
            "fee": "عودة من إعارة"
          },
          {
            "season": "24/25",
            "from": "تشيلسي",
            "to": "نابولي",
            "fee": "€30.00m"
          }
        ]
      },
      {
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "فيليبي كوتينيو",
        "playerName": "فيليبي كوتينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg",
        "career": [
          {
            "season": "10/11",
            "from": "فاسكو دا غاما",
            "to": "إنتر ميلان",
            "fee": "€3.80m"
          },
          {
            "season": "11/12",
            "from": "إنتر ميلان",
            "to": "إسبانيول",
            "fee": "إعارة"
          },
          {
            "season": "12/13",
            "from": "إسبانيول",
            "to": "إنتر ميلان",
            "fee": "عودة من إعارة"
          },
          {
            "season": "12/13",
            "from": "إنتر ميلان",
            "to": "ليفربول",
            "fee": "€13.00m"
          },
          {
            "season": "17/18",
            "from": "ليفربول",
            "to": "برشلونة",
            "fee": "€135.00m"
          },
          {
            "season": "19/20",
            "from": "برشلونة",
            "to": "بايرن ميونخ",
            "fee": "إعارة"
          },
          {
            "season": "20/21",
            "from": "بايرن ميونخ",
            "to": "برشلونة",
            "fee": "عودة من إعارة"
          },
          {
            "season": "21/22",
            "from": "برشلونة",
            "to": "أستون فيلا",
            "fee": "إعارة"
          },
          {
            "season": "22/23",
            "from": "برشلونة",
            "to": "أستون فيلا",
            "fee": "€20.00m"
          },
          {
            "season": "23/24",
            "from": "أستون فيلا",
            "to": "الدحيل",
            "fee": "إعارة"
          },
          {
            "season": "24/25",
            "from": "الدحيل",
            "to": "أستون فيلا",
            "fee": "عودة من إعارة"
          },
          {
            "season": "24/25",
            "from": "أستون فيلا",
            "to": "فاسكو دا غاما",
            "fee": "إعارة"
          },
          {
            "season": "25/26",
            "from": "أستون فيلا",
            "to": "فاسكو دا غاما",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "إدينسون كافاني",
        "playerName": "إدينسون كافاني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/PALMEIRAS_X_BOCA_JUNIORS_-_COPA_LIBERTADORES_2023_-_53286889335_%28cropped_2%29.jpg/500px-PALMEIRAS_X_BOCA_JUNIORS_-_COPA_LIBERTADORES_2023_-_53286889335_%28cropped_2%29.jpg",
        "career": [
          {
            "season": "06/07",
            "from": "دانوبيو",
            "to": "باليرمو",
            "fee": "-"
          },
          {
            "season": "10/11",
            "from": "باليرمو",
            "to": "نابولي",
            "fee": "إعارة"
          },
          {
            "season": "11/12",
            "from": "باليرمو",
            "to": "نابولي",
            "fee": "€12.00m"
          },
          {
            "season": "13/14",
            "from": "نابولي",
            "to": "باريس سان جيرمان",
            "fee": "€64.50m"
          },
          {
            "season": "20/21",
            "from": "باريس سان جيرمان",
            "to": "مانشستر يونايتد",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "مانشستر يونايتد",
            "to": "فالنسيا",
            "fee": "انتقال حر"
          },
          {
            "season": "23/24",
            "from": "فالنسيا",
            "to": "بوكا جونيورز",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 400,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "أليكسيس سانشيز",
        "playerName": "أليكسيس سانشيز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Alexis_S%C3%A1nchez_2017.jpg/500px-Alexis_S%C3%A1nchez_2017.jpg",
        "career": [
          {
            "season": "06/07",
            "from": "كوبريلوا",
            "to": "أودينيزي",
            "fee": "-"
          },
          {
            "season": "06/07",
            "from": "أودينيزي",
            "to": "كولو كولو",
            "fee": "إعارة"
          },
          {
            "season": "07/08",
            "from": "كولو كولو",
            "to": "أودينيزي",
            "fee": "عودة من إعارة"
          },
          {
            "season": "07/08",
            "from": "أودينيزي",
            "to": "ريفر بليت",
            "fee": "إعارة"
          },
          {
            "season": "08/09",
            "from": "ريفر بليت",
            "to": "أودينيزي",
            "fee": "عودة من إعارة"
          },
          {
            "season": "11/12",
            "from": "أودينيزي",
            "to": "برشلونة",
            "fee": "€26.00m"
          },
          {
            "season": "14/15",
            "from": "برشلونة",
            "to": "أرسنال",
            "fee": "€42.50m"
          },
          {
            "season": "17/18",
            "from": "أرسنال",
            "to": "مانشستر يونايتد",
            "fee": "€34.00m"
          },
          {
            "season": "19/20",
            "from": "مانشستر يونايتد",
            "to": "إنتر ميلان",
            "fee": "إعارة"
          },
          {
            "season": "20/21",
            "from": "مانشستر يونايتد",
            "to": "إنتر ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "22/23",
            "from": "إنتر ميلان",
            "to": "مارسيليا",
            "fee": "انتقال حر"
          },
          {
            "season": "23/24",
            "from": "مارسيليا",
            "to": "إنتر ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "25/26",
            "from": "إنتر ميلان",
            "to": "إشبيلية",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "كلارنس سيدورف",
        "playerName": "كلارنس سيدورف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg/500px-Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg",
        "career": [
          {
            "season": "95/96",
            "from": "أياكس",
            "to": "سامبدوريا",
            "fee": "-"
          },
          {
            "season": "96/97",
            "from": "سامبدوريا",
            "to": "ريال مدريد",
            "fee": "-"
          },
          {
            "season": "99/00",
            "from": "ريال مدريد",
            "to": "إنتر ميلان",
            "fee": "-"
          },
          {
            "season": "02/03",
            "from": "إنتر ميلان",
            "to": "ميلان",
            "fee": "-"
          },
          {
            "season": "12/13",
            "from": "ميلان",
            "to": "بوتافوغو",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "ريفالدو",
        "playerName": "ريفالدو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Rivaldo.jpg",
        "career": [
          {
            "season": "92/93",
            "from": "سانتا كروز",
            "to": "موغي ميريم",
            "fee": "-"
          },
          {
            "season": "93/94",
            "from": "موغي ميريم",
            "to": "كورينثيانز",
            "fee": "إعارة"
          },
          {
            "season": "94/95",
            "from": "كورينثيانز",
            "to": "موغي ميريم",
            "fee": "عودة من إعارة"
          },
          {
            "season": "94/95",
            "from": "موغي ميريم",
            "to": "بالميراس",
            "fee": "-"
          },
          {
            "season": "96/97",
            "from": "بالميراس",
            "to": "ديبورتيفو لاكورونيا",
            "fee": "-"
          },
          {
            "season": "97/98",
            "from": "ديبورتيفو لاكورونيا",
            "to": "برشلونة",
            "fee": "-"
          },
          {
            "season": "02/03",
            "from": "برشلونة",
            "to": "ميلان",
            "fee": "انتقال حر"
          },
          {
            "season": "04/05",
            "from": "ميلان",
            "to": "أولمبياكوس",
            "fee": "انتقال حر"
          },
          {
            "season": "07/08",
            "from": "أولمبياكوس",
            "to": "أيك أثينا",
            "fee": "انتقال حر"
          },
          {
            "season": "08/09",
            "from": "أيك أثينا",
            "to": "بونيودكور",
            "fee": "-"
          },
          {
            "season": "10/11",
            "from": "بونيودكور",
            "to": "ساو باولو",
            "fee": "إعارة"
          },
          {
            "season": "11/12",
            "from": "ساو باولو",
            "to": "بونيودكور",
            "fee": "عودة من إعارة"
          },
          {
            "season": "12/13",
            "from": "بونيودكور",
            "to": "كابوسكورب",
            "fee": "انتقال حر"
          },
          {
            "season": "13/14",
            "from": "كابوسكورب",
            "to": "ساو كايتانو",
            "fee": "انتقال حر"
          },
          {
            "season": "14/15",
            "from": "ساو كايتانو",
            "to": "موغي ميريم",
            "fee": "انتقال حر"
          }
        ]
      },
      {
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "هنريك لارسون",
        "playerName": "هنريك لارسون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Henrik_Larsson_in_Jan_2014.jpg/500px-Henrik_Larsson_in_Jan_2014.jpg",
        "career": [
          {
            "season": "92/93",
            "from": "هوغابورغ",
            "to": "هلسينغبورغ",
            "fee": "-"
          },
          {
            "season": "93/94",
            "from": "هلسينغبورغ",
            "to": "فينورد",
            "fee": "-"
          },
          {
            "season": "97/98",
            "from": "فينورد",
            "to": "سلتيك",
            "fee": "-"
          },
          {
            "season": "04/05",
            "from": "سلتيك",
            "to": "برشلونة",
            "fee": "انتقال حر"
          },
          {
            "season": "06/07",
            "from": "برشلونة",
            "to": "هلسينغبورغ",
            "fee": "انتقال حر"
          },
          {
            "season": "06/07",
            "from": "هلسينغبورغ",
            "to": "مانشستر يونايتد",
            "fee": "إعارة"
          },
          {
            "season": "06/07",
            "from": "مانشستر يونايتد",
            "to": "هلسينغبورغ",
            "fee": "عودة من إعارة"
          }
        ]
      },
      {
        "points": 600,
        "question": "هذا سجل انتقالات لاعب من Transfermarkt: من هو؟",
        "answer": "خوان رومان ريكيلمي",
        "playerName": "خوان رومان ريكيلمي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Juan_Rom%C3%A1n_Riquelme_-_2019.jpg",
        "career": [
          {
            "season": "02/03",
            "from": "بوكا جونيورز",
            "to": "برشلونة",
            "fee": "€11.00m"
          },
          {
            "season": "03/04",
            "from": "برشلونة",
            "to": "فياريال",
            "fee": "إعارة"
          },
          {
            "season": "05/06",
            "from": "برشلونة",
            "to": "فياريال",
            "fee": "€7.00m"
          },
          {
            "season": "06/07",
            "from": "فياريال",
            "to": "بوكا جونيورز",
            "fee": "إعارة"
          },
          {
            "season": "07/08",
            "from": "فياريال",
            "to": "بوكا جونيورز",
            "fee": "-"
          },
          {
            "season": "14/15",
            "from": "بوكا جونيورز",
            "to": "أرجنتينوس جونيورز",
            "fee": "انتقال حر"
          }
        ]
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
      },
      {
        "answer": "41",
        "playerName": "لامين يامال",
        "points": 200,
        "question": "ما أول رقم قميص ارتداه لامين يامال مع الفريق الأول لبرشلونة عند ظهوره عام 2023، قبل أن يتنقل بين 27 و19 ثم 10؟",
        "playerImg": "https://kitlaunchfc.com/cdn/shop/files/B4276DF9-1BDC-4A9B-90AC-274F22517779.jpg?v=1786895676&width=2000"
      },
      {
        "answer": "28",
        "playerName": "فينيسيوس جونيور",
        "points": 200,
        "question": "ما أول رقم قميص ارتداه فينيسيوس جونيور مع ريال مدريد عند انضمامه عام 2018، قبل أن يصل إلى الرقم 7؟",
        "playerImg": "https://wallpaperaccess.com/full/7446484.jpg"
      },
      {
        "answer": "9",
        "playerName": "كيليان مبابي",
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه كيليان مبابي في موسمه الأول مع ريال مدريد 2024-2025، قبل أن يأخذ الرقم 10؟",
        "playerImg": "https://trikotstoff.de/cdn/shop/files/IMG_9421-Photoroom.jpg?v=1777901868"
      },
      {
        "answer": "5",
        "playerName": "جود بيلينغهام",
        "points": 200,
        "question": "ما رقم القميص الذي اختاره جود بيلينغهام عند انضمامه إلى ريال مدريد عام 2023، وهو الرقم الذي اشتهر به زين الدين زيدان مع النادي؟",
        "playerImg": "https://cdn11.bigcommerce.com/s-mf8nk5mp4s/images/stencil/640w/products/10611/13670/download__05494.1720480551.jpg?c=2"
      },
      {
        "answer": "77",
        "playerName": "جانلويجي بوفون",
        "points": 400,
        "question": "عندما عاد جانلويجي بوفون إلى يوفنتوس عام 2019 كان الرقم 1 مع تشيزني، فما الرقم الغريب الذي اختاره بوفون؟",
        "playerImg": "https://www.thsport.app/images/column/3000/column-2246-9a98f568ced6992d1ba7d4c368a9b993.jpg"
      },
      {
        "answer": "24",
        "playerName": "أندريس إنييستا",
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه أندريس إنييستا مع برشلونة في سنواته الأولى، قبل أن يأخذ الرقم 8 الشهير؟",
        "playerImg": "http://vistafootballshop.com/cdn/shop/files/IMG_2194.jpg"
      },
      {
        "answer": "28",
        "playerName": "ستيفن جيرارد",
        "points": 400,
        "question": "ما أول رقم قميص ارتداه ستيفن جيرارد مع الفريق الأول لليفربول عند ظهوره عام 1998، قبل أن يستقر على الرقم 8؟",
        "playerImg": "http://sundayfootballshirts.com/cdn/shop/files/232B5291-B865-4A13-98AC-5D0245979DF3.jpg?v=1764348684"
      },
      {
        "answer": "26",
        "playerName": "تشافي هيرنانديز",
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه تشافي هيرنانديز مع برشلونة في بداياته، قبل أن يصبح الرقم 6 علامته المسجلة؟",
        "playerImg": "https://i.ebayimg.com/images/g/6fEAAeSwmTlo-hSj/s-l1200.jpg"
      },
      {
        "answer": "1",
        "playerName": "إدغار دافيدز",
        "points": 600,
        "question": "عندما لعب إدغار دافيدز مدربًا ولاعبًا مع نادي بارنيت الإنجليزي عام 2012، ما الرقم الغريب على لاعب وسط الذي ارتداه؟",
        "playerImg": "https://cdnmedia.webthethao.vn/uploads/media/images/files/thang.lequyet/article-2458652-18B7B7AC00000578-647_634x7091472873980.jpg"
      },
      {
        "answer": "52",
        "playerName": "نيكلاس بندتنر",
        "points": 600,
        "question": "في عام 2009 غيّر مهاجم أرسنال نيكلاس بندتنر رقم قميصه من 26 إلى رقم من رقمين قال إنه رقمه المحظوظ، فما هو؟",
        "playerImg": "https://a.espncdn.com/photo/2021/0205/r810911_864x1296_2-3.jpg"
      },
      {
        "answer": "49",
        "playerName": "رونالدينيو",
        "points": 600,
        "question": "ما رقم القميص الذي ارتداه رونالدينيو مع نادي كيريتارو المكسيكي عند انضمامه إليه عام 2014؟",
        "playerImg": "https://www.foreversoccerjerseys.com/cdn/shop/files/ronaldinho-queretaro-pirma-player-issue-final-2014-2015-soccer-jersey-shirt-m-291560.jpg"
      },
      {
        "answer": "99",
        "playerName": "صامويل إيتو",
        "points": 600,
        "question": "ما رقم القميص الذي ارتداه صامويل إيتو مع نادي أنجي محج قلعة الروسي بعد انتقاله المفاجئ إليه عام 2011؟",
        "playerImg": "https://photobooth.cdn.sports.ru/preset/wysiwyg/2/47/ea80f19e7425f85e460a5a54cfeac.jpeg?q=90&w=730"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه كريستيانو رونالدو في موسمه الأول مع ريال مدريد 2009-2010، لأن الرقم 7 كان مع راؤول؟",
        "answer": "9",
        "playerName": "كريستيانو رونالدو",
        "playerImg": "https://www.foreversoccerjerseys.com/cdn/shop/files/20251121_195924.jpg?v=1763778658&width=1445"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه ليونيل ميسي مع منتخب الأرجنتين في كأس العالم 2006، قبل أن يصبح الرقم 10 علامته؟",
        "answer": "19",
        "playerName": "ليونيل ميسي",
        "playerImg": "https://www.cultkits.com/cdn/shop/files/200607-argentina-messi-19-home-shirt-l-adidas-cult-kits-2795793.jpg?crop=center&height=2048&v=1773991110&width=1536"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه نيمار مع برشلونة طوال فترته مع النادي بين 2013 و2017؟",
        "answer": "11",
        "playerName": "نيمار",
        "playerImg": "https://i.ebayimg.com/images/g/J-oAAOSw-qJlIAfS/s-l1600.jpg"
      },
      {
        "points": 200,
        "question": "ما أول رقم قميص ارتداه كيليان مبابي مع باريس سان جيرمان عند انضمامه عام 2017، قبل أن يأخذ الرقم 7؟",
        "answer": "29",
        "playerName": "كيليان مبابي",
        "playerImg": "https://i.ebayimg.com/images/g/7U8AAOSwfE1kcO~7/s-l1200.webp"
      },
      {
        "points": 200,
        "question": "ما أول رقم قميص ارتداه إرلينغ هالاند مع بوروسيا دورتموند عند انضمامه في يناير 2020، قبل أن يأخذ الرقم 9؟",
        "answer": "17",
        "playerName": "إرلينغ هالاند",
        "playerImg": "https://img.bundesliga.com/tachyon/sites/2/2020/02/LS3_6948.jpg?crop=237px,0px,1349px,1080px"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي يرتديه فيل فودين مع مانشستر سيتي منذ ظهوره مع الفريق الأول؟",
        "answer": "47",
        "playerName": "فيل فودين",
        "playerImg": "https://thevault.co.uk/cdn/shop/files/Phil-Foden-Signed-Shirt-2025-26-Man-City_800x.jpg?v=1781867330"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي يرتديه ترينت ألكسندر-أرنولد مع ليفربول منذ صعوده من الأكاديمية؟",
        "answer": "66",
        "playerName": "ترينت ألكسندر-أرنولد",
        "playerImg": "https://images2.minutemediacdn.com/image/upload/c_fill,w_912,h_516,f_auto,q_auto,g_auto/shape/cover/sport/liverpool-fc-v-wolverhampton-wanderers-premier-league-5e566f401b719b30cf000001.jpg?main_image=true&imageType=.jpg"
      },
      {
        "points": 200,
        "question": "ما رقم القميص الذي ارتداه جود بيلينغهام مع بوروسيا دورتموند، وهو الرقم نفسه الذي اعتزله ناديه السابق برمنغهام سيتي تكريمًا له؟",
        "answer": "22",
        "playerName": "جود بيلينغهام",
        "playerImg": "https://www.footballkitnews.com/wp-content/uploads/2022/05/Back-of-Dortmund-Jersey-22-23-with-Letters-and-Name.jpg"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الغريب الذي ارتداه محمد صلاح مع فيورنتينا في إعارته عام 2015، تخليدًا لذكرى ضحايا مجزرة بورسعيد؟",
        "answer": "74",
        "playerName": "محمد صلاح",
        "playerImg": "https://platform.violanation.com/wp-content/uploads/sites/175/chorus/uploads/chorus_asset/file/15421609/GettyImages-475414632.0.1504312380.jpg?quality=90&strip=all&crop=0%2C16.7%2C100%2C66.6&w=2400"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه هاري كين في أول ظهور له مع الفريق الأول لتوتنهام عام 2011، قبل أن يستقر على الرقم 10؟",
        "answer": "37",
        "playerName": "هاري كين",
        "playerImg": "https://media.bunjang.co.kr/product/392982183_1_1772543223_w1200.jpg?crop=0"
      },
      {
        "points": 400,
        "question": "ما أول رقم قميص ارتداه بوكايو ساكا مع الفريق الأول لأرسنال عند ظهوره عام 2018، قبل أن يصل إلى الرقم 7؟",
        "answer": "87",
        "playerName": "بوكايو ساكا",
        "playerImg": "https://www.classicfootballshirts.co.uk/cdn-cgi/image/fit=contain,q=70,f=webp/pub/media/catalog/product//0/6/060126879057-1_txylu2amyqrgjojk.jpg"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه أليسون بيكر في موسمه الأول مع ليفربول 2018-2019، قبل أن يأخذ الرقم 1؟",
        "answer": "13",
        "playerName": "أليسون بيكر",
        "playerImg": "https://cdn3.hitc.com/uploads/1/hitcn/1321/alisson_becker_of_liverpool_celebrates_a_goal_during_the_premier_1106305-1920x1287.jpg"
      },
      {
        "points": 400,
        "question": "عندما انتقل ديفيد بيكهام إلى ميلان على سبيل الإعارة عام 2009، ما الرقم الذي اختاره لأنه كان يريد الاقتراب من الرقم 23؟",
        "answer": "32",
        "playerName": "ديفيد بيكهام",
        "playerImg": "https://imgresizer.eurosport.com/unsafe/1200x0/filters:format(jpeg)/origin-imgresizer.eurosport.com/2009/11/02/555804-22496827-2560-1440.jpg"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه زين الدين زيدان مع يوفنتوس طوال فترته في إيطاليا بين 1996 و2001؟",
        "answer": "21",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://i.ebayimg.com/images/g/HSoAAOSwF91jMjo8/s-l1200.webp"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه أنطوان غريزمان مع برشلونة، لأن رقمه المفضل 7 كان مشغولًا؟",
        "answer": "17",
        "playerName": "أنطوان غريزمان",
        "playerImg": "https://i.pinimg.com/originals/f4/52/ca/f452caa3881622eea3e46d8e0049e45b.jpg"
      },
      {
        "points": 400,
        "question": "ما رقم القميص الذي ارتداه تشابي ألونسو مع بايرن ميونخ في سنواته الأخيرة قبل الاعتزال؟",
        "answer": "3",
        "playerName": "تشابي ألونسو",
        "playerImg": "https://www.footballfinery.co.uk/cdn/shop/files/201415-bayern-munich-home-football-shirt-m-adidas-3-alonso-ff204349-985126.jpg?v=1734094138&width=700"
      },
      {
        "points": 600,
        "question": "في موسم 2013-2014 غيّر داني ألفيس رقم قميصه مع برشلونة تكريمًا لزميله إريك أبيدال بعد رحيله، فما الرقم الذي أخذه؟",
        "answer": "22",
        "playerName": "داني ألفيس",
        "playerImg": "https://i.ebayimg.com/images/g/0osAAOSwbx1lDBuT/s-l1200.jpg"
      },
      {
        "points": 600,
        "question": "ما رقم القميص الكبير الذي اشتهر به جواو فيليكس مع بنفيكا قبل انتقاله إلى أتلتيكو مدريد عام 2019؟",
        "answer": "79",
        "playerName": "جواو فيليكس",
        "playerImg": "https://media.bongda.com.vn/files/anh.vu/2019/05/26/3a-2107.jpg"
      },
      {
        "points": 600,
        "question": "ما رقم القميص الذي ارتداه خفيتشا كفاراتسخيليا مع نابولي وفاز به بلقب الدوري الإيطالي 2023؟",
        "answer": "77",
        "playerName": "خفيتشا كفاراتسخيليا",
        "playerImg": "http://sportal.it/wp-content/uploads/2023/12/kvaratskhelia-rabbioso-infiamma-il-mercato-immagini_1221997Photogallery.jpg"
      },
      {
        "points": 600,
        "question": "حارس المرمى جانلويجي دوناروما اختار مع ميلان رقمًا يرمز إلى سنة ميلاده 1999، فما هو؟",
        "answer": "99",
        "playerName": "جانلويجي دوناروما",
        "playerImg": "https://static.pianetamilan.it/201803/gianluigi_gigio_donnarumma_away_2018_getty_images.jpg"
      },
      {
        "points": 600,
        "question": "ما أول رقم قميص ارتداه لويس سواريز مع أياكس عند انضمامه عام 2007، قبل أن يأخذ الرقم 9؟",
        "answer": "16",
        "playerName": "لويس سواريز",
        "playerImg": "https://www.thejerseyparadise.com/cdn/shop/files/rn-image_picker_lib_temp_548a589e-7c3b-440b-bcc5-03829f85ef53.png?v=1786413184&width=533"
      },
      {
        "points": 600,
        "question": "عندما عاد زلاتان إبراهيموفيتش إلى ميلان في يناير 2020، ما الرقم الذي ارتداه في نصف موسمه الأول قبل أن يغيّره إلى 11؟",
        "answer": "21",
        "playerName": "زلاتان إبراهيموفيتش",
        "playerImg": "https://www.fussballeuropa.com/images/huge/zlatan-ibrahimovic-2020-10001.jpg"
      },
      {
        "points": 600,
        "question": "ما أول رقم قميص ارتداه فيليبي كوتينيو مع برشلونة عند انضمامه في يناير 2018، قبل أن يأخذ الرقم 7؟",
        "answer": "14",
        "playerName": "فيليبي كوتينيو",
        "playerImg": "https://sun9-82.vkuserphoto.ru/s/v1/ig1/FmFtp1G38yD8qxeCyafnyG1ardE-2LhIgU-eDU8rUlimxIH0dG9IFJvIunF_PQfeo8bPJlff.jpg?quality=96&as=32x24,48x35,72x53,108x79,160x118,240x177,360x265,480x353,540x397,640x471,720x530,1080x795,1200x883&from=bu&cs=1080x0"
      },
      {
        "points": 600,
        "question": "ما أول رقم قميص ارتداه سيرجيو بوسكيتس مع الفريق الأول لبرشلونة في موسم 2008-2009، قبل أن يتنقل بين 16 ثم 5؟",
        "answer": "28",
        "playerName": "سيرجيو بوسكيتس",
        "playerImg": "https://thejerseyculture.com/cdn/shop/files/WhatsApp_Image_2026-07-04_at_22.36.17_1.jpg?v=1783950275&width=1445"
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
      },
      {
        "points": 200,
        "question": "من اللاعب الذي سجّل 41 هدفًا في موسم واحد بالبوندسليغا 2020-2021، كاسرًا رقم غيرد مولر؟",
        "answer": "روبرت ليفاندوفسكي",
        "playerName": "روبرت ليفاندوفسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بوروسيا دورتموند الفائز بلقبي البوندسليغا في موسمي 2010-2011 و2011-2012؟",
        "answer": "يورغن كلوب",
        "playerName": "يورغن كلوب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg/500px-2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بايرن ميونخ الفائز بالثلاثية التاريخية في موسم 2012-2013؟",
        "answer": "يوب هاينكس",
        "playerName": "يوب هاينكس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Jupp_Heynckes_2013-01-04_%28cropped%29.jpg/500px-Jupp_Heynckes_2013-01-04_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب باير ليفركوزن الفائز بأول لقب بوندسليغا في تاريخ النادي موسم 2023-2024 دون أي هزيمة؟",
        "answer": "تشابي ألونسو",
        "playerName": "تشابي ألونسو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب هامبورغ الفائز بآخر لقب بوندسليغا في تاريخ النادي موسم 1982-1983؟",
        "answer": "إرنست هابل",
        "playerName": "إرنست هابل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Ernst-Happel-01_%28cropped%29.jpg/500px-Ernst-Happel-01_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب بوروسيا مونشنغلادباخ في عصره الذهبي بالسبعينيات، الفائز معه بثلاثة ألقاب بوندسليغا؟",
        "answer": "هينيس فايسفايلر",
        "playerName": "هينيس فايسفايلر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Hennes_Weisweiler_im_Vorbereitungstrainingslager_Sch%C3%B6neck.jpg/500px-Hennes_Weisweiler_im_Vorbereitungstrainingslager_Sch%C3%B6neck.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب بوروسيا دورتموند الفائز بأول لقب بوندسليغا في تاريخ النادي موسم 1994-1995؟",
        "answer": "أوتمار هيتسفيلد",
        "playerName": "أوتمار هيتسفيلد",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg/500px-Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان هدّاف البوندسليغا في موسم 2008-2009 برصيد 28 هدفًا مع فولفسبورغ البطل؟",
        "answer": "غرافيتي",
        "playerName": "غرافيتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Grafite_beim_Training_%28cropped%29.jpg/500px-Grafite_beim_Training_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب ميونخ 1860 الفائز بلقب البوندسليغا الوحيد في تاريخ النادي موسم 1965-1966؟",
        "answer": "ماكس ميركل",
        "playerName": "ماكس ميركل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Max_Merkel%2C_de_trainer_van_Neurenberg%2C_Bestanddeelnr_921-6907.jpg/500px-Max_Merkel%2C_de_trainer_van_Neurenberg%2C_Bestanddeelnr_921-6907.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب آينتراخت براونشفايغ الفائز بلقب البوندسليغا الوحيد في تاريخ النادي موسم 1966-1967؟",
        "answer": "هيلموت يوهانسن",
        "playerName": "هيلموت يوهانسن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Fu%C3%9Fballspiel_Holstein_Kiel_gegen_Eintracht_Braunschweig%2C_1-1_%28Kiel_76.783%29_%28cropped%29.jpg/500px-Fu%C3%9Fballspiel_Holstein_Kiel_gegen_Eintracht_Braunschweig%2C_1-1_%28Kiel_76.783%29_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان هدّاف أول نسخة من البوندسليغا في موسم 1963-1964 برصيد 30 هدفًا مع هامبورغ؟",
        "answer": "أوفي زيلر",
        "playerName": "أوفي زيلر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Uwe_Seeler_1966_%28cropped%29.jpg/500px-Uwe_Seeler_1966_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من أكثر لاعب مشاركة في مباريات البوندسليغا عبر التاريخ برصيد 602 مباراة؟",
        "answer": "كارل هاينز كوربل",
        "playerName": "كارل هاينز كوربل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Christian_Heintz%2C_Heinrich_Popow_-_2019202170114_2019-07-21_Champions_for_Charity_-_0458_-_AK8I4239_%28cropped%29.jpg/500px-Christian_Heintz%2C_Heinrich_Popow_-_2019202170114_2019-07-21_Champions_for_Charity_-_0458_-_AK8I4239_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بايرن ميونخ الفائز بالثلاثية في موسم 2019-2020؟",
        "answer": "هانزي فليك",
        "playerName": "هانزي فليك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2022_Hansi_Flick_%28cropped%29.jpg/500px-2022_Hansi_Flick_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هاتريك لباير ليفركوزن ضد فيردر بريمن في أبريل 2024 في المباراة التي حسمت لقب البوندسليغا؟",
        "answer": "فلوريان فيرتز",
        "playerName": "فلوريان فيرتز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg/500px-Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان هدّاف البوندسليغا في موسم 2023-2024 برصيد 36 هدفًا في موسمه الأول مع بايرن ميونخ؟",
        "answer": "هاري كين",
        "playerName": "هاري كين",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفين لبوروسيا دورتموند في نهائي دوري أبطال أوروبا 1997 ضد يوفنتوس؟",
        "answer": "كارل هاينز ريدله",
        "playerName": "كارل هاينز ريدله",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Karl-Heinz_Riedle%2C_2012.jpg/500px-Karl-Heinz_Riedle%2C_2012.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب لايبزيغ الفائز بأول لقب كبير في تاريخ النادي، كأس ألمانيا عام 2022؟",
        "answer": "دومينيكو تيديسكو",
        "playerName": "دومينيكو تيديسكو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/LOK-SPA_10.2019_%283%29_%28cropped%29.jpg/500px-LOK-SPA_10.2019_%283%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب كايزرسلاوترن الفائز بلقب البوندسليغا في موسم 1997-1998 مباشرة بعد الصعود؟",
        "answer": "أوتو ريهاغل",
        "playerName": "أوتو ريهاغل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Otto_Rehhagel_01-2.jpg/500px-Otto_Rehhagel_01-2.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب شتوتغارت الفائز بلقب البوندسليغا في موسم 2006-2007؟",
        "answer": "أرمين فيه",
        "playerName": "أرمين فيه",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Armin_Veh_2012_2.jpg/500px-Armin_Veh_2012_2.jpg"
      },
      {
        "points": 400,
        "question": "من المدرب الذي فاز بلقب البوندسليغا مع بوروسيا دورتموند وبايرن ميونخ معًا؟",
        "answer": "أوتمار هيتسفيلد",
        "playerName": "أوتمار هيتسفيلد",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg/500px-Otmar_Hitzfeld_in_Bulgaria_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من أصغر لاعب سجّل هدفًا في تاريخ البوندسليغا، مع بوروسيا دورتموند بعمر 16 عامًا و28 يومًا عام 2020؟",
        "answer": "يوسوفا موكوكو",
        "playerName": "يوسوفا موكوكو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/bf/Moukoko_asse_ogcn_2425.png"
      },
      {
        "points": 400,
        "question": "من أكبر لاعب شارك في مباراة بالبوندسليغا، بعمر 43 عامًا مع شالكه عام 1988؟",
        "answer": "كلاوس فيشتل",
        "playerName": "كلاوس فيشتل",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Klaus_Fichtel_M%C3%A9xico_70.png/500px-Klaus_Fichtel_M%C3%A9xico_70.png"
      },
      {
        "points": 400,
        "question": "أي نادٍ حقق أكبر فوز في تاريخ البوندسليغا بنتيجة 12-0 على بوروسيا دورتموند عام 1978؟",
        "answer": "بوروسيا مونشنغلادباخ"
      },
      {
        "points": 400,
        "question": "من اللاعب الوحيد الذي سجّل ستة أهداف في مباراة واحدة بالبوندسليغا، لكولن ضد فيردر بريمن عام 1977؟",
        "answer": "ديتر مولر",
        "playerName": "ديتر مولر"
      },
      {
        "points": 400,
        "question": "من حارس شالكه الذي سجّل هدف تعادل قاتلًا برأسه ضد بوروسيا دورتموند في البوندسليغا عام 1997؟",
        "answer": "ينس ليمان",
        "playerName": "ينس ليمان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg/500px-Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول لاعب أفريقي شارك في البوندسليغا، مع فيردر بريمن عام 1976؟",
        "answer": "إبراهيم صنداي",
        "playerName": "إبراهيم صنداي"
      },
      {
        "points": 400,
        "question": "من أول لاعب غير ألماني فاز بلقب هدّاف البوندسليغا، مع آينتراخت فرانكفورت في موسم 1989-1990؟",
        "answer": "يورن أندرسن",
        "playerName": "يورن أندرسن",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/SVA00_-_J%C3%B8rn_Andersen_6422a.jpg/500px-SVA00_-_J%C3%B8rn_Andersen_6422a.jpg"
      },
      {
        "points": 600,
        "question": "من كان هدّاف البوندسليغا في موسم 1964-1965 برصيد 24 هدفًا مع ميونخ 1860؟",
        "answer": "رودولف بروننماير",
        "playerName": "رودولف بروننماير"
      },
      {
        "points": 600,
        "question": "من كان مدرب كولن الفائز بأول نسخة من البوندسليغا في موسم 1963-1964؟",
        "answer": "غيورغ كنوبفله",
        "playerName": "غيورغ كنوبفله",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Knoeple1.jpg/500px-Knoeple1.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف هامبورغ ضد بايرن ميونخ في الجولة الأخيرة عام 2001 الذي جعل شالكه بطلًا لأربع دقائق؟",
        "answer": "سيرغي بارباريز",
        "playerName": "سيرغي بارباريز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Sergej_Barbarez_04_%28cropped%29.jpg/500px-Sergej_Barbarez_04_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب بايرن ميونخ الفائز بأول لقب بوندسليغا في تاريخ النادي موسم 1968-1969؟",
        "answer": "زلاتكو تشايكوفسكي",
        "playerName": "زلاتكو تشايكوفسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Zlatko_%C4%8Cajkovski_1953.jpg/500px-Zlatko_%C4%8Cajkovski_1953.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز آينتراخت فرانكفورت في إياب نهائي كأس الاتحاد الأوروبي عام 1980 ضد بوروسيا مونشنغلادباخ؟",
        "answer": "فريد شاوب",
        "playerName": "فريد شاوب"
      },
      {
        "points": 600,
        "question": "من كان مدرب فيردر بريمن الفائز بأول لقب بوندسليغا في تاريخ النادي موسم 1964-1965؟",
        "answer": "فيلي مولتهاوب",
        "playerName": "فيلي مولتهاوب"
      },
      {
        "points": 600,
        "question": "من كان مدرب هامبورغ الفائز بأول لقب بوندسليغا في تاريخ النادي موسم 1978-1979؟",
        "answer": "برانكو زيبيتس",
        "playerName": "برانكو زيبيتس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Branko_Zebec_1953.jpg/500px-Branko_Zebec_1953.jpg"
      },
      {
        "points": 600,
        "question": "أي نادٍ هو الأكثر تتويجًا بلقب دوري ألمانيا الشرقية السابق برصيد عشرة ألقاب؟",
        "answer": "دينامو برلين"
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
      },
      {
        "points": 200,
        "question": "من أول لاعب فاز بالكرة الذهبية، وكان ذلك عام 1956؟",
        "answer": "ستانلي ماثيوز",
        "playerName": "ستانلي ماثيوز"
      },
      {
        "points": 200,
        "question": "من كان قائد منتخب إنجلترا الفائز بكأس العالم عام 1966؟",
        "answer": "بوبي مور",
        "playerName": "بوبي مور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Bobby_moore_elgrafico_1970.jpg/500px-Bobby_moore_elgrafico_1970.jpg"
      },
      {
        "points": 200,
        "question": "من اللاعب الهولندي صاحب «الدوران» الشهير الذي حمل اسمه ضد السويد في كأس العالم 1974؟",
        "answer": "يوهان كرويف",
        "playerName": "يوهان كرويف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Johan_Cruijff_%281974%29.jpg/500px-Johan_Cruijff_%281974%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول مدافع يفوز بالكرة الذهبية، وكان ذلك عام 1972؟",
        "answer": "فرانز بيكنباور",
        "playerName": "فرانز بيكنباور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Franz_Beckenbauer_%281975%29.jpg/500px-Franz_Beckenbauer_%281975%29.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل برأسه هدف هولندا الأول في نهائي يورو 1988 ضد الاتحاد السوفيتي؟",
        "answer": "رود غوليت",
        "playerName": "رود غوليت",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Ruud_Gullit_-_240422_131911_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من نجم منتخب البرازيل الذي أضاع ركلة جزاء ضد فرنسا في ربع نهائي كأس العالم 1986؟",
        "answer": "زيكو",
        "playerName": "زيكو"
      },
      {
        "points": 400,
        "question": "من سجّل ركلة الترجيح الحاسمة لفرنسا ضد البرازيل في ربع نهائي كأس العالم 1986؟",
        "answer": "لويس فرنانديز",
        "playerName": "لويس فرنانديز",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Luis_Fernandez.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل هدف فوز أوروغواي على البرازيل في المباراة الحاسمة لكأس العالم 1950 في ماراكانا؟",
        "answer": "ألسيدس غيغيا",
        "playerName": "ألسيدس غيغيا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/AS_Roma_-_Alcides_Ghiggia.jpg/500px-AS_Roma_-_Alcides_Ghiggia.jpg"
      },
      {
        "points": 600,
        "question": "من أكبر لاعب سنًا سجّل هدفًا في تاريخ كأس العالم، وكان عمره 42 عامًا مع الكاميرون عام 1994؟",
        "answer": "روجيه ميلا",
        "playerName": "روجيه ميلا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Milla2008cropped.jpg/500px-Milla2008cropped.jpg"
      },
      {
        "points": 600,
        "question": "من صنع بعرضية هدف بيليه الافتتاحي بالرأس للبرازيل ضد إيطاليا في نهائي كأس العالم 1970؟",
        "answer": "ريفيلينو",
        "playerName": "ريفيلينو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Rivellino_1970.jpg/500px-Rivellino_1970.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفي إنجلترا ضد البرتغال في نصف نهائي كأس العالم 1966، بعد ثماني سنوات من نجاته من كارثة ميونخ الجوية؟",
        "answer": "بوبي تشارلتون",
        "playerName": "بوبي تشارلتون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/LondonHouseAmsterdam1966_Bobby_Charlton.jpg/500px-LondonHouseAmsterdam1966_Bobby_Charlton.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدف فوز ألمانيا الغربية على هولندا في نهائي كأس العالم 1974؟",
        "answer": "غيرد مولر",
        "playerName": "غيرد مولر",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Gerd_M%C3%BCller_c1973_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من قائد منتخب فرنسا الذي سجّل تسعة أهداف في يورو 1984، وهو رقم قياسي لنسخة واحدة من البطولة؟",
        "answer": "ميشيل بلاتيني",
        "playerName": "ميشيل بلاتيني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/66/Michel_Platini_2010_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل بتسديدة هوائية من زاوية ضيقة هدف هولندا الثاني في نهائي يورو 1988 ضد الاتحاد السوفيتي؟",
        "answer": "ماركو فان باستن",
        "playerName": "ماركو فان باستن",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/7e/Marco_van_Basten_%282%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من المدافع الذي قضى مسيرته الاحترافية كاملة مع ميلان ورفع كأس دوري أبطال أوروبا قائدًا للفريق عامي 2003 و2007؟",
        "answer": "باولو مالديني",
        "playerName": "باولو مالديني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg"
      },
      {
        "points": 200,
        "question": "من كان قائد منتخب ألمانيا الغربية الفائز بكأس العالم عام 1990؟",
        "answer": "لوتار ماتيوس",
        "playerName": "لوتار ماتيوس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/2019_Lothar_Matth%C3%A4us.jpg/500px-2019_Lothar_Matth%C3%A4us.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل هدفي البرازيل ضد ألمانيا في نهائي كأس العالم 2002؟",
        "answer": "رونالدو الظاهرة",
        "playerName": "رونالدو الظاهرة",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/500px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg"
      },
      {
        "points": 200,
        "question": "من سجّل برأسه هدفين لفرنسا ضد البرازيل في نهائي كأس العالم 1998؟",
        "answer": "زين الدين زيدان",
        "playerName": "زين الدين زيدان",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg"
      },
      {
        "points": 400,
        "question": "من حارس وقائد منتخب إيطاليا الذي فاز بكأس العالم 1982 وهو في الأربعين من عمره، ليصبح أكبر قائد يرفع الكأس سنًا؟",
        "answer": "دينو زوف",
        "playerName": "دينو زوف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Dino_Zoff_%281974%29.jpg/500px-Dino_Zoff_%281974%29.jpg"
      },
      {
        "points": 400,
        "question": "من حارس إنجلترا صاحب التصدي الشهير لرأسية بيليه ضد البرازيل في كأس العالم 1970؟",
        "answer": "غوردون بانكس",
        "playerName": "غوردون بانكس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Gordon_Banks_2007.jpg"
      },
      {
        "points": 400,
        "question": "من المهاجم الإنجليزي الذي لم يتلقَّ أي بطاقة صفراء أو حمراء طوال مسيرته الاحترافية؟",
        "answer": "غاري لينيكر",
        "playerName": "غاري لينيكر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Prime_Minister_Keir_Starmer_hosts_St_George%27s_Day_Reception_%2854470857860%29_%28cropped%29.jpg/500px-Prime_Minister_Keir_Starmer_hosts_St_George%27s_Day_Reception_%2854470857860%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من صانع الألعاب الروماني الملقب بـ«مارادونا الكاربات»، وصاحب الهدف الشهير بتسديدة ساقطة ضد كولومبيا في كأس العالم 1994؟",
        "answer": "غورغي هاجي",
        "playerName": "غورغي هاجي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Lansarea_candidaturii_Gabrielei_Szabo_pentru_Camera_Deputatilor%2C_Voluntari_-_04.05_%2848%29_%2814270956179%29_%28cropped%29.jpg/500px-Lansarea_candidaturii_Gabrielei_Szabo_pentru_Camera_Deputatilor%2C_Voluntari_-_04.05_%2848%29_%2814270956179%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من اللاعب الدنماركي الذي فاز بالدوري الإسباني خمس مرات متتالية بين عامي 1991 و1995، أربعًا مع برشلونة وواحدة مع ريال مدريد؟",
        "answer": "ميكائيل لاودروب",
        "playerName": "ميكائيل لاودروب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Michael_Laudrup_2016c_%28cropped%29.jpg/500px-Michael_Laudrup_2016c_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من أول قائد من خارج الجزر البريطانية يرفع كأس الاتحاد الإنجليزي، وكان ذلك مع مانشستر يونايتد عام 1996؟",
        "answer": "إريك كانتونا",
        "playerName": "إريك كانتونا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Eric_Cantona_Cannes_2009.jpg"
      },
      {
        "points": 400,
        "question": "من سجّل في الدقيقة الأخيرة هدف فوز هولندا على الأرجنتين في ربع نهائي كأس العالم 1998 بعد تمريرة طويلة من فرانك دي بوير؟",
        "answer": "دينيس بيركامب",
        "playerName": "دينيس بيركامب",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/7/75/Dennis_Bergkamp_2014_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من نجم منتخب إيطاليا الذي أطاح بركلة الترجيح الأخيرة فوق العارضة في نهائي كأس العالم 1994 ضد البرازيل؟",
        "answer": "روبرتو باجيو",
        "playerName": "روبرتو باجيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4e/%D8%B1%D9%88%D8%A8%D8%B1%D8%AA%D9%88_%D8%A8%D8%A7%D8%AC%D9%88_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم السويدي الذي ما زال الهداف التاريخي لميلان برصيد 221 هدفًا في جميع المسابقات؟",
        "answer": "غونار نوردال",
        "playerName": "غونار نوردال",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/09/Gunnar_Nordahl_-_AC_Milan.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم المولود في الأرجنتين الذي فاز بالكرة الذهبية عام 1961 وهو يمثل إيطاليا ويلعب ليوفنتوس؟",
        "answer": "عمر سيفوري",
        "playerName": "عمر سيفوري",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Omar_Sivori.jpg/500px-Omar_Sivori.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب فرنسي يفوز بالكرة الذهبية، وكان ذلك عام 1958 مع ريال مدريد؟",
        "answer": "ريمون كوبا",
        "playerName": "ريمون كوبا",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/6/68/Raymond_Kopa%2C_Estadio%2C_1962-03-01.jpg"
      },
      {
        "points": 600,
        "question": "من أول لاعب إسباني يفوز بالكرة الذهبية للرجال، وكان ذلك عام 1960 مع برشلونة؟",
        "answer": "لويس سواريز ميرامونتيس",
        "playerName": "لويس سواريز ميرامونتيس",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/0b/Luis_Su%C3%A1rez_Miramontes_1962.jpg"
      },
      {
        "points": 600,
        "question": "من اللاعب الاسكتلندي الوحيد الذي فاز بالكرة الذهبية، وكان ذلك عام 1964 مع مانشستر يونايتد؟",
        "answer": "دينيس لو",
        "playerName": "دينيس لو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Denis_Law_%284x5_cropped%29.jpg/500px-Denis_Law_%284x5_cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من سجّل من ركلة جزاء في الدقيقة الثانية هدف هولندا ضد ألمانيا الغربية في نهائي كأس العالم 1974، قبل أن يلمس أي لاعب ألماني الكرة؟",
        "answer": "يوهان نيسكينز",
        "playerName": "يوهان نيسكينز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Johan_Neeskens_1974.jpg/500px-Johan_Neeskens_1974.jpg"
      },
      {
        "points": 600,
        "question": "من هدّاف كأس العالم 1974 بسبعة أهداف، وقاد بولندا للمركز الثالث؟",
        "answer": "غجيغوش لاتو",
        "playerName": "غجيغوش لاتو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/V.l.n.r._Lato%2C_Boniek_en_trainer_Kulesza%2C_Bestanddeelnr_930-4929_%28Lato_cropped%29.jpg/500px-V.l.n.r._Lato%2C_Boniek_en_trainer_Kulesza%2C_Bestanddeelnr_930-4929_%28Lato_cropped%29.jpg"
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
      },
      {
        "points": 200,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب ألمانيا في نهائي كأس العالم 2014 ضد الأرجنتين، رغم أنه قلب دفاع أصلًا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "بينيديكت هوفيديس",
        "playerName": "بينيديكت هوفيديس",
        "lineupTitle": "تشكيلة ألمانيا في نهائي كأس العالم 2014",
        "lineup": [
          "مانويل نوير",
          "فيليب لام",
          "جيروم بواتينغ",
          "ماتس هوملز",
          "؟؟؟",
          "باستيان شفاينشتايغر",
          "كريستوف كرامر",
          "توماس مولر",
          "توني كروس",
          "مسعود أوزيل",
          "ميروسلاف كلوزه"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            36
          ],
          [
            50,
            40
          ],
          [
            18,
            36
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "مانويل نوير": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg/500px-Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg",
          "فيليب لام": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg/500px-Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg",
          "جيروم بواتينغ": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Jerome_Boateng_Training_2019-04-10_FC_Bayern_Muenchen-2_%28cropped%29.jpg/500px-Jerome_Boateng_Training_2019-04-10_FC_Bayern_Muenchen-2_%28cropped%29.jpg",
          "ماتس هوملز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg",
          "باستيان شفاينشتايغر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Re-publica_23_-_Tag_3_%2852957826298%29_%28cropped%29.jpg/500px-Re-publica_23_-_Tag_3_%2852957826298%29_%28cropped%29.jpg",
          "كريستوف كرامر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Christoph_Kramer_-_2022236201413_2022-08-24_Champions_for_Charity_-_Sven_-_1D_X_MK_II_-_4835_-_B70I6845_%28cropped%29.jpg/500px-Christoph_Kramer_-_2022236201413_2022-08-24_Champions_for_Charity_-_Sven_-_1D_X_MK_II_-_4835_-_B70I6845_%28cropped%29.jpg",
          "توماس مولر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg/500px-Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg",
          "توني كروس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/500px-Toni_Kroos_Real_Madrid_2021.jpg",
          "مسعود أوزيل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/500px-Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg",
          "ميروسلاف كلوزه": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg/500px-2016209185719_2016-07-27_Champions_for_Charity_-_Sven_-_1D_X_-_0149_-_DV3P4742_mod.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Benedikt_H%C3%B6wedes_2018.jpg/500px-Benedikt_H%C3%B6wedes_2018.jpg"
      },
      {
        "points": 200,
        "question": "من كان الظهير الأيمن الأساسي لمنتخب البرتغال في نهائي يورو 2016 ضد فرنسا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "سيدريك سواريس",
        "playerName": "سيدريك سواريس",
        "lineupTitle": "تشكيلة البرتغال في نهائي يورو 2016",
        "lineup": [
          "روي باتريسيو",
          "؟؟؟",
          "بيبي",
          "جوزيه فونتي",
          "رافائيل غيريرو",
          "ويليام كارفاليو",
          "أدريين سيلفا",
          "ريناتو سانشيز",
          "جواو ماريو",
          "ناني",
          "كريستيانو رونالدو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            46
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
            18,
            46
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "روي باتريسيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Rui_Patr%C3%ADcio_2018.jpg/500px-Rui_Patr%C3%ADcio_2018.jpg",
          "جوزيه فونتي": "https://upload.wikimedia.org/wikipedia/commons/0/08/Jos%C3%A9_Fonte_%28cropped%29_2.jpg",
          "رافائيل غيريرو": "https://upload.wikimedia.org/wikipedia/commons/2/22/Rapha%C3%ABl_Guerreiro_WC2022.jpg",
          "ويليام كارفاليو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/William_Carvalho.jpg/500px-William_Carvalho.jpg",
          "أدريين سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Adrien_Silva.jpg/500px-Adrien_Silva.jpg",
          "ريناتو سانشيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/2019-03-09_Fu%C3%9Fball%2C_M%C3%A4nner%2C_1._Bundesliga%2C_FC_Bayern_M%C3%BCnchen_-_VfL_Wolfsburg_StP_2722_by_Stepro_%28cropped%29.jpg/500px-2019-03-09_Fu%C3%9Fball%2C_M%C3%A4nner%2C_1._Bundesliga%2C_FC_Bayern_M%C3%BCnchen_-_VfL_Wolfsburg_StP_2722_by_Stepro_%28cropped%29.jpg",
          "كريستيانو رونالدو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/85/C%C3%A9dric_%28cropped%29_2.jpg"
      },
      {
        "points": 200,
        "question": "من لعب ظهيرًا أيسر أساسيًا لمانشستر سيتي في نهائي دوري أبطال أوروبا 2023 ضد إنتر ميلان؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "مانويل أكانجي",
        "playerName": "مانويل أكانجي",
        "lineupTitle": "تشكيلة مانشستر سيتي في نهائي دوري أبطال أوروبا 2023",
        "lineup": [
          "إيدرسون",
          "كايل ووكر",
          "روبن دياز",
          "؟؟؟",
          "جون ستونز",
          "رودري",
          "بيرناردو سيلفا",
          "كيفن دي بروين",
          "إيلكاي غوندوغان",
          "جاك غريليش",
          "إيرلينغ هالاند"
        ],
        "lineupPositions": [
          [
            50,
            90
          ],
          [
            82,
            72
          ],
          [
            60,
            76
          ],
          [
            20,
            70
          ],
          [
            44,
            58
          ],
          [
            56,
            52
          ],
          [
            84,
            34
          ],
          [
            64,
            38
          ],
          [
            38,
            38
          ],
          [
            16,
            34
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "كايل ووكر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Kyle_Walker.jpg/500px-Kyle_Walker.jpg",
          "روبن دياز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Ruben_Dias_Croatia_v_Portugal_2_July_2026-228_%28cropped%29.jpg/500px-Ruben_Dias_Croatia_v_Portugal_2_July_2026-228_%28cropped%29.jpg",
          "جون ستونز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/John_Stones_England_v_Ghana_23_June_2026-038.jpg/500px-John_Stones_England_v_Ghana_23_June_2026-038.jpg",
          "رودري": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg/500px-Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg",
          "بيرناردو سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg/500px-Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg",
          "كيفن دي بروين": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/500px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg",
          "إيلكاي غوندوغان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg/500px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg",
          "جاك غريليش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/ManCity20240722-017_%28cropped%29.jpg/500px-ManCity20240722-017_%28cropped%29.jpg",
          "إيرلينغ هالاند": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Erling_Braut_Haaland_Norway.jpg/500px-Erling_Braut_Haaland_Norway.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg/500px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2792_%28Manuel_Akanji%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان الظهير الأيمن الأساسي لمنتخب الأرجنتين في نهائي كوبا أمريكا 2021 ضد البرازيل؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "غونزالو مونتيل",
        "playerName": "غونزالو مونتيل",
        "lineupTitle": "تشكيلة الأرجنتين في نهائي كوبا أمريكا 2021",
        "lineup": [
          "إيميليانو مارتينيز",
          "؟؟؟",
          "كريستيان روميرو",
          "نيكولاس أوتاميندي",
          "ماركوس أكونيا",
          "رودريغو دي بول",
          "لياندرو باريديس",
          "جيوفاني لو سيلسو",
          "أنخيل دي ماريا",
          "ليونيل ميسي",
          "لاوتارو مارتينيز"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            48
          ],
          [
            32,
            48
          ],
          [
            82,
            28
          ],
          [
            50,
            14
          ],
          [
            18,
            28
          ]
        ],
        "lineupImgs": {
          "إيميليانو مارتينيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg/500px-Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg",
          "كريستيان روميرو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg/500px-Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg",
          "نيكولاس أوتاميندي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Nicolas_Otamendi_Argentina_v_Spain_19_July_2026-059_%28cropped%29.jpg/500px-Nicolas_Otamendi_Argentina_v_Spain_19_July_2026-059_%28cropped%29.jpg",
          "ماركوس أكونيا": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Marcos_acuna_vs_mexico_2022.jpg",
          "رودريغو دي بول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg/500px-Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg",
          "لياندرو باريديس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Leandro_Paredes_Argentina_v_Egypt_7_July_2026-048.jpg/500px-Leandro_Paredes_Argentina_v_Egypt_7_July_2026-048.jpg",
          "جيوفاني لو سيلسو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Giovani_Lo_Celso_Argentina_v_Spain_19_July_2026-058.jpg/500px-Giovani_Lo_Celso_Argentina_v_Spain_19_July_2026-058.jpg",
          "أنخيل دي ماريا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg",
          "ليونيل ميسي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
          "لاوتارو مارتينيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg/500px-Lautaro_Martinez_Argentina_v_Spain_19_July_2026-049_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg/500px-Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيمن الأساسي لمنتخب فرنسا في نهائي كأس العالم 2018 ضد كرواتيا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "بنجامين بافار",
        "playerName": "بنجامين بافار",
        "lineupTitle": "تشكيلة فرنسا في نهائي كأس العالم 2018",
        "lineup": [
          "هوغو لوريس",
          "؟؟؟",
          "رافائيل فاران",
          "صامويل أومتيتي",
          "لوكاس هيرنانديز",
          "بول بوغبا",
          "نغولو كانتي",
          "كيليان مبابي",
          "أنطوان غريزمان",
          "بليز ماتويدي",
          "أوليفييه جيرو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            36
          ],
          [
            50,
            40
          ],
          [
            18,
            36
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "هوغو لوريس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Hugo_Lloris_NYCFC_v_LAFC_17_October_2026-053_%28cropped%29.jpg/500px-Hugo_Lloris_NYCFC_v_LAFC_17_October_2026-053_%28cropped%29.jpg",
          "رافائيل فاران": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Liver-RM_%288%29_%28Varane%29.jpg",
          "صامويل أومتيتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Samuel_Umtiti_2018.jpg/500px-Samuel_Umtiti_2018.jpg",
          "لوكاس هيرنانديز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Lucas_Hernandez_France_v_Senegal_16_June_2026-281.jpg/500px-Lucas_Hernandez_France_v_Senegal_16_June_2026-281.jpg",
          "بول بوغبا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Paul_Pogba_Cannes_2025.jpg/500px-Paul_Pogba_Cannes_2025.jpg",
          "نغولو كانتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg/500px-N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg",
          "كيليان مبابي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/500px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg",
          "أنطوان غريزمان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/FRA-ARG_%2810%29_%28cropped%29.jpg/500px-FRA-ARG_%2810%29_%28cropped%29.jpg",
          "بليز ماتويدي": "https://upload.wikimedia.org/wikipedia/commons/0/07/Matuidi_PSG.jpg",
          "أوليفييه جيرو": "https://upload.wikimedia.org/wikipedia/commons/9/96/Olivier_Giroud_December_2024.png"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Benjamin_Pavard_20180709.jpg/500px-Benjamin_Pavard_20180709.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيسر الأساسي لتشيلسي في نهائي دوري أبطال أوروبا 2021 ضد مانشستر سيتي؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "بن تشيلويل",
        "playerName": "بن تشيلويل",
        "lineupTitle": "تشكيلة تشيلسي في نهائي دوري أبطال أوروبا 2021",
        "lineup": [
          "إدوارد ميندي",
          "سيزار أزبيليكويتا",
          "تياغو سيلفا",
          "أنطونيو روديغر",
          "ريس جيمس",
          "نغولو كانتي",
          "جورجينيو",
          "؟؟؟",
          "ماسون ماونت",
          "كاي هافيرتز",
          "تيمو فيرنر"
        ],
        "lineupPositions": [
          [
            50,
            90
          ],
          [
            70,
            76
          ],
          [
            50,
            78
          ],
          [
            30,
            76
          ],
          [
            86,
            54
          ],
          [
            60,
            56
          ],
          [
            40,
            56
          ],
          [
            14,
            54
          ],
          [
            68,
            32
          ],
          [
            50,
            20
          ],
          [
            32,
            32
          ]
        ],
        "lineupImgs": {
          "إدوارد ميندي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg/500px-Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg",
          "سيزار أزبيليكويتا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7f/C%C3%A9sar_Azpilicueta%2C_Al_Hilal_SFC_vs_Chelsea_F.C.%2C_9_February_2022.jpg/500px-C%C3%A9sar_Azpilicueta%2C_Al_Hilal_SFC_vs_Chelsea_F.C.%2C_9_February_2022.jpg",
          "تياغو سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg",
          "أنطونيو روديغر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-002.jpg/500px-Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-002.jpg",
          "ريس جيمس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Reece_James_England_v_Ghana_23_June_2026-248_%28cropped%29.jpg/500px-Reece_James_England_v_Ghana_23_June_2026-248_%28cropped%29.jpg",
          "نغولو كانتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg/500px-N%27Golo_Kante_France_v_Senegal_16_June_2026-397.jpg",
          "ماسون ماونت": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Mason_Mount_-_2021-12-08_-_FC_Zenit_Saint_Petersburg_v_Chelsea_F.C.jpg/500px-Mason_Mount_-_2021-12-08_-_FC_Zenit_Saint_Petersburg_v_Chelsea_F.C.jpg",
          "كاي هافيرتز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg/500px-Kai_Havertz_Ecuador_v_Germany_25_June_2026-118.jpg",
          "تيمو فيرنر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/2020-03-10_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League_Achtelfinale%2C_RB_Leipzig_-_Tottenham_Hotspur_1DX_3684_by_Stepro.jpg/500px-2020-03-10_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League_Achtelfinale%2C_RB_Leipzig_-_Tottenham_Hotspur_1DX_3684_by_Stepro.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/1a/Ben_Chilwell_2020.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب إيطاليا في نهائي يورو 2020 ضد إنجلترا، بعد إصابة ليوناردو سبيناتزولا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "إيمرسون بالميري",
        "playerName": "إيمرسون بالميري",
        "lineupTitle": "تشكيلة إيطاليا في نهائي يورو 2020",
        "lineup": [
          "جيانلويجي دوناروما",
          "جيوفاني دي لورينزو",
          "ليوناردو بونوتشي",
          "جورجيو كيليني",
          "؟؟؟",
          "جورجينيو",
          "ماركو فيراتي",
          "نيكولو باريلا",
          "فيديريكو كييزا",
          "تشيرو إيموبيلي",
          "لورينزو إنسينيي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            48
          ],
          [
            32,
            48
          ],
          [
            82,
            28
          ],
          [
            50,
            14
          ],
          [
            18,
            28
          ]
        ],
        "lineupImgs": {
          "جيانلويجي دوناروما": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg/500px-Norway_Italy_-_June_2025_A_17_%28Gianluigi_Donnarumma%29.jpg",
          "جيوفاني دي لورينزو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Norway_Italy_-_June_2025_A_20_-_Giovanni_Di_Lorenzo.jpg/500px-Norway_Italy_-_June_2025_A_20_-_Giovanni_Di_Lorenzo.jpg",
          "ليوناردو بونوتشي": "https://upload.wikimedia.org/wikipedia/commons/6/6b/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Leonardo_Bonucci_%28cropped_2%29.jpg",
          "جورجيو كيليني": "https://upload.wikimedia.org/wikipedia/commons/3/30/Chiellini_Mancini_Gravina_Mattarella_2021_%28Giorgio_Chiellini%29.jpg",
          "ماركو فيراتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Verratti-2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93126.jpg/500px-Verratti-2019-07-17_SG_Dynamo_Dresden_vs._Paris_Saint-Germain_by_Sandro_Halank%E2%80%93126.jpg",
          "نيكولو باريلا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Nicol%C3%B2_Barella_in_2021_%28cropped_2%29.jpg/500px-Nicol%C3%B2_Barella_in_2021_%28cropped_2%29.jpg",
          "فيديريكو كييزا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Federico_Chiesa_vs_Zenit_2021-10-20_%28cropped2%29.jpg/500px-Federico_Chiesa_vs_Zenit_2021-10-20_%28cropped2%29.jpg",
          "تشيرو إيموبيلي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Ciro_Immobile_20240803_%28cropped%29.jpg/500px-Ciro_Immobile_20240803_%28cropped%29.jpg",
          "لورينزو إنسينيي": "https://upload.wikimedia.org/wikipedia/commons/6/60/Lorenzo_Insigne_2021.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Emerson_of_West_Ham_%28cropped%29.jpeg/500px-Emerson_of_West_Ham_%28cropped%29.jpeg"
      },
      {
        "points": 400,
        "question": "من كان قلب الدفاع الأساسي لليفربول بجانب فيرجيل فان دايك في نهائي دوري أبطال أوروبا 2019 ضد توتنهام؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "جويل ماتيب",
        "playerName": "جويل ماتيب",
        "lineupTitle": "تشكيلة ليفربول في نهائي دوري أبطال أوروبا 2019",
        "lineup": [
          "أليسون بيكر",
          "ترينت ألكسندر أرنولد",
          "؟؟؟",
          "فيرجيل فان دايك",
          "أندي روبرتسون",
          "فابينيو",
          "جوردان هندرسون",
          "جورجينيو فينالدوم",
          "محمد صلاح",
          "روبرتو فيرمينو",
          "ساديو ماني"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            48
          ],
          [
            32,
            48
          ],
          [
            82,
            28
          ],
          [
            50,
            14
          ],
          [
            18,
            28
          ]
        ],
        "lineupImgs": {
          "أليسون بيكر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/500px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg",
          "ترينت ألكسندر أرنولد": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Trent_Alexander-Arnold_2018_%28cropped%29.jpg",
          "فيرجيل فان دايك": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/500px-20160604_AUT_NED_8876_%28cropped%29.jpg",
          "أندي روبرتسون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg/500px-Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg",
          "جوردان هندرسون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Jordan_Henderson_England_v_Ghana_23_June_2026-029_%28cropped%29.jpg/500px-Jordan_Henderson_England_v_Ghana_23_June_2026-029_%28cropped%29.jpg",
          "جورجينيو فينالدوم": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/20160604_AUT_NED_8884_%28cropped%29.jpg/500px-20160604_AUT_NED_8884_%28cropped%29.jpg",
          "محمد صلاح": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/500px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg",
          "روبرتو فيرمينو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg",
          "ساديو ماني": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/500px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2092_by_Stepro_%28cropped%29.jpg/500px-2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2092_by_Stepro_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان لاعب الوسط الأساسي لمنتخب البرازيل على الجهة اليسرى في نهائي كأس العالم 1994 ضد إيطاليا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "مازينيو",
        "playerName": "مازينيو",
        "lineupTitle": "تشكيلة البرازيل في نهائي كأس العالم 1994",
        "lineup": [
          "كلاوديو تافاريل",
          "جورجينيو",
          "ألداير",
          "مارسيو سانتوس",
          "برانكو",
          "ماورو سيلفا",
          "دونغا",
          "؟؟؟",
          "زينيو",
          "بيبيتو",
          "روماريو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            46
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
            18,
            46
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "كلاوديو تافاريل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Taffarel_2018.png/500px-Taffarel_2018.png",
          "ألداير": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Aldair.jpg",
          "مارسيو سانتوس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/28_12_2020_Jogo_Beneficente_Natal_Sem_Fome_%2850774798663%29_-_M%C3%A1rcio_Santos.jpg/500px-28_12_2020_Jogo_Beneficente_Natal_Sem_Fome_%2850774798663%29_-_M%C3%A1rcio_Santos.jpg",
          "ماورو سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Maurosilva.png/500px-Maurosilva.png",
          "دونغا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Aecio_Neves_e_Dunga_-_17-06-2008_%288368243127%29_%28cropped%29.jpg/500px-Aecio_Neves_e_Dunga_-_17-06-2008_%288368243127%29_%28cropped%29.jpg",
          "زينيو": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Zinho-%28footballer%29.jpg",
          "بيبيتو": "https://upload.wikimedia.org/wikipedia/commons/d/d2/2024_BEBETO_TETRA_CANDIDATO_VEREADOR_RIO_DE_JANEIRO_RJ_%28190002022960%29.jpg",
          "روماريو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg/500px-Senadores_da_57%C2%AA_Legislatura_%2852689451805%29_%28cropped_-_3x4%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c4/Iomar_do_Nascimento_Melo%2C_Barcelona_2019_%28cropped%29.jpg/500px-Iomar_do_Nascimento_Melo%2C_Barcelona_2019_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان لاعب الوسط الأساسي لمنتخب الدنمارك الذي سجل الهدف الثاني في نهائي يورو 1992 ضد ألمانيا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كيم فيلفورت",
        "playerName": "كيم فيلفورت",
        "lineupTitle": "تشكيلة الدنمارك في نهائي يورو 1992",
        "lineup": [
          "بيتر شمايكل",
          "جون سيفباك",
          "كينت نيلسن",
          "لارس أولسن",
          "توربن بيشنيك",
          "كيم كريستوفتي",
          "؟؟؟",
          "جون ينسن",
          "هنريك لارسن",
          "بريان لاودروب",
          "فليمينغ بوفلسن"
        ],
        "lineupPositions": [
          [
            50,
            90
          ],
          [
            86,
            68
          ],
          [
            66,
            76
          ],
          [
            50,
            78
          ],
          [
            34,
            76
          ],
          [
            14,
            68
          ],
          [
            68,
            48
          ],
          [
            50,
            54
          ],
          [
            32,
            48
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "بيتر شمايكل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Peter_Schmeichel_2012-01-25_001.jpg/500px-Peter_Schmeichel_2012-01-25_001.jpg",
          "كينت نيلسن": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Kent_Nielsen_20110831.jpg",
          "لارس أولسن": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/FIFA_WC-qualification_2014_-_Austria_vs_Faroe_Islands_2013-03-22_%2830%29.jpg/500px-FIFA_WC-qualification_2014_-_Austria_vs_Faroe_Islands_2013-03-22_%2830%29.jpg",
          "جون ينسن": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/John-faxe-jensen-2002.jpg/500px-John-faxe-jensen-2002.jpg",
          "بريان لاودروب": "https://upload.wikimedia.org/wikipedia/commons/1/15/Brian-Laudrup-Darren-Laver-Lars-Hogh_%28cropped%29.jpg",
          "فليمينغ بوفلسن": "https://upload.wikimedia.org/wikipedia/commons/5/55/Flemming_Povlsen_20110610.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/a/aa/Kim_vilfort-2006.jpg"
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لبورتو في نهائي دوري أبطال أوروبا 2004 ضد موناكو؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "نونو فالينتي",
        "playerName": "نونو فالينتي",
        "lineupTitle": "تشكيلة بورتو في نهائي دوري أبطال أوروبا 2004",
        "lineup": [
          "فيتور بايا",
          "باولو فيريرا",
          "جورجي كوستا",
          "ريكاردو كارفاليو",
          "؟؟؟",
          "فرانسيسكو كوستينيا",
          "مانيشي",
          "ديكو",
          "بيدرو مينديز",
          "ديرلي",
          "كارلوس ألبرتو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            46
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
            18,
            46
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "فيتور بايا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Vitor_baia_in_2016.jpg/500px-Vitor_baia_in_2016.jpg",
          "باولو فيريرا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Paulo_Ferreira_2017.jpg/500px-Paulo_Ferreira_2017.jpg",
          "ريكاردو كارفاليو": "https://upload.wikimedia.org/wikipedia/commons/7/74/Ricardo_Carvalho.jpg",
          "فرانسيسكو كوستينيا": "https://upload.wikimedia.org/wikipedia/commons/8/83/Costinha_%28footballer_born_1974%29.jpg",
          "مانيشي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/KL_2015_Final_%284%29.jpg/500px-KL_2015_Final_%284%29.jpg",
          "ديكو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg/500px-Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg",
          "ديرلي": "https://upload.wikimedia.org/wikipedia/commons/8/8e/Derlei.jpg"
        }
      },
      {
        "points": 600,
        "question": "من كان قلب الدفاع الأساسي لمنتخب اليونان بجانب ميخاليس كابسيس في نهائي يورو 2004 ضد البرتغال؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ترايانوس ديلاس",
        "playerName": "ترايانوس ديلاس",
        "lineupTitle": "تشكيلة اليونان في نهائي يورو 2004",
        "lineup": [
          "أنطونيوس نيكوبوليديس",
          "يوركاس سيتاريديس",
          "؟؟؟",
          "ميخاليس كابسيس",
          "تاكيس فيساس",
          "ثيودوروس زاغوراكيس",
          "أنجيلوس باسيناس",
          "كوستاس كاتسورانيس",
          "ستيليوس ياناكوبولوس",
          "أنجيلوس خاريستياس",
          "زينيس فريزاس"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            46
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
            18,
            46
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "أنطونيوس نيكوبوليديس": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Antonios_Nikopolidis_2018.jpg",
          "يوركاس سيتاريديس": "https://upload.wikimedia.org/wikipedia/commons/6/60/Seitaridis_2008.jpg",
          "تاكيس فيساس": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Fyssas.JPG",
          "ثيودوروس زاغوراكيس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/1712914641852_20190605_ZAGORAKIS_Theodoros_EL_4.jpg/500px-1712914641852_20190605_ZAGORAKIS_Theodoros_EL_4.jpg",
          "أنجيلوس باسيناس": "https://upload.wikimedia.org/wikipedia/commons/d/de/Basinas_2008.jpg",
          "كوستاس كاتسورانيس": "https://upload.wikimedia.org/wikipedia/commons/0/01/%D0%9A%D0%BE%D1%81%D1%82%D0%B0%D1%81_%D0%9A%D0%B0%D1%86%D1%83%D1%80%D0%B0%D0%BD%D0%B8%D1%81.jpg",
          "ستيليوس ياناكوبولوس": "https://upload.wikimedia.org/wikipedia/commons/9/91/Stelios_Giannakopoulos_2008.jpg",
          "أنجيلوس خاريستياس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Charisteas_2008.jpg/500px-Charisteas_2008.jpg",
          "زينيس فريزاس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Angelidesiakovos.jpg/500px-Angelidesiakovos.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Dellascoach.jpg/500px-Dellascoach.jpg"
      },
      {
        "points": 200,
        "question": "من كان لاعب الارتكاز الأساسي لريال مدريد في نهائي دوري أبطال أوروبا 2017 ضد يوفنتوس؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كاسيميرو",
        "playerName": "كاسيميرو",
        "lineupTitle": "تشكيلة ريال مدريد في نهائي دوري أبطال أوروبا 2017",
        "lineup": [
          "كيلور نافاس",
          "داني كارفاخال",
          "سيرخيو راموس",
          "رافاييل فاران",
          "مارسيلو",
          "؟؟؟",
          "لوكا مودريتش",
          "توني كروس",
          "إيسكو",
          "كريم بنزيما",
          "كريستيانو رونالدو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            50,
            38
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "كيلور نافاس": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Keylor_Navas_2018_%28cropped%29.jpg",
          "داني كارفاخال": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg",
          "سيرخيو راموس": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
          "رافاييل فاران": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Liver-RM_%288%29_%28Varane%29.jpg",
          "مارسيلو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Marcelo_Vieira_in_2022.jpg/500px-Marcelo_Vieira_in_2022.jpg",
          "لوكا مودريتش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/500px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg",
          "توني كروس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/500px-Toni_Kroos_Real_Madrid_2021.jpg",
          "إيسكو": "https://upload.wikimedia.org/wikipedia/commons/3/32/Liver-RM_%285%29_%28cropped%29.jpg",
          "كريم بنزيما": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg/500px-Karim_Benzema_wearing_Real_Madrid_home_kit_2021-2022.jpg",
          "كريستيانو رونالدو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg/500px-Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من لعب قلبَ دفاع أساسيًا لبرشلونة بجانب جيرارد بيكيه في نهائي دوري أبطال أوروبا 2009 ضد مانشستر يونايتد، رغم أنه لاعب وسط أصلًا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "يايا توريه",
        "playerName": "يايا توريه",
        "lineupTitle": "تشكيلة برشلونة في نهائي دوري أبطال أوروبا 2009",
        "lineup": [
          "فيكتور فالديس",
          "كارليس بويول",
          "جيرارد بيكيه",
          "؟؟؟",
          "سيلفينيو",
          "سيرخيو بوسكيتس",
          "تشافي هيرنانديز",
          "أندريس إنييستا",
          "ليونيل ميسي",
          "صامويل إيتو",
          "تييري هنري"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            82,
            28
          ],
          [
            50,
            14
          ],
          [
            18,
            28
          ]
        ],
        "lineupImgs": {
          "فيكتور فالديس": "https://upload.wikimedia.org/wikipedia/commons/4/4d/V%C3%ADctor_Vald%C3%A9s_%282010%29.jpg",
          "كارليس بويول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg",
          "جيرارد بيكيه": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg",
          "سيلفينيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Sylvinho%2C_20191002_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Olympique_Lyonnais_by_Stepro_StP_0050-2.jpg/500px-Sylvinho%2C_20191002_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Olympique_Lyonnais_by_Stepro_StP_0050-2.jpg",
          "سيرخيو بوسكيتس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg/500px-Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg",
          "تشافي هيرنانديز": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg",
          "أندريس إنييستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
          "ليونيل ميسي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
          "صامويل إيتو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg",
          "تييري هنري": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Yaya_Tour%C3%A9_%28cropped%29.jpg/500px-Yaya_Tour%C3%A9_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان الظهير الأيمن الأساسي لمنتخب إسبانيا في نهائي يورو 2012 ضد إيطاليا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ألفارو أربيلوا",
        "playerName": "ألفارو أربيلوا",
        "lineupTitle": "تشكيلة إسبانيا في نهائي يورو 2012",
        "lineup": [
          "إيكر كاسياس",
          "؟؟؟",
          "جيرارد بيكيه",
          "سيرخيو راموس",
          "جوردي ألبا",
          "سيرخيو بوسكيتس",
          "تشابي ألونسو",
          "تشافي هيرنانديز",
          "دافيد سيلفا",
          "أندريس إنييستا",
          "سيسك فابريغاس"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            48
          ],
          [
            82,
            28
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "إيكر كاسياس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/500px-Iker-Casillas-SportsTrade-2021-cropped.jpg",
          "جيرارد بيكيه": "https://upload.wikimedia.org/wikipedia/commons/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg",
          "سيرخيو راموس": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg",
          "جوردي ألبا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Jordi_Alba_NE_Revolution_Inter_Miami_7.9.25-047_%28cropped%29.jpg/500px-Jordi_Alba_NE_Revolution_Inter_Miami_7.9.25-047_%28cropped%29.jpg",
          "سيرخيو بوسكيتس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg/500px-Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg",
          "تشابي ألونسو": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg",
          "تشافي هيرنانديز": "https://upload.wikimedia.org/wikipedia/commons/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg",
          "دافيد سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/David_Silva_2017.jpg/500px-David_Silva_2017.jpg",
          "أندريس إنييستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/500px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg",
          "سيسك فابريغاس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/2023_-_Cesc_Fabregas_%28cropped%29.jpg/500px-2023_-_Cesc_Fabregas_%28cropped%29.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/eb/%C3%81lvaro_Arbeloa_%2850121545757%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان الجناح الأيسر الأساسي لبايرن ميونخ في نهائي دوري أبطال أوروبا 2020 ضد باريس سان جيرمان، وسجل هدف الفوز؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كينغسلي كومان",
        "playerName": "كينغسلي كومان",
        "lineupTitle": "تشكيلة بايرن ميونخ في نهائي دوري أبطال أوروبا 2020",
        "lineup": [
          "مانويل نوير",
          "يوشوا كيميش",
          "جيروم بواتينغ",
          "دافيد ألابا",
          "ألفونسو ديفيز",
          "ليون غوريتسكا",
          "تياغو ألكانتارا",
          "سيرج غنابري",
          "توماس مولر",
          "؟؟؟",
          "روبرت ليفاندوفسكي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "مانويل نوير": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg/500px-Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg",
          "يوشوا كيميش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg/500px-Joshua_Kimmich_Ecuador_v_Germany_25_June_2026-149.jpg",
          "جيروم بواتينغ": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Jerome_Boateng_Training_2019-04-10_FC_Bayern_Muenchen-2_%28cropped%29.jpg/500px-Jerome_Boateng_Training_2019-04-10_FC_Bayern_Muenchen-2_%28cropped%29.jpg",
          "دافيد ألابا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg",
          "ألفونسو ديفيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg/500px-Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg",
          "ليون غوريتسكا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Leon_Goretzka_Ecuador_v_Germany_25_June_2026-159.jpg/500px-Leon_Goretzka_Ecuador_v_Germany_25_June_2026-159.jpg",
          "تياغو ألكانتارا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Thiago_Alcantara_13_%28cropped%29.jpg/500px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Thiago_Alcantara_13_%28cropped%29.jpg",
          "سيرج غنابري": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Serge_Gnabry_WC2022.jpg/500px-Serge_Gnabry_WC2022.jpg",
          "توماس مولر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg/500px-Thomas_M%C3%BCller_hoists_MLS_Cup_%282026%29.jpg",
          "روبرت ليفاندوفسكي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Kingsley_Coman_%282019%29_%28cropped%29.jpg/500px-Kingsley_Coman_%282019%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان لاعب الوسط الأساسي لمنتخب إنجلترا بجانب ديكلان رايس في نهائي يورو 2024 ضد إسبانيا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كوبي ماينو",
        "playerName": "كوبي ماينو",
        "lineupTitle": "تشكيلة إنجلترا في نهائي يورو 2024",
        "lineup": [
          "جوردان بيكفورد",
          "كايل ووكر",
          "جون ستونز",
          "مارك غيهي",
          "لوك شو",
          "؟؟؟",
          "ديكلان رايس",
          "بوكايو ساكا",
          "جود بيلينغهام",
          "فيل فودن",
          "هاري كين"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "جوردان بيكفورد": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg/500px-Jordan_Pickford_England_v_Ghana_23_June_2026-316_%28cropped%29.jpg",
          "كايل ووكر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Kyle_Walker.jpg/500px-Kyle_Walker.jpg",
          "جون ستونز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/John_Stones_England_v_Ghana_23_June_2026-038.jpg/500px-John_Stones_England_v_Ghana_23_June_2026-038.jpg",
          "مارك غيهي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Marc_Guehi_England_v_Panama_27_June_26-182.jpg/500px-Marc_Guehi_England_v_Panama_27_June_26-182.jpg",
          "لوك شو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Luke_Shaw%2C_2026_%28cropped%29.jpg/500px-Luke_Shaw%2C_2026_%28cropped%29.jpg",
          "ديكلان رايس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Declan_Rice_England_v_Ghana_23_June_2026-150.jpg/500px-Declan_Rice_England_v_Ghana_23_June_2026-150.jpg",
          "بوكايو ساكا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg/500px-Bukayo_Saka_England_v_Ghana_23_June_2026-057_%28cropped%29.jpg",
          "جود بيلينغهام": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/500px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg",
          "فيل فودن": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg/500px-2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2613%2C_Phil_Foden.jpg",
          "هاري كين": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/500px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kobbie_Mainoo_England_v_Ghana_23_June_2026-042.jpg/500px-Kobbie_Mainoo_England_v_Ghana_23_June_2026-042.jpg"
      },
      {
        "points": 200,
        "question": "من كان قلب الدفاع الأساسي لمنتخب الأرجنتين بجانب كريستيان روميرو في نهائي كوبا أمريكا 2024 ضد كولومبيا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ليساندرو مارتينيز",
        "playerName": "ليساندرو مارتينيز",
        "lineupTitle": "تشكيلة الأرجنتين في نهائي كوبا أمريكا 2024",
        "lineup": [
          "إيميليانو مارتينيز",
          "غونزالو مونتيل",
          "كريستيان روميرو",
          "؟؟؟",
          "نيكولاس تاغليافيكو",
          "رودريغو دي بول",
          "إنزو فيرنانديز",
          "أليكسيس ماك أليستر",
          "أنخيل دي ماريا",
          "ليونيل ميسي",
          "خوليان ألفاريز"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            42
          ],
          [
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "إيميليانو مارتينيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg/500px-Emiliano_Martinez_Argentina_v_Spain_19_July_2026-269.jpg",
          "غونزالو مونتيل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg/500px-Gonzalo_Montiel_Argentina_v_Spain_19_July_2026-265.jpg",
          "كريستيان روميرو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg/500px-Cristian_Romero_Argentina_v_Egypt_7_July_2026-108.jpg",
          "نيكولاس تاغليافيكو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg/500px-Nicolas_Tagliafico_Argentina_v_Spain_19_July_2026-165.jpg",
          "رودريغو دي بول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg/500px-Rodrigo_De_Paul_Argentina_v_Spain_19_July_2026-159.jpg",
          "إنزو فيرنانديز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Enzo_Fernandez_Argentina_v_Spain_19_July_2026-050_%28cropped%29.jpg/500px-Enzo_Fernandez_Argentina_v_Spain_19_July_2026-050_%28cropped%29.jpg",
          "أليكسيس ماك أليستر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg/500px-Alexis_Mac_Allister_Argentina_v_Spain_19_July_2026-162_%28cropped%29.jpg",
          "أنخيل دي ماريا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/500px-NIG-ARG_%285%29.jpg",
          "ليونيل ميسي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/500px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg",
          "خوليان ألفاريز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg/500px-Julian_Alvarez_Argentina_v_Spain_19_July_2026-052_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Lisandro_Martinez_Argentina_v_Egypt_7_July_2026-343_%28cropped%29.jpg/500px-Lisandro_Martinez_Argentina_v_Egypt_7_July_2026-343_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان المهاجم الأساسي لإنتر ميلان بجانب دييغو ميليتو في نهائي دوري أبطال أوروبا 2010 ضد بايرن ميونخ؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "غوران بانديف",
        "playerName": "غوران بانديف",
        "lineupTitle": "تشكيلة إنتر ميلان في نهائي دوري أبطال أوروبا 2010",
        "lineup": [
          "جوليو سيزار",
          "مايكون",
          "لوسيو",
          "والتر صامويل",
          "كريستيان كيفو",
          "خافيير زانيتي",
          "إستيبان كامبياسو",
          "صامويل إيتو",
          "ويسلي شنايدر",
          "؟؟؟",
          "دييغو ميليتو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "لوسيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Lucio_2019_%28cropped%29.jpg/500px-Lucio_2019_%28cropped%29.jpg",
          "والتر صامويل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Walter_Samuel_FC_Internazionale.jpg/500px-Walter_Samuel_FC_Internazionale.jpg",
          "كريستيان كيفو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Chivu2018.jpg/500px-Chivu2018.jpg",
          "خافيير زانيتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Metalist-Inter_%282%29.jpg/500px-Metalist-Inter_%282%29.jpg",
          "إستيبان كامبياسو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Esteban_Cambiasso_FC_Internazionale.jpg/500px-Esteban_Cambiasso_FC_Internazionale.jpg",
          "صامويل إيتو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg",
          "ويسلي شنايدر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Wesley_Sneijder_at_Sports_Festival_2025.jpg/500px-Wesley_Sneijder_at_Sports_Festival_2025.jpg",
          "دييغو ميليتو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Diego_Milito_%2822677058983%29_%28cropped%29.jpg/500px-Diego_Milito_%2822677058983%29_%28cropped%29.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Goran_Pandev.JPG"
      },
      {
        "points": 200,
        "question": "من كان المهاجم الصريح الأساسي لمنتخب فرنسا في نهائي يورو 2000 ضد إيطاليا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كريستوف دوغاري",
        "playerName": "كريستوف دوغاري",
        "lineupTitle": "تشكيلة فرنسا في نهائي يورو 2000",
        "lineup": [
          "فابيان بارتيز",
          "ليليان تورام",
          "لوران بلان",
          "مارسيل ديسايي",
          "بيشنتي ليزارازو",
          "باتريك فييرا",
          "ديدييه ديشامب",
          "يوري دجوركاييف",
          "زين الدين زيدان",
          "تييري هنري",
          "؟؟؟"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "فابيان بارتيز": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Fabien_Barthez_at_OM.jpg",
          "ليليان تورام": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lilian_Thuram_-_F%C3%A9vrier_2013.jpg/500px-Lilian_Thuram_-_F%C3%A9vrier_2013.jpg",
          "لوران بلان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Laurent_blanc_11_11_2013_reves_de_Clara.jpg/500px-Laurent_blanc_11_11_2013_reves_de_Clara.jpg",
          "مارسيل ديسايي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Marcel_Desailly_-_240422_192752-3_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Marcel_Desailly_-_240422_192752-3_%28cropped%29.jpg",
          "بيشنتي ليزارازو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Bixente_Lizarazu_%28cropped%29.jpg/500px-Bixente_Lizarazu_%28cropped%29.jpg",
          "باتريك فييرا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Patrick_Vieira_NYCFC_%28cropped%29.JPG/500px-Patrick_Vieira_NYCFC_%28cropped%29.JPG",
          "ديدييه ديشامب": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg",
          "يوري دجوركاييف": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Youri_Djorkaeff_2011.jpg",
          "زين الدين زيدان": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg",
          "تييري هنري": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/500px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/48/Dugarry_2024_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيمن الأساسي لميلان في نهائي دوري أبطال أوروبا 2007 ضد ليفربول؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ماسيمو أودو",
        "playerName": "ماسيمو أودو",
        "lineupTitle": "تشكيلة ميلان في نهائي دوري أبطال أوروبا 2007",
        "lineup": [
          "ديدا",
          "؟؟؟",
          "أليساندرو نيستا",
          "باولو مالديني",
          "ماريك يانكولوفسكي",
          "جينارو غاتوزو",
          "أندريا بيرلو",
          "ماسيمو أمبروسيني",
          "كلارنس سيدورف",
          "كاكا",
          "فيليبو إنزاغي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            42
          ],
          [
            50,
            48
          ],
          [
            18,
            42
          ],
          [
            66,
            38
          ],
          [
            34,
            38
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "ديدا": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Dida-wikipedia_%28cropped_2%29.png",
          "أليساندرو نيستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Alessandro_Nesta_as_Miami_FC_Manager.jpg/500px-Alessandro_Nesta_as_Miami_FC_Manager.jpg",
          "باولو مالديني": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/500px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg",
          "ماريك يانكولوفسكي": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Jankulovski.jpg",
          "جينارو غاتوزو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Lausanne_vs_Sion_27_february_2013_-_Gennaro_Gattuso.jpg/500px-Lausanne_vs_Sion_27_february_2013_-_Gennaro_Gattuso.jpg",
          "أندريا بيرلو": "https://upload.wikimedia.org/wikipedia/commons/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg",
          "ماسيمو أمبروسيني": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Massimo_Ambrosini_%E2%80%93_A.C._Milan_2.jpg/500px-Massimo_Ambrosini_%E2%80%93_A.C._Milan_2.jpg",
          "كلارنس سيدورف": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg/500px-Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg",
          "كاكا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/500px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg",
          "فيليبو إنزاغي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Filippo_Inzaghi_2011.jpg/500px-Filippo_Inzaghi_2011.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/1/16/Oddo_Perugia_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيمن الأساسي لمانشستر يونايتد في نهائي دوري أبطال أوروبا 2008 ضد تشيلسي، وصنع هدف كريستيانو رونالدو؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ويس براون",
        "playerName": "ويس براون",
        "lineupTitle": "تشكيلة مانشستر يونايتد في نهائي دوري أبطال أوروبا 2008",
        "lineup": [
          "إدوين فان دير سار",
          "؟؟؟",
          "ريو فرديناند",
          "نيمانيا فيديتش",
          "باتريس إيفرا",
          "أوين هارغريفز",
          "بول سكولز",
          "مايكل كاريك",
          "كريستيانو رونالدو",
          "واين روني",
          "كارلوس تيفيز"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            42
          ],
          [
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "إدوين فان دير سار": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Van_der_Sar.png/500px-Van_der_Sar.png",
          "ريو فرديناند": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg/500px-Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg",
          "نيمانيا فيديتش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Vidi%C4%87_%28cropped%29.jpg/500px-Vidi%C4%87_%28cropped%29.jpg",
          "باتريس إيفرا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Patrice_Evra_%2852472689279%29_%28cropped%29.jpg/500px-Patrice_Evra_%2852472689279%29_%28cropped%29.jpg",
          "أوين هارغريفز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/O_Hargreaves.jpg/500px-O_Hargreaves.jpg",
          "بول سكولز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/P_Scholes.jpg/500px-P_Scholes.jpg",
          "مايكل كاريك": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Michael_Carrick_12042025_%285%29_%28cropped%29.jpg/500px-Michael_Carrick_12042025_%285%29_%28cropped%29.jpg",
          "كريستيانو رونالدو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/500px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg",
          "واين روني": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg/500px-Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg",
          "كارلوس تيفيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg/500px-Carlos_Tevez_with_Argentina_November_2014_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Wes_Brown_-_53689574832.jpg/500px-Wes_Brown_-_53689574832.jpg"
      },
      {
        "points": 400,
        "question": "من كان قلب الدفاع الأساسي لمنتخب أوروغواي بجانب دييغو لوغانو في نهائي كوبا أمريكا 2011 ضد باراغواي؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "سيباستيان كواتيس",
        "playerName": "سيباستيان كواتيس",
        "lineupTitle": "تشكيلة أوروغواي في نهائي كوبا أمريكا 2011",
        "lineup": [
          "فرناندو موسليرا",
          "ماكسي بيريرا",
          "دييغو لوغانو",
          "؟؟؟",
          "مارتين كاسيريس",
          "ألفارو غونزاليس",
          "دييغو بيريز",
          "إيغيديو أريفالو ريوس",
          "كريستيان رودريغيز",
          "دييغو فورلان",
          "لويس سواريز"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            42
          ],
          [
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "فرناندو موسليرا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Fernando_Muslera_in_2021.jpg/500px-Fernando_Muslera_in_2021.jpg",
          "ماكسي بيريرا": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Maxi_Pereira.jpg",
          "دييغو لوغانو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/U02_Diego_Lugano_7557.jpg/500px-U02_Diego_Lugano_7557.jpg",
          "مارتين كاسيريس": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Mart%C3%ADn_C%C3%A1ceres_against_Chile.jpg",
          "ألفارو غونزاليس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Alvaro_gonzalez.jpg/500px-Alvaro_gonzalez.jpg",
          "إيغيديو أريفالو ريوس": "https://upload.wikimedia.org/wikipedia/commons/2/26/Egidio_Arevalo_Rios_URU2011-11.jpg",
          "كريستيان رودريغيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Cebolla_Rodriguez_-_Copa_Libertadores_-_Premio_Bridgestone_%28cropped%29.jpg/500px-Cebolla_Rodriguez_-_Copa_Libertadores_-_Premio_Bridgestone_%28cropped%29.jpg",
          "دييغو فورلان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/U10_Diego_Forl%C3%A1n_7524.jpg/500px-U10_Diego_Forl%C3%A1n_7524.jpg",
          "لويس سواريز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Luis_Su%C3%A1rez_2026_%28cropped%29.jpg/500px-Luis_Su%C3%A1rez_2026_%28cropped%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/SELECCI%C3%93N_URUGUAY_%2822557495689%29_%28cropped%29.jpg/500px-SELECCI%C3%93N_URUGUAY_%2822557495689%29_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب السنغال في نهائي كأس أمم أفريقيا 2021 ضد مصر؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ساليو سيس",
        "playerName": "ساليو سيس",
        "lineupTitle": "تشكيلة السنغال في نهائي كأس أمم أفريقيا 2021",
        "lineup": [
          "إدوارد ميندي",
          "بونا سار",
          "كاليدو كوليبالي",
          "عبدو ديالو",
          "؟؟؟",
          "نامباليس ميندي",
          "إدريسا غانا غي",
          "شيخو كوياتي",
          "إسماعيلا سار",
          "ساديو ماني",
          "فامارا دييدهيو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            48
          ],
          [
            82,
            28
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "إدوارد ميندي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg/500px-Edouard_Mendy_France_v_Senegal_16_June_2026-375_%28cropped%29.jpg",
          "بونا سار": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/BounaSarr.jpg/500px-BounaSarr.jpg",
          "كاليدو كوليبالي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Kalidou_Koulibaly_France_v_Senegal_16_June_2026-370_%28cropped%29.jpg/500px-Kalidou_Koulibaly_France_v_Senegal_16_June_2026-370_%28cropped%29.jpg",
          "عبدو ديالو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Onze_du_Senegal_%28cropped%29.jpg/500px-Onze_du_Senegal_%28cropped%29.jpg",
          "نامباليس ميندي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Nampalys_Mendy_ASSE_RCL_2324.jpg/500px-Nampalys_Mendy_ASSE_RCL_2324.jpg",
          "إدريسا غانا غي": "https://upload.wikimedia.org/wikipedia/commons/a/ac/Idrissa_Gueye_%28cropped%29.jpg",
          "شيخو كوياتي": "https://upload.wikimedia.org/wikipedia/commons/1/1d/West_Ham_United_Vs_Manchester_City_%2824642418901%29_%28cropped%29.jpg",
          "إسماعيلا سار": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Ismaila_Sarr_France_v_Senegal_16_June_2026-425_%28cropped%29.jpg/500px-Ismaila_Sarr_France_v_Senegal_16_June_2026-425_%28cropped%29.jpg",
          "ساديو ماني": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/500px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg",
          "فامارا دييدهيو": "https://upload.wikimedia.org/wikipedia/commons/2/27/Famara_Di%C3%A9dhiou_2019.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Caliou_Ciss.jpg/500px-Caliou_Ciss.jpg"
      },
      {
        "points": 400,
        "question": "من كان لاعب الارتكاز الأساسي لمنتخب قطر في نهائي كأس آسيا 2019 ضد اليابان؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "عاصم ماديبو",
        "playerName": "عاصم ماديبو",
        "lineupTitle": "تشكيلة قطر في نهائي كأس آسيا 2019",
        "lineup": [
          "سعد الشيب",
          "بيدرو ميغيل",
          "بسام الراوي",
          "بوعلام خوخي",
          "عبد الكريم حسن",
          "؟؟؟",
          "عبد العزيز حاتم",
          "حسن الهيدوس",
          "أكرم عفيف",
          "إدميلسون جونيور",
          "المعز علي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "سعد الشيب": "https://upload.wikimedia.org/wikipedia/commons/9/92/Saad_Al_Sheeb.jpg",
          "بسام الراوي": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Qatar_v_Japan_%E2%80%93_AFC_Asian_Cup_2019_final_25.jpg",
          "بوعلام خوخي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Boualem_Khoukhi_Canada_v_Qatar_18_June_2026-201_%28cropped%29.jpg/500px-Boualem_Khoukhi_Canada_v_Qatar_18_June_2026-201_%28cropped%29.jpg",
          "عبد الكريم حسن": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Persepolis_VS_ZobAhan%2C_Abdelkarim_Hassan.jpg/500px-Persepolis_VS_ZobAhan%2C_Abdelkarim_Hassan.jpg",
          "عبد العزيز حاتم": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Abdulaziz_Hatem_Canada_v_Qatar_18_June_2026-074_%28cropped%29.jpg/500px-Abdulaziz_Hatem_Canada_v_Qatar_18_June_2026-074_%28cropped%29.jpg",
          "حسن الهيدوس": "https://upload.wikimedia.org/wikipedia/commons/d/df/Qatar_-_Japan%2C_AFC_Asian_Cup_2019_58_-_Hassan_Al_Haydos.jpg",
          "أكرم عفيف": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Akram_Afif_Canada_v_Qatar_18_June_2026-114_%28cropped%29.jpg/500px-Akram_Afif_Canada_v_Qatar_18_June_2026-114_%28cropped%29.jpg",
          "إدميلسون جونيور": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Edmilson_Junior_Canada_v_Qatar_18_June_2026-014_%28cropped%29.jpg/500px-Edmilson_Junior_Canada_v_Qatar_18_June_2026-014_%28cropped%29.jpg",
          "المعز علي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Almoez_Ali_2026.jpg/500px-Almoez_Ali_2026.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Assim_Madibo_Canada_v_Qatar_18_June_2026-115_%28cropped%29.jpg/500px-Assim_Madibo_Canada_v_Qatar_18_June_2026-115_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب البرازيل في نهائي كوبا أمريكا 2019 ضد بيرو؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "أليكس ساندرو",
        "playerName": "أليكس ساندرو",
        "lineupTitle": "تشكيلة البرازيل في نهائي كوبا أمريكا 2019",
        "lineup": [
          "أليسون بيكر",
          "داني ألفيس",
          "ماركينيوس",
          "تياغو سيلفا",
          "؟؟؟",
          "كاسيميرو",
          "آرثر ميلو",
          "فيليبي كوتينيو",
          "غابرييل جيسوس",
          "إيفرتون سواريس",
          "روبرتو فيرمينو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            82,
            28
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "أليسون بيكر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/500px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg",
          "داني ألفيس": "https://upload.wikimedia.org/wikipedia/commons/d/dd/07_07_2019_Final_da_Copa_Am%C3%A9rica_2019_%2848226649586%29_%28cropped%29.jpg",
          "ماركينيوس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg/500px-Marquinhos_Brazil_V_Morocco_13_June_2026-153_%28cropped%29.jpg",
          "تياغو سيلفا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg",
          "كاسيميرو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg/500px-Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg",
          "آرثر ميلو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_52_%28Arthur_Melo%29.jpg/500px-FC_Zenit_Saint_Petersburg_vs._Juventus%2C_20_October_2021_52_%28Arthur_Melo%29.jpg",
          "فيليبي كوتينيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Philippe_Coutinho_850_1692.jpg",
          "غابرييل جيسوس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Gabriel_Jesus_850_1688.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Gabriel_Jesus_850_1688.jpg",
          "روبرتو فيرمينو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg/500px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Roberto_Firmino_850_1557.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Alex_Sandro_Brazil_V_Morocco_13_June_2026-137_%28cropped%29.jpg/500px-Alex_Sandro_Brazil_V_Morocco_13_June_2026-137_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الجناح الأيسر الأساسي لتشيلسي في نهائي دوري أبطال أوروبا 2012 ضد بايرن ميونخ، رغم أنه ظهير أيسر شاب؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "رايان برتراند",
        "playerName": "رايان برتراند",
        "lineupTitle": "تشكيلة تشيلسي في نهائي دوري أبطال أوروبا 2012",
        "lineup": [
          "بيتر تشيك",
          "جوزيه بوسينغوا",
          "ديفيد لويز",
          "غاري كاهيل",
          "آشلي كول",
          "جون أوبي ميكل",
          "فرانك لامبارد",
          "سالومون كالو",
          "خوان ماتا",
          "؟؟؟",
          "ديدييه دروغبا"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "بيتر تشيك": "https://upload.wikimedia.org/wikipedia/commons/7/75/Arsenal_players_training_before_2019_UEFA_Europa_League_final_07_%28cropped%29.jpg",
          "جوزيه بوسينغوا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1c/Jos%C3%A9_Bosingwa%2713_%28cropped%29.JPG/500px-Jos%C3%A9_Bosingwa%2713_%28cropped%29.JPG",
          "ديفيد لويز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/David_Luiz_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/500px-David_Luiz_at_Baku_before_2019_UEFA_Europe_League_Final.jpg",
          "غاري كاهيل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Gary_Cahill_2018_2_%28cropped%29_%28cropped%29.jpg/500px-Gary_Cahill_2018_2_%28cropped%29_%28cropped%29.jpg",
          "آشلي كول": "https://upload.wikimedia.org/wikipedia/commons/d/d5/ACole.JPG",
          "جون أوبي ميكل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Mikel_John_Obi_%2853557649520%29_%28cropped%29.jpg/500px-Mikel_John_Obi_%2853557649520%29_%28cropped%29.jpg",
          "فرانك لامبارد": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Frank_Lampard_2019.jpg",
          "سالومون كالو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Hertha_BSC_vs._West_Ham_United_20190731_%28044%29.jpg/500px-Hertha_BSC_vs._West_Ham_United_20190731_%28044%29.jpg",
          "خوان ماتا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Juan_Mata_Melbourne_Victory_Signing_Press_Conference_%28cropped%29.png/500px-Juan_Mata_Melbourne_Victory_Signing_Press_Conference_%28cropped%29.png",
          "ديدييه دروغبا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Didier_Drogba_%282019%29_%28cropped2%29.jpg/500px-Didier_Drogba_%282019%29_%28cropped2%29.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/RyanBertrandvsLeicesterCity_%28cropped%29.jpg/500px-RyanBertrandvsLeicesterCity_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان الجناح الأيسر الأساسي لبوروسيا دورتموند في نهائي دوري أبطال أوروبا 2013 ضد بايرن ميونخ، في غياب ماريو غوتزه المصاب؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "كيفين غروسكرويتز",
        "playerName": "كيفين غروسكرويتز",
        "lineupTitle": "تشكيلة بوروسيا دورتموند في نهائي دوري أبطال أوروبا 2013",
        "lineup": [
          "رومان فايدنفيلر",
          "لوكاش بيشيك",
          "نيفين سوبوتيتش",
          "ماتس هوملز",
          "مارسيل شميلزر",
          "سفين بندر",
          "إيلكاي غوندوغان",
          "ياكوب بلاشتشيكوفسكي",
          "ماركو رويس",
          "؟؟؟",
          "روبرت ليفاندوفسكي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "رومان فايدنفيلر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Roman_Weidenfeller_2014_%28cropped%29.jpg/500px-Roman_Weidenfeller_2014_%28cropped%29.jpg",
          "لوكاش بيشيك": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/%C5%81ukasz_Piszczek_2020.jpg/500px-%C5%81ukasz_Piszczek_2020.jpg",
          "نيفين سوبوتيتش": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Subotic170727.jpg/500px-Subotic170727.jpg",
          "ماتس هوملز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg",
          "مارسيل شميلزر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Marcel_Schmelzer_2014_crop.jpg/500px-Marcel_Schmelzer_2014_crop.jpg",
          "سفين بندر": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Sven-Bender-2018-08-19.jpg/500px-Sven-Bender-2018-08-19.jpg",
          "إيلكاي غوندوغان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg/500px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728_%28cropped%29.jpg",
          "ياكوب بلاشتشيكوفسكي": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Jakub_B%C5%82aszczykowski_2019.jpg",
          "ماركو رويس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93126.jpg/500px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93126.jpg",
          "روبرت ليفاندوفسكي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg/500px-Robert_Lewandowski_NYCFC_v_Chicago_25_July_2026-383.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/96/Kevin_grosskreutz.jpg"
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب إنجلترا في نهائي كأس العالم 1966 ضد ألمانيا الغربية؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "راي ويلسون",
        "playerName": "راي ويلسون",
        "lineupTitle": "تشكيلة إنجلترا في نهائي كأس العالم 1966",
        "lineup": [
          "غوردون بانكس",
          "جورج كوهين",
          "جاك تشارلتون",
          "بوبي مور",
          "؟؟؟",
          "نوبي ستايلز",
          "آلان بول",
          "بوبي تشارلتون",
          "مارتن بيترز",
          "جيف هيرست",
          "روجر هانت"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            42
          ],
          [
            50,
            48
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "غوردون بانكس": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Gordon_Banks_2007.jpg",
          "جورج كوهين": "https://upload.wikimedia.org/wikipedia/commons/0/0f/George_Cohen.jpg",
          "جاك تشارلتون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Jack_Charlton.jpg/500px-Jack_Charlton.jpg",
          "بوبي مور": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Bobby_moore_elgrafico_1970.jpg/500px-Bobby_moore_elgrafico_1970.jpg",
          "نوبي ستايلز": "https://upload.wikimedia.org/wikipedia/commons/0/05/Nobby_Stiles_%281966%29.jpg",
          "بوبي تشارلتون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/LondonHouseAmsterdam1966_Bobby_Charlton.jpg/500px-LondonHouseAmsterdam1966_Bobby_Charlton.jpg",
          "مارتن بيترز": "https://upload.wikimedia.org/wikipedia/commons/3/39/Martin_Peters_%281970%29.jpg",
          "جيف هيرست": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Geoff_Hurst_%282%29.jpg/500px-Geoff_Hurst_%282%29.jpg",
          "روجر هانت": "https://upload.wikimedia.org/wikipedia/commons/0/08/Roger_Hunt.jpg"
        }
      },
      {
        "points": 600,
        "question": "من كان قلب الدفاع الأيمن الأساسي لمنتخب الأرجنتين في نهائي كأس العالم 1986 ضد ألمانيا الغربية؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "خوسيه كوتشيفو",
        "playerName": "خوسيه كوتشيفو",
        "lineupTitle": "تشكيلة الأرجنتين في نهائي كأس العالم 1986",
        "lineup": [
          "نيري بومبيدو",
          "؟؟؟",
          "خوسيه لويس براون",
          "أوسكار روجيري",
          "ريكاردو جيوستي",
          "سيرخيو باتيستا",
          "هيكتور إنريكي",
          "خورخي بوروتشاغا",
          "خوليو أولارتيكويتشيا",
          "دييغو مارادونا",
          "خورخي فالدانو"
        ],
        "lineupPositions": [
          [
            50,
            90
          ],
          [
            68,
            76
          ],
          [
            50,
            78
          ],
          [
            32,
            76
          ],
          [
            84,
            58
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
            38
          ],
          [
            16,
            58
          ],
          [
            50,
            26
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "نيري بومبيدو": "https://upload.wikimedia.org/wikipedia/commons/6/6d/Pumpido_union_buzo_afa.jpg",
          "خوسيه لويس براون": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Brown_camiseta_agujero_86.jpg",
          "أوسكار روجيري": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Ruggeri_1986_%28cropped%29.jpg",
          "ريكاردو جيوستي": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Giusti_festejo_vs_racing.jpg",
          "سيرخيو باتيستا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Argentine_-_Portugal_-_Sergio_Batista.jpg/500px-Argentine_-_Portugal_-_Sergio_Batista.jpg",
          "هيكتور إنريكي": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Hector_enrique_lanus.jpg",
          "خورخي بوروتشاغا": "https://upload.wikimedia.org/wikipedia/commons/3/30/Burruchaga_final_cropped.jpg",
          "خوليو أولارتيكويتشيا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Olarticoechea.jpg/500px-Olarticoechea.jpg",
          "دييغو مارادونا": "https://upload.wikimedia.org/wikipedia/commons/4/48/Argentina_celebrando_copa_%28cropped%29.jpg",
          "خورخي فالدانو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Jorge_Valdano_Cropped.jpg/500px-Jorge_Valdano_Cropped.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Jose_luis_cuciuffo_en_mexico_1986.jpg/500px-Jose_luis_cuciuffo_en_mexico_1986.jpg"
      },
      {
        "points": 600,
        "question": "من كان لاعب الوسط الأساسي لمنتخب إيطاليا على الجهة اليمنى في نهائي كأس العالم 1982 ضد ألمانيا الغربية؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "غابرييلي أوريالي",
        "playerName": "غابرييلي أوريالي",
        "lineupTitle": "تشكيلة إيطاليا في نهائي كأس العالم 1982",
        "lineup": [
          "دينو زوف",
          "كلاوديو جينتيلي",
          "فولفيو كولوفاتي",
          "غايتانو شيريا",
          "أنتونيو كابريني",
          "جوزيبي بيرغومي",
          "؟؟؟",
          "ماركو تارديللي",
          "برونو كونتي",
          "باولو روسي",
          "فرانشيسكو غراتسياني"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            42
          ],
          [
            50,
            48
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "دينو زوف": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Dino_Zoff_%281974%29.jpg/500px-Dino_Zoff_%281974%29.jpg",
          "كلاوديو جينتيلي": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Claudio_Gentile.jpg",
          "غايتانو شيريا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/1975%E2%80%9376_Juventus_FC_-_Gaetano_Scirea.jpg/500px-1975%E2%80%9376_Juventus_FC_-_Gaetano_Scirea.jpg",
          "أنتونيو كابريني": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Cabrini_sez.JPG",
          "جوزيبي بيرغومي": "https://upload.wikimedia.org/wikipedia/commons/c/cd/Giuseppe_Bergomi.jpg",
          "ماركو تارديللي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Marco_Tardelli-0282.jpg/500px-Marco_Tardelli-0282.jpg",
          "برونو كونتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Bruno_Conti_1982.jpg/500px-Bruno_Conti_1982.jpg",
          "باولو روسي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Paolo_Rossi_Vicenza.jpg/500px-Paolo_Rossi_Vicenza.jpg",
          "فرانشيسكو غراتسياني": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Francesco_Graziani%2C_Torino_1976-77.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/45/Gabriele_Oriali_2011.jpg"
      },
      {
        "points": 600,
        "question": "من كان الجناح الأيسر الأساسي لريال مدريد في نهائي دوري أبطال أوروبا 2002 ضد باير ليفركوزن؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "سانتياغو سولاري",
        "playerName": "سانتياغو سولاري",
        "lineupTitle": "تشكيلة ريال مدريد في نهائي دوري أبطال أوروبا 2002",
        "lineup": [
          "سيزار سانشيز",
          "ميتشيل سالغادو",
          "فرناندو هييرو",
          "إيفان هيلغيرا",
          "روبرتو كارلوس",
          "كلود ماكيليلي",
          "لويس فيغو",
          "زين الدين زيدان",
          "؟؟؟",
          "راؤول غونزاليس",
          "فرناندو مورينتس"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            42
          ],
          [
            50,
            48
          ],
          [
            18,
            42
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "سيزار سانشيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Cesar_Sanchez_VCF.jpg/500px-Cesar_Sanchez_VCF.jpg",
          "ميتشيل سالغادو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/M%C3%ADchel_Salgado_2018.jpg/500px-M%C3%ADchel_Salgado_2018.jpg",
          "فرناندو هييرو": "https://upload.wikimedia.org/wikipedia/commons/2/29/Fernando_Hierro_in_Spain-Iran_press_conference_2018-06-19.jpg",
          "إيفان هيلغيرا": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Helguera.jpg",
          "روبرتو كارلوس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/500px-LS3_1288_%2853332367864%29_%28cropped%29.jpg",
          "كلود ماكيليلي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg/500px-Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg",
          "لويس فيغو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Luis_Figo_2023.jpg/500px-Luis_Figo_2023.jpg",
          "زين الدين زيدان": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg",
          "راؤول غونزاليس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/25th_Laureus_World_Sports_Awards_-_Ra%C3%BAl_-_240422_132916-2_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Ra%C3%BAl_-_240422_132916-2_%28cropped%29.jpg",
          "فرناندو مورينتس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Fernando_Morientes_-_53822470816.jpg/500px-Fernando_Morientes_-_53822470816.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Santiago_Solari_%28cropped%29.jpg/500px-Santiago_Solari_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيمن الأساسي لبرشلونة في نهائي دوري أبطال أوروبا 2006 ضد أرسنال؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "أوليغير بريساس",
        "playerName": "أوليغير بريساس",
        "lineupTitle": "تشكيلة برشلونة في نهائي دوري أبطال أوروبا 2006",
        "lineup": [
          "فيكتور فالديس",
          "؟؟؟",
          "كارليس بويول",
          "رافاييل ماركيز",
          "جيوفاني فان برونكهورست",
          "إدميلسون",
          "مارك فان بوميل",
          "ديكو",
          "لودوفيك جيولي",
          "رونالدينيو",
          "صامويل إيتو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            62,
            46
          ],
          [
            38,
            46
          ],
          [
            82,
            28
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "فيكتور فالديس": "https://upload.wikimedia.org/wikipedia/commons/4/4d/V%C3%ADctor_Vald%C3%A9s_%282010%29.jpg",
          "كارليس بويول": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/500px-Premios_Goya_2020_-_Carles_Pujol.jpg",
          "رافاييل ماركيز": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Rafael_M%C3%A1rquez_2014.jpg/500px-Rafael_M%C3%A1rquez_2014.jpg",
          "جيوفاني فان برونكهورست": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Giovanni_van_Brocnkhorst_20240803.jpg/500px-Giovanni_van_Brocnkhorst_20240803.jpg",
          "إدميلسون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Edm%C3%ADlson_-_002.jpg/500px-Edm%C3%ADlson_-_002.jpg",
          "مارك فان بوميل": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2010_Mark_van_Bommel.jpg_%28cropped%29.jpg/500px-2010_Mark_van_Bommel.jpg_%28cropped%29.jpg",
          "ديكو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg/500px-Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg",
          "لودوفيك جيولي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Ludovic_GIULY_-_AS_Monaco_%28cropped%29.jpg/500px-Ludovic_GIULY_-_AS_Monaco_%28cropped%29.jpg",
          "رونالدينيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg/500px-2019_-_Press_conferences_-_Day_1_ENX_6950_%2849019873887%29_%28cropped%29.jpg",
          "صامويل إيتو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/500px-Sammuel_Eto%27o_Fils_02.jpg"
        },
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/f/fb/Oleguer_Presas_5979.jpg"
      },
      {
        "points": 600,
        "question": "من كان المهاجم الصريح الأساسي لمنتخب فرنسا في نهائي كأس العالم 1998 ضد البرازيل؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "ستيفان غيفارش",
        "playerName": "ستيفان غيفارش",
        "lineupTitle": "تشكيلة فرنسا في نهائي كأس العالم 1998",
        "lineup": [
          "فابيان بارتيز",
          "ليليان تورام",
          "مارسيل ديسايي",
          "لوران بلان",
          "بيشنتي ليزارازو",
          "ديدييه ديشامب",
          "إيمانويل بوتي",
          "كريستيان كاريمبو",
          "زين الدين زيدان",
          "يوري دجوركاييف",
          "؟؟؟"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            82,
            28
          ],
          [
            50,
            38
          ],
          [
            18,
            28
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "فابيان بارتيز": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Fabien_Barthez_at_OM.jpg",
          "ليليان تورام": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Lilian_Thuram_-_F%C3%A9vrier_2013.jpg/500px-Lilian_Thuram_-_F%C3%A9vrier_2013.jpg",
          "مارسيل ديسايي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Marcel_Desailly_-_240422_192752-3_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Marcel_Desailly_-_240422_192752-3_%28cropped%29.jpg",
          "لوران بلان": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Laurent_blanc_11_11_2013_reves_de_Clara.jpg/500px-Laurent_blanc_11_11_2013_reves_de_Clara.jpg",
          "بيشنتي ليزارازو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Bixente_Lizarazu_%28cropped%29.jpg/500px-Bixente_Lizarazu_%28cropped%29.jpg",
          "ديدييه ديشامب": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg",
          "إيمانويل بوتي": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Emmanuel_Petit.jpg",
          "كريستيان كاريمبو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Christian_Karembeu_in_2017.jpg/500px-Christian_Karembeu_in_2017.jpg",
          "زين الدين زيدان": "https://upload.wikimedia.org/wikipedia/commons/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg",
          "يوري دجوركاييف": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Youri_Djorkaeff_2011.jpg"
        }
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيمن الأساسي ليوفنتوس في نهائي دوري أبطال أوروبا 1996 ضد أياكس؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "مورينو توريتشيلي",
        "playerName": "مورينو توريتشيلي",
        "lineupTitle": "تشكيلة يوفنتوس في نهائي دوري أبطال أوروبا 1996",
        "lineup": [
          "أنجيلو بيروتزي",
          "؟؟؟",
          "تشيرو فيرارا",
          "بيترو فييرخوود",
          "جيانلوكا بيسوتو",
          "أنتونيو كونتي",
          "ديدييه ديشامب",
          "باولو سوزا",
          "أليساندرو دل بييرو",
          "جانلوكا فيالي",
          "فابريتسيو رافانيلي"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            42
          ],
          [
            50,
            48
          ],
          [
            18,
            42
          ],
          [
            50,
            38
          ],
          [
            62,
            16
          ],
          [
            38,
            16
          ]
        ],
        "lineupImgs": {
          "أنجيلو بيروتزي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Angelo_Peruzzi_%282019%29.jpg/500px-Angelo_Peruzzi_%282019%29.jpg",
          "تشيرو فيرارا": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Ciro_Ferrara.jpg",
          "بيترو فييرخوود": "https://upload.wikimedia.org/wikipedia/commons/0/09/2013_friendly_match%2C_Persepolis_Legends_v_AC_Milan_Glorie_%2868%29_-_Pietro_Vierchowod_%28cropped%29.jpg",
          "جيانلوكا بيسوتو": "https://upload.wikimedia.org/wikipedia/commons/2/20/Gianluca_Pessotto.jpg",
          "أنتونيو كونتي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/20150616_Antonio_Conte.jpg/500px-20150616_Antonio_Conte.jpg",
          "ديدييه ديشامب": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg",
          "باولو سوزا": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Football_against_poverty_2014_-_Paulo_Sousa_%28cropped%29_-_2.jpg/500px-Football_against_poverty_2014_-_Paulo_Sousa_%28cropped%29_-_2.jpg",
          "أليساندرو دل بييرو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Alessandro_Del_Piero_-_240421_155220_%28cropped%29_%28cropped%29.jpg",
          "جانلوكا فيالي": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Gianluca_Vialli.jpg/500px-Gianluca_Vialli.jpg",
          "فابريتسيو رافانيلي": "https://upload.wikimedia.org/wikipedia/commons/0/0a/Fabrizio_Ravanelli_maggio_2012.jpg"
        },
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Moreno_Torricelli.JPG/500px-Moreno_Torricelli.JPG"
      },
      {
        "points": 600,
        "question": "من كان الظهير الأيسر الأساسي لمنتخب البرازيل في نهائي كأس العالم 1970 ضد إيطاليا؟ التشكيلة قدّامكم والاسم المطلوب مخفي.",
        "answer": "إيفيرالدو",
        "playerName": "إيفيرالدو",
        "lineupTitle": "تشكيلة البرازيل في نهائي كأس العالم 1970",
        "lineup": [
          "فيليكس",
          "كارلوس ألبرتو توريس",
          "بريتو",
          "بيازا",
          "؟؟؟",
          "كلودوالدو",
          "جيرسون",
          "جايرزينيو",
          "ريفيلينو",
          "بيليه",
          "توستاو"
        ],
        "lineupPositions": [
          [
            50,
            90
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
            50,
            48
          ],
          [
            82,
            28
          ],
          [
            18,
            28
          ],
          [
            50,
            26
          ],
          [
            50,
            14
          ]
        ],
        "lineupImgs": {
          "كارلوس ألبرتو توريس": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Carlos_alberto_cosmos.jpg/500px-Carlos_alberto_cosmos.jpg",
          "بريتو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/H%C3%A9rcules_de_Brito_Ruas.jpg/500px-H%C3%A9rcules_de_Brito_Ruas.jpg",
          "بيازا": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Wilson_Piazza_%28cropped%29.jpg",
          "كلودوالدو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/28_12_2020_Jogo_Beneficente_Natal_Sem_Fome_%2850774798663%29_-_Clodoaldo.jpg/500px-28_12_2020_Jogo_Beneficente_Natal_Sem_Fome_%2850774798663%29_-_Clodoaldo.jpg",
          "جيرسون": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/G%C3%A9rson_1970.jpg/500px-G%C3%A9rson_1970.jpg",
          "جايرزينيو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Jairzinho_1970s.jpg/500px-Jairzinho_1970s.jpg",
          "ريفيلينو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Rivellino_1970.jpg/500px-Rivellino_1970.jpg",
          "بيليه": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Pele_con_brasil_%28cropped%29.jpg",
          "توستاو": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Tost%C3%A3o_1970.jpg/500px-Tost%C3%A3o_1970.jpg"
        }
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
        "points": 600,
        "question": "من كان مدرب منتخب أوروغواي الفائز بأول نسخة من كأس العالم عام 1930؟",
        "answer": "ألبرتو سوبيتشي",
        "playerName": "ألبرتو سوبيتشي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Suppici.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب إسبانيا الفائز بكأس العالم عام 2010؟",
        "answer": "فيسنتي ديل بوسكي",
        "playerName": "فيسنتي ديل بوسكي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/b7/Vicente_del_Bosque_Euro_2012_final.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بايرن ميونخ الفائز بالثلاثية عام 2013؟",
        "answer": "يوب هاينكس",
        "playerName": "يوب هاينكس",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Jupp_Heynckes_2013-01-04_%28cropped%29.jpg/500px-Jupp_Heynckes_2013-01-04_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب البرتغال الفائز ببطولة أمم أوروبا عام 2016؟",
        "answer": "فرناندو سانتوس",
        "playerName": "فرناندو سانتوس"
      },
      {
        "points": 200,
        "question": "من كان مدرب مانشستر يونايتد الفائز بدوري أبطال أوروبا عام 1999؟",
        "answer": "أليكس فيرغسون",
        "playerName": "أليكس فيرغسون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Alex_Ferguson.jpg/500px-Alex_Ferguson.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب أياكس الفائز بدوري أبطال أوروبا عام 1995 ضد ميلان؟",
        "answer": "لويس فان غال",
        "playerName": "لويس فان غال",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/0/09/Louis_van_Gaal_2014.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب ألمانيا الفائز بكأس العالم عام 2014؟",
        "answer": "يواخيم لوف",
        "playerName": "يواخيم لوف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/20180602_FIFA_Friendly_Match_Austria_vs._Germany_Jogi_L%C3%B6w_850_1386.jpg/500px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_Jogi_L%C3%B6w_850_1386.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب إيطاليا الفائز ببطولة أمم أوروبا عام 2020؟",
        "answer": "روبرتو مانشيني",
        "playerName": "روبرتو مانشيني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Roberto_Mancini_Saudi_Arabia-South_Korea_match_2023_AFC_Asian_Cup.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب منتخب أوروغواي الفائز بكأس العالم عام 1950؟",
        "answer": "خوان لوبيز",
        "playerName": "خوان لوبيز"
      },
      {
        "points": 200,
        "question": "من كان مدرب برشلونة الفائز بالثلاثية عام 2009 في أول مواسمه مع الفريق الأول؟",
        "answer": "بيب غوارديولا",
        "playerName": "بيب غوارديولا",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Josep_Guardiola_2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg/500px-Josep_Guardiola_2023-10-04_Fu%C3%9Fball%2C_M%C3%A4nner%2C_UEFA_Champions_League%2C_RB_Leipzig_-_Manchester_City_FC_1DX_2797_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بورتو الفائز بدوري أبطال أوروبا عام 2004؟",
        "answer": "جوزيه مورينيو",
        "playerName": "جوزيه مورينيو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Jos%C3%A9_Mourinho_20250206_%281%29.jpg/500px-Jos%C3%A9_Mourinho_20250206_%281%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ريال مدريد الفائز بدوري أبطال أوروبا عام 2014، محققًا اللقب العاشر للنادي؟",
        "answer": "كارلو أنشيلوتي",
        "playerName": "كارلو أنشيلوتي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg/500px-Carlo_Ancelotti_Brazil_V_Morocco_13_June_2026-47.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب ليفربول الفائز بدوري أبطال أوروبا عام 2019 ضد توتنهام؟",
        "answer": "يورغن كلوب",
        "playerName": "يورغن كلوب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg/500px-2022-07-21_Fu%C3%9Fball%2C_M%C3%A4nner%2CFreundschaftsspiel%2C_RB_Leipzig_-_FC_Liverpool_1DX_2243_by_Stepro_%28cropped%29_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب أرسنال الذي قاده للقب الدوري الإنجليزي دون أي هزيمة في موسم 2003-2004؟",
        "answer": "أرسين فينغر",
        "playerName": "أرسين فينغر",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Ars%C3%A8ne_Wenger_-_240422_192850_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Ars%C3%A8ne_Wenger_-_240422_192850_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب فرنسا الفائز بكأس العالم عام 2018؟",
        "answer": "ديدييه ديشامب",
        "playerName": "ديدييه ديشامب",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg/500px-Didier_Deschamps_France_v_Senegal_16_June_2026-519_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب منتخب الأرجنتين الفائز بكأس العالم عام 2022؟",
        "answer": "ليونيل سكالوني",
        "playerName": "ليونيل سكالوني",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Lionel_Scaloni_Argentina_v_Spain_19_July_2026-239_%28cropped%29.jpg/500px-Lionel_Scaloni_Argentina_v_Spain_19_July_2026-239_%28cropped%29.jpg"
      },
      {
        "points": 200,
        "question": "من كان مدرب بايرن ميونخ الذي قاده للفوز بستة ألقاب في عام 2020؟",
        "answer": "هانزي فليك",
        "playerName": "هانزي فليك",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/2022_Hansi_Flick_%28cropped%29.jpg/500px-2022_Hansi_Flick_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب ميلان الذي فاز بدوري أبطال أوروبا عام 1994 بعد الفوز على برشلونة برباعية نظيفة في النهائي؟",
        "answer": "فابيو كابيلو",
        "playerName": "فابيو كابيلو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Fabio_Capello_-_240422_181452_%28cropped%29.jpg/500px-25th_Laureus_World_Sports_Awards_-_Red_Carpet_-_Fabio_Capello_-_240422_181452_%28cropped%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب إيطاليا الفائز بكأس العالم عام 2006؟",
        "answer": "مارتشيلو ليبي",
        "playerName": "مارتشيلو ليبي",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Marcello_Lippi_at_China-Iran_press_conference_20190123.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب ألمانيا الغربية الفائز بكأس العالم عام 1990، بعدما فاز به لاعبًا عام 1974؟",
        "answer": "فرانز بيكنباور",
        "playerName": "فرانز بيكنباور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Franz_Beckenbauer_%281975%29.jpg/500px-Franz_Beckenbauer_%281975%29.jpg"
      },
      {
        "points": 400,
        "question": "من كان مدرب منتخب البرازيل الفائز بكأس العالم عام 1970؟",
        "answer": "ماريو زاغالو",
        "playerName": "ماريو زاغالو",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/M%C3%A1rio_Zagallo_1974.jpg/500px-M%C3%A1rio_Zagallo_1974.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب منتخب هولندا الفائز ببطولة أمم أوروبا عام 1988، وهو لقبه الكبير الوحيد؟",
        "answer": "رينوس ميشيلز",
        "playerName": "رينوس ميشيلز",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Koppen_Nederlandse_voetballers_Rinus_Michels%2C_Bestanddeelnr_254-9536_2.jpg/500px-Koppen_Nederlandse_voetballers_Rinus_Michels%2C_Bestanddeelnr_254-9536_2.jpg"
      },
      {
        "points": 600,
        "question": "من كان مدرب دينامو كييف الفائز بكأس الكؤوس الأوروبية عامي 1975 و1986؟",
        "answer": "فاليري لوبانوفسكي",
        "playerName": "فاليري لوبانوفسكي",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Valeri_Lobanovsky.jpg/500px-Valeri_Lobanovsky.jpg"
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
      },
      {
        "answer": "60 مليون يورو (نحو 51.2 مليون جنيه إسترليني)",
        "points": 200,
        "question": "كم بلغ الشرط الجزائي الذي دفعه مانشستر سيتي لضم إرلينغ هالاند من بوروسيا دورتموند عام 2022؟"
      },
      {
        "answer": "أستون فيلا",
        "points": 200,
        "question": "من أي نادٍ اشترى مانشستر سيتي جاك غريليش عام 2021 مقابل 100 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟"
      },
      {
        "answer": "بوروسيا دورتموند",
        "points": 200,
        "question": "من أي نادٍ انتقل جود بيلينغهام إلى ريال مدريد عام 2023 مقابل 103 ملايين يورو؟"
      },
      {
        "answer": "180 مليون يورو",
        "points": 200,
        "question": "كم بلغت قيمة انتقال كيليان مبابي من موناكو إلى باريس سان جيرمان، الذي تمت صفقته عام 2017 وأصبح ثاني أغلى انتقال في التاريخ؟"
      },
      {
        "answer": "بول بوغبا",
        "playerName": "بول بوغبا",
        "points": 400,
        "question": "من اللاعب الذي أعاده مانشستر يونايتد من يوفنتوس عام 2016 مقابل 105 ملايين يورو، رقم قياسي عالمي آنذاك؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Paul_Pogba_Cannes_2025.jpg/500px-Paul_Pogba_Cannes_2025.jpg"
      },
      {
        "answer": "120 مليون يورو",
        "points": 400,
        "question": "كم بلغ الشرط الجزائي الذي دفعه برشلونة لأتلتيكو مدريد عام 2019 لضم أنطوان غريزمان؟"
      },
      {
        "answer": "115 مليون يورو (97.5 مليون جنيه إسترليني)",
        "points": 400,
        "question": "كم دفع تشيلسي لإنتر ميلان عام 2021 لاستعادة روميلو لوكاكو، في أغلى عملية بيع في تاريخ الدوري الإيطالي آنذاك؟"
      },
      {
        "answer": "160 مليون يورو شاملة الإضافات",
        "points": 400,
        "question": "كم بلغت قيمة انتقال فيليبي كوتينيو من ليفربول إلى برشلونة في يناير 2018 شاملة الإضافات، ليصبح أغلى صفقة في تاريخ برشلونة؟"
      },
      {
        "answer": "آلان شيرر",
        "playerName": "آلان شيرر",
        "points": 600,
        "question": "من المهاجم الذي اشتراه نيوكاسل يونايتد من بلاكبيرن روفرز عام 1996 مقابل 15 مليون جنيه إسترليني، رقم قياسي عالمي آنذاك؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Alan_Shearer_2008.jpg"
      },
      {
        "answer": "دينيلسون",
        "playerName": "دينيلسون",
        "points": 600,
        "question": "من الجناح البرازيلي الذي اشتراه ريال بيتيس من ساو باولو عام 1998 مقابل نحو 21.5 مليون جنيه إسترليني، رقم قياسي عالمي آنذاك؟",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/CASA_ONZE_-_DENILSON_%28cropped%29.jpg/500px-CASA_ONZE_-_DENILSON_%28cropped%29.jpg"
      },
      {
        "answer": "كريستيان فييري",
        "playerName": "كريستيان فييري",
        "points": 600,
        "question": "من المهاجم الإيطالي الذي اشتراه إنتر ميلان من لاتسيو عام 1999 مقابل نحو 32 مليون جنيه إسترليني، رقم قياسي عالمي آنذاك؟",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/42/Christian_Vieri_%28cropped%29.jpg"
      },
      {
        "answer": "بارما",
        "points": 600,
        "question": "من أي نادٍ اشترى لاتسيو المهاجم هيرنان كريسبو عام 2000 مقابل نحو 35.5 مليون جنيه إسترليني، رقم قياسي عالمي آنذاك؟"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى أرسنال ديكلان رايس عام 2023 مقابل 105 ملايين جنيه إسترليني؟",
        "answer": "وست هام يونايتد"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى تشيلسي مويسيس كايسيدو عام 2023 مقابل 115 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "برايتون آند هوف ألبيون"
      },
      {
        "points": 200,
        "question": "كم دفع تشيلسي لبنفيكا في يناير 2023 لضم إنزو فرنانديز، أغلى صفقة في تاريخ الدوري الإنجليزي وقتها؟",
        "answer": "121 مليون يورو"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى مانشستر يونايتد الجناح أنتوني عام 2022 مقابل نحو 95 مليون يورو؟",
        "answer": "أياكس"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى مانشستر يونايتد كاسيميرو عام 2022 مقابل نحو 70 مليون جنيه إسترليني؟",
        "answer": "ريال مدريد"
      },
      {
        "points": 200,
        "question": "كم دفع برشلونة لبايرن ميونخ عام 2022 لضم روبرت ليفاندوفسكي؟",
        "answer": "45 مليون يورو"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى ريال مدريد أوريلين تشواميني عام 2022 مقابل نحو 80 مليون يورو؟",
        "answer": "موناكو"
      },
      {
        "points": 200,
        "question": "من أي نادٍ اشترى برشلونة رافينيا عام 2022 مقابل نحو 58 مليون يورو؟",
        "answer": "ليدز يونايتد"
      },
      {
        "points": 400,
        "question": "كم دفع ريال مدريد لتشيلسي عام 2019 لضم إيدن هازارد، قبل الإضافات؟",
        "answer": "100 مليون يورو"
      },
      {
        "points": 400,
        "question": "كم بلغت قيمة انتقال عثمان ديمبيلي من بوروسيا دورتموند إلى برشلونة عام 2017 قبل الإضافات؟",
        "answer": "105 ملايين يورو"
      },
      {
        "points": 400,
        "question": "كم دفع أتلتيكو مدريد لبنفيكا عام 2019 لضم جواو فيليكس، أغلى صفقة في تاريخ الناديين وقتها؟",
        "answer": "126 مليون يورو"
      },
      {
        "points": 400,
        "question": "كم دفع يوفنتوس لريال مدريد عام 2018 لضم كريستيانو رونالدو؟",
        "answer": "100 مليون يورو"
      },
      {
        "points": 400,
        "question": "كم دفع مانشستر يونايتد لليستر سيتي عام 2019 لضم هاري ماغواير، ليصبح أغلى مدافع في العالم وقتها؟",
        "answer": "80 مليون جنيه إسترليني"
      },
      {
        "points": 400,
        "question": "من أي نادٍ اشترى ليفربول الحارس أليسون بيكر عام 2018 مقابل نحو 66.8 مليون جنيه إسترليني؟",
        "answer": "روما"
      },
      {
        "points": 400,
        "question": "كم دفع ريال مدريد لتوتنهام عام 2013 لضم غاريث بيل، رقم قياسي عالمي آنذاك؟",
        "answer": "100 مليون يورو"
      },
      {
        "points": 400,
        "question": "من أي نادٍ اشترى ريال مدريد خاميس رودريغيز بعد تألقه في كأس العالم 2014 مقابل نحو 75 مليون يورو؟",
        "answer": "موناكو"
      },
      {
        "points": 600,
        "question": "من النجم الهولندي الذي انتقل من أياكس إلى برشلونة عام 1973 مقابل 6 ملايين غيلدر، رقم قياسي عالمي آنذاك؟",
        "answer": "يوهان كرويف",
        "playerName": "يوهان كرويف",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Johan_Cruijff_%281974%29.jpg/500px-Johan_Cruijff_%281974%29.jpg"
      },
      {
        "points": 600,
        "question": "من اللاعب الذي انتقل من فيورنتينا إلى يوفنتوس عام 1990 مقابل نحو 8 ملايين جنيه إسترليني، رقم قياسي عالمي أثار احتجاجات جماهير فيورنتينا؟",
        "answer": "روبرتو باجيو",
        "playerName": "روبرتو باجيو",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/4/4e/%D8%B1%D9%88%D8%A8%D8%B1%D8%AA%D9%88_%D8%A8%D8%A7%D8%AC%D9%88_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الفرنسي الذي انتقل من مارسيليا إلى ميلان عام 1992 مقابل نحو 10 ملايين جنيه إسترليني، رقم قياسي عالمي آنذاك؟",
        "answer": "جان بيير بابان",
        "playerName": "جان بيير بابان",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/PapinJP1997_%28cropped%29.jpg/500px-PapinJP1997_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من الجناح الإيطالي الذي اشتراه ميلان من تورينو عام 1992 مقابل نحو 13 مليون جنيه إسترليني، رقم قياسي عالمي آنذاك؟",
        "answer": "جانلويجي لينتيني",
        "playerName": "جانلويجي لينتيني",
        "playerImg": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Gianluigi_Lentini.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي اشتراه بلاكبيرن روفرز من نورويتش سيتي عام 1994 مقابل 5 ملايين جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "كريس ساتون",
        "playerName": "كريس ساتون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Sutton%2C_Chris.jpg/500px-Sutton%2C_Chris.jpg"
      },
      {
        "points": 600,
        "question": "من المهاجم الذي اشتراه ليفربول من نوتنغهام فورست عام 1995 مقابل 8.5 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "ستان كوليمور",
        "playerName": "ستان كوليمور",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Stan_Collymore%2C_July_2018-2.jpg/500px-Stan_Collymore%2C_July_2018-2.jpg"
      },
      {
        "points": 600,
        "question": "من المدافع الذي انتقل من وست هام يونايتد إلى ليدز يونايتد عام 2000 مقابل 18 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "ريو فرديناند",
        "playerName": "ريو فرديناند",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg/500px-Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg"
      },
      {
        "points": 600,
        "question": "من لاعب الوسط الأرجنتيني الذي اشتراه مانشستر يونايتد من لاتسيو عام 2001 مقابل 28.1 مليون جنيه إسترليني، رقم قياسي بريطاني آنذاك؟",
        "answer": "خوان سيباستيان فيرون",
        "playerName": "خوان سيباستيان فيرون",
        "playerImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Juan_Sebastian_Veron_2017.jpg/500px-Juan_Sebastian_Veron_2017.jpg"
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
        "points": 200,
        "question": "ما نتيجة نهائي كأس العالم 2018 بين فرنسا وكرواتيا؟",
        "answer": "فوز فرنسا 4-2"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2020 بين بايرن ميونخ وباريس سان جيرمان؟",
        "answer": "فوز بايرن ميونخ 1-0"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي يورو 2016 بين البرتغال وفرنسا؟",
        "answer": "فوز البرتغال 1-0 بعد الوقت الإضافي"
      },
      {
        "points": 200,
        "question": "ما نتيجة نصف نهائي كأس العالم 2014 بين ألمانيا والبرازيل في بيلو هوريزونتي؟",
        "answer": "فوز ألمانيا 7-1"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2005 بين ليفربول وميلان في إسطنبول؟",
        "answer": "التعادل 3-3، وفاز ليفربول بركلات الترجيح 3-2"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي يورو 2000 بين فرنسا وإيطاليا؟",
        "answer": "فوز فرنسا 2-1 بالهدف الذهبي في الوقت الإضافي"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي كوبا أمريكا 2015 بين تشيلي والأرجنتين؟",
        "answer": "التعادل 0-0، وفازت تشيلي بركلات الترجيح 4-1"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2011 بين برشلونة ومانشستر يونايتد في ويمبلي؟",
        "answer": "فوز برشلونة 3-1"
      },
      {
        "points": 600,
        "question": "ما نتيجة مباراة أوروغواي والبرازيل الحاسمة في كأس العالم 1950 في ملعب ماراكانا؟",
        "answer": "فوز أوروغواي 2-1"
      },
      {
        "points": 600,
        "question": "ما نتيجة نصف نهائي كأس العالم 1982 بين فرنسا وألمانيا الغربية في إشبيلية؟",
        "answer": "التعادل 3-3، وفازت ألمانيا الغربية بركلات الترجيح 5-4"
      },
      {
        "points": 600,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 1999 بين مانشستر يونايتد وبايرن ميونخ؟",
        "answer": "فوز مانشستر يونايتد 2-1"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي كأس العالم 2022 بين الأرجنتين وفرنسا؟",
        "answer": "التعادل 3-3، وفازت الأرجنتين بركلات الترجيح 4-2"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2023 بين مانشستر سيتي وإنتر ميلان؟",
        "answer": "فوز مانشستر سيتي 1-0"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي يورو 2024 بين إسبانيا وإنجلترا؟",
        "answer": "فوز إسبانيا 2-1"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2024 بين ريال مدريد وبوروسيا دورتموند؟",
        "answer": "فوز ريال مدريد 2-0"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي كأس العالم 2014 بين ألمانيا والأرجنتين؟",
        "answer": "فوز ألمانيا 1-0 بعد الوقت الإضافي"
      },
      {
        "points": 200,
        "question": "ما نتيجة مباراة مانشستر يونايتد وليفربول في أنفيلد بالدوري الإنجليزي في مارس 2023؟",
        "answer": "فوز ليفربول 7-0"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2017 بين ريال مدريد ويوفنتوس؟",
        "answer": "فوز ريال مدريد 4-1"
      },
      {
        "points": 200,
        "question": "ما نتيجة نهائي يورو 2012 بين إسبانيا وإيطاليا؟",
        "answer": "فوز إسبانيا 4-0"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي كأس العالم 2006 بين إيطاليا وفرنسا؟",
        "answer": "التعادل 1-1، وفازت إيطاليا بركلات الترجيح 5-3"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي كأس العالم 2002 بين البرازيل وألمانيا؟",
        "answer": "فوز البرازيل 2-0"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2010 بين إنتر ميلان وبايرن ميونخ؟",
        "answer": "فوز إنتر ميلان 2-0"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي دوري أبطال أوروبا 2008 بين مانشستر يونايتد وتشيلسي في موسكو؟",
        "answer": "التعادل 1-1، وفاز مانشستر يونايتد بركلات الترجيح 6-5"
      },
      {
        "points": 400,
        "question": "ما نتيجة مباراة بايرن ميونخ وبرشلونة في ربع نهائي دوري أبطال أوروبا 2020 في لشبونة؟",
        "answer": "فوز بايرن ميونخ 8-2"
      },
      {
        "points": 400,
        "question": "ما نتيجة إياب نصف نهائي دوري أبطال أوروبا 2019 بين أياكس وتوتنهام؟",
        "answer": "فوز توتنهام 3-2"
      },
      {
        "points": 400,
        "question": "ما نتيجة نهائي كوبا أمريكا 2021 بين الأرجنتين والبرازيل في ماراكانا؟",
        "answer": "فوز الأرجنتين 1-0"
      },
      {
        "points": 400,
        "question": "ما نتيجة مباراة الكلاسيكو بين ريال مدريد وبرشلونة في سانتياغو برنابيو في مايو 2009؟",
        "answer": "فوز برشلونة 6-2"
      },
      {
        "points": 600,
        "question": "ما نتيجة نهائي كأس العالم 1966 بين إنجلترا وألمانيا الغربية؟",
        "answer": "فوز إنجلترا 4-2 بعد الوقت الإضافي"
      },
      {
        "points": 600,
        "question": "ما نتيجة نهائي كأس العالم 1954 بين ألمانيا الغربية والمجر؟",
        "answer": "فوز ألمانيا الغربية 3-2"
      },
      {
        "points": 600,
        "question": "ما نتيجة نهائي يورو 1976 بين تشيكوسلوفاكيا وألمانيا الغربية؟",
        "answer": "التعادل 2-2، وفازت تشيكوسلوفاكيا بركلات الترجيح 5-3"
      },
      {
        "points": 600,
        "question": "ما نتيجة مباراة إنجلترا والمجر الودية الشهيرة في ويمبلي عام 1953؟",
        "answer": "فوز المجر 6-3"
      },
      {
        "points": 600,
        "question": "ما نتيجة إياب ربع نهائي دوري أبطال أوروبا 2004 بين ديبورتيفو لاكورونيا وميلان؟",
        "answer": "فوز ديبورتيفو لاكورونيا 4-0"
      },
      {
        "points": 600,
        "question": "ما نتيجة إياب ربع نهائي دوري أبطال أوروبا 2018 بين روما وبرشلونة؟",
        "answer": "فوز روما 3-0"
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
        "question": "صح أو خطأ: كان فيرينتس بوشكاش هدّاف كأس العالم 1954.",
        "answer": "خطأ: الهدّاف كان زميله في منتخب المجر ساندور كوتشيس برصيد 11 هدفًا"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: البرازيل هي المنتخب الوحيد الذي شارك في كل نسخ كأس العالم.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فازت إنجلترا ببطولة يورو 2020 على أرضها في ويمبلي.",
        "answer": "خطأ: فازت إيطاليا على إنجلترا بركلات الترجيح في النهائي"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: هبط يوفنتوس إلى الدرجة الثانية الإيطالية عام 2006 بسبب فضيحة الكالتشوبولي.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: لعب بيليه في أوروبا مع ريال مدريد في نهاية مسيرته.",
        "answer": "خطأ: لم يلعب بيليه في أوروبا أبدًا؛ لعب لسانتوس ثم نيويورك كوزموس"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فازت اليونان على البرتغال مرتين في يورو 2004: في مباراة الافتتاح وفي النهائي.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز رونالدو الظاهرة بدوري أبطال أوروبا مع ريال مدريد.",
        "answer": "خطأ: لم يفز رونالدو الظاهرة بدوري أبطال أوروبا أبدًا رغم لعبه لريال مدريد وميلان"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: دخلت المجر نهائي كأس العالم 1954 دون أي هزيمة في 31 مباراة متتالية، ثم خسرت النهائي.",
        "answer": "صح"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: لعب ألفريدو دي ستيفانو في كأس العالم مع الأرجنتين.",
        "answer": "خطأ: لم يلعب دي ستيفانو في كأس العالم أبدًا رغم لعبه للأرجنتين وكولومبيا وإسبانيا"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فاز ميشيل بلاتيني بكأس العالم مع فرنسا عام 1986.",
        "answer": "خطأ: لم يفز بلاتيني بكأس العالم؛ أفضل نتائجه المركز الثالث عام 1986، وفاز باليورو عام 1984"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فازت إسبانيا بيورو 2008 وكأس العالم 2010 ويورو 2012 على التوالي.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فاز كريستيانو رونالدو بدوري أبطال أوروبا مع مانشستر يونايتد وريال مدريد.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: حقق بايرن ميونخ السداسية عام 2020 بقيادة هانسي فليك.",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: إنتر ميلان عام 2010 هو أول نادٍ إيطالي يحقق الثلاثية (الدوري والكأس ودوري الأبطال).",
        "answer": "صح"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فاز نيمار بكأس العالم مع البرازيل.",
        "answer": "خطأ: لم يفز نيمار بكأس العالم أبدًا، وأفضل نتائجه المركز الرابع عام 2014"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فاز هاري كين بالدوري الإنجليزي الممتاز مع توتنهام.",
        "answer": "خطأ: لم يفز كين بالبريميرليغ مع توتنهام، ولقبه الدوري الأول كان مع بايرن ميونخ"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: فاز بيب غوارديولا بدوري أبطال أوروبا مدربًا لبرشلونة وبايرن ميونخ ومانشستر سيتي.",
        "answer": "خطأ: فاز به مع برشلونة ومانشستر سيتي، لكنه لم يفز به مع بايرن ميونخ"
      },
      {
        "points": 200,
        "question": "صح أو خطأ: تأهلت إيطاليا إلى كأس العالم 2018 في روسيا.",
        "answer": "خطأ: فشلت إيطاليا في التأهل لمونديال 2018 بعد خسارتها ملحق التصفيات أمام السويد"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: خسر فالنسيا نهائي دوري أبطال أوروبا عامين متتاليين: 2000 و2001.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: أنهى باير ليفركوزن موسم 2001-2002 وصيفًا في الدوري والكأس ودوري أبطال أوروبا.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: لقب ديبورتيفو لاكورونيا في الدوري الإسباني موسم 1999-2000 هو اللقب الوحيد في تاريخه.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز بوروسيا دورتموند بدوري أبطال أوروبا عام 1997 على حساب يوفنتوس.",
        "answer": "صح"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز ستيفن جيرارد بالدوري الإنجليزي الممتاز مع ليفربول.",
        "answer": "خطأ: لم يفز جيرارد بالبريميرليغ أبدًا، ولقب ليفربول الأول في عصر البريميرليغ جاء عام 2020 بعد اعتزاله"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز باولو مالديني بكأس العالم مع إيطاليا.",
        "answer": "خطأ: لم يفز مالديني بكأس العالم، وأقرب مرة كانت خسارة نهائي 1994 أمام البرازيل"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز لويس فيغو بدوري أبطال أوروبا مع برشلونة.",
        "answer": "خطأ: فاز فيغو بدوري الأبطال مع ريال مدريد عام 2002، لا مع برشلونة"
      },
      {
        "points": 400,
        "question": "صح أو خطأ: فاز رونالدينيو بدوري أبطال أوروبا مع ميلان.",
        "answer": "خطأ: فاز رونالدينيو بدوري الأبطال مع برشلونة عام 2006، لا مع ميلان"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فازت تشيكوسلوفاكيا بيورو 1976 بركلة بانينكا الشهيرة في ركلات الترجيح ضد ألمانيا الغربية.",
        "answer": "صح"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فاز لوتار ماتيوس بدوري أبطال أوروبا مع بايرن ميونخ.",
        "answer": "خطأ: لم يفز ماتيوس بدوري الأبطال أبدًا، وخسر نهائي 1999 الشهير أمام مانشستر يونايتد"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فاز يوهان كرويف بدوري أبطال أوروبا مدربًا لأياكس.",
        "answer": "خطأ: فاز كرويف مدربًا بكأس أوروبا مع برشلونة عام 1992، لا مع أياكس"
      },
      {
        "points": 600,
        "question": "صح أو خطأ: فاز ماركو فان باستن بكأس العالم مع هولندا.",
        "answer": "خطأ: لم يفز فان باستن بكأس العالم، ولقبه الكبير مع هولندا كان يورو 1988"
      }
    ]
  },
  {
    "icon": "🛡️",
    "id": "club-logos",
    "name": "شعارات أندية",
    "img": "https://freepnglogo.com/images/all_img/1732594212_real-madrid-logo-transparent-png.png?w=186",
    "questions": [
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ريال مدريد",
        "logoImg": "https://freepnglogo.com/images/all_img/1732594212_real-madrid-logo-transparent-png.png?w=186"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "برشلونة",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/500px-FC_Barcelona_%28crest%29.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "مانشستر يونايتد",
        "logoImg": "https://freepngimg.com/thumb/manchester_united/44951-manchester-united-logo.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ليفربول",
        "logoImg": "https://www.pikpng.com/pngl/b/510-5103864_logo-liverpool-fc-vector-liverpool-logo-clipart.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بايرن ميونخ",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/500px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "باريس سان جيرمان",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/500px-Paris_Saint-Germain_F.C..svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "يوفنتوس",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg/500px-Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ميلان",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Logo_of_AC_Milan.svg/500px-Logo_of_AC_Milan.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "إنتر ميلان",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/500px-FC_Internazionale_Milano_2021.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أرسنال",
        "logoImg": "https://static.vecteezy.com/system/resources/previews/066/118/595/non_2x/arsenal-fc-logo-transparent-background-football-club-icon-digital-download-free-png.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "تشيلسي",
        "logoImg": "https://sagfutbol.com/images/clubs/inglaterra/chelsea.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "مانشستر سيتي",
        "logoImg": "https://static.vecteezy.com/system/resources/previews/066/118/641/non_2x/manchester-city-fc-badge-logo-transparent-background-football-club-icon-digital-download-free-png.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بوروسيا دورتموند",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Borussia_Dortmund_logo.svg/500px-Borussia_Dortmund_logo.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أتلتيكو مدريد",
        "logoImg": "https://www.pngitem.com/pimgs/m/192-1927886_atletico-madrid-hd-logo-png-logo-atletico-madrid.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أياكس",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_AFC_Ajax_%281928-1991%2C_2025-%29.png/500px-Logo_AFC_Ajax_%281928-1991%2C_2025-%29.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بورتو",
        "logoImg": "https://www.vhv.rs/dpng/d/567-5674342_fc-porto-logo-png-transparent-png.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بنفيكا",
        "logoImg": "https://www.clipartmax.com/png/full/182-1829085_benfica-fc-logo-vector-free-download-s-l-benfica.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "سلتيك",
        "logoImg": "https://imgs.fubo.tv/s/gracenote/assets/GNLZZGG00338WHH.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "رينجرز",
        "logoImg": "https://www.seekpng.com/png/detail/178-1781607_rangers-fc-logo-png.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "نابولي",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/SSC_Napoli_2025_%28white_and_azure%29.svg/500px-SSC_Napoli_2025_%28white_and_azure%29.svg.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "روما",
        "logoImg": "https://ball1stic.com/cdn/shop/collections/roma_logo_max_fit_transparent.png?v=1751671657&width=1500"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "توتنهام هوتسبير",
        "logoImg": "https://flyclipart.com/thumb2/tottenham-hotspur-soccer-football-tottenham-350555.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "نيوكاسل يونايتد",
        "logoImg": "https://e7.pngegg.com/pngimages/646/30/png-clipart-new-castle-united-logo-newcastle-united-logo-icons-logos-emojis-football.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "وست هام يونايتد",
        "logoImg": "https://cdn.freebiesupply.com/logos/thumbs/2x/west-ham-united-fc-1-logo.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "إشبيلية",
        "logoImg": "https://footballday.dk/wp-content/uploads/2026/01/sevilla-fc-seeklogo.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "فالنسيا",
        "logoImg": "https://www.pngitem.com/pimgs/m/26-269858_valencia-cf-logo-png-transparent-png.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "باير ليفركوزن",
        "logoImg": "https://e7.pngegg.com/pngimages/411/413/png-clipart-bayer-04-leverkusen-dream-league-soccer-bundesliga-uefa-champions-league-football-text-sport.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "لايبزيغ",
        "logoImg": "https://cdn.freebiesupply.com/logos/thumbs/2x/red-bull-leipzig-logo.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "مارسيليا",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Olympique_de_Marseille_2026_logo.svg/500px-Olympique_de_Marseille_2026_logo.svg.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ليون",
        "logoImg": "https://match-worn-shirt-storyblok.imgix.net/1080x1350/8b2b09ed5c/olympique-lyonnais.png?auto=format%2Ccompress&h=1000&fit=crop"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "آيندهوفن",
        "logoImg": "https://www.rscommunications.nl/wp-content/uploads/2026/09/PSV-logo.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "سبورتينغ لشبونة",
        "logoImg": "https://image.pngaaa.com/96/3694096-middle.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "نوتنغهام فورست",
        "logoImg": "https://spng.pngfind.com/pngs/s/221-2212758_nottingham-forest-ndash-wikipedia-nottingham-forest-logo-png.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أستون فيلا",
        "logoImg": "https://static.betbrain.com/s-images/participants/enetpulse/logos/10252_LOGO_SVG.svg"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "إيفرتون",
        "logoImg": "https://tudosobrepaulista.com.br/wp-content/uploads/tsp-escudos/mundo-everton-football-club.png?v=1796180607"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ليدز يونايتد",
        "logoImg": "https://image.pngaaa.com/655/2044655-middle.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "غلطة سراي",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Galatasaray_S.K._Logo_2026_5-stars.svg/500px-Galatasaray_S.K._Logo_2026_5-stars.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "فنربخشة",
        "logoImg": "https://www.freepnglogos.com/uploads/fenerbahce-logo-png/fenerbahce-amblemi-png-4.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بشكتاش",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/BesiktasJK-Logo.svg/500px-BesiktasJK-Logo.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أولمبياكوس",
        "logoImg": "https://www.ogol.com.br/img/logos/equipas/136_imgbank_1687267606.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "باناثينايكوس",
        "logoImg": "https://logopngsvg.com/download/98709/png/"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "كلوب بروج",
        "logoImg": "https://footbar.com/cdn/shop/t/52/assets/club-logo-club-brugge.png?v=26784962193801835861794586578"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أندرلخت",
        "logoImg": "https://images.seeklogo.com/logo-png/21/1/rsc-anderlecht-logo-png_seeklogo-218346.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "فينورد",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Feyenoord_logo_since_2024.svg/500px-Feyenoord_logo_since_2024.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "شالكه",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/FC_Schalke_04_Logo.svg/500px-FC_Schalke_04_Logo.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "هامبورغ",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Hamburger_SV_logo.svg/500px-Hamburger_SV_logo.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "أتلتيك بيلباو",
        "logoImg": "https://e7.pngegg.com/pngimages/604/236/png-clipart-athletic-bilbao-dream-league-soccer-copa-del-rey-real-madrid-c-f-athletic-bilbao-emblem-sport.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ريال سوسيداد",
        "logoImg": "https://www.pngplay.com/wp-content/uploads/13/Real-Sociedad-Transparent-PNG.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "الهلال",
        "logoImg": "https://www.pngmart.com/files/22/Al-Hilal-FC-PNG-Pic.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "إنتر ميامي",
        "logoImg": "https://image.pngaaa.com/302/4972302-middle.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "بوكا جونيورز",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e3/Boca_Juniors_logo18.svg/500px-Boca_Juniors_logo18.svg.png"
      },
      {
        "points": 200,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "فلامنغو",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Clube_de_Regatas_do_Flamengo_logo.svg/500px-Clube_de_Regatas_do_Flamengo_logo.svg.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "لاتسيو",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Lazio_through_the_ages_2025.jpg/500px-Lazio_through_the_ages_2025.jpg"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "فيورنتينا",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg/500px-ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "موناكو",
        "logoImg": "https://images.seeklogo.com/logo-png/31/1/monaco-logo-png_seeklogo-317400.png"
      },
      {
        "points": 400,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "وولفرهامبتون واندررز",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c9/Wolverhampton_Wanderers_FC_crest.svg/500px-Wolverhampton_Wanderers_FC_crest.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "ستيوا بوخارست",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Fcsb-logo.svg/500px-Fcsb-logo.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "النجم الأحمر بلغراد",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/en/thumb/c/c2/Red_Star_Belgrade_crest.svg/500px-Red_Star_Belgrade_crest.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "دينامو كييف",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Futbolny_Klub_Dynamo_Kyiv_logo.svg/500px-Futbolny_Klub_Dynamo_Kyiv_logo.svg.png"
      },
      {
        "points": 600,
        "question": "شعار أي نادٍ هذا؟",
        "answer": "سانت إتيان",
        "logoImg": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/St_Etienne_Stade_Geoffroy_Guichard.jpg/500px-St_Etienne_Stade_Geoffroy_Guichard.jpg"
      }
    ]
  }
];
