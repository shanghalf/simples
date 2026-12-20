import type { SpeciesText } from '../types.ts';

export const frA: Record<string, SpeciesText> = {
  'stinging-nettle': {
    commonNames: ['Ortie dioïque', 'Grande ortie'],
    summary:
      'Vivace urticante des sols riches et remués. Les jeunes pousses donnent un légume cuit riche en minéraux ; la feuille et la racine s’emploient séparément en phytothérapie.',
    partsUsed: ['Jeunes feuilles', 'Racine', 'Graines'],
    medicinalUses: [
      {
        use:
          'Extrait de racine contre les troubles urinaires de l’hypertrophie bénigne de la prostate',
        preparation: 'Extrait de racine standardisé, souvent associé au palmier de Floride',
      },
      {
        use:
          'Feuille contre les douleurs de l’arthrose, bue en infusion ou appliquée fraîche sur l’articulation',
        preparation: 'Infusion de feuilles, gélules, ou feuille fraîche sur la peau',
      },
      {
        use: 'Feuille lyophilisée contre les symptômes du rhume des foins',
        preparation: 'Gélules de feuille lyophilisée',
      },
    ],
    food: {
      parts: 'Jeunes pousses, cueillies avant la floraison',
      notes:
        'Le blanchiment ou le séchage supprime le pouvoir urticant. S’emploie comme l’épinard dans les soupes, le pesto et les farces. Laissez les vieilles feuilles : après la floraison, il s’y forme des cristaux qui crissent sous la dent.',
    },
    compounds: [
      {
        name: 'Histamine',
        group: 'Amine biogène',
        foundIn: 'Poils urticants',
        effect:
          'Avec la sérotonine et l’acétylcholine, elle provoque la piqûre. Neutralisée par la chaleur et le séchage.',
      },
      {
        name: 'Quercétine',
        group: 'Flavonoïde',
        foundIn: 'Feuille',
        effect:
          'Antioxydant. Dans les études en laboratoire, elle stabilise les mastocytes : c’est l’explication avancée pour l’usage contre le rhume des foins.',
      },
      {
        name: 'Bêta-sitostérol',
        group: 'Stérol végétal',
        foundIn: 'Racine',
        effect:
          'On pense qu’il contribue à l’effet sur la prostate : pris seul, il améliore le débit urinaire dans les essais.',
      },
      {
        name: 'Acide caféoylmalique',
        group: 'Acide phénolique',
        foundIn: 'Feuille',
        effect:
          'Principal composé phénolique de la feuille. Anti-inflammatoire dans les tests en laboratoire.',
      },
    ],
    range: {
      native:
        'Europe, Asie tempérée et Afrique du Nord. Naturalisée en Amérique du Nord et dans la plupart des autres régions tempérées.',
      habitat:
        'Sols riches en azote : haies, berges de rivières, lisières de bois, cours de ferme, friches.',
      harvest: 'Jeunes pousses au printemps, avant la floraison. Racine en automne.',
    },
    identification: [
      'Feuilles opposées, dentées, en forme de cœur, sur une tige quadrangulaire',
      'Couverte de poils urticants',
      'Grappes de fleurs verdâtres, pendantes, semblables à des chatons, à l’aisselle des feuilles',
    ],
    lookalikes: [
      {
        name: 'Lamier blanc',
        tell:
          'Ne pique pas. Fleurs blanches en casque, disposées en verticilles autour de la tige.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse, aux doses médicinales'],
      interactions: [
        'Peut renforcer l’effet des diurétiques, des antihypertenseurs et des antidiabétiques',
        'La feuille est riche en vitamine K, qui s’oppose à l’action de la warfarine',
      ],
    },
    buy: ['feuilles séchées', 'gélules d’extrait de racine', 'graines'],
  },
  'german-chamomile': {
    commonNames: ['Camomille matricaire', 'Camomille allemande', 'Matricaire'],
    summary:
      'Annuelle des bords de champs, aux fleurs de marguerite parfumées à la pomme. L’une des tisanes les plus largement consommées, employée pour calmer l’estomac et les nerfs.',
    partsUsed: ['Capitules'],
    medicinalUses: [
      {
        use: 'Extrait contre l’anxiété généralisée',
        preparation: 'Gélules d’extrait standardisé',
      },
      {
        use: 'Infusion avant le coucher en cas d’insomnie légère',
        preparation:
          'Infusion, couverte pendant qu’elle infuse pour retenir les huiles essentielles',
      },
      {
        use: 'Infusion contre les crampes, les gaz et l’estomac dérangé',
        preparation: 'Infusion',
      },
      {
        use: 'Crème ou compresse sur une peau irritée, enflammée',
        preparation: 'Crème, ou infusion forte refroidie, en compresse',
      },
    ],
    food: {
      parts: 'Capitules',
      notes: 'Frais ou séchés, pour les infusions, les sirops et pour parfumer la crème.',
    },
    compounds: [
      {
        name: 'Apigénine',
        group: 'Flavonoïde',
        foundIn: 'Fleurs',
        effect:
          'Se lie, dans les études en laboratoire, aux mêmes récepteurs cérébraux que les benzodiazépines : c’est le mécanisme avancé pour son action calmante.',
      },
      {
        name: 'Alpha-bisabolol',
        group: 'Alcool sesquiterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Anti-inflammatoire, apaisant pour la peau et la muqueuse de l’estomac.',
      },
      {
        name: 'Chamazulène',
        group: 'Azulène',
        foundIn: 'Huile essentielle distillée',
        effect:
          'Se forme à partir de la matricine lors de la distillation à la vapeur et donne à l’huile sa couleur bleu foncé. Anti-inflammatoire.',
      },
      {
        name: 'Matricine',
        group: 'Lactone sesquiterpénique',
        foundIn: 'Fleurs',
        effect: 'Précurseur incolore du chamazulène, anti-inflammatoire par elle-même.',
      },
    ],
    range: {
      native:
        'Europe du Sud et de l’Est et Asie occidentale. Naturalisée dans toutes les régions tempérées.',
      habitat:
        'Bords de champs cultivés, bords de routes et friches sur sols légers. Largement cultivée.',
      harvest: 'Capitules bien ouverts, de la fin du printemps à l’été.',
    },
    identification: [
      'Fleurs de marguerite au cœur jaune bombé, creux quand on le coupe en deux',
      'Feuilles plumeuses, découpées en lanières fines comme des fils',
      'Douce odeur de pomme au froissement',
    ],
    lookalikes: [
      {
        name: 'Matricaire inodore',
        tell: 'Cœur de la fleur plein et aucune odeur.',
      },
      {
        name: 'Camomille puante',
        tell: 'Odeur désagréable. Peut provoquer des cloques sur la peau.',
      },
    ],
    safety: {
      avoidIf: [
        'Allergie aux Astéracées (famille de la marguerite), comme l’ambroisie ou le chrysanthème',
      ],
      interactions: [
        'Peut renforcer l’effet des sédatifs',
        'Cas rapportés de saignements accrus sous warfarine',
      ],
    },
    buy: ['fleurs séchées', 'tisane', 'huile essentielle', 'graines'],
  },
  elder: {
    commonNames: ['Sureau noir', 'Grand sureau'],
    summary:
      'Arbuste des haies qui donne deux récoltes : des fleurs crème au début de l’été et des baies noires en automne. Toutes les autres parties de la plante sont toxiques.',
    partsUsed: ['Fleurs', 'Baies mûres, cuites'],
    medicinalUses: [
      {
        use: 'Sirop ou extrait de baies pris dès les premiers signes d’un rhume ou d’une grippe',
        preparation: 'Sirop de baies cuites, pastilles ou extrait standardisé',
      },
      {
        use: 'Infusion chaude de fleurs de sureau pour faire transpirer lors des rhumes fébriles',
        preparation:
          'Infusion de fleurs, souvent avec de la menthe poivrée et de l’achillée millefeuille',
      },
    ],
    food: {
      parts: 'Fleurs, et baies mûres une fois cuites',
      notes:
        'Fleurs pour le sirop, les beignets et le vin pétillant. Cuisez et filtrez les baies pour en faire du sirop, de la confiture et du vin. Ne les mangez jamais crues.',
    },
    compounds: [
      {
        name: 'Cyanidine-3-glucoside',
        group: 'Anthocyane',
        foundIn: 'Baies',
        effect:
          'Le pigment violet foncé. Dans les études en laboratoire, les anthocyanes des baies se lient aux protéines de surface du virus de la grippe.',
      },
      {
        name: 'Rutine',
        group: 'Flavonoïde',
        foundIn: 'Fleurs',
        effect:
          'Principal flavonoïde des fleurs. Antioxydant ; soutient la paroi des petits vaisseaux sanguins.',
      },
      {
        name: 'Acide chlorogénique',
        group: 'Acide phénolique',
        foundIn: 'Fleurs et baies',
        effect: 'Antioxydant, également présent dans le café.',
      },
      {
        name: 'Sambunigrine',
        group: 'Hétéroside cyanogène',
        foundIn: 'Feuilles, écorce, graines, baies non mûres',
        effect:
          'Libère du cyanure lors de la digestion, ce qui provoque nausées et vomissements. Détruite par la cuisson.',
      },
    ],
    range: {
      native:
        'Europe, Afrique du Nord et Asie occidentale. Introduit en Amérique du Nord et en Australasie.',
      habitat: 'Haies, lisières de bois, fourrés et friches, surtout sur sol riche.',
      harvest:
        'Fleurs à la fin du printemps et au début de l’été. Baies à la fin de l’été et en automne.',
    },
    identification: [
      'Arbuste ou petit arbre à écorce liégeuse et crevassée, aux rameaux remplis de moelle',
      'Feuilles à cinq à sept folioles dentées, d’odeur désagréable au froissement',
      'Inflorescences crème à sommet plat, puis grappes pendantes de baies noires sur des pédoncules rouges',
    ],
    lookalikes: [
      {
        name: 'Sureau yèble',
        tell: 'Non ligneux : disparaît chaque hiver. Grappes de baies dressées.',
      },
      {
        name: 'Sureau à grappes',
        tell: 'Baies rouges en grappes coniques.',
      },
    ],
    safety: {
      avoidIf: [
        'Baies crues, feuilles, écorce ou tiges : toutes font vomir',
        'Grossesse et allaitement, faute de données',
      ],
      interactions: ['Peut s’opposer à l’effet des immunosuppresseurs'],
    },
    buy: ['baies séchées', 'sirop', 'fleurs séchées', 'plants'],
  },
  'st-johns-wort': {
    commonNames: ['Millepertuis perforé', 'Millepertuis', 'Herbe de la Saint-Jean'],
    summary:
      'Plante à fleurs jaunes des pelouses sèches, et l’un des rares médicaments à base de plantes étayés par des essais solides. Il interfère aussi avec plus de médicaments sur ordonnance que toute autre plante.',
    partsUsed: ['Sommités fleuries'],
    medicinalUses: [
      {
        use: 'Extrait standardisé contre la dépression légère à modérée',
        preparation: 'Comprimés d’extrait standardisé, pris pendant plusieurs semaines',
      },
      {
        use:
          'Macérat huileux rouge sur les petites brûlures, les écorchures et les nerfs douloureux',
        preparation: 'Fleurs fraîches macérées dans l’huile au soleil jusqu’à ce qu’elle rougisse',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Hyperforine',
        group: 'Phloroglucinol',
        foundIn: 'Fleurs et capsules de graines immatures',
        effect:
          'Ralentit la recapture de la sérotonine, de la dopamine et de la noradrénaline. Active aussi des enzymes du foie, ce qui est à l’origine de la plupart des interactions médicamenteuses.',
      },
      {
        name: 'Hypéricine',
        group: 'Naphtodianthrone',
        foundIn: 'Glandes sombres des pétales et des feuilles',
        effect:
          'Le pigment rouge qui sert à standardiser les extraits. À forte dose, rend la peau plus sensible à la lumière.',
      },
      {
        name: 'Hypéroside',
        group: 'Flavonoïde',
        foundIn: 'Fleurs et feuilles',
        effect: 'Contribue à l’effet antidépresseur dans les études chez l’animal.',
      },
    ],
    range: {
      native:
        'Europe, Asie occidentale et Afrique du Nord. Adventice envahissante en Amérique du Nord, en Australie, en Nouvelle-Zélande et en Afrique du Sud.',
      habitat: 'Pelouses sèches, bords de routes, talus de voies ferrées et clairières, au soleil.',
      harvest: 'Sommités fleuries autour du solstice d’été.',
    },
    identification: [
      'À contre-jour, les feuilles montrent des points translucides, les « perforations »',
      'Fleurs jaune vif à cinq pétales, ponctués de noir sur les bords',
      'Tige ronde à deux lignes saillantes. Les boutons écrasés tachent les doigts de rouge violacé.',
    ],
    lookalikes: [
      {
        name: 'Millepertuis maculé',
        tell: 'Tige quadrangulaire, et peu ou pas de points translucides sur les feuilles.',
      },
      {
        name: 'Séneçon jacobée',
        tell: 'Capitules de type marguerite et feuilles profondément lobées. Endommage le foie.',
      },
    ],
    safety: {
      avoidIf: [
        'Prise de tout médicament sur ordonnance, tant qu’un pharmacien ne l’a pas vérifié',
        'Grossesse et allaitement',
        'Trouble bipolaire : il peut déclencher un épisode maniaque',
      ],
      interactions: [
        'Rend les contraceptifs hormonaux moins fiables',
        'Dangereux avec les antidépresseurs : risque de syndrome sérotoninergique',
        'Abaisse les taux sanguins de la warfarine, de la digoxine, des médicaments contre le VIH, des médicaments antirejet de greffe, de certaines chimiothérapies et de bien d’autres',
      ],
      note: 'Peut provoquer une photosensibilisation, surtout sur peau claire.',
    },
    buy: ['comprimés d’extrait standardisé', 'plante séchée', 'macérat huileux'],
  },
  yarrow: {
    commonNames: ['Achillée millefeuille', 'Millefeuille', 'Herbe aux charpentiers'],
    summary:
      'Plante coriace et aromatique des gazons et des prés, aux feuilles plumeuses. Elle doit son nom à Achille, qui l’aurait employée sur les blessures des soldats.',
    partsUsed: ['Sommités fleuries', 'Feuilles'],
    medicinalUses: [
      {
        use:
          'Feuille fraîche ou lavage sur les petites coupures et les écorchures pour ralentir le saignement',
        preparation: 'Feuille fraîche froissée, ou infusion refroidie en lavage',
      },
      {
        use: 'Infusion amère en cas de manque d’appétit et de crampes légères',
        preparation: 'Infusion ou teinture avant les repas',
      },
      {
        use:
          'Infusion chaude avec de la fleur de sureau et de la menthe poivrée lors des rhumes fébriles',
        preparation: 'Infusion, bue chaude',
      },
    ],
    food: {
      parts: 'Jeunes feuilles',
      notes:
        'Amère et aromatique. Quelques jeunes feuilles dans une salade, ou à la place du houblon dans d’anciennes recettes de bière.',
    },
    compounds: [
      {
        name: 'Chamazulène',
        group: 'Azulène',
        foundIn: 'Huile essentielle distillée de certaines souches',
        effect: 'Anti-inflammatoire. Le même composé bleu que dans l’huile de camomille.',
      },
      {
        name: 'Lutéoline',
        group: 'Flavonoïde',
        foundIn: 'Sommités fleuries',
        effect:
          'Relâche le muscle intestinal dans les tests en laboratoire, ce qui concorde avec l’usage contre les crampes.',
      },
      {
        name: 'Achilléine',
        group: 'Alcaloïde',
        foundIn: 'Feuilles',
        effect: 'A raccourci le temps de coagulation dans de premières expériences chez l’animal.',
      },
      {
        name: '1,8-Cinéole',
        group: 'Monoterpène',
        foundIn: 'Huile essentielle',
        effect: 'Aromatique et légèrement antiseptique.',
      },
    ],
    range: {
      native: 'Régions tempérées d’Europe, d’Asie et d’Amérique du Nord.',
      habitat: 'Prés, gazons, bords de routes et pelouses sèches.',
      harvest: 'Sommités fleuries en été. Feuilles du printemps à l’automne.',
    },
    identification: [
      'Feuilles plumeuses divisées en une multitude de segments minuscules, d’où « millefeuille »',
      'Bouquets à sommet plat de petits capitules blancs ou roses',
      'Tige coriace, légèrement laineuse, et forte odeur aromatique',
    ],
    lookalikes: [
      {
        name: 'Grande ciguë',
        tell:
          'Tige creuse, glabre, tachée de pourpre, odeur de souris et inflorescences en ombelles.',
      },
      {
        name: 'Achillée sternutatoire',
        tell: 'Feuilles étroites, non divisées, finement dentées.',
      },
    ],
    safety: {
      avoidIf: ['Grossesse', 'Allergie aux Astéracées (famille de la marguerite)'],
      interactions: ['À forte dose, peut renforcer l’effet des anticoagulants'],
    },
    buy: ['plante séchée', 'teinture mère', 'graines'],
  },
  dandelion: {
    commonNames: ['Pissenlit', 'Dent-de-lion'],
    summary:
      'La mauvaise herbe la plus familière des régions tempérées du globe, comestible de la racine à la fleur. La feuille est un diurétique traditionnel, la racine un amer digestif.',
    partsUsed: ['Feuilles', 'Racine', 'Fleurs'],
    medicinalUses: [
      {
        use: 'Feuille comme diurétique léger',
        preparation: 'Infusion de feuilles ou extrait de feuilles fraîches',
      },
      {
        use: 'Racine comme amer pour stimuler l’appétit et l’écoulement de la bile',
        preparation: 'Racine mijotée dans l’eau, ou teinture avant les repas',
      },
    ],
    food: {
      parts: 'Feuilles, fleurs et racines',
      notes:
        'Jeunes feuilles en salade (couvrez la plante pendant une semaine pour adoucir l’amertume), fleurs pour le sirop et le vin, racine torréfiée comme succédané de café.',
    },
    compounds: [
      {
        name: 'Taraxastérol',
        group: 'Triterpène',
        foundIn: 'Racine et suc laiteux',
        effect: 'Anti-inflammatoire dans les études chez l’animal.',
      },
      {
        name: 'Acide chicorique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect: 'Antioxydant. Abaisse la glycémie dans les études chez l’animal.',
      },
      {
        name: 'Inuline',
        group: 'Fibre prébiotique',
        foundIn: 'Racine, jusqu’à 40 % en automne',
        effect: 'Parvient non digérée au gros intestin, où elle nourrit les bactéries bénéfiques.',
      },
      {
        name: 'Potassium',
        group: 'Minéral',
        foundIn: 'Feuilles',
        effect:
          'Teneur inhabituellement élevée, qui compense le potassium perdu du fait de son effet diurétique.',
      },
    ],
    range: {
      native: 'Europe et Asie. Aujourd’hui présent sur tous les continents sauf l’Antarctique.',
      habitat: 'Gazons, pâtures, bords de routes et presque tout terrain découvert.',
      harvest: 'Feuilles au début du printemps, fleurs au printemps, racines en automne.',
    },
    identification: [
      'Rosette de feuilles glabres, découpées en « dents de lion »',
      'Un seul capitule jaune sur chaque hampe creuse, sans feuilles ni ramifications',
      'Suc laiteux blanc s’écoulant de toute partie cassée',
    ],
    lookalikes: [
      {
        name: 'Porcelle enracinée',
        tell: 'Feuilles poilues et hampes florales pleines, ramifiées.',
      },
    ],
    safety: {
      avoidIf: [
        'Obstruction des voies biliaires ou calculs biliaires, pour la racine',
        'Allergie aux Astéracées (famille de la marguerite)',
      ],
      interactions: [
        'Peut renforcer l’effet des diurétiques et augmenter le taux de lithium',
        'Peut réduire l’absorption des antibiotiques de la famille des quinolones',
      ],
    },
    buy: ['racine séchée', 'racine torréfiée', 'feuilles séchées', 'graines'],
  },
  'ribwort-plantain': {
    commonNames: ['Plantain lancéolé', 'Petit plantain', 'Herbe à cinq coutures'],
    summary:
      'Plante des prés aux feuilles nervurées, présente partout où l’herbe est tondue ou piétinée. Un classique contre la toux, et la feuille vers laquelle se tourner après une piqûre d’ortie.',
    partsUsed: ['Feuilles'],
    medicinalUses: [
      {
        use: 'Sirop ou infusion de feuilles contre la toux sèche et irritative et le mal de gorge',
        preparation: 'Sirop, ou infusion préparée à l’eau tiède plutôt que bouillante',
      },
      {
        use:
          'Feuille fraîche écrasée sur les piqûres d’insectes, les piqûres d’ortie et les petites coupures',
        preparation: 'Mâchez ou écrasez une feuille propre et maintenez-la sur la peau',
      },
    ],
    food: {
      parts: 'Jeunes feuilles et boutons floraux',
      notes:
        'Les jeunes feuilles se mangent cuites mais sont filandreuses. Les épis encore fermés ont un goût de champignon.',
    },
    compounds: [
      {
        name: 'Aucubine',
        group: 'Hétéroside iridoïde',
        foundIn: 'Feuilles',
        effect:
          'Antibactérienne et anti-inflammatoire dans les tests en laboratoire. Perdue si la feuille sèche lentement et brunit.',
      },
      {
        name: 'Actéoside',
        group: 'Phényléthanoïde',
        foundIn: 'Feuilles',
        effect: 'Antioxydant et anti-inflammatoire.',
      },
      {
        name: 'Mucilage',
        group: 'Polysaccharides',
        foundIn: 'Feuilles et graines',
        effect: 'Forme un film apaisant sur la muqueuse irritée de la gorge.',
      },
    ],
    range: {
      native: 'Europe et Asie occidentale. Introduit dans le monde entier.',
      habitat: 'Prés, gazons, bords de chemins et de routes.',
      harvest: 'Feuilles du printemps à l’automne, de préférence avant la floraison.',
    },
    identification: [
      'Rosette de longues feuilles étroites à trois à cinq fortes nervures parallèles',
      'Hampes sans feuilles, sillonnées, terminées par un épi court et sombre',
      'Une couronne d’étamines pâles autour de l’épi à la floraison',
    ],
    lookalikes: [
      {
        name: 'Grand plantain',
        tell: 'Feuilles larges et ovales, long épi en queue de rat. S’emploie de la même façon.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['Le mucilage peut ralentir l’absorption des médicaments pris au même moment'],
    },
    buy: ['feuilles séchées', 'sirop pour la toux', 'graines'],
  },
  'pot-marigold': {
    commonNames: ['Calendula', 'Souci officinal', 'Souci des jardins'],
    summary:
      'Annuelle orangée des jardins, cultivée depuis des siècles pour les soins de la peau et comme substitut bon marché du safran. Ce n’est pas la même plante que les œillets d’Inde et les roses d’Inde.',
    partsUsed: ['Capitules', 'Pétales'],
    medicinalUses: [
      {
        use: 'Pommade sur les petites plaies, les écorchures et la peau enflammée',
        preparation: 'Pommade, crème ou macérat huileux',
      },
      {
        use: 'Crème pour atténuer les réactions cutanées pendant une radiothérapie',
        preparation: 'Pommade appliquée dès la première séance',
      },
      {
        use:
          'Infusion ou gargarisme en cas d’irritation de la bouche, de la gorge ou de la muqueuse de l’estomac',
        preparation: 'Infusion, employée aussi refroidie en bain de bouche',
      },
    ],
    food: {
      parts: 'Pétales',
      notes: 'Les pétales colorent le riz, le beurre et les soupes, et égaient les salades.',
    },
    compounds: [
      {
        name: 'Faradiol',
        group: 'Alcool triterpénique',
        foundIn: 'Fleurs, lié à des acides gras',
        effect:
          'Principal composé anti-inflammatoire. Dans les tests sur l’œdème cutané, son effet approche celui de l’indométacine.',
      },
      {
        name: 'Lutéine',
        group: 'Caroténoïde',
        foundIn: 'Pétales',
        effect: 'Pigment jaune orangé et antioxydant.',
      },
      {
        name: 'Isorhamnétine',
        group: 'Flavonoïde',
        foundIn: 'Fleurs, sous forme d’hétérosides',
        effect: 'Antioxydant. On pense qu’elle favorise la cicatrisation des plaies.',
      },
      {
        name: 'Acide oléanolique',
        group: 'Triterpène',
        foundIn: 'Fleurs, sous forme de saponosides',
        effect: 'Légèrement antimicrobien.',
      },
    ],
    range: {
      native:
        'Probablement l’Europe du Sud. Connu uniquement dans les jardins et, échappé de culture, à leurs abords.',
      habitat: 'Jardins. S’échappe dans les friches et au bord des routes sous climat doux.',
      harvest: 'Capitules ouverts tout l’été. Une cueillette fréquente entretient la floraison.',
    },
    identification: [
      'Capitules de type marguerite, orange ou jaunes, de 4 à 7 cm de diamètre',
      'Feuilles vert pâle, légèrement collantes, en forme de cuillère',
      'Graines recourbées, en forme de griffe',
    ],
    lookalikes: [
      {
        name: 'Œillets d’Inde et roses d’Inde',
        tell: 'Feuilles finement découpées, à odeur forte. Ne peuvent pas le remplacer.',
      },
    ],
    safety: {
      avoidIf: [
        'Allergie aux Astéracées (famille de la marguerite)',
        'Grossesse, pour l’usage interne',
      ],
      interactions: [],
    },
    buy: ['fleurs séchées', 'pommade', 'macérat huileux', 'graines'],
  },
  peppermint: {
    commonNames: ['Menthe poivrée'],
    summary:
      'Hybride naturel de la menthe aquatique et de la menthe verte, signalé pour la première fois en Angleterre en 1696. Son huile essentielle est l’un des traitements à base de plantes les mieux évalués contre l’intestin irritable.',
    partsUsed: ['Feuilles', 'Huile essentielle'],
    medicinalUses: [
      {
        use: 'Gélules enrobées d’huile essentielle contre le syndrome de l’intestin irritable',
        preparation:
          'Gélules gastro-résistantes, qui s’ouvrent dans l’intestin et non dans l’estomac',
      },
      {
        use: 'Infusion de feuilles contre l’indigestion, les gaz et les nausées',
        preparation: 'Infusion après les repas',
      },
      {
        use: 'Huile essentielle diluée sur les tempes contre les céphalées de tension',
        preparation: 'Huile essentielle à 10 % dans de l’alcool ou une huile végétale',
      },
      {
        use: 'Inhalation de vapeur en cas de nez bouché',
        preparation:
          'Quelques gouttes d’huile essentielle, ou une poignée de feuilles, dans de l’eau chaude',
      },
    ],
    food: {
      parts: 'Feuilles',
      notes: 'Fraîches ou séchées, pour les infusions, les sauces, les confiseries et le chocolat.',
    },
    compounds: [
      {
        name: 'Menthol',
        group: 'Alcool monoterpénique',
        foundIn: 'Huile essentielle',
        effect:
          'Relâche le muscle intestinal en bloquant les canaux calciques. Active les récepteurs du froid, d’où la sensation de fraîcheur et l’atténuation de la douleur.',
      },
      {
        name: 'Menthone',
        group: 'Cétone monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Contribue au parfum et à l’effet antispasmodique.',
      },
      {
        name: 'Acide rosmarinique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect: 'Antioxydant et anti-inflammatoire. Passe dans l’infusion.',
      },
    ],
    range: {
      native: 'Hybride apparu en Europe. Cultivée dans le monde entier.',
      habitat:
        'Jardins et cultures. S’échappe vers les terrains humides, les fossés et les bords de ruisseaux.',
      harvest: 'Feuilles juste avant la floraison, en été.',
    },
    identification: [
      'Tige quadrangulaire, souvent teintée de pourpre',
      'Feuilles pétiolées, dentées, vert foncé, à forte odeur de menthe poivrée',
      'Fleurs rose lilas en épi dense au sommet de la tige',
    ],
    lookalikes: [
      {
        name: 'Menthe verte',
        tell: 'Feuilles sans pétiole et odeur plus douce, sans le piquant rafraîchissant.',
      },
      {
        name: 'Menthe pouliot',
        tell:
          'Petites feuilles, et fleurs en verticilles séparés le long de la tige. Son huile essentielle endommage le foie.',
      },
    ],
    safety: {
      avoidIf: [
        'Reflux acide : elle relâche la valve située en haut de l’estomac',
        'Huile essentielle sur le visage des nourrissons et des jeunes enfants, ou à proximité',
      ],
      interactions: [
        'L’huile essentielle peut augmenter les taux sanguins de la ciclosporine et de certains autres médicaments',
      ],
    },
    buy: [
      'feuilles séchées',
      'gélules gastro-résistantes d’huile essentielle',
      'huile essentielle',
      'plants',
    ],
  },
  valerian: {
    commonNames: ['Valériane officinale', 'Valériane', 'Herbe aux chats'],
    summary:
      'Grande vivace à fleurs roses des terrains humides. La racine séchée sent la vieille chaussette et sert de remède pour le sommeil depuis la Grèce antique.',
    partsUsed: ['Racine'],
    medicinalUses: [
      {
        use: 'Extrait de racine pour s’endormir plus facilement',
        preparation:
          'Comprimés d’extrait ou teinture, une heure avant le coucher, pendant au moins deux semaines',
      },
      {
        use: 'Contre la tension nerveuse et l’agitation',
        preparation: 'Teinture ou infusion, à petites doses dans la journée',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Acide valérénique',
        group: 'Sesquiterpénoïde',
        foundIn: 'Racine',
        effect:
          'Agit sur les récepteurs GABA-A, le système calmant que ciblent les somnifères, mais sur un site différent.',
      },
      {
        name: 'Acide isovalérique',
        group: 'Acide gras à chaîne courte',
        foundIn: 'Racine séchée',
        effect: 'Se forme pendant le séchage de la racine. À l’origine de l’odeur.',
      },
      {
        name: 'Valtrate',
        group: 'Iridoïde',
        foundIn: 'Racine fraîche',
        effect:
          'Sédatif dans les études chez l’animal, mais instable et en grande partie absent des infusions et des teintures.',
      },
    ],
    range: {
      native: 'Europe et Asie occidentale. Naturalisée dans le nord-est de l’Amérique du Nord.',
      habitat:
        'Prairies humides, berges de rivières, fossés et bois humides. Aussi pelouses sèches sur craie.',
      harvest: 'Racines des plants de deuxième année, en automne.',
    },
    identification: [
      'Tige cannelée et creuse, jusqu’à 1,5 m de haut',
      'Feuilles opposées, divisées en paires de folioles dentées',
      'Bouquets bombés de petites fleurs rose pâle, au parfum suave',
    ],
    lookalikes: [
      {
        name: 'Œnanthe safranée',
        tell:
          'Feuilles rappelant le céleri, insérées une à une le long de la tige, et inflorescences blanches en ombelles. Pousse dans les mêmes lieux humides.',
      },
      {
        name: 'Valériane rouge',
        tell: 'Feuilles non divisées et charnues. Sans usage médicinal.',
      },
    ],
    safety: {
      avoidIf: [
        'Avant de conduire ou d’utiliser des machines',
        'Grossesse et allaitement',
        'Enfants de moins de 12 ans',
      ],
      interactions: [
        'Renforce l’effet de l’alcool, des somnifères, des benzodiazépines et des autres sédatifs',
      ],
    },
    buy: ['racine séchée', 'teinture mère', 'comprimés', 'graines'],
  },
  'wild-garlic': {
    commonNames: ['Ail des ours', 'Ail sauvage'],
    summary:
      'Plante printanière des sous-bois, qui tapisse l’ombre humide et parfume l’air d’une odeur d’ail. Très prisée des cueilleurs, elle est aussi, chaque année, à l’origine de confusions mortelles avec les plantes qui lui ressemblent.',
    partsUsed: ['Feuilles', 'Fleurs', 'Bulbes'],
    medicinalUses: [
      {
        use:
          'Consommé régulièrement pour la tension artérielle et le cholestérol, par analogie avec l’ail',
        preparation: 'Feuilles fraîches, comme aliment',
      },
      {
        use: 'Tonique printanier traditionnel en cas de digestion paresseuse',
        preparation: 'Feuilles fraîches, comme aliment',
      },
    ],
    food: {
      parts: 'Feuilles, boutons floraux, fleurs et bulbes',
      notes:
        'Feuilles pour le pesto, la soupe et le beurre. Boutons au vinaigre, comme des câpres. Fleurs sur les salades. La saveur s’estompe à la cuisson prolongée.',
    },
    compounds: [
      {
        name: 'Alliine',
        group: 'Acide aminé soufré',
        foundIn: 'Feuilles et bulbes intacts',
        effect: 'Réserve inodore à partir de laquelle se forme l’allicine.',
      },
      {
        name: 'Allicine',
        group: 'Thiosulfinate',
        foundIn: 'Feuilles écrasées',
        effect:
          'Se forme en quelques secondes après l’écrasement. Antibactérienne, et à l’origine de l’odeur d’ail. Se dégrade vite à la chaleur.',
      },
      {
        name: 'Kaempférol',
        group: 'Flavonoïde',
        foundIn: 'Feuilles, sous forme d’hétérosides',
        effect: 'Antioxydant. Ralentit l’agrégation des plaquettes dans les tests en laboratoire.',
      },
    ],
    range: {
      native: 'Europe et Asie occidentale.',
      habitat:
        'Bois de feuillus humides et ombragés, bords de ruisseaux et vieilles haies. Couvre souvent le sol.',
      harvest: 'Feuilles au début du printemps, avant la floraison. Fleurs à la fin du printemps.',
    },
    identification: [
      'Chaque feuille sort de terre sur son propre pétiole et présente un revers doux et mat',
      'Forte odeur d’ail quand on froisse une feuille. Critère peu fiable dès que vos mains en sont imprégnées.',
      'Boule lâche de fleurs blanches en étoile, à six pétales, sur une hampe à trois angles',
    ],
    lookalikes: [
      {
        name: 'Muguet',
        tell:
          'Deux ou trois feuilles enroulées ensemble sur une même tige. Pas d’odeur d’ail. Fleurs en clochettes.',
      },
      {
        name: 'Colchique d’automne',
        tell:
          'Feuilles luisantes, sans pétiole, sortant ensemble autour d’une capsule de graines au printemps. Sans odeur.',
      },
      {
        name: 'Arum tacheté',
        tell:
          'Feuilles en fer de flèche à nervures en réseau, poussant souvent parmi l’ail des ours.',
      },
    ],
    safety: {
      avoidIf: [
        'Toute feuille que vous n’avez pas vérifiée une à une : des intoxications par confusion avec les plantes ressemblantes surviennent chaque printemps',
      ],
      interactions: ['En grande quantité, peut renforcer l’effet des anticoagulants'],
    },
    buy: ['feuilles fraîches', 'pesto', 'bulbes', 'graines'],
  },
  'purple-coneflower': {
    commonNames: ['Échinacée pourpre', 'Échinacée', 'Rudbeckia pourpre'],
    summary:
      'Fleur des prairies d’Amérique du Nord, empruntée à la médecine des peuples des Plaines et devenue l’une des plantes les plus vendues contre le rhume. Les résultats des essais sont mitigés.',
    partsUsed: ['Sommités fleuries', 'Racine'],
    medicinalUses: [
      {
        use: 'Prise dès les premiers signes d’un rhume pour l’écourter ou l’atténuer',
        preparation: 'Teinture de plante fraîche ou suc pressé, pendant dix jours au plus',
      },
      {
        use: 'Appliquée sur les plaies qui cicatrisent lentement',
        preparation: 'Teinture diluée ou pommade',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Acide chicorique',
        group: 'Acide phénolique',
        foundIn: 'Sommités fleuries et racine',
        effect:
          'Dans les tests en laboratoire, pousse les cellules immunitaires à englober des particules. Se dégrade dans les produits mal préparés.',
      },
      {
        name: 'Alkylamides',
        group: 'Amides d’acides gras',
        foundIn: 'Racine',
        effect:
          'Responsables du picotement sur la langue que donne une bonne teinture. Se lient aux récepteurs CB2 des cellules immunitaires.',
      },
      {
        name: 'Arabinogalactanes',
        group: 'Polysaccharides',
        foundIn: 'Sommités fleuries',
        effect: 'Activent les macrophages dans les tests en laboratoire.',
      },
    ],
    range: {
      native: 'Est et centre des États-Unis. Cultivée dans les jardins du monde entier.',
      habitat: 'Prairies et bois clairs dans son aire d’origine. Ailleurs, plante de jardin.',
      harvest: 'Sommités fleuries en été. Racines des plants de trois à quatre ans, en automne.',
    },
    identification: [
      'Grand capitule à ligules rose pourpre retombantes',
      'Cône central épineux, brun orangé',
      'Feuilles rêches, poilues, lancéolées, sur des tiges robustes',
    ],
    lookalikes: [
      {
        name: 'Échinacée pâle',
        tell:
          'Feuilles plus étroites et ligules plus pâles et plus fines. Elle aussi d’usage médicinal.',
      },
    ],
    safety: {
      avoidIf: [
        'Allergie aux Astéracées (famille de la marguerite)',
        'Maladies auto-immunes ou traitement immunosuppresseur',
      ],
      interactions: ['Peut s’opposer à l’effet des immunosuppresseurs'],
      note:
        'L’échinacée sauvage est surexploitée en Amérique du Nord. Achetez de la plante cultivée.',
    },
    buy: ['teinture mère', 'racine séchée', 'comprimés', 'graines', 'plants'],
  },
};
