/* CropGuard AI — Agronomy Data, Bilingual Dictionary & Hybrid Risk Engine */

window.CROPGUARD_DATA = (() => {
  const LOCATIONS = [
    {
      id: 'junagadh',
      name: { en: 'Junagadh (MORS Cluster)', gu: 'જૂનાગઢ (MORS ક્લસ્ટર)' },
      short: { en: 'Junagadh', gu: 'જૂનાગઢ' },
      taluka: { en: 'Junagadh Taluka', gu: 'જૂનાગઢ તાલુકો' },
      lat: 21.5222,
      lon: 70.4579,
      fpo: 'Gir Kesar Agro FPO',
      farms: 142,
      mapX: 34, mapY: 16,
      fallback: { temp: 31, humidity: 74, rain: 4.2, wind: 11, ndviDrop: 14, reports: 4, dailyTemp: [31, 32, 30, 29, 31, 32, 31], dailyHum: [74, 78, 82, 79, 71, 68, 70], dailyRain: [4.2, 6.0, 9.5, 3.0, 0.5, 0.0, 1.2] }
    },
    {
      id: 'keshod',
      name: { en: 'Keshod Oilseeds Belt', gu: 'કેશોદ તેલીબિયાં પટ્ટો' },
      short: { en: 'Keshod', gu: 'કેશોદ' },
      taluka: { en: 'Keshod Taluka', gu: 'કેશોદ તાલુકો' },
      lat: 21.3007,
      lon: 70.2484,
      fpo: 'Saurashtra Groundnut FPO',
      farms: 118,
      mapX: 25, mapY: 54,
      fallback: { temp: 32, humidity: 69, rain: 1.5, wind: 13, ndviDrop: 10, reports: 2, dailyTemp: [32, 33, 32, 31, 30, 31, 32], dailyHum: [69, 67, 72, 75, 70, 66, 64], dailyRain: [1.5, 0.8, 3.2, 4.0, 1.0, 0.0, 0.0] }
    },
    {
      id: 'khimpadar',
      name: { en: 'Khimpadar Pilot Plots', gu: 'ખીમપદર પાયલોટ ખેતરો' },
      short: { en: 'Khimpadar', gu: 'ખીમપદર' },
      taluka: { en: 'Junagadh South', gu: 'જૂનાગઢ દક્ષિણ' },
      lat: 21.4410,
      lon: 70.4490,
      fpo: 'Sorath Krushi Mandal',
      farms: 64,
      mapX: 35, mapY: 79,
      fallback: { temp: 30, humidity: 81, rain: 7.4, wind: 9, ndviDrop: 19, reports: 6, dailyTemp: [30, 29, 29, 30, 31, 30, 29], dailyHum: [81, 84, 86, 80, 76, 75, 78], dailyRain: [7.4, 11.2, 8.6, 4.5, 2.0, 1.0, 3.4] }
    },
    {
      id: 'kadiyavad',
      name: { en: 'Kadiyavad Cotton Cluster', gu: 'કડિયાવડ કપાસ ક્લસ્ટર' },
      short: { en: 'Kadiyavad', gu: 'કડિયાવડ' },
      taluka: { en: 'Junagadh East', gu: 'જૂનાગઢ પૂર્વ' },
      lat: 21.5005,
      lon: 70.4712,
      fpo: 'Girnar Cotton Co-op',
      farms: 96,
      mapX: 43, mapY: 32,
      fallback: { temp: 33, humidity: 62, rain: 0.4, wind: 14, ndviDrop: 8, reports: 1, dailyTemp: [33, 34, 33, 32, 32, 31, 32], dailyHum: [62, 58, 60, 64, 66, 61, 59], dailyRain: [0.4, 0.0, 0.0, 1.2, 2.0, 0.0, 0.0] }
    },
    {
      id: 'amreli',
      name: { en: 'Amreli Dryland Belt', gu: 'અમરેલી સૂકી ખેતી પટ્ટો' },
      short: { en: 'Amreli', gu: 'અમરેલી' },
      lat: 21.6032,
      lon: 71.2221,
      taluka: { en: 'Amreli District', gu: 'અમરેલી જિલ્લો' },
      fpo: 'Babra Vikas FPO',
      farms: 205,
      mapX: 78, mapY: 46,
      fallback: { temp: 34, humidity: 58, rain: 0.0, wind: 15, ndviDrop: 6, reports: 1, dailyTemp: [34, 34, 35, 33, 32, 33, 34], dailyHum: [58, 55, 54, 61, 63, 59, 56], dailyRain: [0.0, 0.0, 0.0, 0.5, 1.5, 0.0, 0.0] }
    },
    {
      id: 'rajkot',
      name: { en: 'Rajkot Gondal Cluster', gu: 'રાજકોટ ગોંડલ ક્લસ્ટર' },
      short: { en: 'Rajkot', gu: 'રાજકોટ' },
      taluka: { en: 'Rajkot District', gu: 'રાજકોટ જિલ્લો' },
      lat: 22.3039,
      lon: 70.8022,
      fpo: 'Gondal Agro Producer Co.',
      farms: 184,
      mapX: 64, mapY: 28,
      fallback: { temp: 32, humidity: 71, rain: 2.8, wind: 12, ndviDrop: 12, reports: 3, dailyTemp: [32, 31, 30, 31, 32, 33, 32], dailyHum: [71, 74, 77, 72, 68, 65, 67], dailyRain: [2.8, 5.1, 4.0, 1.5, 0.0, 0.0, 0.8] }
    }
  ];

  const STAGES = [
    { id: 'sowing', name: { en: 'Sowing / Seedling', gu: 'વાવણી / અંકુરણ' }, mult: 0.72 },
    { id: 'vegetative', name: { en: 'Vegetative Growth', gu: 'વાનસ્પતિક વૃદ્ધિ' }, mult: 1.0 },
    { id: 'flowering', name: { en: 'Flowering', gu: 'ફૂલ અવસ્થા' }, mult: 1.18 },
    { id: 'fruiting', name: { en: 'Pod / Boll Dev', gu: 'શીંગ / જીંડવા વિકાસ' }, mult: 1.24 }
  ];

  const CROPS = {
    groundnut: {
      id: 'groundnut',
      name: { en: 'Groundnut', gu: 'મગફળી' },
      season: { en: 'Kharif · Saurashtra Core', gu: 'ખરીફ · સૌરાષ્ટ્ર મુખ્ય' },
      avgSprayCostINR: 1150,
      optTemp: [24, 34],
      optHum: 68,
      pests: [
        {
          id: 'thrips_jassids',
          name: { en: 'Thrips & Jassids', gu: 'થ્રીપ્સ અને તડતડિયા' },
          trigger: { en: 'Warm humid nights & young flush', gu: 'ગરમ ભેજવાળી રાત અને નવી કૂંપળ' },
          stages: ['vegetative', 'flowering'],
          baseRisk: 0.78,
          symptoms: ['curl', 'yellow']
        },
        {
          id: 'leaf_miner',
          name: { en: 'Groundnut Leaf Miner', gu: 'મગફળીની પાન કોરી ખાનાર' },
          trigger: { en: 'Dry spells after light showers', gu: 'હળવા વરસાદ પછી સૂકો ગાળો' },
          stages: ['vegetative', 'flowering', 'fruiting'],
          baseRisk: 0.72,
          symptoms: ['spot', 'webbing']
        },
        {
          id: 'spodoptera',
          name: { en: 'Tobacco Caterpillar (Spodoptera)', gu: 'લશ્કરી ઇયળ (સ્પોડોપ્ટેરા)' },
          trigger: { en: 'High humidity (>72%) + lush canopy', gu: 'વધુ ભેજ (>72%) અને ઘાટો પાક' },
          stages: ['flowering', 'fruiting'],
          baseRisk: 0.84,
          symptoms: ['hole', 'larva']
        }
      ],
      ipmSteps: [
        { id: 'scout', tier: 'scout', costSave: 0, title: { en: 'Scout 5–10 random plants (underside of new leaves)', gu: '5–10 છોડના નવા પાનની નીચેની બાજુ તપાસો' }, detail: { en: 'Avoid spraying before checking Economic Threshold Level (ETL).', gu: 'આર્થિક નુકસાન સ્તર (ETL) તપાસ્યા વગર દવા ન છાંટો.' } },
        { id: 'sticky', tier: 'mech', costSave: 350, title: { en: 'Install 6–8 yellow / blue sticky traps per acre', gu: 'એકર દીઠ 6–8 પીળા/વાદળી ચીકણા પિંજરા લગાવો' }, detail: { en: 'Early monitoring traps sucking pests before colonies expand.', gu: 'ચૂસિયા જીવાતની શરૂઆતની વસ્તી પર કાબૂ મેળવે છે.' } },
        { id: 'pheromone', tier: 'mech', costSave: 300, title: { en: 'Set 2–3 pheromone traps for Spodoptera moth counts', gu: 'સ્પોડોપ્ટેરા ફૂદા માટે 2–3 ફેરોમોન ટ્રેપ ગોઠવો' }, detail: { en: 'Threshold alert: >4–5 moths/trap/night warrants closer inspection.', gu: 'જો રાત્રે 4–5 થી વધુ ફૂદા પકડાય તો નજીકથી નિરીક્ષણ કરો.' } },
        { id: 'neem', tier: 'bio', costSave: 500, title: { en: 'First spray: Neem seed kernel extract / Neem oil (5 ml/L)', gu: 'પ્રથમ ઉપાય: લીમડાનું તેલ / NSKE (5 મિલી/લિ.) છાંટો' }, detail: { en: 'Protects beneficial insects (ladybugs, spiders) while deterring larvae.', gu: 'મિત્ર કીટકોનું રક્ષણ કરે છે અને ઇયળની ખાવાની ક્રિયા અટકાવે છે.' } },
        { id: 'escalate', tier: 'chem', costSave: 0, title: { en: 'Only if ETL exceeded: Consult JAU / FPO agronomist', gu: 'ETL વટે તો જ: JAU / FPO કૃષિ નિષ્ણાતની સલાહ લો' }, detail: { en: 'Use targeted, recommended dose strictly for confirmed pest species.', gu: 'ખાતરી થયેલ જીવાત માટે જ ભલામણ કરેલ માત્રા વાપરો.' } }
      ]
    },
    cotton: {
      id: 'cotton',
      name: { en: 'Cotton', gu: 'કપાસ' },
      season: { en: 'Kharif · Black Soil Belt', gu: 'ખરીફ · કાળી જમીન પટ્ટો' },
      avgSprayCostINR: 1450,
      optTemp: [25, 36],
      optHum: 64,
      pests: [
        {
          id: 'pink_bollworm',
          name: { en: 'Pink Bollworm', gu: 'ગુલાબી ઇયળ' },
          trigger: { en: 'Flowering to boll formation stage', gu: 'ફૂલથી જીંડવા વિકાસ અવસ્થા' },
          stages: ['flowering', 'fruiting'],
          baseRisk: 0.90,
          symptoms: ['hole', 'larva']
        },
        {
          id: 'whitefly',
          name: { en: 'Whitefly & Jassids', gu: 'સફેદ માખી અને તડતડિયા' },
          trigger: { en: 'Warm spells with patchy humidity', gu: 'ગરમ હવામાન અને અનિયમિત ભેજ' },
          stages: ['sowing', 'vegetative', 'flowering'],
          baseRisk: 0.74,
          symptoms: ['curl', 'yellow']
        },
        {
          id: 'aphids',
          name: { en: 'Cotton Aphids', gu: 'કપાસની મોલોમશી' },
          trigger: { en: 'Cloudy weather & high nitrogen growth', gu: 'વાદળછાયું વાતાવરણ અને નરમ પાન' },
          stages: ['vegetative', 'flowering'],
          baseRisk: 0.66,
          symptoms: ['curl', 'spot']
        }
      ],
      ipmSteps: [
        { id: 'scout', tier: 'scout', costSave: 0, title: { en: 'Inspect 20 random rosette flowers / green bolls', gu: '20 રેન્ડમ ભમરી જેવા ફૂલ / લીલા જીંડવા તપાસો' }, detail: { en: 'Check early for hidden pink bollworm entry holes.', gu: 'ગુલાબી ઇયળના છુપાયેલા કાણાં વહેલા ઓળખો.' } },
        { id: 'pheromone', tier: 'mech', costSave: 450, title: { en: 'Install 4–5 pheromone traps/acre at canopy height', gu: 'એકર દીઠ 4–5 ફેરોમોન ટ્રેપ પાકની ઊંચાઈએ લગાવો' }, detail: { en: 'Trap catch of 8 moths/night for 3 nights indicates action threshold.', gu: 'સતત 3 રાત 8 ફૂદા પકડાય ત્યારે પગલું ભરવું.' } },
        { id: 'sticky', tier: 'mech', costSave: 350, title: { en: 'Deploy yellow sticky sheets for whitefly tracking', gu: 'સફેદ માખીની દેખરેખ માટે પીળા ચીકણા કાર્ડ લગાવો' }, detail: { en: 'Reduces unnecessary broad-spectrum sucking-pest sprays.', gu: 'બિનજરૂરી રાસાયણિક છંટકાવ ઘટાડે છે.' } },
        { id: 'neem', tier: 'bio', costSave: 650, title: { en: 'Apply Neem oil / Azadirachtin 1500 ppm at dusk', gu: 'સાંજે લીમડાનું તેલ / એઝાડિરેક્ટીન 1500 ppm છાંટો' }, detail: { en: 'Disrupts egg laying while sparing natural predators.', gu: 'ઇંડા મૂકવાની પ્રક્રિયા અટકાવે છે અને મિત્ર જીવો બચાવે છે.' } },
        { id: 'escalate', tier: 'chem', costSave: 0, title: { en: 'Escalate rosette flower photo to JAU agronomist', gu: 'ફૂલ/જીંડવાનો ફોટો JAU નિષ્ણાતને મોકલો' }, detail: { en: 'Confirm exact threshold before selecting targeted chemistry.', gu: 'યોગ્ય દવા પસંદ કરતાં પહેલાં ખાતરી કરો.' } }
      ]
    },
    wheat: {
      id: 'wheat',
      name: { en: 'Wheat', gu: 'ઘઉં' },
      season: { en: 'Rabi · Irrigated Cluster', gu: 'રવિ · પિયત ક્લસ્ટર' },
      avgSprayCostINR: 900,
      optTemp: [16, 26],
      optHum: 65,
      pests: [
        {
          id: 'rust',
          name: { en: 'Yellow / Leaf Rust', gu: 'પીળો / પાનનો ગેરુ' },
          trigger: { en: 'Cool nights + morning dew (>70% RH)', gu: 'ઠંડી રાત અને સવારનું ઝાકળ (>70% ભેજ)' },
          stages: ['vegetative', 'flowering', 'fruiting'],
          baseRisk: 0.76,
          symptoms: ['spot', 'yellow']
        },
        {
          id: 'wheat_aphid',
          name: { en: 'Earhead Aphids', gu: 'ઘઉંની મોલોમશી' },
          trigger: { en: 'Mild sunny afternoon after cool spell', gu: 'ઠંડી પછી હળવો તડકો' },
          stages: ['flowering', 'fruiting'],
          baseRisk: 0.68,
          symptoms: ['curl', 'yellow']
        }
      ],
      ipmSteps: [
        { id: 'scout', tier: 'scout', costSave: 0, title: { en: 'Check lower leaf streaks and earhead colonies', gu: 'નીચલા પાન પર ડાઘ અને ડૂંડા પર મોલો તપાસો' }, detail: { en: 'Walk diagonally across 5 points in the plot.', gu: 'ખેતરમાં 5 જગ્યાએ ત્રાસી લાઈનમાં તપાસ કરો.' } },
        { id: 'drain', tier: 'mech', costSave: 250, title: { en: 'Avoid excess late evening irrigation during dew weeks', gu: 'ઝાકળવાળા અઠવાડિયે મોડી સાંજે વધુ પિયત ટાળો' }, detail: { en: 'Lowers canopy humidity driving rust spore spread.', gu: 'ગેરુ ફેલાતો અટકાવવા પાકનો ભેજ ઓછો રાખો.' } },
        { id: 'sticky', tier: 'mech', costSave: 200, title: { en: 'Encourage ladybird beetles; avoid early pyrethroids', gu: 'દાળિયા જેવા મિત્ર કીટકોને બચાવો' }, detail: { en: 'Natural predators clear mild aphid pockets fast.', gu: 'ઓછી મોલો કુદરતી રીતે જ નાશ પામે છે.' } },
        { id: 'neem', tier: 'bio', costSave: 450, title: { en: 'Use Trichoderma / mild botanical spray if needed', gu: 'જરૂર પડે તો જૈવિક / લીમડા આધારિત છંટકાવ કરો' }, detail: { en: 'Supports low-cost prevention on emerging spots.', gu: 'શરૂઆતના ડાઘ માટે ઓછા ખર્ચે રક્ષણ.' } },
        { id: 'escalate', tier: 'chem', costSave: 0, title: { en: 'Share rust streak photo with local extension unit', gu: 'ગેરુના ડાઘનો ફોટો વિસ્તરણ અધિકારીને મોકલો' }, detail: { en: 'Verify yellow vs brown rust before fungicide choice.', gu: 'યોગ્ય ફૂગનાશક પહેલાં ગેરુનો પ્રકાર નક્કી કરો.' } }
      ]
    },
    gram: {
      id: 'gram',
      name: { en: 'Chickpea (Gram)', gu: 'ચણા' },
      season: { en: 'Rabi · Rainfed / Light Irrig.', gu: 'રવિ · ઓછા પિયતનો પાક' },
      avgSprayCostINR: 1050,
      optTemp: [18, 29],
      optHum: 60,
      pests: [
        {
          id: 'pod_borer',
          name: { en: 'Gram Pod Borer (Helicoverpa)', gu: 'ચણાની પોપટા કોરી ખાનાર ઇયળ' },
          trigger: { en: 'Flowering to pod setting with warm days', gu: 'ફૂલ અને પોપટા બેસવાની અવસ્થાએ હૂંફાળું વાતાવરણ' },
          stages: ['flowering', 'fruiting'],
          baseRisk: 0.88,
          symptoms: ['hole', 'larva']
        },
        {
          id: 'wilt',
          name: { en: 'Fusarium Wilt Risk', gu: 'સૂકારાનો રોગ (વિલ્ટ)' },
          trigger: { en: 'Soil moisture stress + warmer root zone', gu: 'જમીનમાં ભેજનો તણાવ અને ગરમી' },
          stages: ['sowing', 'vegetative'],
          baseRisk: 0.62,
          symptoms: ['yellow', 'spot']
        }
      ],
      ipmSteps: [
        { id: 'scout', tier: 'scout', costSave: 0, title: { en: 'Check 10 plants for egg dots & young green larvae', gu: '10 છોડ પર ઇંડા અને નાની લીલી ઇયળ તપાસો' }, detail: { en: 'Act when >1 larva/meter row is seen during pod stage.', gu: 'મીટર દીઠ 1 થી વધુ ઇયળ દેખાય તો પગલું લો.' } },
        { id: 'perches', tier: 'mech', costSave: 350, title: { en: 'Place 15–20 T-shaped bird perches per acre', gu: 'એકર દીઠ 15–20 અંગ્રેજી T આકારના પક્ષી સ્ટેન્ડ મૂકો' }, detail: { en: 'Free biological control from insect-eating birds.', gu: 'પક્ષીઓ દ્વારા કુદરતી રીતે ઇયળ નિયંત્રણ.' } },
        { id: 'pheromone', tier: 'mech', costSave: 250, title: { en: 'Set Helicoverpa pheromone traps at border rows', gu: 'ખેતરના શેઢે હેલિકોવર્પા ફેરોમોન ટ્રેપ ગોઠવો' }, detail: { en: 'Tracks early moth arrival before pod boring begins.', gu: 'પોપટા કોરે તે પહેલાં ફૂદાની હાજરી પકડે છે.' } },
        { id: 'neem', tier: 'bio', costSave: 450, title: { en: 'Spray HaNPV / Neem extract (5 ml/L) at evening', gu: 'સાંજે HaNPV / લીમડાનો અર્ક (5 મિલી/લિ.) છાંટો' }, detail: { en: 'Best timed on 1st–2nd instar young larvae.', gu: 'નાની ઇયળ અવસ્થાએ સૌથી અસરકારક.' } },
        { id: 'escalate', tier: 'chem', costSave: 0, title: { en: 'Upload pod damage photo for expert review', gu: 'પોપટાના નુકસાનનો ફોટો નિષ્ણાતને મોકલો' }, detail: { en: 'Targeted dose only if threshold persists.', gu: 'જરૂરિયાત મુજબ જ દવાનો ઉપયોગ કરો.' } }
      ]
    }
  };

  const DEMO_SAMPLES = [
    {
      id: 'sample_caterpillar',
      img: 'assets/caterpillar_macro.jpg',
      label: { en: 'Chewed Leaf + Larva', gu: 'કોરેલા પાન + ઇયળ' },
      cropId: 'groundnut',
      symptomIds: ['hole', 'larva'],
      severity: 'high',
      finding: {
        en: 'Defoliating caterpillar activity detected along leaf margin (prototype match: Spodoptera / Bollworm class).',
        gu: 'પાનની કિનારી પર ઇયળ દ્વારા ખાવાનું નુકસાન જણાય છે (પ્રોટોટાઇપ મેચ: લશ્કરી ઇયળ વર્ગ).'
      }
    },
    {
      id: 'sample_spot',
      img: 'assets/farmer_scouting.jpg',
      label: { en: 'Early Leaf Spotting', gu: 'પાન પર શરૂઆતના ડાઘ' },
      cropId: 'groundnut',
      symptomIds: ['spot', 'yellow'],
      severity: 'watch',
      finding: {
        en: 'Localized chlorotic spots noticed during manual scouting. Recommend close underside check before spraying.',
        gu: 'નિરીક્ષણ દરમિયાન પાન પર હળવા પીળા ડાઘ દેખાયા છે. છંટકાવ પહેલાં નીચેની બાજુ તપાસવાની ભલામણ.'
      }
    },
    {
      id: 'sample_curl',
      img: 'assets/farmer_scouting.jpg',
      label: { en: 'Healthy Check / Low Risk', gu: 'સામાન્ય પાક / ઓછું જોખમ' },
      cropId: 'cotton',
      symptomIds: [],
      severity: 'low',
      finding: {
        en: 'No major chewing damage selected. Maintain weekly scouting and sticky trap monitoring.',
        gu: 'મોટું નુકસાન પસંદ કરાયું નથી. અઠવાડિક નિરીક્ષણ અને ચીકણા પિંજરા ચાલુ રાખો.'
      }
    }
  ];

  const SYMPTOMS = [
    { id: 'hole', label: { en: 'Chewed holes / notched edges', gu: 'પાનમાં કાણાં / કોરેલી કિનારી' } },
    { id: 'larva', label: { en: 'Visible caterpillar / larva', gu: 'ઇયળ દેખાય છે' } },
    { id: 'curl', label: { en: 'Curled / crinkled young leaves', gu: 'નવા પાન વળેલા / કોકડાયેલા' } },
    { id: 'spot', label: { en: 'Brown / yellow leaf spots', gu: 'પાન પર બદામી / પીળા ડાઘ' } },
    { id: 'yellow', label: { en: 'Patchy yellowing / pale canopy', gu: 'અમુક ભાગ પીળો પડવો' } },
    { id: 'webbing', label: { en: 'Leaf folding / light webbing', gu: 'પાન બંધાયેલા / જાળા જેવું' } }
  ];

  const INITIAL_QUEUE = [
    {
      id: 'rev-101',
      farmer: 'Rameshbhai Patel',
      village: 'Khimpadar',
      cropId: 'groundnut',
      symptom: { en: 'Leaf margin chewing + 2 larvae found', gu: 'પાન કોરેલા + 2 ઇયળ જોવા મળી' },
      time: '18m ago',
      risk: 81,
      img: 'assets/caterpillar_macro.jpg',
      status: 'pending'
    },
    {
      id: 'rev-102',
      farmer: 'Bhavnaben Solanki',
      village: 'Junagadh',
      cropId: 'groundnut',
      symptom: { en: 'Early yellow mottling on lower leaves', gu: 'નીચેના પાન પર હળવા પીળા ડાઘ' },
      time: '46m ago',
      risk: 62,
      img: 'assets/farmer_scouting.jpg',
      status: 'pending'
    },
    {
      id: 'rev-103',
      farmer: 'Kishorbhai Gohil',
      village: 'Kadiyavad',
      cropId: 'cotton',
      symptom: { en: 'Rosette flower check — Bollworm watch', gu: 'ભમરી ફૂલ તપાસ — ગુલાબી ઇયળ શંકા' },
      time: '2h ago',
      risk: 68,
      img: 'assets/caterpillar_macro.jpg',
      status: 'approved'
    },
    {
      id: 'rev-104',
      farmer: 'Dineshbhai Jadeja',
      village: 'Keshod',
      cropId: 'groundnut',
      symptom: { en: 'Minor dust mark mistaken for fungus', gu: 'ધૂળના ડાઘ ફૂગ જેવા લાગ્યા' },
      time: '4h ago',
      risk: 34,
      img: 'assets/farmer_scouting.jpg',
      status: 'dismissed'
    }
  ];

  const UI = {
    en: {
      brandSub: 'Early Warning Radar',
      protoNote: 'Hackathon Prototype · Live Weather (Open-Meteo) · Simulated NDVI & Triage',
      phoneView: 'Phone View',
      desktopView: 'Desktop View',
      tabs: {
        radar: 'Farmer Radar',
        scout: 'Photo Triage',
        ipm: 'IPM Action',
        alerts: 'SMS / WhatsApp',
        fpo: 'FPO Dashboard'
      },
      liveWeather: 'LIVE WEATHER',
      demoSnapshot: 'DEMO SNAPSHOT',
      riskLevels: { low: 'LOW RISK', watch: 'WATCH WINDOW', high: 'HIGH ALERT' },
      riskHeadline: {
        low: 'Stable conditions — keep weekly check',
        watch: 'Pest pressure rising — scout soon',
        high: 'Early outbreak risk — inspect today'
      },
      clusterLabel: 'Village / Cluster',
      cropLabel: 'Crop',
      stageLabel: 'Growth Stage',
      simulatorTitle: 'What-If Signal Simulator (Live Demo Control)',
      simulatorDesc: 'Adjust humidity, satellite NDVI stress, or field reports to watch the hybrid AI risk score respond in real time.',
      humSlider: 'Relative Humidity',
      ndviSlider: 'Satellite NDVI Stress Drop',
      repSlider: 'Nearby Verified Reports',
      resetSim: 'Reset to Live Signals',
      signalBreakdown: 'Explainable Signal Breakdown',
      outlookTitle: '14-Day Pest Pressure Outlook',
      nextStepLabel: 'Recommended Next Step',
      leadWindow: 'Watch Window',
      topThreats: 'Top Pest Risks to Scout',
      weatherCard: 'Local Micro-Climate',
      temp: 'Temp',
      humidity: 'Humidity',
      rain: 'Rain',
      wind: 'Wind',
      triageTitle: 'Photo Scout & Quick Triage',
      triageSub: 'Upload a field photo or test a sample image, then check visible symptoms for an instant IPM-first action plan.',
      uploadPrompt: 'Click to upload a leaf photo (or drag & drop)',
      orSample: 'Or try a prototype sample:',
      symptomsPrompt: 'Select visible field signs:',
      runTriage: 'Generate IPM Triage Plan',
      triageBadge: 'PROTOTYPE TRIAGE · HUMAN-REVIEW QUEUE',
      sendToExpert: 'Submit to JAU Agronomist Queue',
      sentExpert: 'Submitted to Review Queue!',
      ipmTitle: 'IPM-First Action Plan & Spray Saver',
      ipmSub: 'Tick off low-cost monitoring and biological steps before choosing any broad chemical spray.',
      progressLabel: 'IPM Checklist Progress',
      savedLabel: 'Est. Spray Cost Protected / Acre',
      resetIpm: 'Reset Checklist',
      tierLabels: { scout: 'SCOUT', mech: 'MECHANICAL', bio: 'BIOLOGICAL', chem: 'LAST RESORT' },
      alertsTitle: 'Vernacular SMS & WhatsApp Alert Hub',
      alertsSub: 'Synced live to your selected village, crop, stage, and current risk score — works on basic phones and low bandwidth.',
      waCard: 'WhatsApp Advisory Card',
      smsCard: 'Feature-Phone SMS (160 char)',
      copyMsg: 'Copy Message',
      copied: 'Copied!',
      openWa: 'Preview in WhatsApp',
      feedbackTitle: 'Closed-Loop Field Feedback',
      feedbackDesc: 'Your reply updates local village risk tracking and recalibrates the next season model.',
      fbConfirmed: 'Confirmed Pest',
      fbClear: 'No Pest Found',
      fbHelp: 'Need Expert Help',
      fbLogTitle: 'Recent Feedback Log',
      fpoTitle: 'FPO & District Surveillance Dashboard',
      fpoSub: 'B2B2C command center — one partner monitors hundreds of smallholder plots and validates alerts before mass dispatch.',
      kpiFarms: 'Monitored Plots',
      kpiHighRisk: 'High-Risk Clusters',
      kpiPrecision: 'Expert-Confirmed Rate',
      kpiPending: 'Pending Reviews',
      mapTitle: 'Junagadh Pilot Focus Map',
      mapHint: 'Click any plot marker to inspect risk & load it into Farmer Radar.',
      queueTitle: 'Agronomist Review Queue (Human-in-the-Loop)',
      approve: 'Approve Alert',
      dismiss: 'Mark False Alarm',
      loadCluster: 'Inspect Cluster',
      cohortTitle: 'FPO Cluster Risk Summary',
      disclaimerSmall: 'Prototype note: Satellite NDVI values and triage matching are simulated for hackathon demonstration; real weather is fetched from Open-Meteo when online.'
    },
    gu: {
      brandSub: 'પૂર્વ ચેતવણી રડાર',
      protoNote: 'હેકાથોન પ્રોટોટાઇપ · લાઇવ હવામાન (Open-Meteo) · સિમ્યુલેટેડ NDVI અને ટ્રાયેજ',
      phoneView: 'ફોન વ્યુ',
      desktopView: 'ડેસ્કટોપ વ્યુ',
      tabs: {
        radar: 'ખેડૂત રડાર',
        scout: 'ફોટો તપાસ',
        ipm: 'IPM ઉપાયો',
        alerts: 'SMS / વોટ્સએપ',
        fpo: 'FPO ડેશબોર્ડ'
      },
      liveWeather: 'લાઇવ હવામાન',
      demoSnapshot: 'ડેમો સ્નેપશોટ',
      riskLevels: { low: 'ઓછું જોખમ', watch: 'સાવચેતી વિન્ડો', high: 'ઉચ્ચ ચેતવણી' },
      riskHeadline: {
        low: 'સામાન્ય સ્થિતિ — અઠવાડિક તપાસ રાખો',
        watch: 'જીવાતનું જોખમ વધી રહ્યું છે — જલ્દી તપાસો',
        high: 'શરૂઆતી ઉપદ્રવનું જોખમ — આજે જ નિરીક્ષણ કરો'
      },
      clusterLabel: 'ગામ / ક્લસ્ટર',
      cropLabel: 'પાક',
      stageLabel: 'પાકની અવસ્થા',
      simulatorTitle: 'લાઇવ સિગ્નલ સિમ્યુલેટર (ડેમો કંટ્રોલ)',
      simulatorDesc: 'ભેજ, સેટેલાઇટ NDVI તણાવ અથવા નજીકના રિપોર્ટ બદલીને AI જોખમ સ્કોરમાં તરત ફેરફાર જુઓ.',
      humSlider: 'સાપેક્ષ ભેજ',
      ndviSlider: 'સેટેલાઇટ NDVI ઘટાડો',
      repSlider: 'નજીકના ખાતરી કરેલ રિપોર્ટ',
      resetSim: 'લાઇવ સિગ્નલ પર પાછા',
      signalBreakdown: 'જોખમ ગણતરીના સિગ્નલ',
      outlookTitle: '14-દિવસ જીવાત દબાણ અંદાજ',
      nextStepLabel: 'ભલામણ કરેલ આગામી પગલું',
      leadWindow: 'સાવચેતી સમય',
      topThreats: 'તપાસવા જેવી મુખ્ય જીવાત',
      weatherCard: 'સ્થાનિક હવામાન',
      temp: 'તાપમાન',
      humidity: 'ભેજ',
      rain: 'વરસાદ',
      wind: 'પવન',
      triageTitle: 'ફોટો સ્કાઉટ અને ઝડપી તપાસ',
      triageSub: 'પાનનો ફોટો અપલોડ કરો અથવા સેમ્પલ પસંદ કરો, અને લક્ષણો પરથી IPM આધારિત ઉપાય મેળવો.',
      uploadPrompt: 'પાનનો ફોટો અપલોડ કરવા ક્લિક કરો',
      orSample: 'અથવા ડેમો ફોટો અજમાવો:',
      symptomsPrompt: 'દેખાતા લક્ષણો પસંદ કરો:',
      runTriage: 'IPM તપાસ પ્લાન બનાવો',
      triageBadge: 'પ્રોટોટાઇપ ટ્રાયેજ · નિષ્ણાત રિવ્યુ કતાર',
      sendToExpert: 'JAU કૃષિ નિષ્ણાતને મોકલો',
      sentExpert: 'રિવ્યુ કતારમાં મોકલાયું!',
      ipmTitle: 'IPM ઉપાય યાદી અને ખર્ચ બચત',
      ipmSub: 'રાસાયણિક દવા છાંટતા પહેલાં ઓછા ખર્ચના નિરીક્ષણ અને જૈવિક ઉપાયો પૂર્ણ કરો.',
      progressLabel: 'IPM ચેકલિસ્ટ પ્રગતિ',
      savedLabel: 'અંદાજિત દવા ખર્ચ બચત / એકર',
      resetIpm: 'રીસેટ કરો',
      tierLabels: { scout: 'નિરીક્ષણ', mech: 'યાંત્રિક', bio: 'જૈવિક', chem: 'છેલ્લો ઉપાય' },
      alertsTitle: 'ગુજરાતી SMS અને વોટ્સએપ એલર્ટ હબ',
      alertsSub: 'પસંદ કરેલ ગામ, પાક, અવસ્થા અને જોખમ મુજબ તરત તૈયાર સંદેશ.',
      waCard: 'વોટ્સએપ સલાહ કાર્ડ',
      smsCard: 'સાદા ફોન માટે SMS',
      copyMsg: 'સંદેશ કોપી કરો',
      copied: 'કોપી થયું!',
      openWa: 'વોટ્સએપ પ્રિવ્યુ',
      feedbackTitle: 'ખેતર પ્રતિસાદ લૂપ',
      feedbackDesc: 'તમારો જવાબ સ્થાનિક જોખમ ગણતરી અને આગામી સિઝનના મોડેલને વધુ સચોટ બનાવે છે.',
      fbConfirmed: 'જીવાત મળી',
      fbClear: 'જીવાત નથી',
      fbHelp: 'નિષ્ણાત મદદ જોઈએ',
      fbLogTitle: 'તાજેતરનો પ્રતિસાદ લોગ',
      fpoTitle: 'FPO અને જિલ્લા દેખરેખ ડેશબોર્ડ',
      fpoSub: 'એક સંસ્થા દ્વારા સેંકડો ખેતરોની દેખરેખ અને સામૂહિક એલર્ટ પહેલાં નિષ્ણાત ચકાસણી.',
      kpiFarms: 'મોનિટર ખેતરો',
      kpiHighRisk: 'ઉચ્ચ-જોખમ ક્લસ્ટર',
      kpiPrecision: 'નિષ્ણાત પુષ્ટિ દર',
      kpiPending: 'બાકી રિવ્યુ',
      mapTitle: 'જૂનાગઢ પાયલોટ નકશો',
      mapHint: 'જોખમ જોવા કોઈપણ ગામના પિન પર ક્લિક કરો.',
      queueTitle: 'કૃષિ નિષ્ણાત રિવ્યુ કતાર',
      approve: 'એલર્ટ મંજૂર કરો',
      dismiss: 'ખોટી ચેતવણી',
      loadCluster: 'ક્લસ્ટર ખોલો',
      cohortTitle: 'FPO ક્લસ્ટર જોખમ સારાંશ',
      disclaimerSmall: 'પ્રોટોટાઇપ નોંધ: સેટેલાઇટ NDVI અને ટ્રાયેજ હેકાથોન ડેમો માટે સિમ્યુલેટેડ છે; ઓનલાઇન હો ત્યારે હવામાન Open-Meteo માંથી લાઇવ લેવાય છે.'
    }
  };

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function computeRisk({ locationId, cropId, stageId, weather, ndviDrop, reports }) {
    const loc = LOCATIONS.find(l => l.id === locationId) || LOCATIONS[0];
    const crop = CROPS[cropId] || CROPS.groundnut;
    const stage = STAGES.find(s => s.id === stageId) || STAGES[1];
    const w = weather || loc.fallback;

    const humScore = clamp(((w.humidity - 42) / 48) * 100, 12, 100);
    const inTempBand = w.temp >= crop.optTemp[0] && w.temp <= crop.optTemp[1];
    const tempScore = inTempBand ? 82 : clamp(82 - Math.min(Math.abs(w.temp - crop.optTemp[0]), Math.abs(w.temp - crop.optTemp[1])) * 7, 25, 76);
    const rainScore = clamp(w.rain * 8 + 20, 20, 95);
    const weatherScore = Math.round(humScore * 0.50 + tempScore * 0.30 + rainScore * 0.20);

    const ndviScore = Math.round(clamp(ndviDrop * 3.8 + 12, 10, 98));
    const stageScore = Math.round(clamp(stage.mult * 66, 38, 92));
    const reportScore = Math.round(clamp(reports * 15 + 10, 10, 98));

    const total = Math.round(clamp(
      weatherScore * 0.38 + ndviScore * 0.24 + stageScore * 0.18 + reportScore * 0.20,
      8, 98
    ));

    const level = total >= 70 ? 'high' : total >= 46 ? 'watch' : 'low';
    const watchWindow = level === 'high' ? '3–7 days' : level === 'watch' ? '7–14 days' : '14–21 days';
    const watchWindowGu = level === 'high' ? '3–7 દિવસ' : level === 'watch' ? '7–14 દિવસ' : '14–21 દિવસ';

    const threats = crop.pests
      .map(p => {
        const stageBoost = p.stages.includes(stageId) ? 1.12 : 0.78;
        const pct = Math.round(clamp((total * p.baseRisk * stageBoost) / 0.88, 18, 96));
        return { ...p, pct };
      })
      .sort((a, b) => b.pct - a.pct);

    // 14-day projected pest pressure curve
    const forecast14d = [];
    for (let d = 0; d < 14; d++) {
      const humD = (w.dailyHum && w.dailyHum[d % w.dailyHum.length]) || w.humidity;
      const rainD = (w.dailyRain && w.dailyRain[d % w.dailyRain.length]) || w.rain;
      const humBias = (humD - w.humidity) * 0.45 + rainD * 0.65;
      const drift = level === 'high' ? d * 0.9 : level === 'watch' ? d * 1.1 : Math.sin(d * 0.55) * 4;
      const val = Math.round(clamp(total + humBias + drift, 10, 97));
      forecast14d.push({ day: `D+${d + 1}`, val });
    }

    return {
      score: total,
      level,
      watchWindow: { en: watchWindow, gu: watchWindowGu },
      breakdown: { weather: weatherScore, ndvi: ndviScore, stage: stageScore, reports: reportScore },
      threats,
      forecast14d
    };
  }

  async function fetchLiveWeather(location) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${location.lat}&longitude=${location.lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m&daily=temperature_2m_max,relative_humidity_2m_mean,precipitation_sum&forecast_days=7&timezone=auto`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      return {
        live: true,
        temp: Math.round(data.current.temperature_2m),
        humidity: Math.round(data.current.relative_humidity_2m),
        rain: Number((data.current.precipitation || 0).toFixed(1)),
        wind: Math.round(data.current.wind_speed_10m || 10),
        dailyTemp: (data.daily && data.daily.temperature_2m_max) || location.fallback.dailyTemp,
        dailyHum: (data.daily && data.daily.relative_humidity_2m_mean) || location.fallback.dailyHum,
        dailyRain: (data.daily && data.daily.precipitation_sum) || location.fallback.dailyRain
      };
    } catch (e) {
      clearTimeout(timer);
      return { live: false, ...location.fallback };
    }
  }

  return { LOCATIONS, STAGES, CROPS, DEMO_SAMPLES, SYMPTOMS, INITIAL_QUEUE, UI, computeRisk, fetchLiveWeather };
})();
