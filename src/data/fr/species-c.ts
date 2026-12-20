import type { SpeciesText } from '../types.ts';

export const frC: Record<string, SpeciesText> = {
  'gotu-kola': {
    commonNames: ['Centella asiatique', 'Gotu kola', 'Hydrocotyle asiatique', 'Rau má'],
    summary:
      'Plante rampante des sols humides, aux feuilles en forme de pièce de monnaie, que l’on boit en jus vert rafraîchissant dans toute l’Asie du Sud-Est. Ses extraits comptent parmi les traitements à base de plantes relativement bien étudiés pour la cicatrisation de la peau et les veines des jambes.',
    partsUsed: ['Feuilles', 'Plante entière'],
    medicinalUses: [
      {
        use: 'Extrait appliqué sur les plaies, les brûlures et les cicatrices pour accélérer la cicatrisation',
        preparation: 'Crème ou gel à l’extrait standardisé',
      },
      {
        use: 'Extrait contre les jambes lourdes et enflées par insuffisance veineuse',
        preparation: 'Comprimés d’extrait triterpénique standardisé',
      },
      {
        use: 'Prise pour la mémoire et la clarté d’esprit',
        preparation: 'Jus frais, infusion ou gélules',
      },
      {
        use: 'Prise pour apaiser l’anxiété',
        preparation: 'Gélules ou infusion',
      },
    ],
    food: {
      parts: 'Feuilles et pétioles',
      notes:
        'Mixée avec de l’eau et du sucre pour donner le nước rau má, mangée crue en salade, ou cuite en soupe avec des crevettes. Lavez-la soigneusement : elle pousse dans des sols humides souvent souillés.',
    },
    compounds: [
      {
        name: 'Asiaticoside',
        group: 'Saponoside triterpénique',
        foundIn: 'Feuilles',
        effect: 'Stimule la production de collagène dans la peau en cours de cicatrisation.',
      },
      {
        name: 'Madécassoside',
        group: 'Saponoside triterpénique',
        foundIn: 'Feuilles',
        effect:
          'Anti-inflammatoire. Ingrédient courant des crèmes pour cicatrices et des crèmes « cica ».',
      },
      {
        name: 'Acide asiatique',
        group: 'Triterpène',
        foundIn: 'Feuilles',
        effect:
          'Formé dans l’organisme à partir de l’asiaticoside. Protège les cellules nerveuses dans les études chez l’animal.',
      },
    ],
    range: {
      native: 'Régions tropicales et subtropicales d’Asie, d’Afrique, d’Australie et du Pacifique.',
      habitat:
        'Sols humides : diguettes de rizière, fossés, pelouses, bords de mare et pots de jardin.',
      harvest: 'Feuilles toute l’année sous les tropiques, pendant les mois chauds ailleurs.',
    },
    identification: [
      'Feuilles rondes à réniformes, à bord crénelé, avec une échancrure profonde à l’insertion du pétiole',
      'Tiges rampantes qui s’enracinent à chaque nœud',
      'Minuscules fleurs rosées, cachées au ras du sol',
    ],
    lookalikes: [
      {
        name: 'Hydrocotyle verticillée',
        tell: 'Le pétiole s’insère au milieu d’une feuille entièrement ronde, comme un parapluie, sans échancrure.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, aux doses médicinales', 'Maladie du foie'],
      interactions: [
        'Peut renforcer l’effet des sédatifs',
        'Peut renforcer l’effet des antidiabétiques',
      ],
      note: 'Quelques cas d’atteinte du foie ont été signalés lors d’un usage prolongé d’extraits concentrés.',
    },
    buy: ['plante séchée', 'gélules', 'crème', 'graines'],
  },
  'fish-mint': {
    commonNames: ['Houttuynie cordée', 'Herbe à poisson', 'Plante caméléon', 'Diếp cá'],
    summary:
      'Plante herbacée à feuilles en cœur des sols humides et ombragés, dont les feuilles froissées sentent le poisson cru. Mangée crue avec les grillades au Viêt Nam, et employée dans toute l’Asie de l’Est contre les infections des bronches et des voies urinaires.',
    partsUsed: ['Feuilles', 'Plante entière', 'Rhizome'],
    medicinalUses: [
      {
        use: 'Prise contre la toux, les infections des bronches et les maux de gorge',
        preparation: 'Jus de feuilles fraîches ou décoction',
      },
      {
        use: 'Bue pour drainer les voies urinaires',
        preparation: 'Infusion de plante séchée',
      },
      {
        use: 'Mangée crue contre la constipation et les hémorroïdes',
        preparation: 'Feuilles fraîches, mangées ou pressées en jus',
      },
      {
        use: 'Feuille écrasée appliquée sur les furoncles et les piqûres d’insectes',
        preparation: 'Cataplasme de feuilles fraîches',
      },
    ],
    food: {
      parts: 'Feuilles, et le rhizome dans le sud-ouest de la Chine',
      notes:
        'Servie crue sur l’assiette d’herbes, avec la viande grillée, les nems et le poisson. L’odeur de poisson s’atténue à la cuisson ou au séchage.',
    },
    compounds: [
      {
        name: 'Houttuynine',
        group: 'Aldéhyde',
        foundIn: 'Feuilles fraîches',
        effect:
          'Donne l’odeur de poisson. Antibactérienne lors d’essais en laboratoire, et instable une fois la feuille séchée.',
      },
      {
        name: '2-Undécanone',
        group: 'Cétone',
        foundIn: 'Huile essentielle',
        effect:
          'Principal constituant de l’huile après séchage. Anti-inflammatoire dans les études chez l’animal.',
      },
      {
        name: 'Quercitrine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles',
        effect: 'On lui attribue l’effet diurétique.',
      },
    ],
    range: {
      native:
        'Asie de l’Est et du Sud-Est, de l’Himalaya au Japon et à Java. Échappée des jardins et envahissante en Europe et en Amérique du Nord.',
      habitat: 'Sols humides et ombragés : berges de ruisseau, fossés, coins humides du jardin.',
      harvest:
        'Feuilles toute l’année sous les tropiques, de la fin du printemps à l’automne ailleurs.',
    },
    identification: [
      'Feuilles en cœur sur des pétioles rougeâtres, alternes le long de la tige',
      'Forte odeur de poisson cru au froissement',
      'Épi de fleurs jaune au-dessus de quatre bractées blanches semblables à des pétales',
    ],
    lookalikes: [
      {
        name: 'Poivrier lolot',
        tell: 'Feuilles luisantes, aux nervures très marquées, à l’odeur poivrée et non de poisson. C’est le lá lốt dans lequel on enroule le bœuf grillé.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, aux doses médicinales'],
      interactions: [],
      note: 'En Chine, des préparations injectables tirées de la plante ont provoqué des réactions allergiques graves et ont été retirées. La manger ou la boire n’a pas montré le même risque.',
    },
    buy: ['plante séchée', 'gélules', 'plants'],
  },
  perilla: {
    commonNames: ['Périlla', 'Shiso', 'Pérille de Nankin', 'Tía tô'],
    summary:
      'Annuelle de la famille de la menthe, aux feuilles frisées, pourpres au revers chez le type vietnamien. C’est d’abord une herbe de cuisine, et le remède maison classique du rhume débutant : on l’incorpore à une bouillie de riz brûlante pour faire transpirer.',
    partsUsed: ['Feuilles', 'Tiges', 'Graines'],
    medicinalUses: [
      {
        use: 'Feuille dans une bouillie de riz chaude ou en infusion au début d’un rhume',
        preparation: 'Feuilles fraîches dans une bouillie de riz, ou infusion',
      },
      {
        use: 'Extrait de feuille contre le rhume des foins saisonnier',
        preparation: 'Extrait standardisé en acide rosmarinique',
      },
      {
        use: 'Feuilles mangées avec les fruits de mer pour apaiser l’estomac, et prises contre les nausées',
        preparation: 'Feuilles fraîches ou infusion',
      },
    ],
    food: {
      parts: 'Feuilles, épis floraux et graines',
      notes:
        'Cru avec la viande grillée et les nouilles, cuit avec des escargots et de l’aubergine, ou en pickles. Les graines donnent une huile de cuisine riche en oméga-3.',
    },
    compounds: [
      {
        name: 'Périllaldéhyde',
        group: 'Monoterpène',
        foundIn: 'Huile essentielle des feuilles',
        effect: 'Donne le parfum. Antimicrobien, et calmant dans les études chez l’animal.',
      },
      {
        name: 'Acide rosmarinique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect: 'Atténue l’inflammation allergique. À la base des essais sur le rhume des foins.',
      },
      {
        name: 'Lutéoline',
        group: 'Flavonoïde',
        foundIn: 'Feuilles et graines',
        effect: 'Anti-inflammatoire et antiallergique dans les études en laboratoire.',
      },
      {
        name: 'Périlla-cétone',
        group: 'Cétone furanique',
        foundIn: 'Certaines souches sauvages, surtout à la floraison',
        effect:
          'Lèse les poumons des bovins et des chevaux qui broutent la plante. Les variétés de cuisine en contiennent peu.',
      },
    ],
    range: {
      native:
        'De l’Himalaya à l’Asie de l’Est et du Sud-Est. Naturalisé dans l’est des États-Unis.',
      habitat:
        'Jardins et pots. Se ressème le long des chemins, en bordure de champ et dans les terrains vagues.',
      harvest: 'Feuilles pendant toute la saison chaude, avant que la plante ne monte en graines.',
    },
    identification: [
      'Feuilles larges, dentées, gaufrées, opposées sur une tige quadrangulaire',
      'Feuilles vertes dessus et pourpres dessous, ou entièrement pourpres',
      'Parfum chaud, entre menthe, cumin et cannelle',
    ],
    lookalikes: [
      {
        name: 'Coléus',
        tell: 'Plante ornementale aux feuilles à motifs très contrastés, sans le parfum du périlla. Ne se mange pas.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, aux doses médicinales'],
      interactions: [
        'L’huile de graines en grande quantité peut renforcer l’effet des anticoagulants',
      ],
    },
    buy: ['feuilles séchées', 'huile en capsules', 'graines'],
  },
  lemongrass: {
    commonNames: ['Citronnelle', 'Verveine des Indes', 'Sả'],
    summary:
      'Graminée tropicale en touffe, à la base parfumée au citron. C’est un pilier de la cuisine d’Asie du Sud-Est, et la principale plante du bain de vapeur auquel les familles vietnamiennes ont recours contre le rhume.',
    partsUsed: ['Bases des tiges', 'Feuilles'],
    medicinalUses: [
      {
        use: 'Vapeur inhalée, en transpirant sous une couverture, au début d’un rhume ou d’une grippe',
        preparation: 'Feuilles bouillies avec d’autres plantes aromatiques, en bain de vapeur',
      },
      {
        use: 'Infusion contre les ballonnements, les crampes et les lourdeurs d’estomac',
        preparation: 'Infusion de tiges écrasées, souvent avec du gingembre',
      },
      {
        use: 'Parfum ou infusion pour apaiser les tensions',
        preparation: 'Infusion, ou huile essentielle en diffusion',
      },
      {
        use: 'Huile diluée sur les mycoses de la peau',
        preparation: 'Huile essentielle diluée dans une huile végétale',
      },
    ],
    food: {
      parts: 'La partie basse et pâle de la tige',
      notes:
        'Écrasée entière dans les bouillons, ou émincée très finement dans les marinades, les currys et les salades. Les feuilles vertes sont trop coriaces pour être mangées, mais donnent une bonne infusion.',
    },
    compounds: [
      {
        name: 'Citral',
        group: 'Aldéhyde monoterpénique',
        foundIn: 'Huile essentielle, dont il forme environ les trois quarts',
        effect:
          'Donne le parfum de citron. Antifongique et antibactérien lors d’essais en laboratoire.',
      },
      {
        name: 'Myrcène',
        group: 'Monoterpène',
        foundIn: 'Huile essentielle',
        effect: 'Antalgique et sédatif dans les études chez l’animal.',
      },
      {
        name: 'Géraniol',
        group: 'Alcool monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Odeur de rose. Repousse les insectes.',
      },
    ],
    range: {
      native: 'Asie du Sud-Est insulaire. Cultivée dans toute la zone tropicale.',
      habitat:
        'Jardins, bordures de champ et pots, en plein soleil. Rarement trouvée à l’état vraiment sauvage.',
      harvest:
        'Tiges toute l’année sous les tropiques. Coupez-les au ras du sol dès qu’elles ont l’épaisseur d’un doigt.',
    },
    identification: [
      'Touffe dense de feuilles arquées, vert bleuté, à bord rêche, atteignant 1,5 m',
      'Base renflée, pâle, formée de couches, comme un mince poireau',
      'Franche odeur de citron quand on froisse une feuille',
    ],
    lookalikes: [
      {
        name: 'Citronnelle de Ceylan',
        tell: 'Bases des tiges rougeâtres et odeur plus âpre, savonneuse. Cultivée pour les répulsifs contre les insectes, pas pour la cuisine.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, aux doses médicinales'],
      interactions: [],
      note: 'L’huile essentielle non diluée irrite la peau. Le bord des feuilles peut couper les doigts.',
    },
    buy: ['feuilles séchées', 'huile essentielle', 'plants'],
  },
  'stinking-passionflower': {
    commonNames: ['Passiflore fétide', 'Poc-poc', 'Lạc tiên', 'Chùm bao'],
    summary:
      'Liane velue qui court sur les clôtures et les terrains vagues, au petit fruit enveloppé d’une cage de dentelle verte. Au Viêt Nam, c’est la première plante que l’on cite contre le mauvais sommeil, et elle est inscrite à la pharmacopée nationale pour cet usage.',
    partsUsed: ['Tiges feuillées', 'Fruit mûr'],
    medicinalUses: [
      {
        use: 'Prise le soir en cas de difficultés d’endormissement et de sommeil agité, peuplé de rêves',
        preparation:
          'Décoction de la liane séchée, ou sirop, souvent avec de l’embryon de lotus et de la feuille d’érythrine',
      },
      {
        use: 'Prise contre la tension nerveuse et les palpitations',
        preparation: 'Infusion de la liane séchée',
      },
    ],
    food: {
      parts: 'Fruit jaune orangé bien mûr, et jeunes pousses cuites',
      notes:
        'Le fruit mûr est sucré et les enfants le mangent directement sur la liane. Les jeunes pousses se mangent bouillies, comme légume. Ne mangez jamais le fruit vert ni les feuilles crues.',
    },
    compounds: [
      {
        name: 'Vitexine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles et tiges',
        effect:
          'Calmante dans les études chez l’animal. Elle agirait sur les mêmes récepteurs que les médicaments sédatifs.',
      },
      {
        name: 'Isovitexine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles et tiges',
        effect: 'Proche parente de la vitexine, à l’activité calmante comparable chez l’animal.',
      },
      {
        name: 'Hétérosides cyanogènes',
        group: 'Hétérosides',
        foundIn: 'Fruit vert et feuilles crues',
        effect:
          'Libèrent du cyanure à la mastication. Détruits par la maturation, le séchage et l’ébullition.',
      },
    ],
    range: {
      native:
        'Amérique tropicale. Aujourd’hui mauvaise herbe commune en Asie tropicale, en Afrique, dans le nord de l’Australie et dans le Pacifique.',
      habitat: 'Clôtures, haies, bords de route, bordures de champ et terrains vagues, au soleil.',
      harvest:
        'Tiges feuillées toute l’année sous les tropiques, de préférence à la floraison. Fruit quand il vire au jaune orangé.',
    },
    identification: [
      'Feuilles à trois lobes, couvertes de poils doux, à l’odeur fétide au froissement',
      'Fleurs de passiflore blanches à violet pâle, de 3 à 5 cm de diamètre',
      'Fruit de la taille d’une bille, enfermé dans une cage de bractées vertes, plumeuses et collantes',
    ],
    lookalikes: [
      {
        name: 'Autres passiflores sauvages',
        tell: 'Seule cette espèce enveloppe son fruit d’une cage plumeuse. Plusieurs autres ont des fruits qui restent toxiques.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse et allaitement', 'Avant de conduire ou d’utiliser des machines'],
      interactions: ['Renforce l’effet des somnifères, des sédatifs et de l’alcool'],
      note: 'N’utilisez que la feuille séchée ou bouillie et le fruit bien mûr.',
    },
    buy: ['plante séchée', 'sirop', 'graines'],
  },
  'sacred-lotus': {
    commonNames: ['Lotus sacré', 'Lotus d’Orient', 'Sen'],
    summary:
      'La fleur d’eau rose des étangs d’Asie, dont toutes les parties sont utilisées. Les graines et le rhizome se mangent, la feuille sert à envelopper le riz, et l’embryon vert et amer logé dans chaque graine donne une infusion du soir classique pour le sommeil.',
    partsUsed: ['Embryon de la graine', 'Graines', 'Feuilles', 'Rhizome', 'Étamines'],
    medicinalUses: [
      {
        use: 'Infusion d’embryons contre l’agitation et les difficultés à dormir',
        preparation: 'Une pincée d’embryons séchés (tâm sen) en infusion',
      },
      {
        use: 'Graines contre les selles molles chroniques et le manque d’appétit',
        preparation: 'Graines cuites en bouillie ou en soupe sucrée',
      },
      {
        use: 'Infusion de feuilles pour le poids et les graisses du sang',
        preparation: 'Infusion de feuilles séchées ou extrait',
      },
    ],
    food: {
      parts: 'Graines, rhizome, jeunes tiges, et étamines pour parfumer le thé',
      notes:
        'Les graines entrent dans les soupes sucrées et les gâteaux de fête, le rhizome se tranche dans les sautés et les soupes, et les jeunes tiges se préparent en pickles pour les salades. Retirez l’embryon vert, sauf si vous recherchez son amertume.',
    },
    compounds: [
      {
        name: 'Néférine',
        group: 'Alcaloïde',
        foundIn: 'Embryon de la graine',
        effect: 'Sédative et hypotensive dans les études chez l’animal.',
      },
      {
        name: 'Liensinine',
        group: 'Alcaloïde',
        foundIn: 'Embryon de la graine',
        effect:
          'Relâche les vaisseaux sanguins et régularise le rythme cardiaque dans les études en laboratoire.',
      },
      {
        name: 'Nuciférine',
        group: 'Alcaloïde',
        foundIn: 'Feuilles',
        effect:
          'Agit sur les récepteurs de la dopamine et de la sérotonine. Réduit l’accumulation de graisse dans les études chez l’animal.',
      },
    ],
    range: {
      native: 'Régions chaudes d’Asie, de l’Iran au Japon, et nord de l’Australie.',
      habitat: 'Eaux calmes, peu profondes et vaseuses : mares, lacs, champs inondés.',
      harvest:
        'Fleurs et feuilles en été, graines dès la fin de l’été, rhizomes en automne et en hiver.',
    },
    identification: [
      'Feuilles rondes atteignant 60 cm, sur lesquelles l’eau perle, portées au-dessus de l’eau par des pétioles piquants',
      'Grandes fleurs roses ou blanches sur de hautes tiges distinctes',
      'Réceptacle à sommet plat, en pomme d’arrosoir, aux graines logées dans des alvéoles',
    ],
    lookalikes: [
      {
        name: 'Nénuphars',
        tell: 'Les feuilles flottent à la surface et sont fendues jusqu’au centre. Pas de réceptacle en pomme d’arrosoir.',
      },
    ],
    safety: {
      avoidIf: ['Tension artérielle basse, pour l’embryon', 'Constipation, pour les graines'],
      interactions: ['L’embryon peut renforcer l’effet des sédatifs et des antihypertenseurs'],
    },
    buy: ['graines séchées', 'tisane de cœurs de lotus', 'feuilles séchées', 'graines à semer'],
  },
  'sensitive-plant': {
    commonNames: ['Sensitive', 'Mimosa pudique', 'Mắc cỡ', 'Xấu hổ', 'Trinh nữ'],
    summary:
      'La mauvaise herbe rampante et épineuse dont les feuilles se referment au toucher. Commune au bord de toutes les routes tropicales, elle est employée en médecine populaire vietnamienne pour le sommeil et contre le mal de dos.',
    partsUsed: ['Tiges feuillées', 'Racine'],
    medicinalUses: [
      {
        use: 'Prise avant le coucher contre l’insomnie et l’agitation nerveuse',
        preparation: 'Décoction des tiges feuillées séchées',
      },
      {
        use: 'Racine contre le mal de dos et les douleurs articulaires',
        preparation: 'Racine tranchée, grillée, puis en décoction ou macérée dans l’alcool de riz',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Mimosine',
        group: 'Acide aminé non protéique',
        foundIn: 'Plante entière, surtout les graines et les jeunes pousses',
        effect:
          'Bloque la division cellulaire. Provoque la chute du poil et un goitre chez les animaux qui broutent la plante.',
      },
      {
        name: 'Orientine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles',
        effect: 'Antioxydante. Calmante dans les études chez l’animal.',
      },
      {
        name: 'Tanins',
        group: 'Polyphénols',
        foundIn: 'Racine',
        effect: 'Astringents. C’est pourquoi la racine est aussi employée contre la diarrhée.',
      },
    ],
    range: {
      native: 'Amérique tropicale. Aujourd’hui mauvaise herbe dans toute la zone tropicale.',
      habitat:
        'Bords de route, pelouses, pâturages, terrains vagues et bordures de champ, au soleil.',
      harvest: 'Toute l’année. Tiges à la floraison, racines sur les plantes âgées.',
    },
    identification: [
      'Feuilles d’aspect plumeux, qui se replient et s’affaissent en quelques secondes dès qu’on les touche',
      'Capitules roses en pompon, d’environ 1 cm de diamètre',
      'Tiges rougeâtres et épineuses qui s’étalent sur le sol',
    ],
    lookalikes: [
      {
        name: 'Sensitive géante',
        tell: 'Plante sarmenteuse bien plus grande, aux tiges quadrangulaires garnies d’aiguillons crochus. Ses feuilles se replient lentement. Toxique pour le bétail.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse et allaitement', 'Maladie de la thyroïde', 'Usage prolongé'],
      interactions: ['Renforce l’effet des sédatifs'],
      note: 'À cause de la mimosine, tenez-vous-en à des cures courtes et aux quantités traditionnelles.',
    },
    buy: ['plante séchée', 'gélules', 'graines'],
  },
  'coral-tree': {
    commonNames: ['Érythrine de l’Inde', 'Arbre corail', 'Vông nem'],
    summary:
      'Arbre épineux du littoral, aux fleurs écarlates en forme de griffe, souvent planté en haie vive. Ses feuilles enveloppent le porc fermenté vietnamien et se boivent le soir en infusion pour le sommeil.',
    partsUsed: ['Feuilles', 'Écorce'],
    medicinalUses: [
      {
        use: 'Infusion de feuilles contre les difficultés à dormir et l’agitation',
        preparation: 'Feuilles séchées en infusion, ou jeunes feuilles cuites en soupe',
      },
      {
        use: 'Prise pour calmer l’anxiété',
        preparation: 'Infusion de feuilles',
      },
      {
        use: 'Écorce contre les douleurs rhumatismales',
        preparation: 'Décoction d’écorce',
      },
    ],
    food: {
      parts: 'Jeunes feuilles',
      notes:
        'Servent à envelopper le nem chua, et se mangent cuites en soupe, comme légume légèrement sédatif. Les graines sont toxiques.',
    },
    compounds: [
      {
        name: 'Hypaphorine',
        group: 'Alcaloïde indolique',
        foundIn: 'Graines et feuilles',
        effect: 'Allonge le sommeil chez la souris.',
      },
      {
        name: 'Érysovine',
        group: 'Alcaloïde d’érythrine',
        foundIn: 'Feuilles, écorce et graines',
        effect:
          'Calmante en petite quantité. En grande quantité, elle relâche les muscles à la manière du curare.',
      },
      {
        name: 'Érythraline',
        group: 'Alcaloïde d’érythrine',
        foundIn: 'Écorce et graines',
        effect: 'Sédative et anti-inflammatoire dans les études chez l’animal.',
      },
    ],
    range: {
      native:
        'Littoraux, de l’Afrique de l’Est et de l’Inde jusqu’au Pacifique, en passant par l’Asie du Sud-Est.',
      habitat: 'Forêt littorale, haies de village, jardins et bords de route.',
      harvest:
        'Feuilles pendant la saison de végétation, avant que l’arbre ne les perde pour fleurir.',
    },
    identification: [
      'Feuilles à trois folioles larges et triangulaires, celle du milieu étant la plus grande',
      'Tronc et branches garnis de courtes épines noires',
      'Grappes denses de fleurs écarlates en forme de griffe, sur des branches nues',
    ],
    lookalikes: [
      {
        name: 'Autres érythrines',
        tell: 'De nombreuses espèces ornementales se ressemblent, avec des alcaloïdes plus ou moins puissants. N’utilisez que les arbres connus localement sous le nom de vông nem.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse et allaitement', 'Tension artérielle basse', 'Avant de conduire'],
      interactions: ['Renforce l’effet des sédatifs, des myorelaxants et de l’alcool'],
      note: 'Ne mangez jamais les graines.',
    },
    buy: ['feuilles séchées', 'graines'],
  },
  'bitter-melon': {
    commonNames: ['Margose', 'Melon amer', 'Khổ qua', 'Mướp đắng'],
    summary:
      'Cucurbitacée grimpante au fruit verruqueux, d’une amertume intense, consommé comme légume dans toute l’Asie. C’est la plante alimentaire la plus employée pour la glycémie, avec des essais cliniques chez l’humain aux résultats mitigés.',
    partsUsed: ['Fruit immature', 'Feuilles'],
    medicinalUses: [
      {
        use: 'Fruit ou jus pour faire baisser la glycémie dans le diabète de type 2',
        preparation: 'Jus frais, tranches séchées en infusion, ou gélules',
      },
      {
        use: 'Bain de feuilles contre les boutons de chaleur (bourbouille) chez l’enfant',
        preparation: 'Feuilles bouillies dans l’eau du bain',
      },
    ],
    food: {
      parts: 'Fruit vert immature, débarrassé des graines et de la pulpe blanche',
      notes:
        'Farcie au porc dans une soupe, sautée avec des œufs, ou émincée crue sur de la glace avec de la viande séchée effilochée. La saler ou la blanchir enlève une partie de l’amertume.',
    },
    compounds: [
      {
        name: 'Charantine',
        group: 'Mélange d’hétérosides stéroïdiques',
        foundIn: 'Fruit',
        effect: 'Fait baisser la glycémie dans les études chez l’animal.',
      },
      {
        name: 'Momordicine I',
        group: 'Triterpène de type cucurbitane',
        foundIn: 'Feuilles et fruit',
        effect:
          'L’un des principes amers. Améliore la captation du glucose dans les études en laboratoire.',
      },
      {
        name: 'Vicine',
        group: 'Hétéroside pyrimidique',
        foundIn: 'Graines',
        effect:
          'Peut déclencher la destruction des globules rouges chez les personnes atteintes d’un déficit en G6PD.',
      },
    ],
    range: {
      native: 'Afrique et Asie tropicales. Cultivée et naturalisée dans toute la zone tropicale.',
      habitat:
        'Treillages et clôtures de jardin. Une forme sauvage à petits fruits grimpe dans les haies.',
      harvest: 'Fruit encore vert et ferme, pendant toute la saison chaude.',
    },
    identification: [
      'Liane grêle à vrilles, aux feuilles palmées, profondément lobées',
      'Petites fleurs jaunes à cinq pétales',
      'Fruit verruqueux en fuseau, qui devient orange à maturité et s’ouvre sur des graines enrobées de rouge',
    ],
    lookalikes: [
      {
        name: 'Gac',
        tell: 'Liane bien plus grande, au fruit rond et épineux de la taille d’un petit melon.',
      },
    ],
    safety: {
      avoidIf: [
        'Grossesse',
        'Déficit en G6PD',
        'Jeunes enfants, pour les graines et leur enveloppe rouge à maturité',
      ],
      interactions: [
        'Renforce l’effet des antidiabétiques et de l’insuline : la glycémie peut trop baisser',
      ],
    },
    buy: ['tranches séchées', 'gélules', 'graines'],
  },
  guava: {
    commonNames: ['Goyavier', 'Goyave', 'Ổi'],
    summary:
      'Petit arbre fruitier à l’écorce qui se desquame, cultivé dans les jardins de toute la zone tropicale. Ses jeunes feuilles et ses bourgeons sont le remède familial contre la diarrhée partout où il pousse.',
    partsUsed: ['Jeunes feuilles et bourgeons', 'Fruit'],
    medicinalUses: [
      {
        use: 'Feuille contre la diarrhée subite',
        preparation:
          'Décoction de jeunes feuilles et de bourgeons, ou bourgeons mâchés avec un peu de sel',
      },
      {
        use: 'Infusion de feuilles pendant les repas pour atténuer la hausse de la glycémie',
        preparation: 'Infusion de feuilles',
      },
      {
        use: 'Extrait de feuilles contre les règles douloureuses',
        preparation: 'Gélules d’extrait de feuilles standardisé',
      },
    ],
    food: {
      parts: 'Fruit',
      notes:
        'Se mange croquant et encore un peu vert, avec du sel pimenté, ou mûr et tendre. Très riche en vitamine C. Le fruit vert constipe.',
    },
    compounds: [
      {
        name: 'Quercétine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles',
        effect:
          'Détend la paroi de l’intestin et ralentit ses mouvements : c’est la raison avancée pour expliquer qu’elle soulage la diarrhée.',
      },
      {
        name: 'Guaijavérine',
        group: 'Flavonoïde',
        foundIn: 'Feuilles',
        effect:
          'Antibactérienne lors d’essais en laboratoire, y compris contre les bactéries de la carie dentaire.',
      },
      {
        name: 'Acide ellagique',
        group: 'Polyphénol',
        foundIn: 'Feuilles et écorce',
        effect: 'Astringent : resserre la muqueuse de l’intestin et réduit les pertes de liquide.',
      },
    ],
    range: {
      native:
        'Amérique tropicale. Cultivé et naturalisé dans toutes les régions tropicales et subtropicales.',
      habitat: 'Jardins, vergers, bords de route et fourrés secondaires.',
      harvest: 'Jeunes feuilles toute l’année. Fruits surtout en saison des pluies.',
    },
    identification: [
      'Écorce lisse, cuivrée, qui se détache par plaques',
      'Feuilles opposées, ovales, aux nervures très marquées, en creux, aromatiques au froissement',
      'Fleurs blanches à houppe d’étamines, puis fruits ronds à piriformes',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Constipation'],
      interactions: ['L’infusion de feuilles peut renforcer l’effet des antidiabétiques'],
      note: 'Une diarrhée accompagnée de fièvre ou de sang, ou qui dure plus de deux jours, nécessite un médecin, et les petits enfants ont d’abord besoin d’être réhydratés.',
    },
    buy: ['feuilles séchées', 'gélules d’extrait de feuilles', 'graines'],
  },
  andrographis: {
    commonNames: ['Andrographis', 'Chirette verte', 'Roi des amers', 'Xuyên tâm liên'],
    summary:
      'Annuelle grêle, amère dans toutes ses parties, cultivée dans toute l’Asie du Sud et du Sud-Est. C’est l’une des rares plantes pour lesquelles les essais montrent de façon concordante qu’elle raccourcit les rhumes et les maux de gorge.',
    partsUsed: ['Feuilles', 'Sommités fleuries'],
    medicinalUses: [
      {
        use: 'Extrait pris dès les premiers signes de rhume, de mal de gorge ou de sinusite',
        preparation: 'Comprimés d’extrait standardisé, pendant une semaine au plus',
      },
      {
        use: 'Pris tout l’hiver pour prévenir les rhumes',
        preparation: 'Comprimés d’extrait faiblement dosés',
      },
      {
        use: 'Pris contre les diarrhées infectieuses',
        preparation: 'Feuille en poudre ou décoction',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Andrographolide',
        group: 'Lactone diterpénique',
        foundIn: 'Feuilles',
        effect:
          'Principal principe amer. Anti-inflammatoire, et marqueur servant à standardiser les extraits.',
      },
      {
        name: 'Néoandrographolide',
        group: 'Hétéroside diterpénique',
        foundIn: 'Feuilles',
        effect: 'Anti-inflammatoire et fébrifuge dans les études chez l’animal.',
      },
      {
        name: '14-Désoxy-11,12-didéhydroandrographolide',
        group: 'Lactone diterpénique',
        foundIn: 'Feuilles et tiges',
        effect:
          'Relâche les voies respiratoires et fait baisser la tension artérielle dans les études chez l’animal.',
      },
    ],
    range: {
      native:
        'Inde et Sri Lanka. Cultivé et naturalisé dans toute l’Asie du Sud-Est et dans les Caraïbes.',
      habitat:
        'Plates-bandes de jardin, bordures de champ, bords de route et terrains vagues dégagés.',
      harvest: 'Sommités feuillées au début de la floraison, environ trois mois après le semis.',
    },
    identification: [
      'Annuelle dressée atteignant 1 m, à tige quadrangulaire vert foncé',
      'Feuilles opposées, étroites, lancéolées, glabres',
      'Petites fleurs blanches à lèvre marquée de pourpre, puis fines capsules dressées',
    ],
    lookalikes: [],
    safety: {
      avoidIf: [
        'Grossesse et projet de grossesse',
        'Maladies auto-immunes',
        'Avant une intervention chirurgicale',
      ],
      interactions: [
        'Peut renforcer l’effet des anticoagulants et des antihypertenseurs',
        'Peut contrecarrer l’effet des immunosuppresseurs',
      ],
      note: 'Des réactions allergiques, parfois graves, ont été signalées. Arrêtez à la moindre éruption ou au moindre gonflement. Les fortes doses dérangent l’estomac.',
    },
    buy: ['plante séchée', 'comprimés d’extrait', 'graines'],
  },
};
