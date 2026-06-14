import { Product } from '../types';

export const initialProducts: Product[] = [
  {
    id: "1",
    sku: "RH-KIT-001",
    name: {
      en: "Reinheit Personal Care Kit",
      de: "Reinheit Premium Pflege-Set",
      ar: "مجموعة العناية الفاخرة المتكاملة"
    },
    tagline: {
      en: "Complete 4-step skin and hair preservation ritual.",
      de: "Komplettes 4-stufiges Ritual für Haut und Haar.",
      ar: "طقوس كاملة من 4 خطوات لصيانة ألياف الشعر وخلايا الجلد."
    },
    category: "kit",
    price: 129.00,
    originalPrice: 155.00,
    rating: 4.9,
    reviewsCount: 148,
    image: "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop",
    imageGallery: [
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556229174-5e42a09e45af?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 24,
    isBestseller: true,
    size: "4 x Full Sizes",
    ingredients: {
      en: "Synergistic set containing Reinheit Shampoo (250ml), Skin Lotion (200ml), Sun Cream SPF 50+ (50ml), and Deodorant (75ml). Free of synthetic fillers.",
      de: "Synergistisches Set bestehend aus Reinheit Shampoo (250ml), Skin Lotion (200ml), Sonnencreme LSF 50+ (50ml) und Deodorant (75ml). Frei von synthetischen Füllstoffen.",
      ar: "مجموعة تآزرية تحتوي على شامبو راينهايت (250 مل)، لوشن البشرة (200 مل)، كريم حماية من الشمس SPF 50+ (50 مل)، ومزيل العرق (75 مل). خالٍ تماماً من الحشو الكيميائي."
    },
    ingredientsList: {
      en: ["Glacier Spring Water", "Pure Panthenol", "Prebiotic Inulin", "Broad-Spectrum UV Blockers", "Mineral Magnesium Compounds", "Organic Aloe Barbadensis Leaf Juice"],
      de: ["Gletscherquellwasser", "Reines Panthenol", "Präbiotisches Inulin", "Breitband-UV-Filter", "Mineralische Magnesium-Verbindungen", "Bio Aloe Barbadensis Blattsaft"],
      ar: ["مياه الينابيع الجليدية النهرية", "بانثينول طبيعي نقي", "الإينولين المعزز للميكروبيوم", "مرشحات الشمس واسعة النطاق", "مركبات المغنيسيوم المعدنية الطبيعية", "عصير أوراق الألوفيرا العضوي النقي"]
    },
    usage: {
      en: "Morning: Cleanse with Shampoo, apply Lotion, and finish with SPF 50+ for protection. Afternoon/Evening: Apply Deodorant and reapply Lotion after cleansing to lock in restorative moisture.",
      de: "Morgens: Haar mit Shampoo reinigen, Lotion auftragen und mit LSF 50+ abschließen. Nachmittags/Abends: Deodorant auftragen und Lotion nach Bedarf erneut anwenden, um die Feuchtigkeitsbarriere zu stärken.",
      ar: "صباحاً: اغسل الشعر بالشامبو الطبيعي، ثم وزع لوشن تجديد الأدمة، واختم بكريم الشمس الواقي SPF 50+. مساءً: استخدم مزيل العرق وأعد توزيع اللوشن المغذي للاستشفاء العميق."
    },
    benefits: {
      en: [
        "Saves over 15% compared to purchasing items individually",
        "Provides a complete, clinically cohesive daily hygiene regime",
        "Includes luxurious custom-designed recyclable cotton storage box",
        "Addresses hydration, cellular defense, and freshness in high compatibility"
      ],
      de: [
        "Sparen Sie über 15% im Vergleich zum Einzelkauf",
        "Bietet eine vollständige, klinisch abgestimmte tägliche Pflegeroutine",
        "Inklusive luxuriöser, recycelbarer Aufbewahrungs-Box aus Bio-Baumwolle",
        "Deckt Feuchtigkeitsversorgung, Hautschutz und langanhaltende Frische ab"
      ],
      ar: [
        "يوفر أكثر من 15% من السعر الإجمالي مقارنة بشراء السلع منفردة",
        "يمد البشرة والشعر بنظام حيوية متكامل ومتوافق جلدياً بشكل منسق",
        "يشتمل على عبوة تخزين فاخرة مصممة من القطن العضوي الألماني القابل لإعادة التدوير",
        "يضمن أعلى حماية للرطوبة، الدفاع الخلوي ضد الشمس، والانتعاش الطبيعي للأبطين"
      ]
    },
    description: {
      en: "The definitive skin and hair health architecture designed by Bavarian experts. By integrating our active clinical formulas into a daily step-by-step ritual, we ensure the complete barrier resilience of your skin, keeping it shielded against pollution and environmental UV stress while locking in deeply purified alpine glacier hydration.",
      de: "Die ultimative Gesundheitsarchitektur für Haut und Haar, entwickelt von bayerischen Experten. Durch die Integration unserer klinischen Wirkstoffformeln in ein tägliches Pflegeritual wird die Barrierefunktion der Haut gestärkt - geschützt vor Umweltbelastungen und oxidativem UV-Stress, intensiv genährt mit Bergwasser.",
      ar: "البنية المتكاملة لصحة البشرة والشعر المصممة بدقة الخبراء البافاريين. من خلال دمج تركيباتنا الطبية الفعالة في روتين يومي متناسق، نضمن لك حماية تامة لحائل الأدمة، مما يجعل بشرتك محصنة ضد التلوث والتوترات البيئية الناتجة عن الأشعة فوق البنفسجية."
    }
  },
  {
    id: "2",
    sku: "RH-SHA-002",
    name: {
      en: "Alpine Revitalizing Shampoo",
      de: "Alpen-Aktivierungsshampoo",
      ar: "شامبو جبال الألب المنشط"
    },
    tagline: {
      en: "Energizing hair follicle wash infused with mineral glacial water.",
      de: "Aktivierende Haarfollikelpflege mit reinem Alpengletscherwasser.",
      ar: "غسول منشط لبصيلات وجذور الشعر غني بنقاء مياه جبال الألب"
    },
    category: "hair",
    price: 24.00,
    originalPrice: 28.00,
    rating: 4.8,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
    imageGallery: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 120,
    isBestseller: false,
    size: "250ml e",
    ingredients: {
      en: "Glacial alpine minerals, natural caffeine extracts, and mild amino-acid surfactants that cleanse without stripping natural lipids. Sulfates & silicones free.",
      de: "Alpine Gletschermineralien, natürliches Koffein und milde Aminosäure-Tenside, die sanft reinigen ohne Lipide zu entziehen. Frei von Sulfaten und Silikonen.",
      ar: "معادن جبال الألب الجليدية، الكافيين الطبيعي المركز وعناصر تنظيف دقيقة تعتمد على الأحماض الأمينية دون تجريد فروة الرأس من زيوتها المقاومة للجفاف. خلو تام من الكبريتات والسيليكون."
    },
    ingredientsList: {
      en: ["Alpine Glacier Water", "Caffeine", "Coco-Glucoside", "Zingiber Officinale Root Extract", "Hydrolyzed Wheat Protein", "Panthenol"],
      de: ["Gletscherwasser", "Koffein", "Coco-Glucoside (Milde Tenside)", "Ingwerextrakt", "Weizenprotein", "Panthenol"],
      ar: ["مياه جبال الألب الجليدية", "كافيين نقي منشط", "كوكو غلوكوسايد (منظف لطيف للغاية)", "مستخلص الزنجبيل العضوي", "بروتينات القمح المتحللة للتغذية", "بانثينول مهدئ"]
    },
    usage: {
      en: "Massage into wet scalp, leave for 2 minutes to let the natural caffeine stimulate hair follicles, then rinse thoroughly with lukewarm water.",
      de: "In die nasse Kopfhaut einmassieren, 2 Minuten einwirken lassen, damit das Koffein die Haarfollikel stimulieren kann, dann gründlich ausspülen.",
      ar: "دلك كمية معتدلة على فروة رأسك وهي رطبة، اتركه لمدة دقيقتين ليتغلغل الكافيين في البصيلات لتنشيطها، ثم اشطفه جيداً بالماء الفاتر."
    },
    benefits: {
      en: [
        "Reduces non-pathological hair thinning and root weaknesses",
        "Stimulates peripheral microcirculation to support healthy hair cycles",
        "Soothes dry, flaky, or highly sensitive scalp itching",
        "Provides rich, light natural weightless volume with silk shine"
      ],
      de: [
        "Reduziert Haarausdünnung und stärkt die Haarwurzel spürbar",
        "Fördert die Mikrozirkulation für gesundes Haarwachstum",
        "Beruhigt trockene, juckende oder schuppige Kopfhaut",
        "Verleiht natürliches Volumen und natürlichen Seidenglanz"
      ],
      ar: [
        "يقلل بنسبة كبيرة من تساقط الشعر غير المرضي ويقوي الروابط الداخلية للجذور",
        "ينشط الدورة الدموية الصغرى لفروة الرأس لدعم دورة نمو صحية ومتسقة",
        "يهدئ ويخفف الحكة والقشور في فروة الرأس الحساسة أو الجافة",
        "يمنح الشعر حجماً وكثافة طبيعية غنية دون إثقاله بالسيليكون"
      ]
    },
    description: {
      en: "Formulated specifically to address root thinning and chemical residues on sensitive scalps. Reinheit Alpine Revitalizing Shampoo cleanses with utmost biome safety, infusing the hair fiber with natural plant proteins and caffeine, restoring natural thickness and high luster directly from the core.",
      de: "Speziell entwickelt für juckende Kopfhaut und schwache Haarwurzeln. Unser Alpen-Aktivierungsshampoo reinigt mit maximaler biologischer Sicherheit, stärkt die Haarfaser mit natürlichen Proteinen und Koffein, für mehr Dicke und vitale Fülle direkt aus der bayerischen Natur.",
      ar: "تم تصميمه خصيصاً للتخلص من رواسب الشامبو التجاري الكيميائي وضعف الجذور. ينظف شامبو جبال الألب المنشط فروة الرأس بأعلى درجات الأمان البيولوجي الممكنة، ويعمل على مد ألياف الشعر بالطاقة الطبيعية."
    }
  },
  {
    id: "3",
    sku: "RH-SUN-003",
    name: {
      en: "SPF 50+ Sun Cream",
      de: "Sonnenschutzcreme LSF 50+",
      ar: "واقي شمس SPF 50+"
    },
    tagline: {
      en: "Hypoallergenic broad-spectrum facial shielding cream.",
      de: "Hypoallergener Breitband-Gesichtsschutz für sensible Haut.",
      ar: "درع وقاية للوجه واسع النطاق ومضاد للحساسية للوقاية المثالية"
    },
    category: "sun",
    price: 32.00,
    originalPrice: 36.00,
    rating: 4.9,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop",
    imageGallery: [
      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 85,
    isBestseller: true,
    size: "50ml e",
    ingredients: {
      en: "Highly stable UVA/UVB mineral-based filters and niacinamide. Zero white cast, zero sticky reside, designed for all types including reactive, allergy-prone skin.",
      de: "Hochstabile mineralische UVA/UVB-Breitbandfilter und Niacinamid. Hinterlässt keine weißen Rückstände oder ein klebriges Gefühl. Ideal für hochreaktive Allergikerhaut.",
      ar: "مرشحات أثيرية معدنية لحجب الأشعة فوق البنفسجية الطويلة والمتوسطة شديدة الثبات مع النياسيناميد المغذي. خلو تام من الأثر الأبيض، خلو من الملمس الدهني اللزج."
    },
    ingredientsList: {
      en: ["Zinc Oxide (Non-Nano)", "Titanium Dioxide", "Niacinamide (Vitamin B3)", "Tocopherol (Pure Vitamin E)", "Bisabolol", "Hyaluronic Acid"],
      de: ["Zinkoxid (Non-Nano)", "Titaniumdioxid", "Niacinamid (Vitamin B3)", "Tocopherol (Reines Vitamin E)", "Bisabolol", "Hyaluronsäure"],
      ar: ["أكسيد الزنك غير النانوي الآمن", "ثاني أكسيد التيتانيوم", "نياسيناميد (فيتامين B3)", "توكوفيرول (فيتامين E نقي)", "بيسابولول مهدئ للبشرة", "حمض الهيالورونيك لترطيب عميق"]
    },
    usage: {
      en: "Dot liberally on clean dry face 15 minutes before stepping out into the sun. Reapply every 3 to 4 hours under prolonged direct sunlight exposure.",
      de: "Morgens 15 Minuten vor dem Sonnenkontakt großzügig auf das gereinigte, trockene Gesicht auftragen. Bei starker Sonnenstrahlung alle 3-4 Stunden nachcremen.",
      ar: "وزع بضع قطرات بسخاء على بشرة وجهك النظيفة والجافة قبل الخروج للشمس بـ 15 دقيقة، وأعد التوزيع كل 3 إلى 4 ساعات في حالة التعرض المباشر المستمر."
    },
    benefits: {
      en: [
        "Broad-spectrum shielding prevents premature cellular aging and spots",
        "Unprecedented non-sticky fluid matte finish that doubles as make-up base",
        "Includes Vitamin B3 / Niacinamide to soothe redness and even tone",
        "Eco-safe formula, reef-friendly, and non-comedogenic (won't clog pores)"
      ],
      de: [
        "Zuverlässiger Breitbandschutz blockiert UVA und UVB-Strahlen",
        "Ultraleichte, nicht-fettende Konsistenz perfekt als Make-up Unterlage",
        "Mit Vitamin B3 zur sichtbaren Reduzierung von Rötungen und Pigmenten",
        "Korallenfreundlich (Reef-safe), mineralisch und verstopft nicht die Poren"
      ],
      ar: [
        "درع واسع النطاق يمنع الشيخوخة الخلوية المبكرة وجفاف البشرة وظهور البقع الداكنة",
        "ملمس سائل غير دهني يمنحك لمسة غير لامعة، مثالي كأساس رائع قبل المكياج",
        "يحتوي على فيتامين B3 / النياسيناميد لتفتيح البشرة وتقليل الاحمرار والتهيجات",
        "تركيبة صديقة للبيئة والبحار، لا تسد المسام على الإطلاق ومقاومة للرطوبة"
      ]
    },
    description: {
      en: "An advanced dermatology-grade barrier shield. Reinheit SPF 50+ Sun Cream contains our unique mineral compound array that creates a physical micro-mirror on the skin, repelling harmful rays without relying on irritating chemical sunscreen agents. Lightweight, skin-matching, and protective in intense climates.",
      de: "Ein hochmoderner Schutzschild dermatologischer Güte. Unsere Sonnencreme LSF 50+ bildet mit mineralischen Mikrokristallen einen unsichtbaren Reflektor auf der Haut, der schädliche Strahlung zurückwirft – ohne hautirritierende chemische Filter. Perfekt für empfindliche und reaktive Haut.",
      ar: "درع وقاية متطور بمستوى طبي للبشرة الحساسة المعرضة للالتهاب من الشمس. يحتوي واقي شمس راينهايت SPF 50+ على جزيئات معدنية تشكل مرآة مجهرية لطيفة تعكس مسارات الأشعة الضارة دون اللجوء للمواد الكيميائية الشديدة."
    }
  },
  {
    id: "4",
    sku: "RH-DEO-004",
    name: {
      en: "Mineral Refreshment Deodorant",
      de: "Mineral-Frische Deoroller",
      ar: "مزيل عرق المعادن المنعشة"
    },
    tagline: {
      en: "Aluminum-free biome-friendly pure roll-on deodorant.",
      de: "Aluminiumfreier, mikrobiomschonender Deoroller mit Silberionen.",
      ar: "مزيل عرق طبي رول-أون خالٍ تماماً من الألومنيوم ويحترم بكتيريا الجلد النافعة"
    },
    category: "deodorant",
    price: 18.00,
    originalPrice: 22.00,
    rating: 4.7,
    reviewsCount: 74,
    image: "https://images.unsplash.com/photo-1615396879814-490192a8643d?q=80&w=600&auto=format&fit=crop",
    imageGallery: [
      "https://images.unsplash.com/photo-1615396879814-490192a8643d?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 145,
    isBestseller: false,
    size: "75ml e",
    ingredients: {
      en: "Natural mineral potassium salt, sage water, and silver citrate. Disinfects safely without blocking sweat glands or introducing aluminum toxins.",
      de: "Natürliche Mineralsalze, Salbeiwasser und Silbercitrat. Hemmt Gerüche ohne die Schweißdrüsen zu verstopfen. Absolut frei von Aluminiumsalzen.",
      ar: "أملاح البوتاسيوم المعدنية الطبيعية ومستخلص الميرمية العضوي وسترات الفضة. يمنع تشكل الروائح الكريهة بتأثير آمن دون سد الغدد النكافية أو إدخال سموم الألومنيوم."
    },
    ingredientsList: {
      en: ["Potassium Alum (Natural mineral crystal)", "Salvia Officinalis Leaf Water", "Silver Citrate", "Zinc Ricinoleate", "Glycerin", "Allantoin"],
      de: ["Potassium Alum (Natürlicher Mineralkristall)", "Salbeiwasser", "Silbercitrat", "Zink-Ricinoleat", "Biologisches Glycerin", "Allantoin"],
      ar: ["شث البوتاسيوم (بلورات معدنية طبيعية)", "مياه أوراق الميرمية العضوية", "سترات الفضة المطهرة", "ريسينوليات الزنك الطبيعي", "جليسيرين نباتي مغذي", "آلانتوين مهدئ للجلد وضد الاسمرار"]
    },
    usage: {
      en: "Appy carefully to clean dry underarm skin after showering. Give it 30 seconds to air-dry before wearing clothes.",
      de: "Nach dem Duschen sanft und gleichmäßig auf die gereinigte, trockene Haut unter den Achseln auftragen. Vor dem Anziehen kurz trocknen lassen.",
      ar: "مرر الأسطوانة بلطف على بشرة الإبطين النظيفة والجافة تماماً بعد الاستحمام. اتركه لمدة 30 ثانية ليجف طبيعياً قبل ارتداد الملابس لتجنب بقع النسيج."
    },
    benefits: {
      en: [
        "Provides clinically proven 24-hour protection against odor-causing bacteria",
        "Zero percent aluminum chlorohydrate, alcohol, or artificial colorants",
        "Formulated with sage extract which naturally shrinks pore sweat rate",
        "Includes skin-calming allantoin to heal razor burns or skin irritation"
      ],
      de: [
        "Klinisch bestätigter 24-Stunden-Schutz ohne Geruchsbakterien",
        "Enthält keinerlei Aluminiumchlorhydrat, Alkohol oder künstliche Duftstoffe",
        "Salbeiextrakt vermindert auf natürliche Weise übermäßige Schweißbildung",
        "Allantoin beruhigt gereizte Achselhaut, z.B. nach der Rasur"
      ],
      ar: [
        "يوفر حماية مثبتة سريرياً لمدة 24 ساعة ضد البكتيريا المسببة للروائح في الأبطين",
        "خالٍ بنسبة 100% من كلوروهيدرات الألومنيوم، الكحول، والمطيبات الكيميائية المسببة للاسمرار",
        "يحتوي على مستخلص أوراق الميرمية الذي يساعد طبيعياً على إبقاء المنطقة تحت السيطرة",
        "مُزود بالآلانتوين المهدئ المجدد للجلد لعلاج التهابات شفرات الحلاقة مباشرة"
      ]
    },
    description: {
      en: "A botanical-mineral defense paradigm. Designed under Munich's medicinal quality codes, Reinheit Mineral Deodorant uses natural silver ions to neutralize the bacterial breakdown that causes odor, while respecting the natural thermoregulation process. Zero staining on fibers.",
      de: "Ein zukunftsweisendes Schutz-Prinzip auf Pflanzen- und Mineralbasis. Unser Deoroller neutralisiert geruchsbildende Bakterien langanhaltend durch reine Silberionen, ohne den lebenswichtigen Schweißfluss thermisch zu blockieren. Hinterlässt keine Flecken auf Textilien.",
      ar: "مفهوم متطور للدفاع الطبيعي والنباني للأبطين. تم تركيبه تحت قوانين جودة الطب بميونيخ، يستخدم مزيل عرق جزيئات الفضة والزنك العضوية للقضاء على جذور الروائح مع الحفاظ على التنفس الطبيعي والذاتي للمسام دون تصبغ الملابس."
    }
  },
  {
    id: "5",
    sku: "RH-LOT-005",
    name: {
      en: "Hydration-Bound Skin Lotion",
      de: "Hydratisierende Hautlotion",
      ar: "لوشن البشرة المغذي فائق الترطيب"
    },
    tagline: {
      en: "Long-term cellular moisturizing milk for dry skin barrier.",
      de: "Langzeit-Hydratationsmilch für empfindliche und trockene Haut.",
      ar: "حليب ترطيب وبناء خلايا طويل الأمد ومقاوم للجفاف للجلد المتهيج"
    },
    category: "body",
    price: 28.00,
    originalPrice: 32.00,
    rating: 4.8,
    reviewsCount: 88,
    image: "https://images.unsplash.com/photo-1556229174-5e42a09e45af?q=80&w=600&auto=format&fit=crop",
    imageGallery: [
      "https://images.unsplash.com/photo-1556229174-5e42a09e45af?q=80&w=600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608248597481-496100c8c836?q=80&w=600&auto=format&fit=crop"
    ],
    stock: 95,
    isBestseller: false,
    size: "200ml e",
    ingredients: {
      en: "High-density skin-identical ceramides and d-panthenol. Locks moisture deep in the stratum corneum for up to 48 hours. Perfume-free.",
      de: "Hautidentische High-Tech Ceramide und reines D-Panthenol. Speichert Feuchtigkeit bis zu 48 Stunden tief in der Epidermis. Komplett geruchsneutral.",
      ar: "سيراميدات غنية مطابقة لخلايا الجلد وبانثينول D المنشط. يحجز الرطوبة العميقة في جدار خلايا الجلد السطحي لمدة تصل إلى 48 ساعة كاملة. خلو من العطور."
    },
    ingredientsList: {
      en: ["Aqua (Purified Alpine glacier flow)", "Ceramide NP", "Ceramide AP", "Panthenol (Vitamin B5)", "Squalane (Organic Olive derived)", "Butyrospermum Parkii Butter (Shea Butter)"],
      de: ["Gletscherquellwasser", "Ceramid NP", "Ceramid AP", "Panthenol (Vitamin B5)", "Oliven-Squalon", "Sheabutter (Bio)"],
      ar: ["مياه نقية بافارية عذبة", "سيراميد NP المعزز لحائل الجلد", "سيراميد AP لإعادة المرونة للجلد", "بانثينول مهدئ لبشرة الوجه والأطراف", "السكوالين العضوي المستخلص من ثمر الزيتون", "زبدة الشيا العضوية الفاخرة للنعومة"]
    },
    usage: {
      en: "Smooth generously onto dry body areas after showering or whenever experiencing tightness or environmental dehydration. Massage until absorbed.",
      de: "Nach dem Duschen oder bei Spannungsgefühl großzügig auf den gesamten Körper auftragen und sanft einmassieren, bis die Lotion vollständig eingezogen ist.",
      ar: "وزع كميات معقولة على بشرة الأطراف والجسد والجبهة بعد الاستحمام مباشرة أو عند الشعور بخشونة أو جفاف. دلك بلطف حتى تمتص تماماً."
    },
    benefits: {
      en: [
        "Repairs and fortifies compromised outer lipid cellular barriers",
        "Clinically proven 48-hour continuous epidermal hydration lock-in",
        "Includes natural olive squalane to soften scaly texture and roughness",
        "Absorbs in 10 seconds empty-feeling non-greasy luxury formulation"
      ],
      de: [
        "Repariert und stärkt ein strapaziertes biomimetisches Lipidnetz",
        "Klinisch getestete 48-Stunden-Feuchtigkeitsspeicherung in der Haut",
        "Verfeinert raue Ellbogen und schuppige Hautpartien durch edles Squalan",
        "Zieht in Sekunden ein – schwereloses, reichhaltiges Pflege-Erlebnis"
      ],
      ar: [
        "يصلح ويقوي الحائل الدهني التالف المسؤول عن حماية البشرة من السموم الخارجية",
        "ترطيب خلوي متواصل مثبت سريرياً يدوم 48 ساعة متواصلة في المسامات",
        "مُدعم بالسكوالين النباتي المعالج للتجاعيد السطحية والخشونة المزعجة",
        "يمتصه الجلد خلال 10 ثوانٍ فقط، ويمنحك نعومة حريرية مخملية فخمة للغاية دون ملمس دهني"
      ]
    },
    description: {
      en: "A restorative barrier therapy formulation. Reinheit Hydration-Bound Skin Lotion infuses vital squalane and twin ceramides (NP and AP) to seal cellular cracks and bind moisture immediately, returning extremely dry or compromised epidermis to an exceptionally supple state.",
      de: "Eine reparierende Barrieretherapie für Ihren Körper. Unsere hautidentische Lotion kombiniert pflanzliches Squalan mit Zweifach-Ceramiden (NP und AP), um mikrofeine Lücken im Lipidnetz sofort zu schließen und den Feuchtigkeitshaushalt tiefenwirksam zu regulieren.",
      ar: "علاج حائل متطور للبشرة المتضررة. يغذي لوشن راينهايت فائق الترطيب الخلايا المجهرية بالسيراميد المزدوج والسكوالين النقي لمنع تبخر جزيئات المياه وتشققات الجلد الجاف، مما يعيد المرونة والاشراق لكافة أنحاء الجسد."
    }
  }
];

export const initialCoupons = [
  { code: "REINHEIT10", discountPercent: 10, description: { en: "10% off for first order", de: "10% Rabatt auf Erstbestellungen", ar: "خصم 10% للطلب الأول" }, isActive: true },
  { code: "GUTENBERG10", discountPercent: 10, description: { en: "10% Welcome gift discount", de: "10% Willkommensgeschenk", ar: "خصم الترحيب المتميز 10%" }, isActive: true },
  { code: "DEUTSCHLAND20", discountPercent: 20, description: { en: "20% Exclusive high-tier discount", de: "20% Exklusiver Treuevorteil", ar: "خصم خاص للمجموعة الممتازة 20%" }, isActive: true }
];

export const mockReviews = [
  {
    id: "r1",
    author: "Dr. Marcus Weber",
    rating: 5,
    date: "2026-05-18",
    skinType: { en: "Dermatologist • Munich Clinic", de: "Dermatologe • Privatpraxis München", ar: "أخصائي طب الجلدية • عيادة ميونيخ" },
    text: {
      en: "An outstanding range of pure personal care products. The Skin Lotion's ceramide formulation mirrors the skin's lipid barrier perfectly. Hypoallergenic and highly clinical.",
      de: "Hervorragende Rezepturen für die sensible Hautpflege. Die Ceramide in der Hautlotion spiegeln die natürliche Lipidbarriere perfekt wider. Höchste Empfehlung.",
      ar: "باقة متميزة للغاية ونقية من مستحضرات العناية الطبية. تركيبة السيراميد في اللوشن تحاكي تماماً حائل أدمة الجلد الطبيعية والواقية. خالية من المهيجات."
    },
    verified: true
  },
  {
    id: "r2",
    author: "Elena Schneider",
    rating: 5,
    date: "2026-06-02",
    skinType: { en: "Extremely Sensitive / Atopic Skin", de: "Trockene & Atopische Haut", ar: "بشرة جافة جداً ومعرضة للحساسية" },
    text: {
      en: "This is the first SPF 50+ sun cream that doesn't trigger burning or red rashes on my sensitive cheeks. It absorbs beautifully like a lightweight medical silk filter.",
      de: "Das ist die erste Sonnencreme LSF 50+, die kein Brennen oder rote Juckflecken auf meinen Wangen auslöst. Zieht perfekt seidig ein ohne weißen Schleier.",
      ar: "هذا هو أول واقي شمس بقوة SPF 50+ لا يسبب لي أي وخز أو احمرار على وجنتي وسائر وجهي. تمتصه المسامات بسرعة فائقة ويهدئ الاحمرار تماماً."
    },
    verified: true
  },
  {
    id: "r3",
    author: "Yousef Al-Mansoori",
    rating: 5,
    date: "2026-06-11",
    skinType: { en: "Combination / Urban stress skin", de: "Mischhaut & Stadtklima", ar: "بشرة مختلطة وتتعرض للمناطق الحارة" },
    text: {
      en: "The deodorant is sensational. Even in Dubai's high heat, it keeps smelling clean and completely controls odor without heavy chemical coatings or aluminum stains.",
      de: "Das Deodorant ist sensationell. Selbst bei hoher Luftfeuchtigkeit schützt es langanhaltend und verfärbt meine Hemden nicht. Kein Aluminium, purer Schutz.",
      ar: "مزيل عرق راينهايت فريد وخيالي بحق. حتى في درجات الحرارة المرتفعة بالخليج، يبقي رائحة الأبطين منعشة ونظيفة كلياً دون أي بقع على الملابس أو كوع أصفر."
    },
    verified: true
  }
];
