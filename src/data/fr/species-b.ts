import type { SpeciesText } from '../types.ts';

export const frB: Record<string, SpeciesText> = {
  'ginger': {
    commonNames: ['Gingembre'],
    summary:
      'Une épice tropicale cultivée depuis au moins trois mille ans et inconnue à l’état sauvage. Son usage contre les nausées est l’un des mieux étayés de la phytothérapie.',
    partsUsed: ['Rhizome'],
    medicinalUses: [
      {
        use: 'Contre les nausées pendant la grossesse, après une opération et pendant une chimiothérapie',
        preparation:
          'Environ 1 g de gingembre séché par jour en plusieurs prises, en gélules, en infusion ou dans l’alimentation',
      },
      {
        use: 'Extrait contre l’arthrose et les règles douloureuses',
        preparation: 'Gélules de poudre séchée ou d’extrait',
      },
      {
        use: 'Infusion chaude contre le rhume et le mal de gorge',
        preparation:
          'Racine fraîche en tranches, infusée dans de l’eau chaude avec du citron et du miel',
      },
    ],
    food: {
      parts: 'Rhizome',
      notes:
        'Frais, séché, mariné ou confit. Le séchage transforme les gingérols en shogaols, plus piquants.',
    },
    compounds: [
      {
        name: '6-Gingérol',
        group: 'Cétone phénolique',
        foundIn: 'Rhizome frais',
        effect:
          'Le principal composé piquant. Bloque les récepteurs de la sérotonine dans l’intestin, mécanisme proposé pour son action contre les nausées.',
      },
      {
        name: '6-Shogaol',
        group: 'Cétone phénolique',
        foundIn: 'Rhizome séché ou cuit',
        effect:
          'Se forme à partir du gingérol lors du séchage. Plus piquant, et anti-inflammatoire plus puissant dans les tests en laboratoire.',
      },
      {
        name: 'Zingérone',
        group: 'Cétone phénolique',
        foundIn: 'Rhizome cuit',
        effect: 'Se forme à la cuisson. Donne la note à la fois sucrée et épicée du pain d’épices.',
      },
      {
        name: 'Zingibérène',
        group: 'Sesquiterpène',
        foundIn: 'Huile essentielle',
        effect: 'Le principal composé aromatique.',
      },
    ],
    range: {
      native:
        'Asie du Sud-Est insulaire. Inconnu à l’état sauvage ; cultivé dans toute la zone tropicale.',
      habitat:
        'Cultivé dans les régions tropicales et subtropicales humides. Ailleurs, plante en pot sous serre.',
      harvest: 'Rhizomes huit à dix mois après la plantation, quand le feuillage se dessèche.',
    },
    identification: [
      'Pousses feuillées semblables à des roseaux, hautes d’environ 1 m',
      'Feuilles étroites disposées sur deux rangs',
      'Rhizome noueux, aromatique, jaune pâle',
    ],
    lookalikes: [],
    safety: {
      avoidIf: ['Calculs biliaires, à fortes doses'],
      interactions: [
        'À fortes doses, peut renforcer l’effet des anticoagulants',
        'Peut renforcer l’effet des antidiabétiques et des antihypertenseurs',
      ],
    },
    buy: ['racine fraîche', 'poudre', 'gélules', 'tisane'],
  },
  'turmeric': {
    commonNames: ['Curcuma', 'Safran des Indes'],
    summary:
      'Une plante proche du gingembre, au rhizome orange vif, au cœur de la cuisine d’Asie du Sud et de l’Ayurveda. Son pigment, la curcumine, est l’un des composés végétaux les plus étudiés.',
    partsUsed: ['Rhizome'],
    medicinalUses: [
      {
        use: 'Extrait de curcumine contre les douleurs et la raideur de l’arthrose',
        preparation:
          'Extrait de curcumine standardisé, sous une forme conçue pour être mieux absorbée',
      },
      {
        use: 'Contre les digestions difficiles et les ballonnements',
        preparation: 'Poudre séchée dans l’alimentation ou en gélules',
      },
      {
        use: 'Améliorations modestes des lipides sanguins et de la glycémie dans certains essais',
        preparation: 'Extrait de curcumine',
      },
    ],
    food: {
      parts: 'Rhizome',
      notes:
        'Frais ou séché, comme épice et colorant jaune. La curcumine est mal absorbée : le poivre noir et les matières grasses améliorent son absorption.',
    },
    compounds: [
      {
        name: 'Curcumine',
        group: 'Curcuminoïde',
        foundIn: 'Rhizome, 2 à 5 %',
        effect:
          'Le pigment jaune. Atténue les signaux de l’inflammation NF-kB et COX-2. Mal absorbée seule.',
      },
      {
        name: 'Déméthoxycurcumine',
        group: 'Curcuminoïde',
        foundIn: 'Rhizome',
        effect: 'Agit comme la curcumine et est légèrement plus stable.',
      },
      {
        name: 'ar-Turmérone',
        group: 'Sesquiterpène',
        foundIn: 'Huile essentielle',
        effect:
          'Anti-inflammatoire. Améliore l’absorption de la curcumine dans des études sur cellules.',
      },
    ],
    range: {
      native: 'Asie du Sud. Connu uniquement en culture.',
      habitat: 'Cultivé dans les régions tropicales chaudes et humides.',
      harvest: 'Rhizomes sept à dix mois après la plantation, quand les feuilles jaunissent.',
    },
    identification: [
      'Grandes feuilles en forme de pagaie, jusqu’à 1 m de long',
      'Cône de bractées pâles portant de petites fleurs jaunes',
      'Rhizome orange vif à l’intérieur',
    ],
    lookalikes: [],
    safety: {
      avoidIf: [
        'Obstruction des voies biliaires ou calculs biliaires',
        'Compléments fortement dosés pendant la grossesse',
      ],
      interactions: [
        'Peut renforcer l’effet des anticoagulants',
        'Les compléments renforcés à la pipérine peuvent augmenter les taux sanguins d’autres médicaments',
      ],
      note: 'De rares cas d’atteinte hépatique sont liés à des compléments de curcumine à haute absorption. L’usage comme épice est sans danger.',
    },
    buy: ['poudre', 'racine fraîche', 'gélules de curcumine'],
  },
  'hawthorn': {
    commonNames: ['Aubépine', 'Aubépine monogyne', 'Épine blanche'],
    summary:
      'L’ossature épineuse des haies d’Europe, blanche de fleurs en mai et rouge de baies en automne. La principale plante du cœur de la phytothérapie occidentale.',
    partsUsed: ['Feuilles et fleurs', 'Baies'],
    medicinalUses: [
      {
        use: 'Extrait de feuilles et de fleurs en complément du traitement habituel dans l’insuffisance cardiaque chronique légère. Il a amélioré les symptômes dans des essais ; un vaste essai n’a trouvé aucun effet sur la survie.',
        preparation: 'Extrait standardisé, sous surveillance médicale',
      },
      {
        use: 'Contre une tension artérielle légèrement élevée et les palpitations d’origine nerveuse',
        preparation: 'Infusion ou teinture de feuilles et de fleurs pendant plusieurs semaines',
      },
    ],
    food: {
      parts: 'Baies et jeunes feuilles',
      notes:
        'Les baies donnent de la gelée, du ketchup et du cuir de fruits une fois les noyaux retirés au tamis. Les jeunes feuilles de printemps se grignotent : elles ont un goût de noisette.',
    },
    compounds: [
      {
        name: 'Procyanidine B2',
        group: 'Procyanidine oligomérique',
        foundIn: 'Feuilles, fleurs et baies',
        effect:
          'Considérée comme la plus importante pour le cœur : améliore l’irrigation du muscle cardiaque et renforce ses contractions dans les études en laboratoire.',
      },
      {
        name: 'Vitexine',
        group: 'Hétéroside de flavone',
        foundIn: 'Feuilles et fleurs',
        effect: 'Dilate les vaisseaux coronaires dans les études chez l’animal.',
      },
      {
        name: 'Hypéroside',
        group: 'Flavonoïde',
        foundIn: 'Fleurs',
        effect:
          'Antioxydant. Protège les cellules cardiaques des lésions dues au manque d’oxygène dans les tests en laboratoire.',
      },
    ],
    range: {
      native:
        'Europe, nord-ouest de l’Afrique et Asie occidentale. Introduite en Amérique du Nord et en Australasie.',
      habitat: 'Haies, fourrés, lisières de bois et coteaux dégagés.',
      harvest: 'Rameaux fleuris à la fin du printemps. Baies en automne.',
    },
    identification: [
      'Arbuste ou petit arbre épineux',
      'Petites feuilles profondément lobées',
      'Fleurs blanches à cinq pétales à la fin du printemps, puis baies rouge foncé à un seul noyau',
    ],
    lookalikes: [
      {
        name: 'Aubépine à deux styles',
        tell: 'Lobes des feuilles moins profonds et deux ou trois noyaux. S’utilise de la même façon.',
      },
    ],
    safety: {
      avoidIf: [
        'Automédication d’une maladie cardiaque : une douleur dans la poitrine et un essoufflement relèvent du médecin',
      ],
      interactions: [
        'Renforce l’effet de la digoxine, des bêtabloquants et des autres antihypertenseurs',
        'Peut renforcer l’effet des dérivés nitrés',
      ],
    },
    buy: ['feuilles et fleurs séchées', 'baies séchées', 'teinture mère', 'plants'],
  },
  'lemon-balm': {
    commonNames: ['Mélisse', 'Mélisse officinale'],
    summary:
      'Une plante à odeur de citron de la famille de la menthe, aimée des abeilles et cultivée dans les jardins des monastères depuis le Moyen Âge comme plante calmante.',
    partsUsed: ['Feuilles'],
    medicinalUses: [
      {
        use: 'Infusion ou extrait contre le stress, l’agitation et l’anxiété légère',
        preparation: 'Infusion de feuilles fraîches ou extrait standardisé',
      },
      {
        use: 'Avec la valériane en cas de sommeil perturbé',
        preparation: 'Comprimés d’extraits associés, ou infusion le soir',
      },
      {
        use: 'Crème sur les boutons de fièvre dès le premier picotement',
        preparation: 'Crème à l’extrait concentré, plusieurs fois par jour',
      },
      {
        use: 'Infusion contre les maux d’estomac d’origine nerveuse',
        preparation: 'Infusion après les repas',
      },
    ],
    food: {
      parts: 'Feuilles',
      notes:
        'Fraîche dans les infusions, les boissons froides, les salades de fruits et avec le poisson. Perd l’essentiel de son parfum au séchage.',
    },
    compounds: [
      {
        name: 'Acide rosmarinique',
        group: 'Acide phénolique',
        foundIn: 'Feuilles',
        effect:
          'Ralentit la dégradation du GABA, à l’action calmante, dans les études en laboratoire. Empêche le virus du bouton de fièvre de se fixer aux cellules.',
      },
      {
        name: 'Citral',
        group: 'Aldéhyde monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'L’odeur de citron. Légèrement sédatif dans les études chez l’animal.',
      },
      {
        name: 'Citronellal',
        group: 'Aldéhyde monoterpénique',
        foundIn: 'Huile essentielle',
        effect: 'Contribue au parfum et à l’effet calmant.',
      },
    ],
    range: {
      native: 'Europe du Sud, bassin méditerranéen et Asie occidentale. Largement naturalisée.',
      habitat: 'Jardins, talus de haies et friches près des habitations.',
      harvest: 'Feuilles avant la floraison, à la fin du printemps et en été.',
    },
    identification: [
      'Tige quadrangulaire et feuilles gaufrées, dentées, rappelant celles de l’ortie',
      'Forte odeur de citron au froissement',
      'Petites fleurs blanches en verticilles à l’aisselle des feuilles',
    ],
    lookalikes: [
      {
        name: 'Lamier blanc',
        tell: 'Pas d’odeur de citron, et fleurs plus grandes, en casque.',
      },
    ],
    safety: {
      avoidIf: ['Hypothyroïdie : elle peut interférer avec l’hormone thyroïdienne'],
      interactions: [
        'Peut renforcer l’effet des sédatifs',
        'Peut interférer avec les médicaments de la thyroïde',
      ],
    },
    buy: ['feuilles séchées', 'tisane', 'teinture mère', 'plants'],
  },
  'reishi': {
    commonNames: ['Reishi', 'Ganoderme luisant', 'Lingzhi'],
    summary:
      'Un champignon en console d’aspect laqué, trop ligneux et trop amer pour être mangé, utilisé dans la médecine d’Asie de l’Est depuis deux mille ans. La plupart du reishi vendu est l’espèce asiatique très proche Ganoderma lingzhi.',
    partsUsed: ['Sporophore', 'Spores'],
    medicinalUses: [
      {
        use: 'En complément d’un traitement conventionnel du cancer, pour soutenir la fonction immunitaire',
        preparation: 'Extrait à l’eau chaude. Jamais à la place du traitement.',
      },
      {
        use: 'Contre l’insomnie et la fatigue',
        preparation: 'Tranches mises à frémir une heure ou plus, ou extrait en poudre',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Acide ganodérique A',
        group: 'Triterpène de type lanostane',
        foundIn: 'Sporophore',
        effect:
          'Amer. Anti-inflammatoire et protecteur du foie dans les études en laboratoire et chez l’animal. Soluble dans l’alcool, pas dans l’eau.',
      },
      {
        name: 'Bêta-glucanes',
        group: 'Polysaccharides',
        foundIn: 'Parois cellulaires',
        effect:
          'Reconnus par des récepteurs des cellules immunitaires, ils mettent en alerte les macrophages et les cellules tueuses naturelles. Extraits par l’eau chaude.',
      },
      {
        name: 'Ergostérol',
        group: 'Stérol',
        foundIn: 'Membranes cellulaires',
        effect:
          'L’équivalent fongique du cholestérol. Se transforme en vitamine D2 sous l’effet du soleil.',
      },
    ],
    range: {
      native:
        'Europe et certaines régions d’Asie, sur feuillus. Des espèces proches dans toute l’Asie et en Amérique du Nord.',
      habitat:
        'À la base de feuillus vivants ou morts, surtout le chêne. Aussi sur les souches et les racines enterrées.',
      harvest: 'De l’été à l’automne. Les vieilles consoles persistent tout l’hiver.',
    },
    identification: [
      'Chapeau en forme de rein, à surface brillante, vernie, brun-rouge',
      'Souvent porté par un pied sombre et laqué, inséré sur le côté',
      'Surface porée blanche qui brunit au toucher, et poussière de spores brune',
    ],
    lookalikes: [
      {
        name: 'Ganoderme aplani',
        tell: 'Croûte terne, gris-brun, et pas de pied.',
      },
      {
        name: 'Ganoderme de la pruche',
        tell: 'Sur conifères en Amérique du Nord. S’utilise de la même façon.',
      },
    ],
    safety: {
      avoidIf: [
        'Avant une opération ou en cas de trouble de la coagulation',
        'Grossesse et allaitement',
      ],
      interactions: [
        'Peut renforcer l’effet des anticoagulants et des antiagrégants plaquettaires',
        'Peut renforcer l’effet des antihypertenseurs et des antidiabétiques',
        'Peut s’opposer à l’effet des immunosuppresseurs',
      ],
      note: 'De rares cas d’atteinte hépatique ont été signalés après des mois de prise de reishi en poudre.',
    },
    buy: ['tranches séchées', 'extrait en poudre', 'gélules', 'kit de culture'],
  },
  'lions-mane': {
    commonNames: ['Hydne hérisson', 'Crinière de lion'],
    summary:
      'Une cascade blanche d’aiguillons qui pousse sur les blessures des vieux hêtres et des vieux chênes. Un excellent comestible, et le champignon le plus étudié pour ses effets sur la croissance des nerfs.',
    partsUsed: ['Sporophore', 'Mycélium'],
    medicinalUses: [
      {
        use: 'Contre le déclin léger de la mémoire chez les personnes âgées',
        preparation:
          'Environ 3 g de poudre séchée par jour dans l’essai le plus connu, pendant 16 semaines',
      },
      {
        use: 'Contre la baisse de moral et l’anxiété',
        preparation: 'Poudre ou extrait',
      },
      {
        use: 'Contre la gastrite, en médecine chinoise',
        preparation: 'Cuit, comme aliment, ou sous forme d’extrait',
      },
    ],
    food: {
      parts: 'Sporophore entier',
      notes:
        'Se déchire en filaments dont la texture rappelle le crabe. Faites-le revenir doucement au beurre jusqu’à ce que les bords dorent.',
    },
    compounds: [
      {
        name: 'Héricénone C',
        group: 'Méroterpénoïde aromatique',
        foundIn: 'Sporophore',
        effect: 'Stimule la production de facteur de croissance nerveuse par des cellules en culture.',
      },
      {
        name: 'Érinacine A',
        group: 'Diterpénoïde de type cyathane',
        foundIn: 'Mycélium uniquement',
        effect:
          'Stimule fortement la production de facteur de croissance nerveuse dans les études en laboratoire et chez l’animal. Atteint le cerveau chez le rat.',
      },
      {
        name: 'Bêta-glucanes',
        group: 'Polysaccharides',
        foundIn: 'Parois cellulaires',
        effect: 'Immunomodulateurs, et nourriture pour les bactéries intestinales.',
      },
      {
        name: 'Ergothionéine',
        group: 'Acide aminé',
        foundIn: 'Sporophore',
        effect:
          'Un antioxydant que l’être humain ne sait pas fabriquer et qu’il tire surtout des champignons.',
      },
    ],
    range: {
      native: 'Forêts tempérées de feuillus d’Europe, d’Asie et d’Amérique du Nord.',
      habitat: 'Blessures de vieux hêtres et de vieux chênes vivants, ou leurs troncs tombés.',
      harvest: 'Fin de l’été et automne.',
    },
    identification: [
      'Une seule masse blanche d’aiguillons pendants, longs de 1 à 5 cm chacun',
      'Ni chapeau ni véritable pied. Jaunit en vieillissant.',
      'Pousse sur une blessure d’un tronc de feuillu',
    ],
    lookalikes: [
      {
        name: 'Hydne corail',
        tell: 'Ramifié, avec de courts aiguillons le long des rameaux. Comestible lui aussi.',
      },
    ],
    safety: {
      avoidIf: ['Allergie connue aux champignons'],
      interactions: [],
      note: 'Protégé par la loi au Royaume-Uni et inscrit sur les listes rouges dans une grande partie de l’Europe. N’y cueillez pas les exemplaires sauvages : achetez du champignon cultivé.',
    },
    buy: ['frais', 'séché', 'extrait en poudre', 'kit de culture'],
  },
  'turkey-tail': {
    commonNames: ['Polypore versicolore', 'Tramète versicolore', 'Queue de dinde'],
    summary:
      'De fines consoles zonées sur le bois mort de feuillus, presque partout dans le monde. La source de deux extraits purifiés utilisés en complément de la chimiothérapie au Japon et en Chine.',
    partsUsed: ['Sporophore', 'Mycélium'],
    medicinalUses: [
      {
        use: 'Les extraits purifiés PSK et PSP en complément de la chimiothérapie. Des essais japonais ont constaté une meilleure survie dans le cancer de l’estomac et le cancer colorectal. Il s’agit de l’extrait prescrit, et non d’une infusion maison.',
        preparation: 'PSK sur prescription, environ 3 g par jour, avec le traitement conventionnel',
      },
      {
        use: 'Infusion ou poudre comme tonique immunitaire général',
        preparation: 'Consoles séchées mises à frémir pendant une heure',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'PSK (krestine)',
        group: 'Bêta-glucane lié à des protéines',
        foundIn: 'Mycélium',
        effect:
          'Active les lymphocytes T et les cellules tueuses naturelles. Autorisé au Japon depuis 1977 en complément du traitement du cancer.',
      },
      {
        name: 'PSP',
        group: 'Bêta-glucane lié à des protéines',
        foundIn: 'Mycélium d’une souche chinoise',
        effect: 'Proche du PSK. A fait monter des marqueurs immunitaires dans de petits essais.',
      },
      {
        name: 'Ergostérol',
        group: 'Stérol',
        foundIn: 'Membranes cellulaires',
        effect: 'Se transforme en vitamine D2 sous l’effet du soleil.',
      },
    ],
    range: {
      native: 'Dans le monde entier, partout où il y a du bois mort de feuillus.',
      habitat: 'Souches, troncs et branches tombées de feuillus, en étages imbriqués.',
      harvest: 'Toute l’année. Le plus frais en automne et en hiver.',
    },
    identification: [
      'Consoles fines, coriaces, en éventail, en étages imbriqués',
      'Dessus velouté à bandes concentriques brunes, grises, bleues et crème',
      'Dessous blanc à crème, à pores minuscules, trois à cinq par millimètre',
    ],
    lookalikes: [
      {
        name: 'Stérée hirsute',
        tell: 'Dessous lisse, sans pores.',
      },
      {
        name: 'Tramète hirsute',
        tell: 'Plus épaisse, grise et poilue, à zonation moins marquée.',
      },
    ],
    safety: {
      avoidIf: ['L’utiliser à la place d’un traitement du cancer'],
      interactions: ['Peut s’opposer à l’effet des immunosuppresseurs'],
    },
    buy: ['séché', 'extrait en poudre', 'gélules'],
  },
  'chaga': {
    commonNames: ['Chaga', 'Polypore oblique'],
    summary:
      'Une excroissance noire, semblable à du charbon de bois, sur les bouleaux des forêts froides du Nord, préparée en infusion dans la médecine populaire russe et nordique. Très mis en avant par le commerce, peu étudié, et risqué en grande quantité.',
    partsUsed: ['Excroissance stérile'],
    medicinalUses: [
      {
        use: 'Infusion comme tonique général',
        preparation: 'Morceaux mis à frémir doucement, une tasse de temps en temps',
      },
      {
        use: 'Contre la gastrite et les maux d’estomac, dans la médecine populaire russe',
        preparation: 'Infusion',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Acide bétulinique',
        group: 'Triterpène',
        foundIn: 'Croûte externe, absorbé à partir de l’écorce du bouleau',
        effect: 'Antitumoral et anti-inflammatoire dans les études en laboratoire.',
      },
      {
        name: 'Inotodiol',
        group: 'Triterpénoïde de type lanostane',
        foundIn: 'Intérieur de l’excroissance',
        effect:
          'Présent uniquement dans le chaga. Antiallergique et anti-inflammatoire dans les études chez l’animal.',
      },
      {
        name: 'Mélanine',
        group: 'Pigment',
        foundIn: 'Croûte externe noire',
        effect: 'Puissant antioxydant dans les tests en laboratoire.',
      },
      {
        name: 'Acide oxalique',
        group: 'Acide organique',
        foundIn: 'Excroissance entière',
        effect:
          'Le chaga est extrêmement riche en oxalate. Une consommation quotidienne importante a provoqué des insuffisances rénales.',
      },
    ],
    range: {
      native:
        'Tout autour du Grand Nord : Europe du Nord, Russie, Corée, nord du Japon, Canada et nord des États-Unis.',
      habitat: 'Bouleaux vivants des forêts froides. Rarement sur aulne ou hêtre.',
      harvest: 'En hiver, quand l’arbre est au repos. Ne prélevez qu’une partie de l’excroissance.',
    },
    identification: [
      'Masse noire et craquelée, comme du charbon de bois, qui surgit d’un tronc de bouleau',
      'Intérieur brun orangé rouille, à consistance de liège',
      'Dur, sans pores ni lames',
    ],
    lookalikes: [
      {
        name: 'Loupe de bouleau',
        tell: 'Renflement ligneux recouvert d’écorce. Du bois à l’intérieur, pas de liège orangé.',
      },
    ],
    safety: {
      avoidIf: [
        'Maladie rénale ou antécédents de calculs rénaux',
        'Usage quotidien prolongé',
        'Avant une opération',
      ],
      interactions: [
        'Peut renforcer l’effet des anticoagulants',
        'Peut renforcer l’effet des antidiabétiques',
      ],
      note: 'Croissance lente et récolte excessive. Une excroissance met des années à se former : laissez-en au moins un tiers et n’entaillez jamais l’arbre.',
    },
    buy: ['morceaux séchés', 'moulu', 'extrait en poudre'],
  },
  'shiitake': {
    commonNames: ['Shiitaké', 'Lentin du chêne'],
    summary:
      'Le deuxième champignon le plus cultivé au monde, produit sur des billes de chêne en Asie de l’Est depuis environ mille ans. Un aliment d’abord, un remède ensuite.',
    partsUsed: ['Chapeaux', 'Pieds, pour les bouillons'],
    medicinalUses: [
      {
        use: 'Consommé chaque jour, il a amélioré des marqueurs immunitaires dans un essai de quatre semaines. Son glucane purifié, le lentinane, est injecté en complément de la chimiothérapie au Japon.',
        preparation: 'Cuit, comme aliment',
      },
      {
        use: 'Contre le cholestérol',
        preparation: 'Cuit, comme aliment',
      },
    ],
    food: {
      parts: 'Chapeaux. Les pieds sont coriaces mais bons pour les bouillons.',
      notes:
        'Faites-le bien cuire. Le shiitaké séché a une saveur plus profonde, et son eau de trempage donne un bouillon.',
    },
    compounds: [
      {
        name: 'Lentinane',
        group: 'Bêta-glucane',
        foundIn: 'Parois cellulaires',
        effect:
          'Stimule les lymphocytes T et les macrophages. Également responsable de l’éruption cutanée due au shiitaké quand le champignon est mangé cru.',
      },
      {
        name: 'Éritadénine',
        group: 'Alcaloïde purique',
        foundIn: 'Chapeaux',
        effect:
          'Abaisse le cholestérol sanguin chez le rat en modifiant la façon dont le foie traite les graisses.',
      },
      {
        name: 'Lenthionine',
        group: 'Composé soufré cyclique',
        foundIn: 'Chapeaux séchés',
        effect:
          'L’arôme caractéristique. Ralentit l’agrégation des plaquettes dans les tests en laboratoire.',
      },
      {
        name: 'Ergostérol',
        group: 'Stérol',
        foundIn: 'Membranes cellulaires',
        effect:
          'Se transforme en vitamine D2 quand les champignons sont séchés au soleil, lames vers le haut.',
      },
    ],
    range: {
      native:
        'Asie de l’Est, sur les arbres tombés de la famille du chêne. Cultivé dans le monde entier.',
      habitat:
        'Bois mort de shii, de chêne, de châtaignier et de hêtre en forêt chaude et humide. Ailleurs, sur des billes de culture.',
      harvest: 'Volées au printemps et en automne.',
    },
    identification: [
      'Chapeau brun clair à brun foncé, de 5 à 12 cm, souvent marqué de craquelures ou de mouchetures pâles',
      'Lames blanches et sporée blanche',
      'Pied coriace et fibreux',
    ],
    lookalikes: [
      {
        name: 'Galère marginée',
        tell: 'Plus petite, avec un anneau sur le pied et des spores brun rouille. Peut apparaître sur les mêmes billes.',
      },
    ],
    safety: {
      avoidIf: [
        'Shiitaké cru ou insuffisamment cuit : il peut provoquer une éruption qui démange, en traces de coups de fouet',
      ],
      interactions: [],
    },
    buy: ['frais', 'séché', 'chevilles de mycélium', 'kit de culture'],
  },
  'maitake': {
    commonNames: ['Maïtaké', 'Polypore en touffes', 'Poule des bois'],
    summary:
      'Une rosette ondulée au pied des vieux chênes, qui peut peser plusieurs kilos. Très apprécié au Japon comme aliment, et étudié pour ses effets sur l’immunité et la glycémie.',
    partsUsed: ['Sporophore'],
    medicinalUses: [
      {
        use: 'Extrait pour soutenir la fonction immunitaire',
        preparation: 'Extrait standardisé « fraction D »',
      },
      {
        use: 'Pour le contrôle de la glycémie dans le diabète de type 2',
        preparation: 'Poudre ou extrait, avec un suivi médical',
      },
    ],
    food: {
      parts: 'Jeunes chapeaux',
      notes:
        'Séparez les chapeaux à la main, puis faites-les rôtir ou revenir à la poêle. Les parties plus âgées sont coriaces mais donnent un bon bouillon.',
    },
    compounds: [
      {
        name: 'Fraction D',
        group: 'Bêta-glucane lié à des protéines',
        foundIn: 'Sporophore',
        effect:
          'Active les macrophages, les lymphocytes T et les cellules tueuses naturelles dans des études en laboratoire et de petites études chez l’humain.',
      },
      {
        name: 'Ergothionéine',
        group: 'Acide aminé',
        foundIn: 'Sporophore',
        effect:
          'Un antioxydant que l’être humain ne sait pas fabriquer et qu’il tire surtout des champignons.',
      },
      {
        name: 'Ergostérol',
        group: 'Stérol',
        foundIn: 'Membranes cellulaires',
        effect: 'Se transforme en vitamine D2 sous l’effet du soleil.',
      },
    ],
    range: {
      native:
        'Forêts tempérées de feuillus d’Europe, de l’est de l’Amérique du Nord, de Chine et du Japon.',
      habitat:
        'À la base des vieux chênes, parfois du châtaignier ou de l’érable. Revient sur le même arbre pendant des années.',
      harvest: 'De la fin de l’été à l’automne.',
    },
    identification: [
      'Grande rosette de nombreux petits chapeaux gris-brun en forme de cuillère, issus d’une même base ramifiée',
      'Surface porée blanche qui descend le long des pieds',
      'Au pied d’un chêne, souvent 20 à 50 cm de large',
    ],
    lookalikes: [
      {
        name: 'Polypore géant',
        tell: 'Éventails plus grands et plus épais, qui noircissent à la manipulation.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: [
        'Peut renforcer l’effet des antidiabétiques',
        'Peut renforcer l’effet des antihypertenseurs',
        'Peut modifier l’effet de la warfarine',
      ],
    },
    buy: ['frais', 'séché', 'extrait', 'kit de culture'],
  },
  'scarlet-caterpillar-club': {
    commonNames: ['Cordyceps militaire', 'Cordyceps'],
    summary:
      'Une petite massue orange qui pousse sur des chrysalides de papillons de nuit enfouies. Désormais cultivé sur céréales, il remplace à prix abordable le rare champignon-chenille du Tibet.',
    partsUsed: ['Sporophore'],
    medicinalUses: [
      {
        use: 'Extrait pour l’endurance et la tolérance à l’effort',
        preparation: 'Extrait ou poudre chaque jour pendant plusieurs semaines',
      },
      {
        use: 'Pour soutenir la fonction immunitaire',
        preparation: 'Extrait ou poudre',
      },
      {
        use: 'Comme tonique des poumons, en médecine chinoise',
        preparation: 'Mijoté dans une soupe',
      },
    ],
    food: {
      parts: 'Sporophores cultivés',
      notes:
        'Saveur douce et légèrement sucrée. Utilisé dans les soupes et avec le poulet dans les cuisines chinoise et coréenne.',
    },
    compounds: [
      {
        name: 'Cordycépine',
        group: 'Analogue de nucléoside',
        foundIn: 'Sporophore',
        effect:
          'Imite l’adénosine et perturbe la synthèse de l’ARN. Anti-inflammatoire et antitumorale dans les études en laboratoire. Bien plus abondante ici que dans l’espèce tibétaine.',
      },
      {
        name: 'Adénosine',
        group: 'Nucléoside',
        foundIn: 'Sporophore',
        effect: 'Dilate les vaisseaux sanguins et participe au cycle énergétique de la cellule.',
      },
      {
        name: 'D-Mannitol',
        group: 'Polyol',
        foundIn: 'Sporophore',
        effect: 'Autrefois appelé « acide cordycépique ». Diurétique léger.',
      },
    ],
    range: {
      native: 'Dans tout l’hémisphère Nord : Europe, Asie et Amérique du Nord.',
      habitat:
        'Prairies, pelouses moussues et lisières de bois, sur des chrysalides de papillons de nuit enfouies.',
      harvest: 'De la fin de l’été à l’automne. Tout ce qui est vendu est cultivé.',
    },
    identification: [
      'Massue orange vif, haute de 2 à 5 cm, à tête finement verruqueuse',
      'Pied plus pâle et lisse',
      'Creusez avec précaution : il est fixé à une chrysalide de papillon de nuit enfouie',
    ],
    lookalikes: [
      {
        name: 'Clavaires orange',
        tell: 'Lisses, non verruqueuses, et non fixées à un insecte.',
      },
    ],
    safety: {
      avoidIf: ['Maladies auto-immunes', 'Avant une opération'],
      interactions: [
        'Peut renforcer l’effet des anticoagulants',
        'Peut renforcer l’effet des antidiabétiques',
        'Peut s’opposer à l’effet des immunosuppresseurs',
      ],
    },
    buy: ['séché', 'extrait en poudre', 'gélules'],
  },
  'oyster-mushroom': {
    commonNames: ['Pleurote en huître', 'Pleurote'],
    summary:
      'Des étagères grises sur le hêtre mort pendant les mois froids, et l’un des champignons les plus faciles à cultiver chez soi. Il fabrique une statine naturelle.',
    partsUsed: ['Chapeaux'],
    medicinalUses: [
      {
        use: 'Consommé régulièrement pour faire baisser le cholestérol',
        preparation: 'Cuit, comme aliment',
      },
      {
        use: 'Son glucane, le pleurane, pour réduire les infections à répétition des bronches et de la gorge',
        preparation: 'Complément de pleurane',
      },
    ],
    food: {
      parts: 'Chapeaux',
      notes:
        'Faites-le sauter rapidement à feu vif. Pousse facilement à la maison sur de la paille ou du marc de café.',
    },
    compounds: [
      {
        name: 'Lovastatine',
        group: 'Statine',
        foundIn: 'Chapeaux et lames',
        effect:
          'La même molécule que le médicament contre le cholestérol délivré sur ordonnance, produite en petites quantités par le champignon.',
      },
      {
        name: 'Pleurane',
        group: 'Bêta-glucane',
        foundIn: 'Parois cellulaires',
        effect: 'Immunomodulateur. Testé chez des enfants et des sportifs sujets aux infections.',
      },
      {
        name: 'Ergothionéine',
        group: 'Acide aminé',
        foundIn: 'Sporophore',
        effect:
          'Un antioxydant que l’être humain ne sait pas fabriquer et qu’il tire surtout des champignons.',
      },
    ],
    range: {
      native: 'Forêts tempérées et subtropicales du monde entier.',
      habitat: 'Feuillus morts ou dépérissants, surtout le hêtre, en touffes étagées.',
      harvest: 'De l’automne au printemps, souvent après les premières gelées.',
    },
    identification: [
      'Chapeau en forme de coquille, gris à brun, de 5 à 20 cm, en étages imbriqués',
      'Lames blanches qui descendent le long d’un pied court et excentré, ou pas de pied du tout',
      'Sporée blanche à lilas pâle',
    ],
    lookalikes: [
      {
        name: 'Pleurote en oreille',
        tell: 'Mince et blanc pur, sur bois de conifères.',
      },
      {
        name: 'Pleurote de l’olivier',
        tell: 'Orange, en touffes denses à la base des arbres ou sur des racines enterrées.',
      },
    ],
    safety: {
      avoidIf: [],
      interactions: ['En grande quantité, peut renforcer l’effet des statines'],
    },
    buy: ['frais', 'mycélium sur grains', 'kit de culture'],
  },
};
