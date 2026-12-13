// Test companies only. Two names in each group, so the buttons can be tried.
// Real top-10 lists come later.
var groups = [
  {
    id: "food",
    label: "食",
    english: "Food",
    companies: [
      { rank: 1, name: "Coca-Cola", ticker: "KO", symbol: "KO", country: "USA", about: "Sells Coca-Cola and other soft drinks." },
      { rank: 2, name: "Kweichow Moutai", ticker: "600519", symbol: "600519.SS", country: "China", about: "Makes China's famous Moutai liquor." },
      { rank: 3, name: "Nestlé", ticker: "NESN", symbol: "NESN.SW", country: "Switzerland", about: "Sells coffee, water, baby food, and snacks." },
      { rank: 4, name: "PepsiCo", ticker: "PEP", symbol: "PEP", country: "USA", about: "Sells Pepsi drinks and snack foods." },
      { rank: 5, name: "AB InBev", ticker: "ABI", symbol: "ABI.BR", country: "Belgium", about: "Brews beer, including Budweiser." },
      { rank: 6, name: "Monster Beverage", ticker: "MNST", symbol: "MNST", country: "USA", about: "Sells Monster energy drinks." },
      { rank: 7, name: "Mondelez", ticker: "MDLZ", symbol: "MDLZ", country: "USA", about: "Sells snacks like Oreo and Cadbury." },
      { rank: 8, name: "Nongfu Spring", ticker: "9633", symbol: "9633.HK", country: "China", about: "Sells bottled water and drinks." },
      { rank: 9, name: "Diageo", ticker: "DGE", symbol: "DGE.L", country: "UK", about: "Makes spirits like Johnnie Walker and Guinness." },
      { rank: 10, name: "Coca-Cola Europacific Partners", ticker: "CCEP", symbol: "CCEP", country: "UK", about: "Bottles and sells Coca-Cola drinks." }
    ]
  },
  {
    id: "furniture",
    label: "家具",
    english: "Furniture",
    companies: [
      { rank: 1, name: "Test Chair Co", ticker: "TCHR", country: "USA", about: "Makes test chairs." },
      { rank: 2, name: "Test Table Co", ticker: "TTBL", country: "Sweden", about: "Makes test tables." }
    ]
  },
  {
    id: "home-appliances",
    label: "家電",
    english: "Home appliances",
    companies: [
      { rank: 1, name: "Test Fridge Co", ticker: "TFRG", country: "Korea", about: "Makes test refrigerators." },
      { rank: 2, name: "Test Wash Co", ticker: "TWSH", country: "Japan", about: "Makes test washing machines." }
    ]
  },
  {
    id: "clothing",
    label: "衣",
    english: "Clothing",
    companies: [
      { rank: 1, name: "LVMH", ticker: "MC", country: "France", about: "Sells Louis Vuitton, Dior, and other luxury fashions." },
      { rank: 2, name: "Hermes", ticker: "RMS", country: "France", about: "Sells Hermes bags and other luxury goods." },
      { rank: 3, name: "Inditex (Zara)", ticker: "ITX", country: "Spain", about: "Sells fast fashion at Zara, Bershka, and Massimo Dutti." },
      { rank: 4, name: "Fast Retailing (Uniqlo)", ticker: "9983", country: "Japan", about: "Sells simple everyday clothes at Uniqlo and GU." },
      { rank: 5, name: "Nike", ticker: "NKE", country: "USA", about: "Makes sports shoes and sportswear." },
      { rank: 6, name: "adidas", ticker: "ADS", country: "Germany", about: "Makes sports shoes and sportswear with three stripes." },
      { rank: 7, name: "Anta Sports", ticker: "2020", country: "China", about: "Makes sportswear and owns FILA China." },
      { rank: 8, name: "Kering", ticker: "KER", country: "France", about: "Sells Gucci, Saint Laurent, and other luxury fashion." },
      { rank: 9, name: "Lululemon", ticker: "LULU", country: "USA", about: "Makes yoga pants and athletic wear." },
      { rank: 10, name: "Moncler", ticker: "MONC", country: "Italy", about: "Makes luxury puffer jackets." }
    ]
  },
  {
    id: "housing",
    label: "住",
    english: "Housing",
    companies: [
      { rank: 1, name: "D.R. Horton", ticker: "DHI", symbol: "DHI", country: "USA", about: "Builds homes across America." },
      { rank: 2, name: "Lennar", ticker: "LEN", symbol: "LEN", country: "USA", about: "Builds homes across America." },
      { rank: 3, name: "PulteGroup", ticker: "PHM", symbol: "PHM", country: "USA", about: "Builds homes across America." },
      { rank: 4, name: "NVR", ticker: "NVR", symbol: "NVR", country: "USA", about: "Builds homes across America." },
      { rank: 5, name: "Daiwa House", ticker: "1925", symbol: "1925.T", country: "Japan", about: "Builds homes across Japan." },
      { rank: 6, name: "Sekisui House", ticker: "1928", symbol: "1928.T", country: "Japan", about: "Builds homes across Japan." },
      { rank: 7, name: "Toll Brothers", ticker: "TOL", symbol: "TOL", country: "USA", about: "Builds luxury homes across America." },
      { rank: 8, name: "Barratt Redrow", ticker: "BTRW", symbol: "BTRW.L", country: "UK", about: "Builds homes across the UK." },
      { rank: 9, name: "Persimmon", ticker: "PSN", symbol: "PSN.L", country: "UK", about: "Builds homes across the UK." },
      { rank: 10, name: "Taylor Wimpey", ticker: "TW", symbol: "TW.L", country: "UK", about: "Builds homes across the UK." }    
    ]
  },
  {
    id: "transport",
    label: "行",
    english: "Transport",
    companies: [
      { rank: 1, name: "Test Bus Co", ticker: "TBUS", country: "Japan", about: "Runs test buses." },
      { rank: 2, name: "Test Rail Co", ticker: "TRAL", country: "Germany", about: "Runs test trains." }
    ]
  },
  {
    id: "car",
    label: "车",
    english: "Car",
    companies: [
      { rank: 1, name: "Test Car Co", ticker: "TCAR", country: "Japan", about: "Builds test cars." },
      { rank: 2, name: "Test Wheel Co", ticker: "TWHL", country: "Germany", about: "Makes test car parts." }
    ]
  },
  {
    id: "oil",
    label: "石油",
    english: "Oil",
    companies: [
      { rank: 1, name: "Test Oil Co", ticker: "TOIL", country: "USA", about: "Pumps test oil." },
      { rank: 2, name: "Test Gas Co", ticker: "TGAS", country: "Norway", about: "Pumps test gas." }
    ]
  },
  {
    id: "wind",
    label: "风电",
    english: "Wind",
    companies: [
      { rank: 1, name: "Test Wind Co", ticker: "TWND", country: "Denmark", about: "Builds test wind turbines." },
      { rank: 2, name: "Test Breeze Co", ticker: "TBRZ", country: "Spain", about: "Runs test wind farms." }
    ]
  },
  {
    id: "solar",
    label: "光伏",
    english: "Solar",
    companies: [
      { rank: 1, name: "Test Sun Co", ticker: "TSUN", country: "China", about: "Makes test solar panels." },
      { rank: 2, name: "Test Ray Co", ticker: "TRAY", country: "USA", about: "Runs test solar farms." }
    ]
  },
  {
    id: "electricity",
    label: "电力",
    english: "Electricity",
    companies: [
      { rank: 1, name: "Test Power Co", ticker: "TPWR", country: "USA", about: "Sends test electricity to homes." },
      { rank: 2, name: "Test Grid Co", ticker: "TGRD", country: "UK", about: "Sends test electricity to towns." }
    ]
  },
  {
    id: "energy",
    label: "能源",
    english: "Energy",
    companies: [
      { rank: 1, name: "Test Nuclear Co", ticker: "TNUK", country: "France", about: "Runs test nuclear plants." },
      { rank: 2, name: "Test Battery Co", ticker: "TBAT", country: "Korea", about: "Makes test batteries." }
    ]
  },
  {
    id: "ai",
    label: "AI",
    english: "AI",
    companies: [
      { rank: 1, name: "Test Chip Co", ticker: "TCHP", country: "USA", about: "Makes test AI chips." },
      { rank: 2, name: "Test Bot Co", ticker: "TBOT", country: "USA", about: "Makes test AI software." }
    ]
  },
  {
    id: "ai-cloud",
    label: "AI云",
    english: "AI cloud",
    companies: [
      { rank: 1, name: "Test Cloud Co", ticker: "TCLD", country: "USA", about: "Rents test AI cloud computers." },
      { rank: 2, name: "Test Server Co", ticker: "TSRV", country: "USA", about: "Runs test AI cloud servers." }
    ]
  },
  {
    id: "quantum",
    label: "量子",
    english: "Quantum",
    companies: [
      { rank: 1, name: "Test Qubit Co", ticker: "TQBT", country: "USA", about: "Builds test quantum computers." },
      { rank: 2, name: "Test Atom Co", ticker: "TATM", country: "Canada", about: "Builds test quantum machines." }
    ]
  },
  {
    id: "chip",
    label: "芯片",
    english: "Chip",
    companies: [
      { rank: 1, name: "Test Wafer Co", ticker: "TWFR", country: "Taiwan", about: "Makes test chip wafers." },
      { rank: 2, name: "Test Circuit Co", ticker: "TCIR", country: "USA", about: "Makes test computer chips." }
    ]
  },
  {
    id: "platform",
    label: "平台",
    english: "Platform company",
    companies: [
      { rank: 1, name: "Test Platform Co", ticker: "TPLT", country: "USA", about: "Runs a test online platform." },
      { rank: 2, name: "Test App Co", ticker: "TAPP", country: "USA", about: "Runs a test app platform." }
    ]
  },
  {
    id: "aerospace",
    label: "航空航天",
    english: "Aerospace",
    companies: [
      { rank: 1, name: "Test Plane Co", ticker: "TPLN", country: "USA", about: "Builds test airplanes." },
      { rank: 2, name: "Test Rocket Co", ticker: "TRKT", country: "USA", about: "Builds test rockets." }
    ]
  },
  {
    id: "defense",
    label: "国防",
    english: "Defense",
    companies: [
      { rank: 1, name: "Test Shield Co", ticker: "TSHD", country: "USA", about: "Makes test defense equipment." },
      { rank: 2, name: "Test Radar Co", ticker: "TRAD", country: "UK", about: "Makes test radar." }
    ]
  },
  {
    id: "fertility",
    label: "生育",
    english: "Fertility",
    companies: [
      { rank: 1, name: "Test Baby Co", ticker: "TBBY", country: "USA", about: "Runs test fertility clinics." },
      { rank: 2, name: "Test Family Co", ticker: "TFAM", country: "Denmark", about: "Runs test family clinics." }
    ]
  },
  {
    id: "genetic",
    label: "基因改造",
    english: "Genetic modification",
    companies: [
      { rank: 1, name: "Test Gene Co", ticker: "TGEN", country: "USA", about: "Studies test gene changes." },
      { rank: 2, name: "Test Seed Co", ticker: "TSED", country: "Netherlands", about: "Grows test changed plants." }
    ]
  },
  {
    id: "beauty",
    label: "美容青春",
    english: "Beauty and youth",
    companies: [
      { rank: 1, name: "Test Shape Co", ticker: "TSPS", country: "USA", about: "Sells test beauty care." },
      { rank: 2, name: "Test Face Co", ticker: "TFAC", country: "Korea", about: "Runs test youth clinics." }
    ]
  },
  {
    id: "pharma-china",
    label: "中国",
    english: "China",
    companies: [
      { rank: 1, name: "Test China Pharma", ticker: "TCPH", country: "China", about: "Makes test medicine in China." },
      { rank: 2, name: "Test Beijing Med", ticker: "TBJM", country: "China", about: "Sells test medicine in China." }
    ]
  },
  {
    id: "pharma-switzerland",
    label: "瑞士",
    english: "Switzerland",
    companies: [
      { rank: 1, name: "Test Alps Pharma", ticker: "TALP", country: "Switzerland", about: "Makes test medicine in Switzerland." },
      { rank: 2, name: "Test Lake Med", ticker: "TLAK", country: "Switzerland", about: "Sells test medicine in Switzerland." }
    ]
  },
  {
    id: "pharma-usa",
    label: "美国",
    english: "USA",
    companies: [
      { rank: 1, name: "Test States Pharma", ticker: "TSTP", country: "USA", about: "Makes test medicine in the USA." },
      { rank: 2, name: "Test Capitol Med", ticker: "TCPT", country: "USA", about: "Sells test medicine in the USA." }
    ]
  },
  {
    id: "gym",
    label: "健身",
    english: "Gym",
    companies: [
      { rank: 1, name: "Test Gym Co", ticker: "TGYM", country: "USA", about: "Runs test gyms." },
      { rank: 2, name: "Test Lift Co", ticker: "TLFT", country: "USA", about: "Runs test workout classes." }
    ]
  },
  {
    id: "hiking",
    label: "徒步",
    english: "Hiking",
    companies: [
      { rank: 1, name: "Test Trail Co", ticker: "TTRL", country: "USA", about: "Runs test hiking trails." },
      { rank: 2, name: "Test Boot Co", ticker: "TPTH", country: "Switzerland", about: "Makes test hiking boots." }
    ]
  },
  {
    id: "running",
    label: "跑步",
    english: "Running",
    companies: [
      { rank: 1, name: "Test Run Co", ticker: "TRUN", country: "USA", about: "Makes test running shoes." },
      { rank: 2, name: "Test Track Co", ticker: "TTRK", country: "Japan", about: "Runs test running events." }
    ]
  },
  {
    id: "yoga",
    label: "瑜伽",
    english: "Yoga",
    companies: [
      { rank: 1, name: "Test Yoga Co", ticker: "TYOG", country: "India", about: "Runs test yoga classes." },
      { rank: 2, name: "Test Mat Co", ticker: "TMAT", country: "USA", about: "Makes test yoga mats." }
    ]
  },
  {
    id: "pharma-germany",
    label: "德国",
    english: "Germany",
    companies: [
      { rank: 1, name: "Test Rhine Pharma", ticker: "TRHN", country: "Germany", about: "Makes test medicine in Germany." },
      { rank: 2, name: "Test Berlin Med", ticker: "TBLN", country: "Germany", about: "Sells test medicine in Germany." }
    ]
  },
  {
    id: "pharma-japan",
    label: "日本",
    english: "Japan",
    companies: [
      { rank: 1, name: "Test Tokyo Pharma", ticker: "TTKY", country: "Japan", about: "Makes test medicine in Japan." },
      { rank: 2, name: "Test Osaka Med", ticker: "TOSK", country: "Japan", about: "Sells test medicine in Japan." }
    ]
  },
  {
    id: "film",
    label: "电影",
    english: "Film",
    companies: [
      { rank: 1, name: "Test Movie Co", ticker: "TMOV", country: "USA", about: "Makes test films." },
      { rank: 2, name: "Test Studio Co", ticker: "TSTD", country: "USA", about: "Runs test film studios." }
    ]
  },
  {
    id: "book",
    label: "图书",
    english: "Book",
    companies: [
      { rank: 1, name: "Test Page Co", ticker: "TPAG", country: "USA", about: "Makes test books." },
      { rank: 2, name: "Test Read Co", ticker: "TRED", country: "UK", about: "Sells test books." }
    ]
  },
  {
    id: "magazine",
    label: "杂志",
    english: "Magazine",
    companies: [
      { rank: 1, name: "Test Cover Co", ticker: "TCOV", country: "USA", about: "Makes test magazines." },
      { rank: 2, name: "Test Issue Co", ticker: "TISS", country: "UK", about: "Sells test magazines." }
    ]
  },
  {
    id: "esport",
    label: "电竞",
    english: "E-sport",
    companies: [
      { rank: 1, name: "Test Arena Co", ticker: "TARN", country: "Korea", about: "Runs test e-sport matches." },
      { rank: 2, name: "Test Team Co", ticker: "TTEM", country: "USA", about: "Runs test e-sport teams." }
    ]
  },
  {
    id: "sport",
    label: "体育",
    english: "Sport",
    companies: [
      { rank: 1, name: "Test Ball Co", ticker: "TBAL", country: "USA", about: "Runs test sports teams." },
      { rank: 2, name: "Test Field Co", ticker: "TFLD", country: "UK", about: "Runs test sports events." }
    ]
  },
  {
    id: "gambling",
    label: "博彩",
    english: "Gambling",
    companies: [
      { rank: 1, name: "Test Bet Co", ticker: "TBET", country: "USA", about: "Runs test betting." },
      { rank: 2, name: "Test Casino Co", ticker: "TCNO", country: "USA", about: "Runs test casinos." }
    ]
  },
  {
    id: "sex",
    label: "成人",
    english: "Sex",
    companies: [
      { rank: 1, name: "Test Adult Co", ticker: "TADT", country: "USA", about: "Runs test adult entertainment." },
      { rank: 2, name: "Test Night Co", ticker: "TNGT", country: "USA", about: "Runs test adult shows." }
    ]
  },
  {
    id: "music",
    label: "音乐",
    english: "Music",
    companies: [
      { rank: 1, name: "Test Song Co", ticker: "TSNG", country: "USA", about: "Makes test songs." },
      { rank: 2, name: "Test Band Co", ticker: "TBND", country: "UK", about: "Runs test music groups." }
    ]
  },
  {
    id: "luxury-collection",
    label: "奢侈品",
    english: "Luxury collection",
    companies: [
      { rank: 1, name: "Test Luxe Co", ticker: "TLUX", country: "France", about: "Sells a test luxury collection." },
      { rank: 2, name: "Test Jewel Co", ticker: "TJWL", country: "Italy", about: "Makes test luxury jewelry." }
    ]
  },
  {
    id: "quants",
    label: "量化",
    english: "Quants",
    companies: [
      { rank: 1, name: "Test Quant Co", ticker: "TQNT", country: "USA", about: "Builds test trading math." },
      { rank: 2, name: "Test Signal Co", ticker: "TSIG", country: "USA", about: "Runs test number models." }
    ]
  },
  {
    id: "finance-bro",
    label: "金融",
    english: "Finance bros",
    companies: [
      { rank: 1, name: "Test Suit Co", ticker: "TSUT", country: "USA", about: "Works at a test bank." },
      { rank: 2, name: "Test Deal Co", ticker: "TDEA", country: "USA", about: "Works on test company deals." }
    ]
  },
  {
    id: "baby-product",
    label: "婴儿用品",
    english: "Baby product",
    companies: [
      { rank: 1, name: "Test Baby Goods", ticker: "TBGD", country: "USA", about: "Makes test baby products." },
      { rank: 2, name: "Test Diaper Co", ticker: "TDPR", country: "Japan", about: "Makes test diapers." }
    ]
  },
  {
    id: "feminine-product",
    label: "女性用品",
    english: "Feminine product",
    companies: [
      { rank: 1, name: "Test Care Co", ticker: "TCRR", country: "USA", about: "Makes test care products." },
      { rank: 2, name: "Test Soft Co", ticker: "TSFT", country: "Japan", about: "Makes test feminine products." }
    ]
  },
  {
    id: "general-education",
    label: "普通教育",
    english: "General education",
    companies: [
      { rank: 1, name: "Test School Co", ticker: "TSCH", country: "USA", about: "Runs test schools." },
      { rank: 2, name: "Test Book Co", ticker: "TBOK", country: "UK", about: "Makes test school books." }
    ]
  },
  {
    id: "bookstore",
    label: "书店",
    english: "Bookstore",
    companies: [
      { rank: 1, name: "Test Shelf Co", ticker: "TSHF", country: "USA", about: "Runs test bookstores." },
      { rank: 2, name: "Test Corner Co", ticker: "TCRN", country: "UK", about: "Sells test books in a shop." }
    ]
  },
  {
    id: "cram-school",
    label: "补习班",
    english: "Cram school",
    companies: [
      { rank: 1, name: "Test Cram Co", ticker: "TCRM", country: "Korea", about: "Runs test cram schools." },
      { rank: 2, name: "Test Tutor Co", ticker: "TTUT", country: "Japan", about: "Runs test tutoring classes." }
    ]
  }
];
