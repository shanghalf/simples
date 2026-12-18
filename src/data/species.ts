import type { Species } from './types.ts';
import { asiaSpecies } from './species-asia.ts';

export const species: Species[] = [
  {
    slug: 'stinging-nettle',
    latin: 'Urtica dioica',
    commonNames: ['Stinging nettle', 'Common nettle'],
    family: 'Urticaceae',
    kind: 'plant',
    summary:
      'A stinging perennial of rich, disturbed ground. The young tops are a mineral-rich cooked green; the leaf and the root are used separately in herbal medicine.',
    partsUsed: ['Young leaves', 'Root', 'Seed'],
    medicinalUses: [
      {
        purpose: 'urinary',
        use: 'Root extract for the urinary symptoms of an enlarged prostate',
        evidence: 'trials',
        preparation: 'Standardised root extract, often combined with saw palmetto',
      },
      {
        purpose: 'pain',
        use: 'Leaf for osteoarthritis pain, drunk as tea or applied fresh to the joint',
        evidence: 'early',
        preparation: 'Leaf tea, capsules, or fresh leaf on the skin',
      },
      {
        purpose: 'respiratory',
        use: 'Freeze-dried leaf for hay fever symptoms',
        evidence: 'early',
        preparation: 'Freeze-dried leaf capsules',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Young tops, picked before flowering',
      notes:
        'Blanching or drying destroys the sting. Use like spinach in soup, pesto and fillings. Leave old leaves: after flowering they develop gritty crystals.',
    },
    compounds: [
      {
        name: 'Histamine',
        pubchemName: 'histamine',
        group: 'Biogenic amine',
        foundIn: 'Stinging hairs',
        effect:
          'With serotonin and acetylcholine it causes the sting. Neutralised by heat and drying.',
        hazard: true,
      },
      {
        name: 'Quercetin',
        pubchemName: 'quercetin',
        group: 'Flavonoid',
        foundIn: 'Leaf',
        effect:
          'Antioxidant. In lab studies it steadies mast cells, the proposed reason for the hay fever use.',
      },
      {
        name: 'Beta-sitosterol',
        pubchemName: 'beta-sitosterol',
        group: 'Plant sterol',
        foundIn: 'Root',
        effect:
          'Thought to contribute to the prostate effect: on its own it improves urinary flow in trials.',
      },
      {
        name: 'Caffeoylmalic acid',
        pubchemName: 'caffeoylmalic acid',
        group: 'Phenolic acid',
        foundIn: 'Leaf',
        effect: 'The main phenolic of the leaf. Anti-inflammatory in lab tests.',
      },
    ],
    range: {
      native:
        'Europe, temperate Asia and north Africa. Naturalised in North America and most other temperate regions.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Nitrogen-rich soil: hedgerows, riverbanks, woodland edges, farmyards, waste ground.',
      harvest: 'Young tops in spring before flowering. Root in autumn.',
      harvestMonths: [3, 4, 5, 10],
    },
    identification: [
      'Opposite, toothed, heart-shaped leaves on a four-angled stem',
      'Covered in stinging hairs',
      'Drooping, greenish, catkin-like flower clusters from the leaf joints',
    ],
    lookalikes: [
      {
        name: 'White dead-nettle',
        latin: 'Lamium album',
        risk: 'harmless',
        tell: 'No sting. White hooded flowers in rings around the stem.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Pregnancy, at medicinal doses'],
      interactions: [
        'May add to diuretics, blood pressure and diabetes medicines',
        'The leaf is high in vitamin K, which works against warfarin',
      ],
    },
    buy: ['dried leaf', 'root extract capsules', 'seeds'],
  },
  {
    slug: 'german-chamomile',
    latin: 'Matricaria chamomilla',
    commonNames: ['German chamomile', 'Scented mayweed'],
    family: 'Asteraceae',
    kind: 'plant',
    summary:
      'An annual daisy of field edges with apple-scented flowers. One of the most widely drunk herbal teas, used to settle the stomach and the nerves.',
    partsUsed: ['Flower heads'],
    medicinalUses: [
      {
        purpose: 'mood',
        use: 'Extract for generalised anxiety',
        evidence: 'early',
        preparation: 'Standardised extract capsules',
      },
      {
        purpose: 'sleep',
        use: 'Tea before bed for mild sleeplessness',
        evidence: 'early',
        preparation: 'Tea, covered while it steeps to keep the oils',
      },
      {
        purpose: 'digestion',
        use: 'Tea for cramps, wind and an unsettled stomach',
        evidence: 'traditional',
        preparation: 'Tea',
      },
      {
        purpose: 'skin',
        use: 'Cream or compress on irritated, inflamed skin',
        evidence: 'early',
        preparation: 'Cream, or a cooled strong tea as a compress',
      },
    ],
    food: {
      rating: 'minor',
      parts: 'Flower heads',
      notes: 'Fresh or dried for tea, syrups and for infusing cream.',
    },
    compounds: [
      {
        name: 'Apigenin',
        pubchemName: 'apigenin',
        group: 'Flavonoid',
        foundIn: 'Flowers',
        effect:
          'Binds the same brain receptors as benzodiazepines in lab studies, the proposed calming action.',
      },
      {
        name: 'Alpha-bisabolol',
        pubchemName: 'alpha-bisabolol',
        group: 'Sesquiterpene alcohol',
        foundIn: 'Essential oil',
        effect: 'Anti-inflammatory and soothing to skin and stomach lining.',
      },
      {
        name: 'Chamazulene',
        pubchemName: 'chamazulene',
        group: 'Azulene',
        foundIn: 'Distilled oil',
        effect:
          'Forms from matricin during steam distillation and turns the oil deep blue. Anti-inflammatory.',
      },
      {
        name: 'Matricin',
        pubchemName: 'matricin',
        group: 'Sesquiterpene lactone',
        foundIn: 'Flowers',
        effect: 'Colourless forerunner of chamazulene, and anti-inflammatory in its own right.',
      },
    ],
    range: {
      native: 'Southern and eastern Europe and western Asia. Naturalised across temperate regions.',
      continents: ['europe', 'asia', 'north-america', 'south-america', 'oceania'],
      habitat: 'Arable field margins, roadsides and waste ground on light soils. Widely grown.',
      harvest: 'Flower heads when fully open, late spring to summer.',
      harvestMonths: [5, 6, 7, 8],
    },
    identification: [
      'Daisy flowers with a domed yellow centre that is hollow when cut in half',
      'Feathery, thread-like leaves',
      'Sweet apple scent when crushed',
    ],
    lookalikes: [
      {
        name: 'Scentless mayweed',
        latin: 'Tripleurospermum inodorum',
        risk: 'harmless',
        tell: 'Solid flower centre and no scent.',
      },
      {
        name: 'Stinking chamomile',
        latin: 'Anthemis cotula',
        risk: 'irritant',
        tell: 'Unpleasant smell. Can blister skin.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Allergy to the daisy family, such as ragweed or chrysanthemum'],
      interactions: ['May add to sedatives', 'Case reports of increased bleeding with warfarin'],
    },
    buy: ['dried flowers', 'tea', 'essential oil', 'seeds'],
  },
  {
    slug: 'elder',
    latin: 'Sambucus nigra',
    commonNames: ['Elder', 'Black elder', 'Elderberry'],
    family: 'Adoxaceae',
    kind: 'plant',
    summary:
      'A hedgerow shrub that gives two harvests: creamy flowers in early summer and black berries in autumn. Every other part of the plant is poisonous.',
    partsUsed: ['Flowers', 'Ripe berries, cooked'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'Berry syrup or extract taken at the first signs of a cold or flu',
        evidence: 'early',
        preparation: 'Cooked berry syrup, lozenges or standardised extract',
      },
      {
        purpose: 'respiratory',
        use: 'Hot elderflower tea to bring on a sweat in feverish colds',
        evidence: 'traditional',
        preparation: 'Flower tea, often with peppermint and yarrow',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Flowers, and ripe berries once cooked',
      notes:
        'Flowers for cordial, fritters and sparkling wine. Cook and strain the berries for syrup, jam and wine. Never eat them raw.',
    },
    compounds: [
      {
        name: 'Cyanidin 3-glucoside',
        pubchemName: 'chrysanthemin',
        group: 'Anthocyanin',
        foundIn: 'Berries',
        effect:
          'The deep purple pigment. In lab studies berry anthocyanins bind flu virus surface proteins.',
      },
      {
        name: 'Rutin',
        pubchemName: 'rutin',
        group: 'Flavonoid',
        foundIn: 'Flowers',
        effect: 'Main flavonoid of the flowers. Antioxidant; supports small blood vessel walls.',
      },
      {
        name: 'Chlorogenic acid',
        pubchemName: 'chlorogenic acid',
        group: 'Phenolic acid',
        foundIn: 'Flowers and berries',
        effect: 'Antioxidant, also found in coffee.',
      },
      {
        name: 'Sambunigrin',
        pubchemName: 'sambunigrin',
        group: 'Cyanogenic glycoside',
        foundIn: 'Leaves, bark, seeds, unripe berries',
        effect:
          'Releases cyanide when digested, causing nausea and vomiting. Broken down by cooking.',
        hazard: true,
      },
    ],
    range: {
      native:
        'Europe, north Africa and western Asia. Introduced in North America and Australasia.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'oceania'],
      habitat: 'Hedgerows, woodland edges, scrub and waste ground, especially on rich soil.',
      harvest: 'Flowers in late spring and early summer. Berries in late summer and autumn.',
      harvestMonths: [5, 6, 8, 9],
    },
    identification: [
      'Shrub or small tree with corky, furrowed bark and pith-filled stems',
      'Leaves of five to seven toothed leaflets that smell unpleasant when bruised',
      'Flat-topped creamy flower heads, then drooping clusters of black berries on red stalks',
    ],
    lookalikes: [
      {
        name: 'Dwarf elder',
        latin: 'Sambucus ebulus',
        risk: 'toxic',
        tell: 'Not woody: dies back each winter. Berry clusters stand upright.',
      },
      {
        name: 'Red-berried elder',
        latin: 'Sambucus racemosa',
        risk: 'toxic',
        tell: 'Red berries in cone-shaped clusters.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: [
        'Raw berries, leaves, bark or stems: all cause vomiting',
        'Pregnancy and breastfeeding, for lack of data',
      ],
      interactions: ['May work against immunosuppressants'],
    },
    buy: ['dried berries', 'syrup', 'dried flowers', 'plants'],
  },
  {
    slug: 'st-johns-wort',
    latin: 'Hypericum perforatum',
    commonNames: ['St John’s wort', 'Perforate St John’s wort'],
    family: 'Hypericaceae',
    kind: 'plant',
    summary:
      'A yellow-flowered herb of dry grassland, and one of the few herbal medicines with solid trial evidence. It also interferes with more prescription drugs than any other herb.',
    partsUsed: ['Flowering tops'],
    medicinalUses: [
      {
        purpose: 'mood',
        use: 'Standardised extract for mild to moderate depression',
        evidence: 'trials',
        preparation: 'Standardised extract tablets, taken for several weeks',
      },
      {
        purpose: 'skin',
        use: 'Red infused oil on minor burns, grazes and sore nerves',
        evidence: 'traditional',
        preparation: 'Fresh flowers steeped in oil in the sun until it turns red',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Hyperforin',
        pubchemName: 'hyperforin',
        group: 'Phloroglucinol',
        foundIn: 'Flowers and unripe seed capsules',
        effect:
          'Slows the re-uptake of serotonin, dopamine and noradrenaline. Also switches on liver enzymes, which causes most of the drug interactions.',
      },
      {
        name: 'Hypericin',
        pubchemName: 'hypericin',
        group: 'Naphthodianthrone',
        foundIn: 'Dark glands on petals and leaves',
        effect:
          'The red pigment used to standardise extracts. Makes skin more sensitive to light at high doses.',
      },
      {
        name: 'Hyperoside',
        pubchemName: 'hyperoside',
        group: 'Flavonoid',
        foundIn: 'Flowers and leaves',
        effect: 'Contributes to the antidepressant effect in animal studies.',
      },
    ],
    range: {
      native:
        'Europe, western Asia and north Africa. An invasive weed in North America, Australia, New Zealand and South Africa.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Dry grassland, roadsides, railway banks and woodland clearings, in sun.',
      harvest: 'Flowering tops around midsummer.',
      harvestMonths: [6, 7, 8],
    },
    identification: [
      'Leaves held to the light show translucent dots, the “perforations”',
      'Bright yellow five-petalled flowers with black dots on the petal edges',
      'Round stem with two raised ridges. Crushed buds stain fingers red-purple.',
    ],
    lookalikes: [
      {
        name: 'Imperforate St John’s wort',
        latin: 'Hypericum maculatum',
        risk: 'harmless',
        tell: 'Square stem, and few or no translucent leaf dots.',
      },
      {
        name: 'Common ragwort',
        latin: 'Jacobaea vulgaris',
        risk: 'toxic',
        tell: 'Daisy-type flower heads and deeply lobed leaves. Damages the liver.',
      },
    ],
    safety: {
      caution: 'high',
      avoidIf: [
        'Taking any prescription medicine, until a pharmacist has checked it',
        'Pregnancy and breastfeeding',
        'Bipolar disorder: it can trigger mania',
      ],
      interactions: [
        'Makes hormonal contraceptives less reliable',
        'Dangerous with antidepressants: risk of serotonin syndrome',
        'Lowers blood levels of warfarin, digoxin, HIV medicines, transplant drugs, some chemotherapy and many others',
      ],
      note: 'Can cause sun sensitivity, especially in fair skin.',
    },
    buy: ['standardised extract tablets', 'dried herb', 'infused oil'],
  },
  {
    slug: 'yarrow',
    latin: 'Achillea millefolium',
    commonNames: ['Yarrow', 'Milfoil'],
    family: 'Asteraceae',
    kind: 'plant',
    summary:
      'A tough, aromatic herb of lawns and meadows with feathery leaves. Named for Achilles, who was said to have used it on soldiers’ wounds.',
    partsUsed: ['Flowering tops', 'Leaves'],
    medicinalUses: [
      {
        purpose: 'skin',
        use: 'Fresh leaf or a wash on small cuts and grazes to slow bleeding',
        evidence: 'traditional',
        preparation: 'Bruised fresh leaf, or cooled tea as a wash',
      },
      {
        purpose: 'digestion',
        use: 'Bitter tea for poor appetite and mild cramps',
        evidence: 'traditional',
        preparation: 'Tea or tincture before meals',
      },
      {
        purpose: 'respiratory',
        use: 'Hot tea with elderflower and peppermint for feverish colds',
        evidence: 'traditional',
        preparation: 'Tea, drunk hot',
      },
    ],
    food: {
      rating: 'minor',
      parts: 'Young leaves',
      notes:
        'Bitter and aromatic. A few young leaves in a salad, or in place of hops in old beer recipes.',
    },
    compounds: [
      {
        name: 'Chamazulene',
        pubchemName: 'chamazulene',
        group: 'Azulene',
        foundIn: 'Distilled oil of some strains',
        effect: 'Anti-inflammatory. The same blue compound as in chamomile oil.',
      },
      {
        name: 'Luteolin',
        pubchemName: 'luteolin',
        group: 'Flavonoid',
        foundIn: 'Flowering tops',
        effect: 'Relaxes gut muscle in lab tests, which fits the use for cramps.',
      },
      {
        name: 'Achilleine',
        pubchemName: 'betonicine',
        group: 'Alkaloid',
        foundIn: 'Leaves',
        effect: 'Shortened clotting time in early animal experiments.',
      },
      {
        name: '1,8-Cineole',
        pubchemName: 'eucalyptol',
        group: 'Monoterpene',
        foundIn: 'Essential oil',
        effect: 'Aromatic and mildly antiseptic.',
      },
    ],
    range: {
      native: 'Temperate Europe, Asia and North America.',
      continents: ['europe', 'asia', 'north-america', 'south-america', 'oceania'],
      habitat: 'Meadows, lawns, roadsides and dry grassland.',
      harvest: 'Flowering tops in summer. Leaves from spring to autumn.',
      harvestMonths: [6, 7, 8, 9],
    },
    identification: [
      'Feathery leaves divided into many tiny segments, hence “thousand-leaf”',
      'Flat-topped clusters of small white or pink flower heads',
      'Tough, slightly woolly stem and a strong aromatic smell',
    ],
    lookalikes: [
      {
        name: 'Hemlock',
        latin: 'Conium maculatum',
        risk: 'deadly',
        tell: 'Hairless, purple-blotched hollow stem, mousy smell, and umbrella-shaped flower heads.',
      },
      {
        name: 'Sneezewort',
        latin: 'Achillea ptarmica',
        risk: 'harmless',
        tell: 'Narrow, undivided, finely toothed leaves.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: ['Pregnancy', 'Allergy to the daisy family'],
      interactions: ['High doses may add to anticoagulants'],
    },
    buy: ['dried herb', 'tincture', 'seeds'],
  },
  {
    slug: 'dandelion',
    latin: 'Taraxacum officinale',
    commonNames: ['Dandelion'],
    family: 'Asteraceae',
    kind: 'plant',
    summary:
      'The most familiar weed in the temperate world, edible from root to flower. The leaf is a traditional diuretic, the root a bitter digestive.',
    partsUsed: ['Leaves', 'Root', 'Flowers'],
    medicinalUses: [
      {
        purpose: 'urinary',
        use: 'Leaf as a mild diuretic',
        evidence: 'early',
        preparation: 'Leaf tea or fresh leaf extract',
      },
      {
        purpose: 'digestion',
        use: 'Root as a bitter to stimulate appetite and bile flow',
        evidence: 'traditional',
        preparation: 'Root simmered in water, or tincture before meals',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Leaves, flowers and roots',
      notes:
        'Young leaves in salad (cover the plant for a week to soften the bitterness), flowers for syrup and wine, roasted root as a coffee substitute.',
    },
    compounds: [
      {
        name: 'Taraxasterol',
        pubchemName: 'taraxasterol',
        group: 'Triterpene',
        foundIn: 'Root and milky sap',
        effect: 'Anti-inflammatory in animal studies.',
      },
      {
        name: 'Chicoric acid',
        pubchemName: 'chicoric acid',
        group: 'Phenolic acid',
        foundIn: 'Leaves',
        effect: 'Antioxidant. Lowers blood sugar in animal studies.',
      },
      {
        name: 'Inulin',
        group: 'Prebiotic fibre',
        foundIn: 'Root, up to 40% by autumn',
        effect: 'Passes undigested to the large bowel, where it feeds beneficial bacteria.',
      },
      {
        name: 'Potassium',
        group: 'Mineral',
        foundIn: 'Leaves',
        effect: 'Unusually high, which offsets the potassium lost through its diuretic effect.',
      },
    ],
    range: {
      native: 'Europe and Asia. Now on every continent except Antarctica.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Lawns, pastures, roadsides and almost any open ground.',
      harvest: 'Leaves in early spring, flowers in spring, roots in autumn.',
      harvestMonths: [3, 4, 5, 9, 10],
    },
    identification: [
      'Rosette of hairless, jagged “lion’s tooth” leaves',
      'One yellow flower head on each hollow, leafless, unbranched stalk',
      'White milky sap from any broken part',
    ],
    lookalikes: [
      {
        name: 'Cat’s-ear',
        latin: 'Hypochaeris radicata',
        risk: 'harmless',
        tell: 'Hairy leaves and solid, branched flower stalks.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Blocked bile ducts or gallstones, for the root', 'Allergy to the daisy family'],
      interactions: [
        'May add to diuretics and raise lithium levels',
        'Can reduce absorption of quinolone antibiotics',
      ],
    },
    buy: ['dried root', 'roasted root coffee', 'dried leaf', 'seeds'],
  },
  {
    slug: 'ribwort-plantain',
    latin: 'Plantago lanceolata',
    commonNames: ['Ribwort plantain', 'Narrowleaf plantain'],
    family: 'Plantaginaceae',
    kind: 'plant',
    summary:
      'A ribbed-leaved meadow plant found wherever grass is mown or trodden. A classic cough herb, and the leaf to reach for after a nettle sting.',
    partsUsed: ['Leaves'],
    medicinalUses: [
      {
        purpose: 'respiratory',
        use: 'Leaf syrup or tea for dry, irritated coughs and sore throat',
        evidence: 'traditional',
        preparation: 'Syrup, or tea made with warm rather than boiling water',
      },
      {
        purpose: 'skin',
        use: 'Crushed fresh leaf on insect bites, nettle stings and small cuts',
        evidence: 'traditional',
        preparation: 'Chew or crush a clean leaf and hold it on the skin',
      },
    ],
    food: {
      rating: 'minor',
      parts: 'Young leaves and flower buds',
      notes: 'Young leaves are edible cooked but stringy. Unopened flower heads taste of mushroom.',
    },
    compounds: [
      {
        name: 'Aucubin',
        pubchemName: 'aucubin',
        group: 'Iridoid glycoside',
        foundIn: 'Leaves',
        effect:
          'Antibacterial and anti-inflammatory in lab tests. Lost if the leaf is dried slowly and browns.',
      },
      {
        name: 'Acteoside',
        pubchemName: 'acteoside',
        group: 'Phenylethanoid',
        foundIn: 'Leaves',
        effect: 'Antioxidant and anti-inflammatory.',
      },
      {
        name: 'Mucilage',
        group: 'Polysaccharides',
        foundIn: 'Leaves and seeds',
        effect: 'Forms a soothing film over an irritated throat lining.',
      },
    ],
    range: {
      native: 'Europe and western Asia. Introduced worldwide.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Meadows, lawns, path edges and roadsides.',
      harvest: 'Leaves from spring to autumn, best before flowering.',
      harvestMonths: [4, 5, 6, 7, 8, 9],
    },
    identification: [
      'Rosette of long, narrow leaves with three to five strong parallel ribs',
      'Leafless, furrowed stalks topped with a short dark flower head',
      'A ring of pale stamens around the head when in flower',
    ],
    lookalikes: [
      {
        name: 'Greater plantain',
        latin: 'Plantago major',
        risk: 'harmless',
        tell: 'Broad oval leaves and a long rat-tail flower spike. Used the same way.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: [],
      interactions: ['The mucilage can slow absorption of medicines taken at the same time'],
    },
    buy: ['dried leaf', 'cough syrup', 'seeds'],
  },
  {
    slug: 'pot-marigold',
    latin: 'Calendula officinalis',
    commonNames: ['Pot marigold', 'Calendula'],
    family: 'Asteraceae',
    kind: 'plant',
    summary:
      'An orange garden annual grown for centuries as a skin herb and a cheap substitute for saffron. Not the same plant as French or African marigolds.',
    partsUsed: ['Flower heads', 'Petals'],
    medicinalUses: [
      {
        purpose: 'skin',
        use: 'Ointment on minor wounds, grazes and inflamed skin',
        evidence: 'early',
        preparation: 'Ointment, cream or infused oil',
      },
      {
        purpose: 'skin',
        use: 'Cream to lessen skin reactions during radiotherapy',
        evidence: 'early',
        preparation: 'Ointment applied from the first session',
      },
      {
        purpose: 'digestion',
        use: 'Tea or gargle for a sore mouth, throat or stomach lining',
        evidence: 'traditional',
        preparation: 'Tea, also used cooled as a mouthwash',
      },
    ],
    food: {
      rating: 'minor',
      parts: 'Petals',
      notes: 'Petals colour rice, butter and soups, and brighten salads.',
    },
    compounds: [
      {
        name: 'Faradiol',
        pubchemName: 'faradiol',
        group: 'Triterpene alcohol',
        foundIn: 'Flowers, bound to fatty acids',
        effect:
          'The main anti-inflammatory compound. On skin swelling in tests it comes close to indomethacin.',
      },
      {
        name: 'Lutein',
        pubchemName: 'lutein',
        group: 'Carotenoid',
        foundIn: 'Petals',
        effect: 'Orange-yellow pigment and antioxidant.',
      },
      {
        name: 'Isorhamnetin',
        pubchemName: 'isorhamnetin',
        group: 'Flavonoid',
        foundIn: 'Flowers, as glycosides',
        effect: 'Antioxidant. Thought to support wound healing.',
      },
      {
        name: 'Oleanolic acid',
        pubchemName: 'oleanolic acid',
        group: 'Triterpene',
        foundIn: 'Flowers, as saponins',
        effect: 'Mildly antimicrobial.',
      },
    ],
    range: {
      native:
        'Probably southern Europe. Known only from gardens and as an escape near them.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Gardens. Escapes onto waste ground and roadsides in mild climates.',
      harvest: 'Open flower heads all summer. Picking often keeps it flowering.',
      harvestMonths: [6, 7, 8, 9, 10],
      cultivated: true,
    },
    identification: [
      'Orange or yellow daisy-type flower heads, 4 to 7 cm across',
      'Pale green, slightly sticky, spoon-shaped leaves',
      'Curled, claw-like seeds',
    ],
    lookalikes: [
      {
        name: 'French and African marigolds',
        latin: 'Tagetes species',
        risk: 'harmless',
        tell: 'Finely divided, strongly scented leaves. Not a substitute.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Allergy to the daisy family', 'Pregnancy, for internal use'],
      interactions: [],
    },
    buy: ['dried flowers', 'ointment', 'infused oil', 'seeds'],
  },
  {
    slug: 'peppermint',
    latin: 'Mentha × piperita',
    commonNames: ['Peppermint'],
    family: 'Lamiaceae',
    kind: 'plant',
    summary:
      'A natural cross between water mint and spearmint, first recorded in England in 1696. Its oil is one of the best-tested herbal treatments for irritable bowel.',
    partsUsed: ['Leaves', 'Distilled oil'],
    medicinalUses: [
      {
        purpose: 'digestion',
        use: 'Coated oil capsules for irritable bowel syndrome',
        evidence: 'trials',
        preparation: 'Enteric-coated capsules that open in the bowel, not the stomach',
      },
      {
        purpose: 'digestion',
        use: 'Leaf tea for indigestion, wind and nausea',
        evidence: 'traditional',
        preparation: 'Tea after meals',
      },
      {
        purpose: 'pain',
        use: 'Diluted oil on the temples for tension headache',
        evidence: 'early',
        preparation: '10% oil in alcohol or a carrier oil',
      },
      {
        purpose: 'respiratory',
        use: 'Steam inhalation for a blocked nose',
        evidence: 'traditional',
        preparation: 'A few drops of oil, or a handful of leaves, in hot water',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Leaves',
      notes: 'Fresh or dried for tea, sauces, sweets and chocolate.',
    },
    compounds: [
      {
        name: 'Menthol',
        pubchemName: 'menthol',
        group: 'Monoterpene alcohol',
        foundIn: 'Essential oil',
        effect:
          'Relaxes gut muscle by blocking calcium channels. Triggers cold receptors, which gives the cooling feel and dulls pain.',
      },
      {
        name: 'Menthone',
        pubchemName: 'menthone',
        group: 'Monoterpene ketone',
        foundIn: 'Essential oil',
        effect: 'Adds to the scent and the antispasmodic effect.',
      },
      {
        name: 'Rosmarinic acid',
        pubchemName: 'rosmarinic acid',
        group: 'Phenolic acid',
        foundIn: 'Leaves',
        effect: 'Antioxidant and anti-inflammatory. Carries over into the tea.',
      },
    ],
    range: {
      native: 'A hybrid that arose in Europe. Grown worldwide.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Gardens and farms. Escapes to damp ground, ditches and stream sides.',
      harvest: 'Leaves just before flowering, in summer.',
      harvestMonths: [6, 7, 8],
      cultivated: true,
    },
    identification: [
      'Square, often purple-tinged stem',
      'Stalked, toothed, dark green leaves with a strong peppermint smell',
      'Pinkish-lilac flowers in a dense spike at the stem tip',
    ],
    lookalikes: [
      {
        name: 'Spearmint',
        latin: 'Mentha spicata',
        risk: 'harmless',
        tell: 'Stalkless leaves and a sweeter smell with no cooling bite.',
      },
      {
        name: 'Pennyroyal',
        latin: 'Mentha pulegium',
        risk: 'toxic',
        tell: 'Small leaves and flowers in separate rings up the stem. Its oil damages the liver.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: [
        'Acid reflux: it relaxes the valve at the top of the stomach',
        'Oil on or near the face of babies and young children',
      ],
      interactions: ['The oil may raise blood levels of ciclosporin and some other medicines'],
    },
    buy: ['dried leaf', 'enteric-coated oil capsules', 'essential oil', 'plants'],
  },
  {
    slug: 'valerian',
    latin: 'Valeriana officinalis',
    commonNames: ['Valerian', 'Common valerian'],
    family: 'Caprifoliaceae',
    kind: 'plant',
    summary:
      'A tall, pink-flowered perennial of damp ground. The dried root smells of old socks and has been a sleep remedy since ancient Greece.',
    partsUsed: ['Root'],
    medicinalUses: [
      {
        purpose: 'sleep',
        use: 'Root extract to fall asleep more easily',
        evidence: 'early',
        preparation: 'Extract tablets or tincture, an hour before bed, for at least two weeks',
      },
      {
        purpose: 'mood',
        use: 'For nervous tension and restlessness',
        evidence: 'traditional',
        preparation: 'Tincture or tea in small daytime doses',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Valerenic acid',
        pubchemName: 'valerenic acid',
        group: 'Sesquiterpenoid',
        foundIn: 'Root',
        effect:
          'Acts on GABA-A receptors, the calming system that sleeping tablets target, at a different site.',
      },
      {
        name: 'Isovaleric acid',
        pubchemName: 'isovaleric acid',
        group: 'Short-chain fatty acid',
        foundIn: 'Dried root',
        effect: 'Forms as the root dries. The source of the smell.',
      },
      {
        name: 'Valtrate',
        pubchemName: 'valtrate',
        group: 'Iridoid',
        foundIn: 'Fresh root',
        effect: 'Sedative in animal studies, but unstable and largely absent from teas and tinctures.',
      },
    ],
    range: {
      native: 'Europe and western Asia. Naturalised in north-eastern North America.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'Damp meadows, riverbanks, ditches and wet woodland. Also dry chalk grassland.',
      harvest: 'Roots of second-year plants in autumn.',
      harvestMonths: [9, 10],
    },
    identification: [
      'Grooved, hollow stem up to 1.5 m tall',
      'Opposite leaves divided into pairs of toothed leaflets',
      'Domed clusters of small, pale pink, sweet-scented flowers',
    ],
    lookalikes: [
      {
        name: 'Hemlock water-dropwort',
        latin: 'Oenanthe crocata',
        risk: 'deadly',
        tell: 'Celery-like leaves set singly up the stem and umbrella-shaped white flower heads. Grows in the same wet places.',
      },
      {
        name: 'Red valerian',
        latin: 'Centranthus ruber',
        risk: 'harmless',
        tell: 'Undivided, fleshy leaves. Not used medicinally.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: [
        'Before driving or using machinery',
        'Pregnancy and breastfeeding',
        'Children under 12',
      ],
      interactions: ['Adds to alcohol, sleeping tablets, benzodiazepines and other sedatives'],
    },
    buy: ['dried root', 'tincture', 'tablets', 'seeds'],
  },
  {
    slug: 'wild-garlic',
    latin: 'Allium ursinum',
    commonNames: ['Wild garlic', 'Ramsons', 'Bear’s garlic'],
    family: 'Amaryllidaceae',
    kind: 'plant',
    summary:
      'A spring woodland plant that carpets damp shade and scents the air with garlic. A favourite of foragers, and the cause of fatal mix-ups with its lookalikes every year.',
    partsUsed: ['Leaves', 'Flowers', 'Bulbs'],
    medicinalUses: [
      {
        purpose: 'heart',
        use: 'Eaten regularly for blood pressure and cholesterol, by analogy with garlic',
        evidence: 'traditional',
        preparation: 'Fresh leaves as food',
      },
      {
        purpose: 'digestion',
        use: 'A traditional spring tonic for sluggish digestion',
        evidence: 'traditional',
        preparation: 'Fresh leaves as food',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Leaves, flower buds, flowers and bulbs',
      notes:
        'Leaves for pesto, soup and butter. Buds pickled like capers. Flowers on salads. The flavour fades with long cooking.',
    },
    compounds: [
      {
        name: 'Alliin',
        pubchemName: 'alliin',
        group: 'Sulfur amino acid',
        foundIn: 'Intact leaves and bulbs',
        effect: 'Odourless store from which allicin is made.',
      },
      {
        name: 'Allicin',
        pubchemName: 'allicin',
        group: 'Thiosulfinate',
        foundIn: 'Crushed leaves',
        effect:
          'Forms within seconds of crushing. Antibacterial, and the source of the garlic smell. Breaks down quickly with heat.',
      },
      {
        name: 'Kaempferol',
        pubchemName: 'kaempferol',
        group: 'Flavonoid',
        foundIn: 'Leaves, as glycosides',
        effect: 'Antioxidant. Slows platelet clumping in lab tests.',
      },
    ],
    range: {
      native: 'Europe and western Asia.',
      continents: ['europe', 'asia'],
      habitat:
        'Damp, shady broadleaf woodland, stream banks and old hedgerows. Often covers the ground.',
      harvest: 'Leaves in early spring before flowering. Flowers in late spring.',
      harvestMonths: [3, 4, 5],
    },
    identification: [
      'Each leaf rises on its own stalk from the ground and has a soft, matt underside',
      'Strong garlic smell when a leaf is crushed. Unreliable once your hands smell of it.',
      'Loose globe of white, six-petalled star flowers on a three-sided stalk',
    ],
    lookalikes: [
      {
        name: 'Lily of the valley',
        latin: 'Convallaria majalis',
        risk: 'deadly',
        tell: 'Two or three leaves wrapped together on one stem. No garlic smell. Bell-shaped flowers.',
      },
      {
        name: 'Meadow saffron',
        latin: 'Colchicum autumnale',
        risk: 'deadly',
        tell: 'Glossy, stalkless leaves rising together around a seed pod in spring. No smell.',
      },
      {
        name: 'Lords-and-ladies',
        latin: 'Arum maculatum',
        risk: 'toxic',
        tell: 'Arrow-shaped leaves with net veins, often growing among wild garlic.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: [
        'Any leaf you have not checked one by one: poisonings from lookalikes happen every spring',
      ],
      interactions: ['Large amounts may add to anticoagulants'],
    },
    buy: ['fresh leaves', 'pesto', 'bulbs', 'seeds'],
  },
  {
    slug: 'purple-coneflower',
    latin: 'Echinacea purpurea',
    commonNames: ['Purple coneflower', 'Echinacea'],
    family: 'Asteraceae',
    kind: 'plant',
    summary:
      'A prairie flower from North America, adopted from Plains peoples’ medicine and now one of the best-selling herbs for colds. The trial results are mixed.',
    partsUsed: ['Flowering tops', 'Root'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'Taken at the first sign of a cold to shorten or soften it',
        evidence: 'early',
        preparation: 'Fresh-plant tincture or pressed juice, for up to ten days',
      },
      {
        purpose: 'skin',
        use: 'Applied to slow-healing wounds',
        evidence: 'traditional',
        preparation: 'Diluted tincture or ointment',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Chicoric acid',
        pubchemName: 'chicoric acid',
        group: 'Phenolic acid',
        foundIn: 'Flowering tops and root',
        effect:
          'Stimulates immune cells to engulf particles in lab tests. Breaks down in badly made products.',
      },
      {
        name: 'Alkamides',
        group: 'Fatty acid amides',
        foundIn: 'Root',
        effect:
          'Cause the tongue-tingle of a good tincture. Bind CB2 receptors on immune cells.',
      },
      {
        name: 'Arabinogalactans',
        group: 'Polysaccharides',
        foundIn: 'Flowering tops',
        effect: 'Activate macrophages in lab tests.',
      },
    ],
    range: {
      native: 'Eastern and central United States. Grown in gardens worldwide.',
      continents: ['north-america', 'europe'],
      habitat: 'Prairies and open woodland in its native range. Elsewhere a garden plant.',
      harvest: 'Flowering tops in summer. Roots of three- to four-year-old plants in autumn.',
      harvestMonths: [7, 8, 9, 10],
      cultivated: true,
    },
    identification: [
      'Large flower head with drooping pink-purple rays',
      'Spiny, orange-brown central cone',
      'Rough, hairy, lance-shaped leaves on stout stems',
    ],
    lookalikes: [
      {
        name: 'Pale purple coneflower',
        latin: 'Echinacea pallida',
        risk: 'harmless',
        tell: 'Narrower leaves and paler, thinner rays. Also used medicinally.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: [
        'Allergy to the daisy family',
        'Autoimmune conditions or immunosuppressant treatment',
      ],
      interactions: ['May work against immunosuppressants'],
      note: 'Wild echinacea is over-harvested in North America. Buy cultivated.',
    },
    buy: ['tincture', 'dried root', 'tablets', 'seeds', 'plants'],
  },
  {
    slug: 'ginger',
    latin: 'Zingiber officinale',
    commonNames: ['Ginger'],
    family: 'Zingiberaceae',
    kind: 'plant',
    summary:
      'A tropical spice grown for at least three thousand years and unknown in the wild. Its use for nausea is among the best-supported in herbal medicine.',
    partsUsed: ['Rhizome'],
    medicinalUses: [
      {
        purpose: 'digestion',
        use: 'For nausea in pregnancy, after surgery and during chemotherapy',
        evidence: 'trials',
        preparation: 'About 1 g of dried ginger a day in divided doses, as capsules, tea or food',
      },
      {
        purpose: 'pain',
        use: 'Extract for osteoarthritis and period pain',
        evidence: 'early',
        preparation: 'Dried powder or extract capsules',
      },
      {
        purpose: 'respiratory',
        use: 'Hot infusion for colds and sore throat',
        evidence: 'traditional',
        preparation: 'Sliced fresh root steeped in hot water with lemon and honey',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Rhizome',
      notes: 'Fresh, dried, pickled or candied. Drying turns gingerols into hotter shogaols.',
    },
    compounds: [
      {
        name: '6-Gingerol',
        pubchemName: '6-gingerol',
        group: 'Phenolic ketone',
        foundIn: 'Fresh rhizome',
        effect:
          'The main pungent compound. Blocks serotonin receptors in the gut, the proposed anti-nausea action.',
      },
      {
        name: '6-Shogaol',
        pubchemName: '6-shogaol',
        group: 'Phenolic ketone',
        foundIn: 'Dried or cooked rhizome',
        effect: 'Forms from gingerol on drying. Hotter, and a stronger anti-inflammatory in lab tests.',
      },
      {
        name: 'Zingerone',
        pubchemName: 'zingerone',
        group: 'Phenolic ketone',
        foundIn: 'Cooked rhizome',
        effect: 'Forms on cooking. Gives the sweet-spicy note of gingerbread.',
      },
      {
        name: 'Zingiberene',
        pubchemName: 'zingiberene',
        group: 'Sesquiterpene',
        foundIn: 'Essential oil',
        effect: 'The main aroma compound.',
      },
    ],
    range: {
      native: 'Island Southeast Asia. Unknown in the wild; grown across the tropics.',
      continents: ['asia', 'africa', 'south-america', 'north-america', 'oceania'],
      habitat: 'Grown in the humid tropics and subtropics. A pot plant under glass elsewhere.',
      harvest: 'Rhizomes eight to ten months after planting, when the leaves die back.',
      harvestMonths: [10, 11, 12],
      cultivated: true,
    },
    identification: [
      'Reed-like leafy shoots about 1 m tall',
      'Narrow leaves in two ranks',
      'Knobbly, aromatic, pale yellow rhizome',
    ],
    lookalikes: [],
    safety: {
      caution: 'low',
      avoidIf: ['Gallstones, at high doses'],
      interactions: [
        'High doses may add to anticoagulants',
        'May add to diabetes and blood pressure medicines',
      ],
    },
    buy: ['fresh root', 'dried powder', 'capsules', 'tea'],
  },
  {
    slug: 'turmeric',
    latin: 'Curcuma longa',
    commonNames: ['Turmeric'],
    family: 'Zingiberaceae',
    kind: 'plant',
    summary:
      'A relative of ginger with a bright orange rhizome, central to South Asian cooking and Ayurveda. Its pigment curcumin is one of the most studied plant compounds.',
    partsUsed: ['Rhizome'],
    medicinalUses: [
      {
        purpose: 'pain',
        use: 'Curcumin extract for osteoarthritis pain and stiffness',
        evidence: 'trials',
        preparation: 'Standardised curcumin extract, in a form made for better absorption',
      },
      {
        purpose: 'digestion',
        use: 'For indigestion and bloating',
        evidence: 'early',
        preparation: 'Dried powder in food or capsules',
      },
      {
        purpose: 'metabolic',
        use: 'Modest improvements in blood fats and blood sugar in some trials',
        evidence: 'early',
        preparation: 'Curcumin extract',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Rhizome',
      notes:
        'Fresh or dried as a spice and yellow colouring. Curcumin is poorly absorbed: black pepper and fat improve uptake.',
    },
    compounds: [
      {
        name: 'Curcumin',
        pubchemName: 'curcumin',
        group: 'Curcuminoid',
        foundIn: 'Rhizome, 2 to 5%',
        effect:
          'The yellow pigment. Dampens the NF-kB and COX-2 inflammation signals. Poorly absorbed on its own.',
      },
      {
        name: 'Demethoxycurcumin',
        pubchemName: 'demethoxycurcumin',
        group: 'Curcuminoid',
        foundIn: 'Rhizome',
        effect: 'Acts like curcumin and is slightly more stable.',
      },
      {
        name: 'ar-Turmerone',
        pubchemName: 'ar-turmerone',
        group: 'Sesquiterpene',
        foundIn: 'Essential oil',
        effect: 'Anti-inflammatory. Improves curcumin uptake in cell studies.',
      },
    ],
    range: {
      native: 'South Asia. Known only in cultivation.',
      continents: ['asia', 'africa', 'south-america', 'north-america', 'oceania'],
      habitat: 'Grown in warm, wet tropics.',
      harvest: 'Rhizomes seven to ten months after planting, when the leaves yellow.',
      harvestMonths: [1, 2, 3, 12],
      cultivated: true,
    },
    identification: [
      'Large, paddle-shaped leaves up to 1 m long',
      'A cone of pale bracts with small yellow flowers',
      'Rhizome bright orange inside',
    ],
    lookalikes: [],
    safety: {
      caution: 'low',
      avoidIf: ['Blocked bile ducts or gallstones', 'High-dose supplements in pregnancy'],
      interactions: [
        'May add to anticoagulants',
        'Supplements boosted with piperine can raise levels of other medicines',
      ],
      note: 'Rare cases of liver injury are linked to high-absorption curcumin supplements. Use as a spice is safe.',
    },
    buy: ['dried powder', 'fresh root', 'curcumin capsules'],
  },
  {
    slug: 'hawthorn',
    latin: 'Crataegus monogyna',
    commonNames: ['Hawthorn', 'May tree'],
    family: 'Rosaceae',
    kind: 'plant',
    summary:
      'The thorny backbone of European hedgerows, white with blossom in May and red with berries in autumn. The main heart herb of Western herbal medicine.',
    partsUsed: ['Leaves and flowers', 'Berries'],
    medicinalUses: [
      {
        purpose: 'heart',
        use: 'Leaf-and-flower extract alongside standard care in mild chronic heart failure. It improved symptoms in trials; a large trial found no effect on survival.',
        evidence: 'early',
        preparation: 'Standardised extract, under medical supervision',
      },
      {
        purpose: 'heart',
        use: 'For mildly raised blood pressure and nervous palpitations',
        evidence: 'traditional',
        preparation: 'Tea or tincture of leaf and flower over several weeks',
      },
    ],
    food: {
      rating: 'minor',
      parts: 'Berries and young leaves',
      notes:
        'The berries make jelly, ketchup and fruit leather once the stones are strained out. Young spring leaves are a nutty nibble.',
    },
    compounds: [
      {
        name: 'Procyanidin B2',
        pubchemName: 'procyanidin B2',
        group: 'Oligomeric procyanidin',
        foundIn: 'Leaves, flowers and berries',
        effect:
          'Thought to matter most for the heart: improves blood flow in heart muscle and strengthens its beat in lab studies.',
      },
      {
        name: 'Vitexin',
        pubchemName: 'vitexin',
        group: 'Flavone glycoside',
        foundIn: 'Leaves and flowers',
        effect: 'Widens coronary blood vessels in animal studies.',
      },
      {
        name: 'Hyperoside',
        pubchemName: 'hyperoside',
        group: 'Flavonoid',
        foundIn: 'Flowers',
        effect: 'Antioxidant. Protects heart cells from low-oxygen damage in lab tests.',
      },
    ],
    range: {
      native:
        'Europe, north-west Africa and western Asia. Introduced in North America and Australasia.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'oceania'],
      habitat: 'Hedgerows, scrub, woodland edges and open hillsides.',
      harvest: 'Flowering twigs in late spring. Berries in autumn.',
      harvestMonths: [5, 9, 10],
    },
    identification: [
      'Thorny shrub or small tree',
      'Small, deeply lobed leaves',
      'White five-petalled blossom in late spring, then dark red berries with a single stone',
    ],
    lookalikes: [
      {
        name: 'Midland hawthorn',
        latin: 'Crataegus laevigata',
        risk: 'harmless',
        tell: 'Shallower leaf lobes and two or three stones. Used the same way.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: ['Treating a heart condition yourself: chest pain and breathlessness need a doctor'],
      interactions: [
        'Adds to digoxin, beta-blockers and other blood pressure medicines',
        'May add to nitrates',
      ],
    },
    buy: ['dried leaf and flower', 'dried berries', 'tincture', 'plants'],
  },
  {
    slug: 'lemon-balm',
    latin: 'Melissa officinalis',
    commonNames: ['Lemon balm', 'Balm'],
    family: 'Lamiaceae',
    kind: 'plant',
    summary:
      'A lemon-scented member of the mint family, loved by bees and grown in monastery gardens since the Middle Ages as a calming herb.',
    partsUsed: ['Leaves'],
    medicinalUses: [
      {
        purpose: 'mood',
        use: 'Tea or extract for stress, restlessness and mild anxiety',
        evidence: 'early',
        preparation: 'Fresh-leaf tea or standardised extract',
      },
      {
        purpose: 'sleep',
        use: 'With valerian for disturbed sleep',
        evidence: 'early',
        preparation: 'Combined extract tablets, or tea in the evening',
      },
      {
        purpose: 'skin',
        use: 'Cream on cold sores at the first tingle',
        evidence: 'early',
        preparation: 'Concentrated extract cream, several times a day',
      },
      {
        purpose: 'digestion',
        use: 'Tea for a nervous stomach',
        evidence: 'traditional',
        preparation: 'Tea after meals',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Leaves',
      notes:
        'Fresh in teas, cold drinks, fruit salads and with fish. Loses most of its scent when dried.',
    },
    compounds: [
      {
        name: 'Rosmarinic acid',
        pubchemName: 'rosmarinic acid',
        group: 'Phenolic acid',
        foundIn: 'Leaves',
        effect:
          'Slows the breakdown of calming GABA in lab studies. Blocks the cold sore virus from attaching to cells.',
      },
      {
        name: 'Citral',
        pubchemName: 'citral',
        group: 'Monoterpene aldehyde',
        foundIn: 'Essential oil',
        effect: 'The lemon scent. Mildly sedative in animal studies.',
      },
      {
        name: 'Citronellal',
        pubchemName: 'citronellal',
        group: 'Monoterpene aldehyde',
        foundIn: 'Essential oil',
        effect: 'Adds to the scent and the calming effect.',
      },
    ],
    range: {
      native: 'Southern Europe, the Mediterranean and western Asia. Naturalised widely.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Gardens, hedge banks and waste ground near houses.',
      harvest: 'Leaves before flowering, in late spring and summer.',
      harvestMonths: [5, 6, 7, 8],
    },
    identification: [
      'Square stem and wrinkled, toothed, nettle-like leaves',
      'Strong lemon scent when rubbed',
      'Small white flowers in rings at the leaf joints',
    ],
    lookalikes: [
      {
        name: 'White dead-nettle',
        latin: 'Lamium album',
        risk: 'harmless',
        tell: 'No lemon scent, and larger hooded flowers.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Underactive thyroid: it may interfere with thyroid hormone'],
      interactions: ['May add to sedatives', 'May interfere with thyroid medication'],
    },
    buy: ['dried leaf', 'tea', 'tincture', 'plants'],
  },
  {
    slug: 'reishi',
    latin: 'Ganoderma lucidum',
    commonNames: ['Reishi', 'Lingzhi', 'Lacquered bracket'],
    family: 'Ganodermataceae',
    kind: 'mushroom',
    summary:
      'A lacquered bracket fungus, too woody and bitter to eat, used in East Asian medicine for two thousand years. Most reishi on sale is the closely related Asian species Ganoderma lingzhi.',
    partsUsed: ['Fruiting body', 'Spores'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'As an add-on to conventional cancer treatment, to support immune function',
        evidence: 'early',
        preparation: 'Hot-water extract. Never in place of treatment.',
      },
      {
        purpose: 'sleep',
        use: 'For sleeplessness and fatigue',
        evidence: 'traditional',
        preparation: 'Slices simmered for an hour or more, or extract powder',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Ganoderic acid A',
        pubchemName: 'ganoderic acid A',
        group: 'Lanostane triterpene',
        foundIn: 'Fruiting body',
        effect:
          'Bitter. Anti-inflammatory and liver-protective in lab and animal studies. Dissolves in alcohol, not water.',
      },
      {
        name: 'Beta-glucans',
        group: 'Polysaccharides',
        foundIn: 'Cell walls',
        effect:
          'Recognised by receptors on immune cells, priming macrophages and natural killer cells. Extracted by hot water.',
      },
      {
        name: 'Ergosterol',
        pubchemName: 'ergosterol',
        group: 'Sterol',
        foundIn: 'Cell membranes',
        effect: 'The fungal counterpart of cholesterol. Turns into vitamin D2 under sunlight.',
      },
    ],
    range: {
      native:
        'Europe and parts of Asia, on hardwoods. Close relatives across Asia and North America.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'At the base of living or dead hardwoods, especially oak. Also on stumps and buried roots.',
      harvest: 'Summer to autumn. Old brackets persist through winter.',
      harvestMonths: [7, 8, 9, 10],
      cultivated: true,
    },
    identification: [
      'Kidney-shaped cap with a shiny, varnished, red-brown surface',
      'Often on a dark, lacquered stalk attached at the side',
      'White pore surface that bruises brown, and brown spore dust',
    ],
    lookalikes: [
      {
        name: 'Artist’s bracket',
        latin: 'Ganoderma applanatum',
        risk: 'harmless',
        tell: 'Dull grey-brown crust and no stalk.',
      },
      {
        name: 'Hemlock varnish shelf',
        latin: 'Ganoderma tsugae',
        risk: 'harmless',
        tell: 'On conifers in North America. Used the same way.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: ['Before surgery or with a bleeding disorder', 'Pregnancy and breastfeeding'],
      interactions: [
        'May add to anticoagulants and antiplatelet drugs',
        'May add to blood pressure and diabetes medicines',
        'May work against immunosuppressants',
      ],
      note: 'Rare reports of liver injury after months of powdered reishi.',
    },
    buy: ['dried slices', 'extract powder', 'capsules', 'grow kit'],
  },
  {
    slug: 'lions-mane',
    latin: 'Hericium erinaceus',
    commonNames: ['Lion’s mane', 'Bearded tooth', 'Yamabushitake'],
    family: 'Hericiaceae',
    kind: 'mushroom',
    summary:
      'A white cascade of spines growing from wounds on old beech and oak. A fine edible, and the mushroom most studied for effects on nerve growth.',
    partsUsed: ['Fruiting body', 'Mycelium'],
    medicinalUses: [
      {
        purpose: 'cognition',
        use: 'For mild memory decline in older adults',
        evidence: 'early',
        preparation: 'About 3 g of dried powder a day in the best-known trial, for 16 weeks',
      },
      {
        purpose: 'mood',
        use: 'For low mood and anxiety',
        evidence: 'early',
        preparation: 'Powder or extract',
      },
      {
        purpose: 'digestion',
        use: 'For gastritis, in Chinese medicine',
        evidence: 'traditional',
        preparation: 'Cooked as food or as extract',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Whole fruiting body',
      notes:
        'Tears into strands with a texture like crab. Fry slowly in butter until the edges brown.',
    },
    compounds: [
      {
        name: 'Hericenone C',
        pubchemName: 'hericenone C',
        group: 'Aromatic meroterpenoid',
        foundIn: 'Fruiting body',
        effect: 'Stimulates cultured cells to make nerve growth factor.',
      },
      {
        name: 'Erinacine A',
        pubchemName: 'erinacine A',
        group: 'Cyathane diterpenoid',
        foundIn: 'Mycelium only',
        effect:
          'A strong trigger of nerve growth factor in lab and animal studies. Reaches the brain in rats.',
      },
      {
        name: 'Beta-glucans',
        group: 'Polysaccharides',
        foundIn: 'Cell walls',
        effect: 'Immune-modulating, and food for gut bacteria.',
      },
      {
        name: 'Ergothioneine',
        pubchemName: 'ergothioneine',
        group: 'Amino acid',
        foundIn: 'Fruiting body',
        effect: 'An antioxidant that humans cannot make and get mostly from mushrooms.',
      },
    ],
    range: {
      native: 'Temperate broadleaf forests of Europe, Asia and North America.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'Wounds on old living beech and oak, or on their fallen trunks.',
      harvest: 'Late summer and autumn.',
      harvestMonths: [8, 9, 10, 11],
      cultivated: true,
    },
    identification: [
      'A single white clump of hanging spines, each 1 to 5 cm long',
      'No cap and no real stalk. Yellows with age.',
      'Grows from a wound on a hardwood trunk',
    ],
    lookalikes: [
      {
        name: 'Coral tooth',
        latin: 'Hericium coralloides',
        risk: 'harmless',
        tell: 'Branched, with short spines along the branches. Also edible.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Known mushroom allergy'],
      interactions: [],
      note: 'Legally protected in the UK and red-listed in much of Europe. Do not pick wild ones there: buy cultivated.',
    },
    buy: ['fresh', 'dried', 'extract powder', 'grow kit'],
  },
  {
    slug: 'turkey-tail',
    latin: 'Trametes versicolor',
    commonNames: ['Turkey tail', 'Yunzhi', 'Kawaratake'],
    family: 'Polyporaceae',
    kind: 'mushroom',
    summary:
      'Thin, banded brackets on dead hardwood almost everywhere in the world. The source of two purified extracts used alongside chemotherapy in Japan and China.',
    partsUsed: ['Fruiting body', 'Mycelium'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'The purified extracts PSK and PSP alongside chemotherapy. Japanese trials found better survival in stomach and bowel cancer. This is the prescribed extract, not home-made tea.',
        evidence: 'trials',
        preparation: 'Prescribed PSK, about 3 g a day, with conventional treatment',
      },
      {
        purpose: 'immunity',
        use: 'Tea or powder as a general immune tonic',
        evidence: 'traditional',
        preparation: 'Dried brackets simmered for an hour',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'PSK (krestin)',
        group: 'Protein-bound beta-glucan',
        foundIn: 'Mycelium',
        effect:
          'Activates T cells and natural killer cells. Licensed in Japan since 1977 as an add-on to cancer treatment.',
      },
      {
        name: 'PSP',
        group: 'Protein-bound beta-glucan',
        foundIn: 'Mycelium of a Chinese strain',
        effect: 'Similar to PSK. Raised immune markers in small trials.',
      },
      {
        name: 'Ergosterol',
        pubchemName: 'ergosterol',
        group: 'Sterol',
        foundIn: 'Cell membranes',
        effect: 'Turns into vitamin D2 under sunlight.',
      },
    ],
    range: {
      native: 'Worldwide, wherever there is dead hardwood.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Stumps, logs and fallen branches of hardwoods, in overlapping tiers.',
      harvest: 'All year. Freshest in autumn and winter.',
      harvestMonths: [1, 2, 3, 9, 10, 11, 12],
    },
    identification: [
      'Thin, leathery, fan-shaped brackets in overlapping tiers',
      'Velvety top with concentric bands of brown, grey, blue and cream',
      'White to cream underside with tiny pores, three to five per millimetre',
    ],
    lookalikes: [
      {
        name: 'False turkey tail',
        latin: 'Stereum hirsutum',
        risk: 'harmless',
        tell: 'Smooth underside with no pores.',
      },
      {
        name: 'Hairy bracket',
        latin: 'Trametes hirsuta',
        risk: 'harmless',
        tell: 'Thicker, grey and hairy, with weaker banding.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Using it in place of cancer treatment'],
      interactions: ['May work against immunosuppressants'],
    },
    buy: ['dried', 'extract powder', 'capsules'],
  },
  {
    slug: 'chaga',
    latin: 'Inonotus obliquus',
    commonNames: ['Chaga', 'Clinker polypore'],
    family: 'Hymenochaetaceae',
    kind: 'mushroom',
    summary:
      'A black, charcoal-like growth on birch in cold northern forests, brewed as a tea in Russian and Nordic folk medicine. Heavily marketed, lightly tested, and risky in large amounts.',
    partsUsed: ['Sterile conk'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'Tea as a general tonic',
        evidence: 'traditional',
        preparation: 'Chunks simmered gently, an occasional cup',
      },
      {
        purpose: 'digestion',
        use: 'For gastritis and stomach complaints, in Russian folk medicine',
        evidence: 'traditional',
        preparation: 'Tea',
      },
    ],
    food: null,
    compounds: [
      {
        name: 'Betulinic acid',
        pubchemName: 'betulinic acid',
        group: 'Triterpene',
        foundIn: 'Outer crust, taken up from birch bark',
        effect: 'Anti-tumour and anti-inflammatory in lab studies.',
      },
      {
        name: 'Inotodiol',
        pubchemName: 'inotodiol',
        group: 'Lanostane triterpenoid',
        foundIn: 'Inner conk',
        effect: 'Found only in chaga. Anti-allergic and anti-inflammatory in animal studies.',
      },
      {
        name: 'Melanin',
        group: 'Pigment',
        foundIn: 'Black outer crust',
        effect: 'Strong antioxidant in lab tests.',
      },
      {
        name: 'Oxalic acid',
        pubchemName: 'oxalic acid',
        group: 'Organic acid',
        foundIn: 'Whole conk',
        effect:
          'Chaga is extremely high in oxalate. Heavy daily use has caused kidney failure.',
        hazard: true,
      },
    ],
    range: {
      native:
        'Around the far north: northern Europe, Russia, Korea, northern Japan, Canada and the northern United States.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'Living birch trees in cold forests. Rarely on alder or beech.',
      harvest: 'Winter, when the tree is dormant. Take only part of the conk.',
      harvestMonths: [1, 2, 3, 11, 12],
    },
    identification: [
      'A black, cracked mass like burnt charcoal bursting from a birch trunk',
      'Rusty orange-brown and corky inside',
      'Hard, with no pores or gills',
    ],
    lookalikes: [
      {
        name: 'Birch burl',
        latin: 'Betula species',
        risk: 'harmless',
        tell: 'A bark-covered woody swelling. Wood inside, not orange cork.',
      },
    ],
    safety: {
      caution: 'high',
      avoidIf: [
        'Kidney disease or a history of kidney stones',
        'Daily long-term use',
        'Before surgery',
      ],
      interactions: ['May add to anticoagulants', 'May add to diabetes medicines'],
      note: 'Slow-growing and over-harvested. A conk takes years to form: leave at least a third and never cut into the tree.',
    },
    buy: ['dried chunks', 'ground', 'extract powder'],
  },
  {
    slug: 'shiitake',
    latin: 'Lentinula edodes',
    commonNames: ['Shiitake'],
    family: 'Omphalotaceae',
    kind: 'mushroom',
    summary:
      'The second most cultivated mushroom in the world, grown on oak logs in East Asia for about a thousand years. Food first, medicine second.',
    partsUsed: ['Caps', 'Stems, for stock'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'Eaten daily, it improved immune markers in a four-week trial. Its purified glucan, lentinan, is injected alongside chemotherapy in Japan.',
        evidence: 'early',
        preparation: 'Cooked, as food',
      },
      {
        purpose: 'metabolic',
        use: 'For cholesterol',
        evidence: 'traditional',
        preparation: 'Cooked, as food',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Caps. Stems are tough but good for stock.',
      notes: 'Cook thoroughly. Dried shiitake has a deeper flavour, and the soaking water makes stock.',
    },
    compounds: [
      {
        name: 'Lentinan',
        group: 'Beta-glucan',
        foundIn: 'Cell walls',
        effect:
          'Stimulates T cells and macrophages. Also the cause of shiitake rash when the mushroom is eaten raw.',
      },
      {
        name: 'Eritadenine',
        pubchemName: 'eritadenine',
        group: 'Purine alkaloid',
        foundIn: 'Caps',
        effect: 'Lowers blood cholesterol in rats by changing how the liver handles fats.',
      },
      {
        name: 'Lenthionine',
        pubchemName: 'lenthionine',
        group: 'Cyclic sulfur compound',
        foundIn: 'Dried caps',
        effect: 'The characteristic aroma. Slows platelet clumping in lab tests.',
      },
      {
        name: 'Ergosterol',
        pubchemName: 'ergosterol',
        group: 'Sterol',
        foundIn: 'Cell membranes',
        effect: 'Turns into vitamin D2 when the mushrooms are dried gills-up in the sun.',
      },
    ],
    range: {
      native: 'East Asia, on fallen trees of the oak family. Cultivated worldwide.',
      continents: ['asia'],
      habitat: 'Dead wood of shii, oak, chestnut and beech in warm, moist forest. Elsewhere on cultivated logs.',
      harvest: 'Flushes in spring and autumn.',
      harvestMonths: [3, 4, 5, 9, 10, 11],
      cultivated: true,
    },
    identification: [
      'Tan to dark brown cap, 5 to 12 cm, often with pale cracks or flecks',
      'White gills and a white spore print',
      'Tough, fibrous stalk',
    ],
    lookalikes: [
      {
        name: 'Funeral bell',
        latin: 'Galerina marginata',
        risk: 'deadly',
        tell: 'Smaller, with a ring on the stalk and rusty brown spores. Can appear on the same logs.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: ['Raw or undercooked shiitake: it can cause an itchy, whip-mark rash'],
      interactions: [],
    },
    buy: ['fresh', 'dried', 'spawn plugs', 'grow kit'],
  },
  {
    slug: 'maitake',
    latin: 'Grifola frondosa',
    commonNames: ['Maitake', 'Hen of the woods'],
    family: 'Meripilaceae',
    kind: 'mushroom',
    summary:
      'A ruffled rosette at the foot of old oaks that can weigh several kilos. Prized in Japan as a food, and studied for immune and blood sugar effects.',
    partsUsed: ['Fruiting body'],
    medicinalUses: [
      {
        purpose: 'immunity',
        use: 'Extract to support immune function',
        evidence: 'early',
        preparation: 'Standardised “D-fraction” extract',
      },
      {
        purpose: 'metabolic',
        use: 'For blood sugar control in type 2 diabetes',
        evidence: 'early',
        preparation: 'Powder or extract, with medical monitoring',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Young fronds',
      notes: 'Tear into fronds and roast or fry. Older parts are tough but make good stock.',
    },
    compounds: [
      {
        name: 'D-fraction',
        group: 'Protein-bound beta-glucan',
        foundIn: 'Fruiting body',
        effect: 'Activates macrophages, T cells and natural killer cells in lab and small human studies.',
      },
      {
        name: 'Ergothioneine',
        pubchemName: 'ergothioneine',
        group: 'Amino acid',
        foundIn: 'Fruiting body',
        effect: 'An antioxidant that humans cannot make and get mostly from mushrooms.',
      },
      {
        name: 'Ergosterol',
        pubchemName: 'ergosterol',
        group: 'Sterol',
        foundIn: 'Cell membranes',
        effect: 'Turns into vitamin D2 under sunlight.',
      },
    ],
    range: {
      native: 'Temperate hardwood forests of Europe, eastern North America, China and Japan.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'At the base of old oaks, sometimes sweet chestnut or maple. Returns to the same tree for years.',
      harvest: 'Late summer to autumn.',
      harvestMonths: [8, 9, 10, 11],
      cultivated: true,
    },
    identification: [
      'A large rosette of many small, grey-brown, spoon-shaped caps from one branched base',
      'White pore surface running down the stalks',
      'At the foot of an oak, often 20 to 50 cm across',
    ],
    lookalikes: [
      {
        name: 'Giant polypore',
        latin: 'Meripilus giganteus',
        risk: 'harmless',
        tell: 'Larger, thicker fans that bruise black when handled.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: [],
      interactions: [
        'May add to diabetes medicines',
        'May add to blood pressure medicines',
        'May affect warfarin',
      ],
    },
    buy: ['fresh', 'dried', 'extract', 'grow kit'],
  },
  {
    slug: 'scarlet-caterpillar-club',
    latin: 'Cordyceps militaris',
    commonNames: ['Scarlet caterpillar club', 'Cordyceps'],
    family: 'Cordycipitaceae',
    kind: 'mushroom',
    summary:
      'A small orange club that grows from buried moth pupae. Now farmed on grain as an affordable stand-in for the rare Tibetan caterpillar fungus.',
    partsUsed: ['Fruiting body'],
    medicinalUses: [
      {
        purpose: 'energy',
        use: 'Extract for stamina and exercise tolerance',
        evidence: 'early',
        preparation: 'Extract or powder daily for several weeks',
      },
      {
        purpose: 'immunity',
        use: 'To support immune function',
        evidence: 'early',
        preparation: 'Extract or powder',
      },
      {
        purpose: 'respiratory',
        use: 'As a lung tonic, in Chinese medicine',
        evidence: 'traditional',
        preparation: 'Simmered in soup',
      },
    ],
    food: {
      rating: 'good',
      parts: 'Cultivated fruiting bodies',
      notes: 'Mild and slightly sweet. Used in soups and with chicken in Chinese and Korean cooking.',
    },
    compounds: [
      {
        name: 'Cordycepin',
        pubchemName: 'cordycepin',
        group: 'Nucleoside analogue',
        foundIn: 'Fruiting body',
        effect:
          'Mimics adenosine and interferes with RNA synthesis. Anti-inflammatory and anti-tumour in lab studies. Far more abundant here than in the Tibetan species.',
      },
      {
        name: 'Adenosine',
        pubchemName: 'adenosine',
        group: 'Nucleoside',
        foundIn: 'Fruiting body',
        effect: 'Widens blood vessels and takes part in the cell’s energy cycle.',
      },
      {
        name: 'D-Mannitol',
        pubchemName: 'mannitol',
        group: 'Sugar alcohol',
        foundIn: 'Fruiting body',
        effect: 'Once called “cordycepic acid”. A mild diuretic.',
      },
    ],
    range: {
      native: 'Across the Northern Hemisphere: Europe, Asia and North America.',
      continents: ['europe', 'asia', 'north-america'],
      habitat: 'Grassland, mossy lawns and woodland edges, growing from buried moth pupae.',
      harvest: 'Late summer to autumn. Everything on sale is cultivated.',
      harvestMonths: [8, 9, 10, 11],
      cultivated: true,
    },
    identification: [
      'Bright orange club, 2 to 5 cm tall, with a finely pimpled head',
      'Paler, smooth stalk',
      'Dig carefully: it is attached to a buried moth pupa',
    ],
    lookalikes: [
      {
        name: 'Orange club fungi',
        latin: 'Clavulinopsis species',
        risk: 'harmless',
        tell: 'Smooth, not pimpled, and not attached to an insect.',
      },
    ],
    safety: {
      caution: 'medium',
      avoidIf: ['Autoimmune conditions', 'Before surgery'],
      interactions: [
        'May add to anticoagulants',
        'May add to diabetes medicines',
        'May work against immunosuppressants',
      ],
    },
    buy: ['dried', 'extract powder', 'capsules'],
  },
  {
    slug: 'oyster-mushroom',
    latin: 'Pleurotus ostreatus',
    commonNames: ['Oyster mushroom'],
    family: 'Pleurotaceae',
    kind: 'mushroom',
    summary:
      'Grey shelves on dead beech through the cold months, and one of the easiest mushrooms to grow at home. It makes a natural statin.',
    partsUsed: ['Caps'],
    medicinalUses: [
      {
        purpose: 'metabolic',
        use: 'Eaten regularly to lower cholesterol',
        evidence: 'early',
        preparation: 'Cooked, as food',
      },
      {
        purpose: 'immunity',
        use: 'Its glucan, pleuran, to reduce repeat chest and throat infections',
        evidence: 'early',
        preparation: 'Pleuran supplement',
      },
    ],
    food: {
      rating: 'choice',
      parts: 'Caps',
      notes: 'Fry hot and fast. Grows readily at home on straw or used coffee grounds.',
    },
    compounds: [
      {
        name: 'Lovastatin',
        pubchemName: 'lovastatin',
        group: 'Statin',
        foundIn: 'Caps and gills',
        effect:
          'The same molecule as the prescription cholesterol drug, made by the fungus in small amounts.',
      },
      {
        name: 'Pleuran',
        group: 'Beta-glucan',
        foundIn: 'Cell walls',
        effect: 'Immune-modulating. Tested in children and athletes prone to infections.',
      },
      {
        name: 'Ergothioneine',
        pubchemName: 'ergothioneine',
        group: 'Amino acid',
        foundIn: 'Fruiting body',
        effect: 'An antioxidant that humans cannot make and get mostly from mushrooms.',
      },
    ],
    range: {
      native: 'Temperate and subtropical forests worldwide.',
      continents: ['europe', 'asia', 'africa', 'north-america', 'south-america', 'oceania'],
      habitat: 'Dead or dying hardwoods, especially beech, in shelving clusters.',
      harvest: 'Autumn to spring, often after the first frosts.',
      harvestMonths: [1, 2, 3, 10, 11, 12],
      cultivated: true,
    },
    identification: [
      'Shell-shaped cap, grey to brown, 5 to 20 cm, in overlapping shelves',
      'White gills running down a short, off-centre stalk, or no stalk at all',
      'White to pale lilac spore print',
    ],
    lookalikes: [
      {
        name: 'Angel’s wings',
        latin: 'Pleurocybella porrigens',
        risk: 'toxic',
        tell: 'Thin and pure white, on conifer wood.',
      },
      {
        name: 'Jack-o’-lantern',
        latin: 'Omphalotus olearius',
        risk: 'toxic',
        tell: 'Orange, in dense tufts from the tree base or buried roots.',
      },
    ],
    safety: {
      caution: 'low',
      avoidIf: [],
      interactions: ['Large amounts may add to statins'],
    },
    buy: ['fresh', 'grain spawn', 'grow kit'],
  },
  ...asiaSpecies,
];

export const speciesBySlug = new Map(species.map((s) => [s.slug, s]));
