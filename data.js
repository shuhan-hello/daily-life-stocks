// Test companies only. Two names in each group, so the buttons can be tried.
// Real top-10 lists come later.
var groups = [
  {
    id: "food",
    label: "食",
    english: "Food",
    companies: [
      { rank: 1, name: "Test Noodle Co", ticker: "TNOD", country: "China", about: "Sells test noodles." },
      { rank: 2, name: "Test Milk Co", ticker: "TMLK", country: "France", about: "Sells test milk." }
    ]
  },
  {
    id: "clothing",
    label: "衣",
    english: "Clothing",
    companies: [
      { rank: 1, name: "Test Shirt Co", ticker: "TSHR", country: "USA", about: "Makes test shirts." },
      { rank: 2, name: "Test Shoe Co", ticker: "TSHO", country: "Italy", about: "Makes test shoes." }
    ]
  },
  {
    id: "housing",
    label: "住",
    english: "Housing",
    companies: [
      { rank: 1, name: "Test Home Co", ticker: "THOM", country: "USA", about: "Builds test homes." },
      { rank: 2, name: "Test Roof Co", ticker: "TROF", country: "Canada", about: "Makes test roofs." }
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
  }
];
