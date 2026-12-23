export const DIVISIONS = [
  { name: 'Dhaka', nameBn: 'ঢাকা' },
  { name: 'Chattogram', nameBn: 'চট্টগ্রাম' },
  { name: 'Khulna', nameBn: 'খুলনা' },
  { name: 'Rajshahi', nameBn: 'রাজশাহী' },
  { name: 'Barishal', nameBn: 'বরিশাল' },
  { name: 'Sylhet', nameBn: 'সিলেট' },
  { name: 'Rangpur', nameBn: 'রংপুর' },
  { name: 'Mymensingh', nameBn: 'ময়মনসিংহ' },
];

export const CATEGORIES = [
  'Heritage',
  'Religious',
  'Museum',
  'Beach',
  'Hills',
  'Nature',
  'Water',
];

export const CATEGORY_COLORS = {
  Heritage: '#8A4B2A',
  Religious: '#4B3F72',
  Museum: '#5A5F66',
  Beach: '#0E6E8C',
  Hills: '#4F6D2F',
  Nature: '#006A4E',
  Water: '#1F5C99',
};

const WINTER_SEASON = 'Winter, November to February';
const WINTER_MONTHS_TEXT = 'November, December, January, February';
const WINTER_MONTHS = [11, 12, 1, 2];

export const PLACES = [
  // Dhaka Division
  {
    id: 'lalbagh-fort',
    name: 'Lalbagh Fort',
    nameBn: 'লালবাগ কেল্লা',
    division: 'Dhaka',
    district: 'Dhaka',
    category: 'Heritage',
    shortDescription:
      'An incomplete seventeenth-century Mughal fort complex in Old Dhaka known for its manicured gardens and red-brick architecture.',
    fullDescription:
      'Lalbagh Fort stands on the northern side of the Buriganga River in Old Dhaka as one of the most recognizable Mughal monuments in Bangladesh. Construction began in the late seventeenth century under Prince Muhammad Azam and continued under Shaista Khan, though the complex was never completed. Inside the walled enclosure, visitors walk along quiet tree-lined paths linking three major structures: the three-domed Lalbagh Mosque, the Audience Hall and Hammam complex that now houses a small museum, and the marble-floored Tomb of Pari Bibi. Surrounding fountains, terraced lawns, and fortified southern gateways offer a calm contrast to the busy streets of Old Dhaka just outside. Winter brings mild sunlight and comfortable walking weather across the open grounds, making it easy to explore both the outdoor gardens and the historical exhibits at an unhurried pace.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Tomb of Pari Bibi with distinctive Mughal stonework',
      'Audience Hall and Hammam museum exhibits',
      'Three-domed Lalbagh Fort Mosque',
      'Symmetrical gardens and historic southern gateway',
    ],
    howToReach:
      'Located in Lalbagh, Old Dhaka. Accessible by city bus, rickshaw, or rideshare from central Dhaka hubs.',
    featured: true,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'ahsan-manzil',
    name: 'Ahsan Manzil',
    nameBn: 'আহসান মঞ্জিল',
    division: 'Dhaka',
    district: 'Dhaka',
    category: 'Heritage',
    shortDescription:
      'The iconic pink riverside palace of the Dhaka Nawabs overlooking the Buriganga River.',
    fullDescription:
      'Known widely as the Pink Palace, Ahsan Manzil sits along the banks of the Buriganga River in Kumartoli, Old Dhaka. Built in the nineteenth century as the official residential palace and seat of the Nawab family of Dhaka, the building blends South Asian and European architectural details, crowned by a prominent central dome and a grand front staircase facing the river. Today it serves as a national museum preserving period furniture, portraits, chandeliers, and historical artifacts that reflect urban life in nineteenth-century Dhaka. Stepping onto the wide upper veranda gives visitors a view toward the riverfront activity below. Because the riverside streets of Old Dhaka can feel warm and crowded during summer and monsoon months, visiting during the cooler winter season allows a much more pleasant walk through the palace rooms and outer courtyard.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Grand pink facade and central octagonal dome',
      'Museum galleries displaying Nawab-era artifacts',
      'Sweeping front staircase facing the Buriganga River',
      'Restored reception rooms and ballroom interiors',
    ],
    howToReach:
      'Situated in Islampur/Kumartoli near Sadarghat in Old Dhaka; reachable by rickshaw or local transport from Gulistan.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'sonargaon',
    name: 'Sonargaon',
    nameBn: 'সোনারগাঁও',
    division: 'Dhaka',
    district: 'Narayanganj',
    category: 'Heritage',
    shortDescription:
      'A historic medieval capital featuring the abandoned merchant street of Panam Nagar and the Folk Arts Museum.',
    fullDescription:
      'Sonargaon in Narayanganj was once an important administrative and commercial center of Bengal during the Sultanate period. Today, visitors come primarily to explore Panam Nagar, a quiet lane lined on both sides by weathered nineteenth- and early twentieth-century brick merchant mansions with ornate arches, verandas, and stucco detailing. A short distance away sits the Bangladesh Folk Arts and Crafts Museum, located in and around the historic Sardar Bari mansion beside peaceful ponds and shaded trees. Nearby, the sixteenth-century Goaldi Mosque offers another glimpse into the region’s older Sultanate stonework. Since exploring Sonargaon involves walking outdoors along open brick streets and museum grounds, the dry, cool winter months from November to February provide the most comfortable conditions for a day trip from Dhaka.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Historic brick mansions along Panam Nagar street',
      'Bangladesh Folk Arts and Crafts Museum at Sardar Bari',
      'Traditional crafts stalls and quiet lakeside grounds',
      'Nearby Sultanate-era Goaldi Mosque',
    ],
    howToReach:
      'Accessible by road along the Dhaka–Chattogram highway toward Mograpara in Narayanganj, followed by a short local rickshaw or auto-rickshaw ride.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Chattogram Division
  {
    id: 'coxs-bazar-sea-beach',
    name: "Cox's Bazar Sea Beach",
    nameBn: 'কক্সবাজার সমুদ্র সৈকত',
    division: 'Chattogram',
    district: "Cox's Bazar",
    category: 'Beach',
    shortDescription:
      'A vast unbroken sandy shoreline along the Bay of Bengal famous for wide sunset views and coastal drives.',
    fullDescription:
      "Cox's Bazar Sea Beach stretches continuously along the Bay of Bengal in southeastern Bangladesh and is the country's most visited coastal destination. Visitors gather along popular points such as Laboni, Sugandha, and Kolatoli to walk on the firm sand, watch fishing boats return, and take in broad sunsets over the water. Further south along Marine Drive, quieter stretches like Inani Beach feature scattered coral boulders, backed by green coastal hills on one side and open sea on the other. Himchari National Park nearby offers elevated viewpoints overlooking the coastline. Winter, from November to February, is the peak season because the sea breeze is gentle, skies stay mostly clear for sunsets, and daytime temperatures remain comfortable for long walks along the shore and coastal excursions.",
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Unbroken sandy shoreline along the Bay of Bengal',
      'Scenic Marine Drive connecting Inani and Himchari',
      'Clear winter sunsets at Laboni and Sugandha points',
      'Coastal hills meeting the sea along the southern route',
    ],
    howToReach:
      "Reachable from Dhaka or Chattogram by long-distance coach, train to Cox's Bazar railway station, or domestic flight to Cox's Bazar Airport.",
    featured: true,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'saint-martin-island',
    name: 'Saint Martin Island',
    nameBn: 'সেন্ট মার্টিন দ্বীপ',
    division: 'Chattogram',
    district: "Cox's Bazar",
    category: 'Beach',
    shortDescription:
      'Bangladesh’s only coral-bearing island in the Bay of Bengal, known for clear shallow waters and coconut groves.',
    fullDescription:
      'Saint Martin Island, locally called Narikel Jinjira, is a small island at the southernmost tip of Bangladesh surrounded by the clear turquoise waters of the Bay of Bengal. Known for its coral outcrops, coconut palms, and peaceful island paths with minimal motor traffic, it offers a slower coastal pace than the mainland. Visitors walk along the western beach at sunset, explore rocky tide pools toward Cheradip at low tide, and observe traditional fishing boats moored in the harbor. Because rough seas during the monsoon make boat crossings unsafe and access is strictly regulated, visits are concentrated in the calm winter window. Clear dry weather lets travelers enjoy calm sea crossings, stargazing on quiet nights, and clear shoreline views before seasonal closures take effect.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Clear coastal water and coral rock formations',
      'Tidal walk toward neighboring Cheradip islet',
      'Coconut groves and quiet bicycle or walking paths',
      'Calm winter sea crossings and clear night skies',
    ],
    howToReach:
      "Tourist ships typically depart from authorized mainland terminals such as Cox's Bazar or Teknaf during the open season; check current departure points and permits beforehand.",
    featured: false,
    travelNote:
      'The government limits tourist access to a set season and requires a travel pass. For 2026-27 the window is 1 November 2026 to 15 March 2027. Rules can change, so check before planning.',
    image: '',
    imageCredit: '',
  },
  {
    id: 'sajek-valley',
    name: 'Sajek Valley',
    nameBn: 'সাজেক ভ্যালি',
    division: 'Chattogram',
    district: 'Rangamati',
    category: 'Hills',
    shortDescription:
      'A high hill ridge in the Chittagong Hill Tracts famous for drifting morning clouds and panoramic ridge views.',
    fullDescription:
      'Sajek Valley sits high along the Ruilui and Konglak ridges in Baghaichhari upazila of Rangamati, close to the Mizoram border. Perched well above the surrounding green valleys, the settlement is known for dramatic layers of mist and low clouds that drift below the hilltops at dawn before lifting under the morning sun. Visitors stay in timber cottages along the ridge road, hike up to Konglak Para for sweeping views of forested peaks, and experience quiet evenings under open mountain skies. From October through February, the post-monsoon greenery remains fresh while cooler mornings create reliable cloud formations and safer, drier mountain road conditions compared to heavy monsoon rains. Clear crisp air in late autumn and winter makes both sunrise and sunset views memorable.',
    bestSeason: 'Autumn to Winter, October to February',
    bestMonths: 'October, November, December, January, February',
    monthNumbers: [10, 11, 12, 1, 2],
    highlights: [
      'Sea of morning clouds seen from Ruilui Para',
      'Short hilltop trek up to Konglak Para viewpoint',
      '360-degree views of layered Chittagong Hill Tracts ridges',
      'Starry night skies and cool highland evenings',
    ],
    howToReach:
      'Most travelers reach Dighinala or Khagrachhari town by bus from Dhaka or Chattogram, then continue up the hill road by four-wheel-drive jeep (chander gari) in scheduled convoys.',
    featured: true,
    travelNote:
      'Road access is usually through Khagrachhari and can be affected by local conditions. Check before travelling.',
    image: '',
    imageCredit: '',
  },

  // Khulna Division
  {
    id: 'sundarbans',
    name: 'Sundarbans',
    nameBn: 'সুন্দরবন',
    division: 'Khulna',
    district: 'Bagerhat / Khulna region',
    category: 'Nature',
    shortDescription:
      'The world’s largest mangrove forest, woven with tidal rivers, mudflats, and rich coastal wildlife.',
    fullDescription:
      'The Sundarbans spans the southwestern delta where the Ganges, Brahmaputra, and Meghna rivers meet the Bay of Bengal, forming the largest contiguous mangrove forest on earth. A UNESCO World Heritage Site, it is an intricate maze of winding tidal creeks, mudbanks, and dense stands of sundari and golpata trees. Visitors typically travel aboard river vessels from Khulna or Mongla, waking to bird calls along narrow canals and visiting designated spots such as Karamjal, Harbaria, Kotka, or Kochikhali. Spotted deer, estuarine crocodiles, monkeys, kingfishers, and the elusive Royal Bengal Tiger inhabit this delicate ecosystem. Winter from November to February offers calm rivers, lower humidity, fewer mosquitoes, and clear mornings that make boat cruising and forest boardwalk trails comfortable and rewarding.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Boat cruises through winding tidal mangrove canals',
      'Wildlife spotting including spotted deer and coastal birds',
      'Forest boardwalks at Karamjal and Harbaria eco-points',
      'Coastal grasslands and quiet beaches near Kotka',
    ],
    howToReach:
      'Reach Khulna or Mongla by road, train, or nearby Jashore Airport, then join an authorized boat tour or day vessel into permitted forest zones.',
    featured: true,
    travelNote:
      'Visits need Forest Department permission, usually arranged through a tour operator. Check current seasonal closures.',
    image: '',
    imageCredit: '',
  },
  {
    id: 'sixty-dome-mosque',
    name: 'Sixty Dome Mosque',
    nameBn: 'ষাট গম্বুজ মসজিদ',
    division: 'Khulna',
    district: 'Bagerhat',
    category: 'Religious',
    shortDescription:
      'A fifteenth-century UNESCO World Heritage mosque in Bagerhat renowned for its terracotta arches and many-domed roof.',
    fullDescription:
      'Built in the fifteenth century during the era of the saint-general Khan Jahan Ali, the Sixty Dome Mosque (Shat Gombuj Masjid) is the centerpiece of the Historic Mosque City of Bagerhat, a UNESCO World Heritage Site. Despite its name, the massive brick prayer hall is crowned by dozens of small domes supported inside by rows of slender stone columns and pointed arches. Subtle terracotta floral carvings decorate the western wall and entrance archways, reflecting early Bengal Sultanate craftsmanship adapted to deltaic clay and stone. Right beside the mosque lies the quiet Bagerhat Museum and a large historic water tank (Ghoradighi) lined with palm trees. Visiting during winter gives travelers pleasant daylight and cool air to explore the open courtyard and surrounding historic mosques in Bagerhat without harsh heat.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Iconic Sultanate-era brick architecture and stone pillars',
      'Rows of domes and carved terracotta mihrabs',
      'Peaceful Ghoradighi water tank beside the complex',
      'Bagerhat Museum featuring regional archaeological finds',
    ],
    howToReach:
      'Located just outside Bagerhat town along the Khulna–Bagerhat highway; accessible by bus from Khulna or direct coach from Dhaka.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'khan-jahan-ali-mazar',
    name: 'Khan Jahan Ali Mazar',
    nameBn: 'খান জাহান আলীর মাজার',
    division: 'Khulna',
    district: 'Bagerhat',
    category: 'Religious',
    shortDescription:
      'The fifteenth-century stone tomb complex of Bagerhat’s founder beside the historic Thakur Dighi lake.',
    fullDescription:
      'Set beside the tranquil waters of Thakur Dighi in Bagerhat, the Mazar of Khan Jahan Ali marks the resting place of the fifteenth-century Muslim ruler and preacher who transformed the region with roads, bridges, and freshwater tanks. The square brick tomb is topped by a single dome and houses a black stone sarcophagus inscribed with Arabic calligraphy. Around the courtyard stand an older single-domed mosque and shaded walkways overlooking the broad lake, where marsh crocodiles have historically inhabited the waters and drawn curious visitors. Usually paired with a visit to the nearby Sixty Dome Mosque, the shrine complex remains active with pilgrims and local travelers throughout the year. Winter provides gentle breezes along the lakeside steps and comfortable conditions for walking around Bagerhat’s heritage circuit.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Fifteenth-century domed brick tomb and carved stone sarcophagus',
      'Scenic steps overlooking the historic Thakur Dighi tank',
      'Adjacent single-domed mosque in the Khan Jahan style',
      'Easy combination with Bagerhat’s other historic monuments',
    ],
    howToReach:
      'Situated near Shat Gombuj in Bagerhat; easily reached by local auto-rickshaw from Bagerhat town or Khulna.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Rajshahi Division
  {
    id: 'puthia-temple-complex',
    name: 'Puthia Temple Complex',
    nameBn: 'পুঠিয়া মন্দির কমপ্লেক্স',
    division: 'Rajshahi',
    district: 'Rajshahi',
    category: 'Religious',
    shortDescription:
      'A serene cluster of terracotta-adorned Hindu temples and a royal palace surrounding quiet ponds in Rajshahi.',
    fullDescription:
      'Located in Puthia upazila east of Rajshahi city, the Puthia Temple Complex contains one of the finest concentrations of historic Hindu architecture in Bangladesh. Built primarily between the eighteenth and nineteenth centuries under the Puthia Raj estate, the monuments sit peacefully around open greens and broad brick-lined ponds. The centerpiece is the Pancharatna Govinda Temple, famed for intricate terracotta plaques depicting epic stories, alongside the tall white-plastered Shiva Temple facing the main tank and the distinctive Bangla-roofed Jagannath and Chauchala temples. Across the lawn stands the neoclassical Puthia Rajbari palace. Because Rajshahi can grow quite hot in summer, the dry winter months between November and February are ideal for strolling from temple to temple and admiring the detailed terracotta reliefs in soft sunlight.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Pancharatna Govinda Temple with detailed terracotta panels',
      'Bhubaneswar Shiva Temple reflected in Shiv Sagar pond',
      'Rare curved Bangla-style Dolmancha and Chauchala roofs',
      'Historic Puthia Rajbari estate building on the grounds',
    ],
    howToReach:
      'Located just off the Dhaka–Rajshahi highway in Puthia; accessible by bus from Rajshahi city or direct highway coaches.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'varendra-research-museum',
    name: 'Varendra Research Museum',
    nameBn: 'বরেন্দ্র গবেষণা জাদুঘর',
    division: 'Rajshahi',
    district: 'Rajshahi',
    category: 'Museum',
    shortDescription:
      'Bangladesh’s oldest museum, housing a remarkable collection of ancient Bengal sculptures, manuscripts, and inscriptions.',
    fullDescription:
      'Established in 1910 in Rajshahi, the Varendra Research Museum is the oldest museum in Bangladesh and a major center for the study of ancient Bengal and South Asian history. Founded by Kumar Sarat Kumar Ray and scholars of the Varendra Research Society, the museum occupies a distinctive red-brick building adorned with motifs inspired by medieval Bengal art. Its galleries display an extraordinary array of black basalt Hindu and Buddhist sculptures from the Pala and Sena periods, terracotta plaques from Paharpur and Mahasthangarh, ancient coins, stone inscriptions, and rare Sanskrit and Bangla manuscripts. Now maintained by the University of Rajshahi, it attracts students, historians, and curious travelers alike. Visiting in winter makes combining the museum with outdoor walks around Rajshahi’s Padma riverbank especially comfortable.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Pala and Sena period black basalt stone sculptures',
      'Terracotta art from Paharpur and ancient Varendra sites',
      'Historic red-brick building with traditional Bengal motifs',
      'Rare medieval manuscripts, coins, and stone inscriptions',
    ],
    howToReach:
      'Located in Hetemkhan in the heart of Rajshahi city; easy to reach by rickshaw or auto-rickshaw from the railway station or bus terminal.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'chalan-beel',
    name: 'Chalan Beel',
    nameBn: 'চলন বিল',
    division: 'Rajshahi',
    district: 'Natore / Pabna / Sirajganj region',
    category: 'Water',
    shortDescription:
      'A vast wetland depression in northern Bangladesh that transforms from an inland sea in monsoon to golden fields in winter.',
    fullDescription:
      'Chalan Beel is the largest wetland system of northern Bangladesh, stretching across parts of Natore, Pabna, and Sirajganj districts. Its appearance shifts dramatically with the seasons, giving travelers two completely different ways to experience it. During the monsoon from July to September, rain and river water fill the basin into a wide expanse of open water where submerged roads, raised villages, and passing country boats create striking horizon views—especially along the Hatikumrul–Bonpara highway and Tarash areas. Later, from November to February, the water recedes to reveal fertile farmland, migratory waterbirds, and quiet rural roads that make travel easy and comfortable. Whether you come for monsoon boat rides or calm winter birdwatching and countryside drives, timing your visit matches the mood you want.',
    bestSeason:
      'Monsoon for water views (July to September); Winter for easy travel (November to February)',
    bestMonths: 'July, August, September, November, December, January, February',
    monthNumbers: [7, 8, 9, 11, 12, 1, 2],
    highlights: [
      'Seasonal transformation from vast wetland lake to green plains',
      'Scenic causeway views along the Hatikumrul–Bonpara corridor',
      'Country boat rides across open monsoon waters',
      'Winter migratory birds and quiet rural villages',
    ],
    howToReach:
      'Accessible via the Hatikumrul–Bonpara highway passing through Sirajganj and Natore, with local boats and transport available near Singra, Tarash, and Gurudaspur.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Barishal Division
  {
    id: 'kuakata-sea-beach',
    name: 'Kuakata Sea Beach',
    nameBn: 'কুয়াকাটা সমুদ্র সৈকত',
    division: 'Barishal',
    district: 'Patuakhali',
    category: 'Beach',
    shortDescription:
      'A tranquil southern beach in Patuakhali celebrated for offering clear views of both sunrise and sunset over the sea.',
    fullDescription:
      'Known locally as Sagar Kannya—the Daughter of the Sea—Kuakata Sea Beach lies along the southern coast of Patuakhali district facing the Bay of Bengal. It is especially cherished in Bangladesh because the curve of the coastline allows visitors to watch both the sunrise and the sunset over open ocean waters from the same sandy shore. Compared to busier resorts, Kuakata feels unhurried, bordered by coconut palms, coastal tamarisk trees, and nearby Rakhine settlements. Travelers often explore Gangamati Reserve Forest at dawn, visit the historic hundred-year-old well that gave the town its name, and ride boats toward Lebur Char or Fatrar Char mangrove patches. Winter months from November to February bring calm seas, clear coastal horizons, and gentle weather ideal for sunrise walks.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Uninterrupted sunrise and sunset views over the Bay of Bengal',
      'Early morning visits to Gangamati Reserved Forest',
      'Local Rakhine village markets and traditional Buddhist temple',
      'Boat trips to Fatrar Char and Lebur Char',
    ],
    howToReach:
      'Reachable from Dhaka via the Padma Bridge route by direct bus to Kuakata, or via Barishal and Patuakhali by road.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'floating-guava-market',
    name: 'Floating Guava Market',
    nameBn: 'ভাসমান পেয়ারা বাজার',
    division: 'Barishal',
    district: 'Jhalokathi',
    category: 'Water',
    shortDescription:
      'A lively monsoon canal market in Bhimruli where local farmers sell freshly harvested guavas directly from wooden boats.',
    fullDescription:
      'Every summer monsoon, the quiet network of narrow canals around Bhimruli, Atghar, and Kuriana in Jhalokathi and Pirojpur districts comes alive with the Floating Guava Market. Local orchard farmers paddle small wooden dinghies piled high with green and yellow guavas into the junction of the canals, where wholesalers and visitors gather by boat to trade directly on the water. Surrounded by lush riverside orchards, bamboo bridges, and calm shaded waterways, Bhimruli feels unique to the riverine culture of southern Bangladesh. Because guavas ripen and reach peak harvest during the rainy season, July and August are the only months when the floating market operates in full swing. Early morning visits offer the busiest boat gatherings, cool overcast skies, and tranquil canal rides through the orchards.',
    bestSeason: 'Monsoon, July to August',
    bestMonths: 'July, August',
    monthNumbers: [7, 8],
    highlights: [
      'Dozens of wooden boats loaded with fresh guavas at Bhimruli canal',
      'Scenic morning boat rides through narrow orchard waterways',
      'Insight into southern Bangladesh’s riverine farming traditions',
      'Nearby Atghar and Kuriana canal settlements',
    ],
    howToReach:
      'Travel to Barishal or Jhalokathi by bus or launch, then take local transport to Banaripara or Bhimruli and hire a small country boat.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'durga-sagar',
    name: 'Durga Sagar',
    nameBn: 'দুর্গাসাগর',
    division: 'Barishal',
    district: 'Barishal',
    category: 'Water',
    shortDescription:
      'The largest historic artificial pond in southern Bangladesh, surrounded by coconut trees and a small central island.',
    fullDescription:
      'Located in Madhabpasha under Babuganj upazila near Barishal city, Durga Sagar is the largest man-made dighi (water reservoir) in southern Bangladesh. Excavated in the late eighteenth century by Rani Durgabati of the Chandradwip estate to provide fresh water for local residents, the vast square water body spans wide tranquil waters with a small tree-covered island rising near its center. Wide grass embankments shaded by coconut palms, banyan trees, and flowering shrubs encircle the lake, creating a peaceful picnic and walking spot away from city noise. During the winter season from November to February, migratory birds occasionally gather on the water and the central islet while cool, dry weather makes walking the full perimeter trail pleasant for families and travelers.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Expansive historic water body with a wooded central island',
      'Tree-lined walking embankments around the entire perimeter',
      'Winter birdlife resting along the calm waters',
      'Easy half-day excursion from Barishal city',
    ],
    howToReach:
      'Located about twelve kilometers northwest of Barishal city in Madhabpasha; reachable by auto-rickshaw or local bus from Nathullabad.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Sylhet Division
  {
    id: 'ratargul-swamp-forest',
    name: 'Ratargul Swamp Forest',
    nameBn: 'রাতারগুল জলাবন',
    division: 'Sylhet',
    district: 'Sylhet',
    category: 'Nature',
    shortDescription:
      'A rare freshwater swamp forest near Sylhet where visitors glide in small boats beneath submerged green canopies.',
    fullDescription:
      'Ratargul Swamp Forest in Gowainghat upazila of Sylhet is one of the very few freshwater swamp forests in the world. Fed by the Gowain River and surrounding haor wetlands, the forest transforms dramatically when monsoon rains swell the water level, submerging the lower trunks of native koroch and hijal trees. Visitors glide quietly through the shaded green canopy aboard small hand-rowed wooden boats, listening to birds, spotting monkeys in the branches, and climbing the forest watchtower for an aerial view of the emerald treetops. Outside the rainy season the forest floor dries out and loses its signature floating atmosphere, so June to September is the best time to experience Ratargul in full water—with calm morning rides offering soft light and mirror-like reflections on the water.',
    bestSeason: 'Monsoon, June to September',
    bestMonths: 'June, July, August, September',
    monthNumbers: [6, 7, 8, 9],
    highlights: [
      'Peaceful hand-rowed boat rides under submerged tree canopies',
      'Native koroch and hijal freshwater swamp flora',
      'Central watchtower overlooking the green forest canopy',
      'Mirror-like monsoon water reflections and rich birdlife',
    ],
    howToReach:
      'Accessible from Sylhet city via Airport Road and Motorghat or Fatehpur by CNG auto-rickshaw or hired car, followed by a local wooden boat.',
    featured: true,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'jaflong',
    name: 'Jaflong',
    nameBn: 'জাফলং',
    division: 'Sylhet',
    district: 'Sylhet',
    category: 'Nature',
    shortDescription:
      'A scenic borderland valley where the clear Piyain River meets rocky riverbeds beneath the Meghalaya hills.',
    fullDescription:
      'Set at the foot of the Khasi-Jaintia hills in Gowainghat upazila, Jaflong is one of Sylhet’s classic natural landmarks where the Piyain River flows out of the mountains across smooth stone beds. Visitors walk along the rocky riverbanks, watch distant waterfalls cascading down the green hills across the border, and cross by boat to explore nearby Khasia indigenous villages and betel-leaf gardens. While heavy monsoon currents can turn the river muddy and swift, winter from November to February slows the stream into crystal-clear shallow water revealing colorful pebbles beneath the surface. Crisp air, clear mountain silhouettes, and easy riverbank walking make winter the most dependable season to visit Jaflong.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Clear shallow Piyain River flowing over smooth stone beds',
      'Views of misty Meghalaya cliffs and borderland bridges',
      'Boat crossings to nearby Khasia villages and tea gardens',
      'Scenic drive past Sylhet’s rolling tea estates along the way',
    ],
    howToReach:
      'Located along the Sylhet–Tamabil highway northeast of Sylhet city; reachable by bus, microbus, or CNG auto-rickshaw.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'lalakhal',
    name: 'Lalakhal',
    nameBn: 'লালাখাল',
    division: 'Sylhet',
    district: 'Sylhet',
    category: 'Water',
    shortDescription:
      'A tranquil river channel in Jaintiapur celebrated for its striking blue-green water and surrounding green hills.',
    fullDescription:
      'Lalakhal sits along the Sari River in Jaintiapur upazila of Sylhet, close to the foothills of the Jaintia range. Famous for the vivid emerald and blue-green color of its calm water—created by mineral silt carried down from upstream hills—Lalakhal feels noticeably quieter than busier tourist spots nearby. Travelers board small engine or wooden boats at Sarighat and glide upstream past bamboo groves, sandy banks, tea-estate slopes, and quiet riverside villages toward Zero Point. From October through March, river currents settle and rainwater runoff clears, allowing the water’s signature green-blue tone to shine clearly under pleasant skies. Late afternoon boat rides offer gentle golden light across the water and cool breezes drifting down from the hills.',
    bestSeason: 'Post-monsoon to Spring, October to March',
    bestMonths: 'October, November, December, January, February, March',
    monthNumbers: [10, 11, 12, 1, 2, 3],
    highlights: [
      'Distinctive emerald-blue river water along the Sari River',
      'Calm boat journey from Sarighat up to Zero Point',
      'Views of nearby tea gardens and forested foothills',
      'Quiet sandy riverbanks ideal for relaxed photography',
    ],
    howToReach:
      'Reach Sarighat along the Sylhet–Tamabil highway by bus or car from Sylhet city, then hire a boat or continue by road to Lalakhal.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Rangpur Division
  {
    id: 'kantajew-temple',
    name: 'Kantajew Temple',
    nameBn: 'কান্তজীউ মন্দির',
    division: 'Rangpur',
    district: 'Dinajpur',
    category: 'Religious',
    shortDescription:
      'An eighteenth-century terracotta masterpiece in Dinajpur covered in thousands of finely sculpted clay plaques.',
    fullDescription:
      'Standing beside the Dhepa River in Kaharole upazila of Dinajpur, Kantajew Temple (Kantaji Mandir) is widely celebrated as the finest example of late-medieval terracotta architecture in Bangladesh. Commissioned in the early eighteenth century by Maharaja Pran Nath and completed by his son Ramnath, the square three-story brick temple rises in graceful proportions, though its original nine spires were lost in the 1897 earthquake. Every inch of its exterior walls is covered in thousands of hand-carved terracotta panels depicting scenes from the Ramayana, Mahabharata, Mughal court life, hunting processions, and everyday Bengali flora and fauna. The dry winter months from November to February bring mild northern sunshine—ideal for studying the intricate wall carvings and visiting the annual Rash Mela held nearby in late autumn.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Thousands of narrative terracotta plaques wrapping all four walls',
      'Three-story brick sanctuary overlooking the Dhepa River',
      'Scenes of mythology, Mughal life, and rural Bengal artistry',
      'Nearby Nayabad Mosque built in a harmonious brick style',
    ],
    howToReach:
      'Located north of Dinajpur town off the Dinajpur–Thakurgaon highway; easily reached by auto-rickshaw or local bus from Dinajpur.',
    featured: true,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'tajhat-palace',
    name: 'Tajhat Palace',
    nameBn: 'তাজহাট জমিদার বাড়ি',
    division: 'Rangpur',
    district: 'Rangpur',
    category: 'Heritage',
    shortDescription:
      'A grand early twentieth-century zamindar palace in Rangpur housing a regional museum inside a neoclassical mansion.',
    fullDescription:
      'Tajhat Palace stands on the southeastern edge of Rangpur city as one of northern Bangladesh’s most impressive zamindar mansions. Built in the early twentieth century by Maharaja Kumar Gopal Lal Roy, the two-story palace showcases sweeping white marble front staircases, classical Corinthian columns, and a central ribbed dome rising above broad symmetrical wings. Today, the palace serves as the Rangpur Museum, displaying ancient terracotta artifacts, Sanskrit and Arabic manuscripts, historic inscriptions, and items reflecting the heritage of northern Bengal. Beyond the galleries, the spacious manicured gardens and tree-lined approach make a relaxing backdrop for an afternoon walk. Winter brings crisp northern air and clear blue skies, highlighting the bright facade and making outdoor exploration around the palace lawns comfortable.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Sweeping white marble staircase and classical colonnade',
      'Rangpur Museum exhibits of northern Bengal heritage',
      'Distinctive central dome and spacious front gardens',
      'Well-preserved early twentieth-century zamindar architecture',
    ],
    howToReach:
      'Situated a few kilometers southeast of Rangpur city center; reachable by rickshaw or auto-rickshaw from any part of Rangpur.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'ramsagar-national-park',
    name: 'Ramsagar National Park',
    nameBn: 'রামসাগর জাতীয় উদ্যান',
    division: 'Rangpur',
    district: 'Dinajpur',
    category: 'Nature',
    shortDescription:
      'A serene lakeside park built around Bangladesh’s largest man-made historic water tank in Dinajpur.',
    fullDescription:
      'Ramsagar National Park in Dinajpur centers on Ramsagar Dighi, the largest excavated historic water tank in Bangladesh. Dug in the mid-eighteenth century under Raja Ram Nath to relieve local drought and ensure clean drinking water, the expansive lake is framed by green tree-covered embankments, shaded walking trails, and quiet picnic lawns. The surrounding park area protects a modest woodland habitat where visitors can walk beneath tall shade trees, view a small deer enclosure, and watch waterbirds settle across the calm surface. It pairs easily with a day trip to Kantajew Temple and Dinajpur Rajbari. During winter from November to February, cool mornings and mild afternoons make cycling or walking along the long lakeside paths comfortable without intense heat or summer rain.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Historic eighteenth-century Ramsagar Dighi reservoir',
      'Shaded walking trails encircling the calm lake',
      'Peaceful woodland park and winter birdwatching',
      'Easy combination with Dinajpur’s heritage sites',
    ],
    howToReach:
      'Located about eight kilometers south of Dinajpur town in Tajpur; accessible by auto-rickshaw or local transport from Dinajpur.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },

  // Mymensingh Division
  {
    id: 'birishiri',
    name: 'Birishiri',
    nameBn: 'বিরিশিরি',
    division: 'Mymensingh',
    district: 'Netrokona',
    category: 'Hills',
    shortDescription:
      'A tranquil borderland area in Netrokona famous for white-clay hillocks, teal quarry lakes, and Garo hill culture.',
    fullDescription:
      'Tucked along the northern border of Netrokona district in Durgapur upazila, Birishiri offers a distinctive landscape of low white-clay hills, turquoise quarry pools, and quiet riverside villages inhabited by Garo and Hajong communities. Its most photographed spot is Bijoypur’s Chinamatir Pahar, where mineral-rich white and reddish clay ridges surround small deep-blue and green pools formed in old clay excavations. Nearby, visitors explore the Birishiri Tribal Cultural Academy and admire the backdrop of the Meghalaya hills rising just across the border. From October to March, roads remain dry and firm, river crossings are straightforward, and bright winter sunlight brings out the vivid teal tones of the quarry pools against the pale clay slopes.',
    bestSeason: 'Post-monsoon to Spring, October to March',
    bestMonths: 'October, November, December, January, February, March',
    monthNumbers: [10, 11, 12, 1, 2, 3],
    highlights: [
      'Chinamatir Pahar white-clay hills and bright teal pools at Bijoypur',
      'Birishiri Tribal Cultural Academy showcasing Garo and Hajong heritage',
      'Views of northern Meghalaya hills along the border',
      'Quiet rural trails accessible by motorcycle or auto-rickshaw',
    ],
    howToReach:
      'Travel by bus from Dhaka or Mymensingh to Durgapur (Birishiri) in Netrokona, then cross the river and hire a local auto-rickshaw or motorcycle to Bijoypur.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'someshwari-river',
    name: 'Someshwari River',
    nameBn: 'সোমেশ্বরী নদী',
    division: 'Mymensingh',
    district: 'Netrokona',
    category: 'Water',
    shortDescription:
      'A crystal-clear border river flowing out of the Garo Hills past golden sandbars in Netrokona.',
    fullDescription:
      'Flowing south from the Garo Hills of Meghalaya into Durgapur upazila of Netrokona, the Someshwari River shapes the landscape and daily life around Birishiri. Unlike the wide silt-heavy delta rivers farther south, the Someshwari shrinks in the dry months into braided streams of clear shallow water winding between wide golden sandbars and pebbled banks. Wooden country boats ferry residents, bicycles, and travelers across its gentle currents beneath broad open skies and distant blue hills. Visitors often walk along the sandbars near Shibganj and Rani Khong Mission, watching sunset colors reflect across the shallow pools. Between October and March, lower water levels turn the river translucent and calm, making riverside walks and local boat crossings peaceful and scenic.',
    bestSeason: 'Post-monsoon to Spring, October to March',
    bestMonths: 'October, November, December, January, February, March',
    monthNumbers: [10, 11, 12, 1, 2, 3],
    highlights: [
      'Clear shallow river channels winding past wide sandbars',
      'Traditional wooden boat crossings between Shibganj and Durgapur',
      'Scenic hillside backdrop near Rani Khong Mission',
      'Golden sunset reflections across calm dry-season currents',
    ],
    howToReach:
      'Reached via Durgapur (Birishiri) in Netrokona by bus from Dhaka or Mymensingh; boats and local transport operate directly along the riverbanks.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
  {
    id: 'zainul-abedin-museum',
    name: 'Zainul Abedin Museum',
    nameBn: 'জয়নুল আবেদিন সংগ্রহশালা',
    division: 'Mymensingh',
    district: 'Mymensingh',
    category: 'Museum',
    shortDescription:
      'A riverside art museum in Mymensingh dedicated to the life and paintings of Shilpacharya Zainul Abedin.',
    fullDescription:
      'Situated inside the shaded parkland along the Old Brahmaputra River in Mymensingh town, the Shilpacharya Zainul Abedin Sangrahashala celebrates the life and art of Bangladesh’s pioneering modern artist. Founded in 1975 in a historic riverside bungalow, the museum preserves original oil paintings, watercolors, charcoal sketches, and personal belongings that document rural Bengal, river life, and the artist’s powerful human studies. After viewing the calm gallery rooms, visitors often stroll through the adjoining Zainul Abedin Park beneath tall trees overlooking the Old Brahmaputra’s tranquil curves. While the indoor galleries are enjoyable throughout the year, the cooler winter months from November to February make walking the riverbank paths and combining the museum with nearby Shashi Lodge an unhurried cultural outing.',
    bestSeason: WINTER_SEASON,
    bestMonths: WINTER_MONTHS_TEXT,
    monthNumbers: WINTER_MONTHS,
    highlights: [
      'Original paintings and sketches by Shilpacharya Zainul Abedin',
      'Historic museum building beside the Old Brahmaputra River',
      'Shaded riverside walking paths in Zainul Abedin Park',
      'Personal artifacts and archival photographs of the artist',
    ],
    howToReach:
      'Located in Baganbari along the Brahmaputra riverbank in Mymensingh city; easily accessible by rickshaw from Mymensingh railway station.',
    featured: false,
    travelNote: '',
    image: '',
    imageCredit: '',
  },
];
