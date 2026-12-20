import type { SpeciesText } from '../types.ts';

export const frD: Record<string, SpeciesText> = {
  'holy-basil': {
    commonNames: ['Basilic sacré', 'Tulsi', 'Hương nhu tía'],
    summary:
      'Un basilic à l’odeur de girofle, sacré en Inde et sauté au piment en Thaïlande. Pris chaque jour en infusion contre le stress, avec un nombre croissant de petits essais cliniques chez l’humain.',
    partsUsed: ['Feuilles', 'Sommités fleuries'],
    medicinalUses: [
      {
        use: 'Pris chaque jour contre le stress et la tension anxieuse',
        preparation: 'Infusion ou gélules d’extrait',
      },
      {
        use: 'Feuille pour abaisser la glycémie à jeun',
        preparation: 'Poudre de feuilles ou infusion',
      },
      {
        use: 'Inhalation de vapeur et infusion en cas de rhume avec nez bouché',
        preparation: 'Infusion, ou feuilles dans un bain de vapeur',
      },
    ],
    food: {
      parts: 'Feuilles',
      notes:
        'Jeté au dernier moment dans une poêle très chaude avec de l’ail, du piment et de la viande hachée. Perd son odeur de girofle au séchage.',
    },
    compounds: [
      {
        name: 'Eugénol',
        group: 'Phénylpropanoïde',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'Donne l’odeur de girofle. Antalgique et antibactérien.',
      },
      {
        name: 'Acide ursolique',
        group: 'Triterpène',
        foundIn: 'Feuilles',
        effect: 'Anti-inflammatoire. Abaisse les hormones du stress dans les études chez l’animal.',
      },
      {
        name: 'Acide rosmarinique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect: 'Antioxydant et anti-inflammatoire.',
      },
    ],
    range: {
      native:
        'De l’Inde et de l’Asie du Sud-Est au nord de l’Australie. Cultivé dans les jardins des régions chaudes du monde entier.',
      habitat: 'Jardins, cours de temples, bords de champs et friches sèches.',
      harvest:
        'Feuilles toute l’année sous les tropiques. Pincez les épis floraux pour que la plante reste feuillue.',
    },
    identification: [
      'Plante buissonnante jusqu’à 60 cm, à tiges velues, souvent teintées de pourpre',
      'Petites feuilles dentées, légèrement duveteuses',
      'Odeur de girofle, et épis grêles de minuscules fleurs violacées',
    ],
    lookalikes: [
      {
        name: 'Basilic thaï',
        tell: 'Feuilles lisses et luisantes sur des tiges glabres, à odeur anisée.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse et désir de grossesse', 'Avant une intervention chirurgicale'],
      interactions: [
        'Peut renforcer l’effet des anticoagulants',
        'Peut renforcer l’effet des antidiabétiques',
      ],
    },
    buy: ['feuilles séchées', 'gélules', 'graines'],
  },
  'java-tea': {
    commonNames: ['Orthosiphon', 'Thé de Java', 'Moustaches de chat', 'Râu mèo'],
    summary:
      'Un arbuste de jardin dont les fleurs blanches portent de longues étamines semblables aux moustaches d’un chat. L’infusion de feuilles est un diurétique employé dans toute l’Asie du Sud-Est, ainsi qu’en phytothérapie européenne, pour rincer les voies urinaires.',
    partsUsed: ['Feuilles', 'Extrémités des tiges'],
    medicinalUses: [
      {
        use: 'Infusion pour augmenter le débit urinaire en cas de troubles urinaires mineurs et de petits calculs rénaux',
        preparation: 'Infusion de feuilles séchées, avec beaucoup d’eau tout au long de la journée',
      },
      {
        use: 'Pris pour faire baisser une tension artérielle légèrement élevée',
        preparation: 'Infusion de feuilles ou extrait',
      },
      {
        use: 'Pris contre la goutte',
        preparation: 'Infusion de feuilles',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Sinensétine',
        group: 'Flavone méthoxylée',
        foundIn: 'Feuilles',
        effect:
          'Diurétique dans les études chez l’animal. Marqueur servant à juger la qualité des feuilles.',
      },
      {
        name: 'Eupatorine',
        group: 'Flavone méthoxylée',
        foundIn: 'Feuilles',
        effect:
          'Relâche les vaisseaux sanguins. Anti-inflammatoire dans les études en laboratoire.',
      },
      {
        name: 'Acide rosmarinique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect:
          'Le composé phénolique le plus abondant. Antioxydant, et protège le rein dans les études chez l’animal.',
      },
    ],
    range: {
      native: 'De l’Asie du Sud-Est à l’Australie tropicale.',
      habitat: 'Jardins, lisières de forêt et berges de ruisseaux, sous une ombre légère.',
      harvest: 'Feuilles et extrémités des tiges juste avant la floraison, plusieurs fois par an.',
    },
    identification: [
      'Herbacée buissonnante jusqu’à 1,5 m, à tiges quadrangulaires violacées',
      'Feuilles opposées, en losange, à grosses dents',
      'Épis de fleurs blanches à lilas pâle, aux étamines deux fois plus longues que les pétales',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Œdèmes dus à une insuffisance cardiaque ou rénale', 'Grossesse'],
      interactions: [
        'Peut renforcer l’effet des diurétiques et des antihypertenseurs',
        'Peut augmenter le taux de lithium',
      ],
    },
    buy: ['feuilles séchées', 'gélules', 'plants'],
  },
  'vietnamese-coriander': {
    commonNames: ['Coriandre vietnamienne', 'Renouée odorante', 'Rau răm'],
    summary:
      'Une herbe rampante des sols détrempés, au goût piquant et citronné qui rappelle la coriandre. Mangée avec les œufs de cane, les coquillages et la salade de poulet, dans l’idée qu’elle réchauffe l’estomac face aux aliments « froids ».',
    partsUsed: ['Feuilles', 'Extrémités des tiges'],
    medicinalUses: [
      {
        use: 'Mangée avec les aliments riches ou « froids » pour prévenir les ballonnements et les dérangements d’estomac',
        preparation: 'Feuilles fraîches, mangées pendant le repas',
      },
      {
        use: 'Feuille écrasée sur la teigne et les piqûres d’insectes',
        preparation: 'Cataplasme de feuilles fraîches',
      },
    ],
    food: {
      parts: 'Feuilles et extrémités tendres',
      notes:
        'Toujours employée crue ou ajoutée en fin de cuisson. Indispensable avec l’œuf de cane fécondé, dans la salade de poulet au chou et dans le laksa.',
    },
    compounds: [
      {
        name: 'Décanal',
        group: 'Aldéhyde',
        foundIn: 'Huile essentielle des feuilles',
        effect:
          'Avec le dodécanal, donne l’odeur rappelant la coriandre. Antibactérien dans les essais en laboratoire.',
      },
      {
        name: 'Dodécanal',
        group: 'Aldéhyde',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'La note savonneuse et d’agrume, également présente dans la feuille de coriandre.',
      },
      {
        name: 'Bêta-caryophyllène',
        group: 'Sesquiterpène',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'Poivré. Anti-inflammatoire dans les études chez l’animal.',
      },
    ],
    range: {
      native: 'Asie du Sud-Est continentale.',
      habitat:
        'Planches de jardin humides, bords de mares et de rizières. Pousse bien dans un pot posé dans l’eau.',
      harvest: 'Toute l’année sous les tropiques.',
    },
    identification: [
      'Feuilles étroites et pointues, souvent marquées d’un V châtain foncé',
      'Tiges rougeâtres, articulées, qui s’enracinent là où elles touchent le sol',
      'Odeur piquante et citronnée de coriandre au froissement',
    ],
    lookalikes: [
      {
        name: 'Renouée poivre-d’eau',
        tell: 'Port dressé, épis floraux penchés, pas d’odeur de coriandre, et un goût qui brûle la bouche.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, en grande quantité'],
      interactions: [],
    },
    buy: ['plants', 'feuilles séchées'],
  },
  mugwort: {
    commonNames: ['Armoise commune', 'Armoise vulgaire', 'Ngải cứu'],
    summary:
      'Une grande mauvaise herbe des bords de route, amère et aromatique, aux feuilles argentées dessous. Au Viêt Nam, on la fait frire avec de l’œuf comme tonique, et dans toute l’Asie de l’Est on la brûle en moxa au-dessus des points d’acupuncture.',
    partsUsed: ['Feuilles', 'Sommités fleuries'],
    medicinalUses: [
      {
        use: 'Mangée, bue ou appliquée chaude contre les règles douloureuses',
        preparation:
          'Feuilles frites avec de l’œuf, en infusion, ou grillées avec du sel en compresse chaude',
      },
      {
        use: 'Brûlée près de la peau sous forme de moxa contre les douleurs des articulations et du dos',
        preparation: 'Feuilles séchées et vieillies, roulées en bâtons',
      },
      {
        use: 'Infusion amère avant les repas en cas de manque d’appétit',
        preparation: 'Infusion légère de sommités séchées',
      },
    ],
    food: {
      parts: 'Jeunes feuilles et extrémités des pousses',
      notes:
        'Hachée dans l’omelette, mijotée avec du poulet ou un œuf de cane dans un bouillon aux plantes, ou pilée dans des gâteaux de riz. Agréablement amère. Tenez-vous-en à de petites portions.',
    },
    compounds: [
      {
        name: 'Thuyone',
        group: 'Cétone monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Toxique pour le système nerveux en grande quantité, et stimule l’utérus.',
      },
      {
        name: 'Eucalyptol',
        group: 'Monoterpène',
        foundIn: 'Huile essentielle',
        effect: 'Odeur fraîche, camphrée. Fluidifie le mucus.',
      },
      {
        name: 'Camphre',
        group: 'Cétone monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Réchauffe la peau, et légèrement antalgique.',
      },
    ],
    range: {
      native: 'Europe, Asie et Afrique du Nord. Naturalisée en Amérique du Nord.',
      habitat: 'Bords de route, berges de rivières, terrains incultes et abords des jardins.',
      harvest: 'Jeunes feuilles au printemps. Sommités juste avant l’ouverture des fleurs.',
    },
    identification: [
      'Feuilles profondément découpées, vert foncé dessus, feutrées de blanc dessous',
      'Tiges cannelées, souvent violacées, jusqu’à 1,5 m',
      'Odeur rappelant la sauge, et minuscules capitules brun rougeâtre en épis lâches',
    ],
    lookalikes: [
      {
        name: 'Aconit napel',
        tell: 'Les jeunes feuilles sont découpées de façon semblable, mais luisantes, glabres et vertes sur les deux faces, sans odeur.',
      },
      {
        name: 'Ambroisie à feuilles d’armoise',
        tell: 'Feuilles plus fines, rappelant la fougère, vertes dessous. Son pollen est un allergène puissant.',
      },
    ],
    safety: {
      avoidIf: [
        'Grossesse',
        'Allaitement',
        'Allergie aux Astéracées (famille de la marguerite)',
        'Épilepsie',
      ],
      interactions: [],
      note: 'Les quantités alimentaires conviennent à la plupart des adultes. Évitez les cures prolongées d’infusion forte ou d’huile essentielle.',
    },
    buy: ['plante séchée', 'bâtons de moxa', 'graines'],
  },
  'indian-borage': {
    commonNames: ['Gros thym', 'Origan cubain', 'Bourrache indienne', 'Húng chanh', 'Tần dày lá'],
    summary:
      'Une herbe aromatique de pot, aux feuilles charnues et duveteuses, à forte odeur d’origan. C’est le premier recours d’un foyer vietnamien quand un enfant tousse : des feuilles cuites à la vapeur avec du sucre candi ou du miel.',
    partsUsed: ['Feuilles'],
    medicinalUses: [
      {
        use: 'Sirop contre la toux, les maux de gorge et l’enrouement',
        preparation:
          'Feuilles hachées cuites à la vapeur avec du sucre candi ou du miel, prises à la cuillère',
      },
      {
        use: 'Infusion de feuilles contre les gaz et l’indigestion',
        preparation: 'Infusion de feuilles fraîches',
      },
      {
        use: 'Feuille écrasée sur les piqûres et morsures d’insectes',
        preparation: 'Feuille fraîche, frottée sur la peau',
      },
    ],
    food: {
      parts: 'Feuilles',
      notes:
        'Haché dans la soupe aigre de poisson, ou employé là où l’on mettrait de l’origan ou du thym. Puissant : quelques feuilles suffisent.',
    },
    compounds: [
      {
        name: 'Carvacrol',
        group: 'Phénol monoterpénique',
        foundIn: 'Huile essentielle des feuilles',
        effect:
          'Donne l’odeur d’origan. Fortement antibactérien et antifongique dans les essais en laboratoire.',
      },
      {
        name: 'Thymol',
        group: 'Phénol monoterpénique',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'Antiseptique. Calme la toux en relâchant les voies respiratoires.',
      },
      {
        name: 'Bêta-caryophyllène',
        group: 'Sesquiterpène',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'Anti-inflammatoire dans les études chez l’animal.',
      },
    ],
    range: {
      native: 'Probablement l’Afrique de l’Est et l’Inde. Cultivé en pot dans toute la zone tropicale.',
      habitat: 'Pots, balcons et bordures de jardin. S’enracine à partir de n’importe quelle bouture.',
      harvest: 'Toute l’année.',
    },
    identification: [
      'Feuilles épaisses, cassantes, veloutées, à dents arrondies',
      'Tiges charnues et étalées',
      'Puissante odeur d’origan et de thym au moindre contact',
    ],
    lookalikes: [],
    safety: {
      avoidIf: [],
      interactions: [],
      note: 'Ne donnez pas de préparations au miel aux bébés de moins d’un an. La sève peut irriter les peaux sensibles.',
    },
    buy: ['plants', 'feuilles séchées'],
  },
  noni: {
    commonNames: ['Noni', 'Nono', 'Pomme-chien', 'Nhàu'],
    summary:
      'Un petit arbre du littoral aux feuilles luisantes et au fruit bosselé qui sent le fromage fait. Au Viêt Nam, la racine macérée dans l’alcool est un remède contre le mal de dos, et le jus du fruit se vend dans le monde entier comme tonique.',
    partsUsed: ['Fruit', 'Racine', 'Feuilles'],
    medicinalUses: [
      {
        use: 'Racine ou fruit contre le mal de dos et les raideurs articulaires',
        preparation: 'Racine ou fruit en tranches macérés dans l’alcool de riz, ou jus du fruit',
      },
      {
        use: 'Pris pour faire baisser une tension artérielle élevée',
        preparation: 'Décoction de racine ou jus du fruit',
      },
      {
        use: 'Jus comme tonique général',
        preparation: 'Jus de fruit fermenté',
      },
    ],
    food: {
      parts: 'Fruit, et jeunes feuilles cuites comme légume',
      notes:
        'Un aliment de disette, par l’odeur comme par le goût. Le fruit mûr se mange avec du sel ou du sucre, et les jeunes feuilles servent à envelopper le poisson grillé ou cuit à la vapeur.',
    },
    compounds: [
      {
        name: 'Scopolétine',
        group: 'Coumarine',
        foundIn: 'Fruit',
        effect: 'Dilate les vaisseaux sanguins et soulage la douleur dans les études chez l’animal.',
      },
      {
        name: 'Damnacanthal',
        group: 'Anthraquinone',
        foundIn: 'Racine',
        effect: 'Anti-inflammatoire et sédatif dans les études chez l’animal.',
      },
      {
        name: 'Acide désacétylaspérulosidique',
        group: 'Iridoïde',
        foundIn: 'Fruit',
        effect: 'Le principal iridoïde du jus. Antioxydant.',
      },
    ],
    range: {
      native:
        'De l’Asie du Sud-Est au nord de l’Australie. Transporté à travers le Pacifique et les tropiques.',
      habitat: 'Littoraux, berges de rivières, coulées de lave, jardins de village.',
      harvest:
        'Fruits toute l’année, quand ils deviennent pâles et mous. Racines prélevées sur les arbres adultes.',
    },
    identification: [
      'Grandes feuilles ovales, luisantes, à nervures très marquées, opposées par paires',
      'Petites fleurs blanches tubulaires sortant d’un renflement vert',
      'Fruit bosselé, de la taille d’une pomme de terre, qui devient blanc jaunâtre translucide et dégage une odeur nauséabonde',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Maladie rénale : le jus est riche en potassium', 'Maladie du foie', 'Grossesse'],
      interactions: [
        'Peut s’opposer à l’effet de la warfarine',
        'Apporte un supplément de potassium qui s’ajoute à l’effet de certains antihypertenseurs',
      ],
      note: 'De rares cas d’atteinte hépatique sont rapportés avec une consommation quotidienne de jus.',
    },
    buy: ['fruits séchés', 'jus', 'gélules'],
  },
  'chamber-bitter': {
    commonNames: ['Phyllanthe urinaire', 'Petit tamarin rouge', 'Chó đẻ răng cưa', 'Diệp hạ châu'],
    summary:
      'Une petite mauvaise herbe des trottoirs et des pots de fleurs, qui porte une rangée de fruits minuscules sous chaque rameau feuillé. Employée dans toute l’Asie pour le foie et contre les calculs urinaires.',
    partsUsed: ['Plante entière'],
    medicinalUses: [
      {
        use: 'Pris contre les affections du foie, notamment l’hépatite B chronique',
        preparation: 'Décoction de la plante séchée, ou comprimés d’extrait',
      },
      {
        use: 'Infusion pour aider à évacuer les petits calculs rénaux',
        preparation: 'Infusion de la plante séchée, avec beaucoup d’eau',
      },
      {
        use: 'Plante écrasée sur les furoncles et les éruptions qui démangent',
        preparation: 'Cataplasme de plante fraîche',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Corilagine',
        group: 'Ellagitanin',
        foundIn: 'Plante entière',
        effect: 'Protège les cellules du foie et se montre antivirale dans les études en laboratoire.',
      },
      {
        name: 'Géraniine',
        group: 'Ellagitanin',
        foundIn: 'Feuilles',
        effect: 'Antioxydante. Abaisse la tension artérielle dans les études chez l’animal.',
      },
      {
        name: 'Phyllanthine',
        group: 'Lignane',
        foundIn: 'Feuilles, davantage chez l’espèce amère apparentée',
        effect: 'Protège le foie contre les toxiques dans les études chez l’animal.',
      },
    ],
    range: {
      native:
        'Asie tropicale et subtropicale. Aujourd’hui mauvaise herbe dans toutes les régions chaudes du monde.',
      habitat: 'Fissures des trottoirs, pots de fleurs, massifs de jardin, bords de champs.',
      harvest: 'Plante entière à la saison des pluies, quand elle porte ses fruits.',
    },
    identification: [
      'Plante dressée de 20 à 50 cm, dont les rameaux latéraux ressemblent à des feuilles composées pennées',
      'Petites folioles oblongues qui se referment la nuit',
      'Une rangée de minuscules fruits rougeâtres et verruqueux pendant sous chaque rameau',
    ],
    lookalikes: [
      {
        name: 'Phyllanthe amer, ou casse-pierre',
        tell: 'Fruits verts et lisses sur de courts pédoncules, et une plante qui reste entièrement verte. Employé de la même façon.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse et désir de grossesse', 'Cures prolongées sans suivi médical'],
      interactions: [
        'Peut renforcer l’effet des antidiabétiques et des antihypertenseurs',
        'Peut renforcer l’effet des diurétiques',
      ],
      note: 'Il ne remplace pas le traitement antiviral de l’hépatite B.',
    },
    buy: ['plante séchée', 'comprimés'],
  },
  jiaogulan: {
    commonNames: ['Jiaogulan', 'Gynostemma', 'Ginseng du Sud', 'Giảo cổ lam'],
    summary:
      'Une liane grêle de montagne, de la famille des courges, qui produit plusieurs des saponosides du ginseng. Bue chaque jour en infusion, et testée dans des essais vietnamiens contre le diabète de type 2.',
    partsUsed: ['Feuilles', 'Tiges'],
    medicinalUses: [
      {
        use: 'Infusion pour abaisser la glycémie et améliorer la réponse à l’insuline dans le diabète de type 2',
        preparation: 'Infusion de feuilles séchées, prise chaque jour',
      },
      {
        use: 'Pris pour abaisser le cholestérol et les lipides sanguins',
        preparation: 'Infusion ou comprimés d’extrait',
      },
      {
        use: 'Pris comme tonique contre la fatigue',
        preparation: 'Infusion',
      },
    ],
    food: {
      parts: 'Jeunes feuilles et jeunes pousses',
      notes:
        'Surtout bu en infusion douce-amère. Les jeunes pousses sont parfois cuites comme légume-feuille.',
    },
    compounds: [
      {
        name: 'Gypénosides',
        group: 'Mélange de saponosides triterpéniques',
        foundIn: 'Feuilles et tiges',
        effect:
          'Plus d’une centaine de saponosides apparentés. Ils activent le capteur d’énergie de la cellule, l’AMPK, dans les études en laboratoire.',
      },
      {
        name: 'Ginsénoside Rb1',
        group: 'Saponoside triterpénique',
        foundIn: 'Feuilles',
        effect:
          'Identique à l’un des principaux saponosides du ginseng. Améliore la sensibilité à l’insuline dans les études chez l’animal.',
      },
      {
        name: 'Rutine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles',
        effect: 'Antioxydante. Renforce les petits vaisseaux sanguins.',
      },
    ],
    range: {
      native: 'Du sud de la Chine et du nord du Viêt Nam au Japon, à l’Inde et à la Malaisie.',
      habitat:
        'Lisières et fourrés des forêts de montagne, à l’ombre et dans l’humidité. Largement cultivé pour l’infusion.',
      harvest: 'Tiges feuillées de l’été à l’automne.',
    },
    identification: [
      'Fines tiges grimpantes à vrilles fourchues',
      'Feuilles à cinq, parfois sept, folioles dentées étalées comme une patte d’oiseau',
      'Minuscules fleurs étoilées vert jaunâtre, puis baies noires de la taille d’un pois',
    ],
    lookalikes: [
      {
        name: 'Cayratie du Japon',
        tell: 'Une liane plus grossière, de la famille de la vigne, à tiges charnues, à disques floraux rose saumon et sans goût doux-amer.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse', 'Maladies auto-immunes'],
      interactions: [
        'S’ajoute à l’effet des antidiabétiques : surveillez les signes d’hypoglycémie',
        'Peut renforcer l’effet des anticoagulants',
      ],
    },
    buy: ['feuilles séchées', 'gélules', 'graines'],
  },
  'wood-ear': {
    commonNames: ['Oreille de Judas', 'Champignon noir', 'Oreille de nuage', 'Mộc nhĩ', 'Nấm mèo'],
    summary:
      'Un champignon gélatineux et caoutchouteux, en forme d’oreille, qui pousse sur les branches mortes et se vend séché sur tous les marchés d’Asie. On le mange pour son croquant plus que pour son goût, et il est réputé de longue date garder le sang fluide.',
    partsUsed: ['Sporophore'],
    medicinalUses: [
      {
        use: 'Mangée régulièrement pour éviter que le sang ne coagule trop facilement',
        preparation: 'Cuite, comme aliment',
      },
      {
        use: 'Mangée pour abaisser le cholestérol',
        preparation: 'Cuite, comme aliment',
      },
    ],
    food: {
      parts: 'Sporophore entier, frais ou séché',
      notes:
        'Faites tremper les oreilles séchées jusqu’à ce qu’elles soient souples, retirez la base dure, puis émincez-les dans les sautés, les nems, les soupes et les plats de viande à la vapeur. Faites-les toujours cuire.',
    },
    compounds: [
      {
        name: 'Bêta-glucanes',
        group: 'Polysaccharides',
        foundIn: 'Parois cellulaires',
        effect:
          'Fibres solubles. Abaissent le cholestérol et ralentissent la coagulation dans les études chez l’animal.',
      },
      {
        name: 'Adénosine',
        group: 'Nucléoside',
        foundIn: 'Sporophore',
        effect:
          'Empêche les plaquettes de s’agréger, ce qui explique probablement la réputation de fluidifiant du sang.',
      },
      {
        name: 'Mélanine',
        group: 'Pigment',
        foundIn: 'Face externe',
        effect: 'La couleur sombre. Antioxydante dans les essais en laboratoire.',
      },
    ],
    range: {
      native: 'Régions tropicales et subtropicales du monde entier.',
      habitat: 'Branches mortes et troncs abattus de feuillus, en touffes, après la pluie.',
      harvest: 'La saison des pluies. Tout ce que l’on trouve dans le commerce est cultivé.',
    },
    identification: [
      'En forme d’oreille ou de coupe, de 3 à 15 cm, caoutchouteuse et gélatineuse à l’état humide',
      'Face interne lisse, brun violacé',
      'Face externe couverte d’un fin feutrage gris',
    ],
    lookalikes: [
      {
        name: 'Beurre de sorcière et autres champignons gélatineux',
        tell: 'Masses informes ou plis rappelant un cerveau, sans la forme d’oreille ni le dos feutré.',
      },
    ],
    safety: {
      avoidIf: ['Avant une intervention chirurgicale, en grande quantité'],
      interactions: [
        'De grandes quantités consommées régulièrement peuvent renforcer l’effet des anticoagulants',
      ],
      note: 'Ne la laissez pas tremper plus de quelques heures à température ambiante : l’oreille de Judas trempée puis gardée trop longtemps a provoqué des intoxications bactériennes mortelles.',
    },
    buy: ['champignons séchés', 'kit de culture'],
  },
  'straw-mushroom': {
    commonNames: ['Volvaire volvacée', 'Champignon de paille', 'Volvaire asiatique', 'Nấm rơm'],
    summary:
      'Le petit champignon gris-brun cultivé sur paille de riz dans toute l’Asie du Sud-Est et cueilli encore à l’état d’œuf. Un bon comestible qui a un sosie mortel, à l’origine d’intoxications répétées parmi les migrants asiatiques à l’étranger.',
    partsUsed: ['Sporophore'],
    medicinalUses: [
      {
        use: 'Mangée comme aliment pauvre en graisses, réputé abaisser le cholestérol',
        preparation: 'Cuite, comme aliment',
      },
      {
        use: 'Mangée comme aliment fortifiant pendant la convalescence',
        preparation: 'Cuite en soupe ou en bouillie de riz',
      },
    ],
    food: {
      parts: '« Œufs » encore fermés et jeunes chapeaux',
      notes:
        'Soyeuse et douce. Braisée au poivre, ou ajoutée aux soupes, aux fondues et aux sautés. Faites-la cuire à cœur : crue, elle contient une toxine sensible à la chaleur.',
    },
    compounds: [
      {
        name: 'Ergothionéine',
        group: 'Acide aminé',
        foundIn: 'Sporophore',
        effect:
          'Un antioxydant que l’être humain ne peut pas fabriquer et qu’il tire surtout des champignons.',
      },
      {
        name: 'Bêta-glucanes',
        group: 'Polysaccharides',
        foundIn: 'Parois cellulaires',
        effect: 'Immunomodulateurs dans les études en laboratoire et chez l’animal.',
      },
      {
        name: 'Volvatoxine A',
        group: 'Protéine',
        foundIn: 'Sporophore cru',
        effect:
          'Endommage les cellules du muscle cardiaque dans les études en laboratoire. Détruite par la cuisson.',
      },
    ],
    range: {
      native:
        'Asie tropicale et subtropicale. Largement cultivée, et présente sur les tas de compost dans les régions chaudes.',
      habitat:
        'Paille de riz en décomposition, compost, copeaux de bois et autres déchets végétaux, dans la chaleur et l’humidité.',
      harvest: 'Les mois chauds et humides. Cultivée toute l’année sous les tropiques.',
    },
    identification: [
      'D’abord un œuf gris-brun enveloppé d’une membrane, qui persiste en forme de coupe à la base',
      'Chapeau gris, strié de fibrilles soyeuses, plus foncé au centre',
      'Lames qui deviennent roses, sporée rose, et pas d’anneau sur le pied',
    ],
    lookalikes: [
      {
        name: 'Amanite phalloïde',
        tell: 'Lames blanches qui restent blanches, sporée blanche, anneau en jupe sur le pied, et elle pousse sur le sol sous les arbres, jamais sur la paille.',
      },
    ],
    safety: {
      avoidIf: ['Cueillette dans la nature hors des tropiques'],
      interactions: [],
      note: 'Achetez-la ou cultivez-la. Les jeunes amanites phalloïdes au stade de l’œuf sont presque identiques, et un demi-chapeau peut tuer.',
    },
    buy: ['champignons séchés', 'mycélium sur grains', 'kit de culture'],
  },
  'snow-fungus': {
    commonNames: [
      'Trémelle en fuseau',
      'Champignon de neige',
      'Oreille d’argent',
      'Nấm tuyết',
      'Mộc nhĩ trắng',
    ],
    summary:
      'Un champignon gélatineux blanc et translucide, en forme de fleur à volants, que l’on fait mijoter en soupes sucrées dans toute l’Asie de l’Est. Apprécié pour humecter une toux sèche et, plus récemment, comme ingrédient de soins de la peau.',
    partsUsed: ['Sporophore'],
    medicinalUses: [
      {
        use: 'Soupe sucrée contre la toux sèche et la gorge sèche',
        preparation:
          'Mijotée jusqu’à ce qu’elle soit tendre avec du sucre candi, des graines de lotus et des jujubes',
      },
      {
        use: 'Polysaccharide dans des crèmes et des boissons pour aider la peau à retenir l’eau',
        preparation: 'Extrait dans les soins de la peau, ou champignon cuit comme aliment',
      },
      {
        use: 'Extrait de polysaccharide pour soutenir le nombre de globules blancs pendant un traitement anticancéreux',
        preparation: 'Polysaccharide purifié, tel qu’il est employé dans les hôpitaux chinois',
      },
    ],
    food: {
      parts: 'Sporophore entier, généralement vendu séché',
      notes:
        'Presque sans goût. Faites-la tremper, retirez la base jaune et dure, puis laissez mijoter une heure ou plus, jusqu’à ce qu’elle devienne tendre et que le liquide épaississe.',
    },
    compounds: [
      {
        name: 'Glucuronoxylomannane',
        group: 'Polysaccharide',
        foundIn: 'Sporophore',
        effect:
          'Retient de nombreuses fois son poids en eau. Immunomodulateur dans les études en laboratoire et chez l’animal.',
      },
      {
        name: 'Ergostérol',
        group: 'Stérol',
        foundIn: 'Membranes cellulaires',
        effect: 'Se transforme en vitamine D2 à la lumière du soleil ou sous les ultraviolets.',
      },
    ],
    range: {
      native:
        'Régions tropicales et subtropicales du monde entier, jusqu’aux régions tempérées chaudes.',
      habitat:
        'Branches mortes de feuillus, où elle se nourrit d’un autre champignon vivant dans le bois.',
      harvest: 'La saison des pluies. Tout ce que l’on trouve dans le commerce est cultivé.',
    },
    identification: [
      'Touffe blanche, translucide et gélatineuse de lobes minces et ondulés, de 5 à 10 cm de diamètre',
      'Pousse directement sur le bois mort de feuillus',
      'Se rétracte, durcit et jaunit en séchant, puis regonfle dans l’eau',
    ],
    lookalikes: [
      {
        name: 'Champignons gélatineux blancs',
        tell: 'Opaques, bosselés et rappelant un cerveau, plutôt que foliacés et translucides.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['Peut renforcer l’effet des anticoagulants, en grande quantité'],
      note: 'Comme l’oreille de Judas, ne la laissez pas tremper longtemps à température ambiante.',
    },
    buy: ['champignons séchés', 'extrait en poudre', 'kit de culture'],
  },
};
