
import { Product } from './types';

export const MARGIN_PROFILES_POLAND = [
  'Profil_Polska_Ogólny',
  'Profil_AW_Narzędzia_Polska',
  'Profil_zaniżacze'
];

export const MARGIN_PROFILES_EXPORT = [
  'Profil_Eksport_Ogólny',
  'Profil_AW_Narzędzia_Eksport',
  'Profil_zaniżacze_Eksport'
];

export const LOCK_PROFILES = [
  'Blokada 5%',
  'Blokada 10%',
  'Blokada 15%'
];

export const SUPPLIERS = [
  { id: '84322', name: 'AB S.A.' },
  { id: '98444', name: 'ALSO Polska Sp. z o.o.' },
  { id: '12055', name: 'Tech Data Polska' },
  { id: '33491', name: 'Ingram Micro Sp. z o.o.' },
  { id: '77210', name: 'Action S.A.' },
  { id: '55533', name: 'Asus Polska Sp. z o.o.' },
  { id: '11223', name: 'iSource Distribution' },
  { id: '44221', name: 'Logitech Europe S.A.' },
];

export const GROUPS = [
  { id: 'ADA-ADA', name: '.Adaptery, przejściówki', subgroup: '.Adaptery, przejściówki (Grupa wyłączona)' },
  { id: 'ADE-ADE', name: 'AKUMULATORY DO ELEKTRONARZĘDZI', subgroup: 'AKUMULATORY DO ELEKTRONARZĘDZI' },
  { id: 'ADE-LAA', name: 'AKUMULATORY DO ELEKTRONARZĘDZI', subgroup: 'ŁADOWARKI DO AKUMULUTORÓW' },
  { id: 'ADE-LDA', name: 'AKUMULATORY DO ELEKTRONARZĘDZI', subgroup: 'ŁADOWARKI DO AKUMULUTORÓW' },
  { id: 'ADE-XXX', name: 'AKUMULATORY DO ELEKTRONARZĘDZI', subgroup: '.ZAMÓWIENIA SPECJALNE' },
  { id: 'ADI-KAP', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'KAPODASTER' },
  { id: 'ADI-KOS', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'KOSTKI' },
  { id: 'ADI-MET', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'METRONOMY I TUNERY' },
  { id: 'ADI-PAS', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'PASY GITAROWE' },
  { id: 'ADI-POK', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'POKROWCE' },
  { id: 'ADI-STA', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'STATYWY' },
  { id: 'ADI-STO', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'STROIKI' },
  { id: 'ADI-STR', name: 'AKCESORIA DO INSTRUMENTÓW', subgroup: 'STRUNY' },
  { id: 'ADO-BAK', name: 'DODATKI', subgroup: 'BAKALIE I OWOCE' },
  { id: 'ADO-SWA', name: 'DODATKI', subgroup: 'DODATKI SYPKIE' },
  { id: 'AEU-PDS', name: 'ERGONOMIA UŻYTKOWANIA', subgroup: 'PODKŁADKI DO SIEDZENIA' },
  { id: 'AGD-BDO', name: 'AGD WOLNOSTOJĄCE', subgroup: 'BDO' },
  { id: 'COM-LAP', name: 'KOMPUTERY', subgroup: 'LAPTOPY' },
  { id: 'TEL-IPH', name: 'TELEFONY', subgroup: 'IPHONE' },
];

const generateRandomEAN = () => Math.floor(Math.random() * 9000000000000 + 1000000000000).toString();
const generateSKU = (suffix: string) => `WLONONWCR${suffix.toUpperCase()}`;
const generateSklonowany = (index: number) => `PERLOGKAM${String(index + 10).padStart(4, '0')}`;

const suffixes = [
  "OWOC", "LXZ", "MPI1", "BIY6", "AROB", "BWXT", "CRH1", "BPE1", "CRGP", "XQW2",
  "ZPL9", "MNB0", "KJH4", "VFR3", "GTB5", "HYN6", "UJM7", "IKL8", "OPR0", "WAS1",
  "EDC2", "RFV3", "TGB4", "YHN5", "UJM6", "IKL7", "AZS8", "XDC9", "FVB0", "GNH1",
  "HJM2", "KLO3", "PQR4", "STV5", "WXY6", "ZAB7", "CDE8", "FGH9", "JKL0", "MNO1",
  "PRS2", "TUV3", "WXY4", "ZAB5", "CDE6", "FGH7", "IJK8", "LMN9", "OPQ0", "RST1",
  "UVW2", "XYZ3", "ABC4", "DEF5"
];

const productNames = [
  "Prowadnice teleskopowe 1 poziomowe BOSCH HEZ638070",
  "Sokowirówka ADLER AD 4128",
  "Laptop ASUS Zenbook 14 OLED UX3402",
  "Smartfon Apple iPhone 15 128GB Black",
  "Dysk SSD Samsung 990 Pro 2TB",
  "Klawiatura Mechaniczna Keychron K2",
  "Monitor Dell UltraSharp U2723QE",
  "Słuchawki Sony WH-1000XM5",
  "Myszka Apple Magic Mouse",
  "Zasilacz be quiet! Straight Power 11",
  "Płyta główna ASUS ROG STRIX B550-F",
  "Procesor AMD Ryzen 7 5800X",
  "Kamera Logitech C922 Pro",
  "Mikrofon Shure SM7B",
  "Router ASUS RT-AX88U",
  "Tablet graficzny Wacom Intuos Pro",
  "Głośniki Edifier R1280DB",
  "Obudowa Fractal Design Meshify 2",
  "Chłodzenie Noctua NH-D15",
  "Pamięć RAM Corsair Vengeance 32GB",
  "Karta sieciowa TP-Link Archer TX3000E",
  "Pendrive SanDisk Extreme Pro 128GB",
  "Karta dźwiękowa Creative Sound BlasterX G6",
  "Smartwatch Samsung Galaxy Watch 6"
];

const createProduct = (index: number, suffix: string): Product => {
  const supplierId = index % 4 === 0 ? SUPPLIERS[index % SUPPLIERS.length].id : "";
  const supplierName = supplierId ? SUPPLIERS[index % SUPPLIERS.length].name : "";
  
  const excludedId = index % 7 === 0 ? SUPPLIERS[(index + 2) % SUPPLIERS.length].id : "";
  const excludedName = excludedId ? SUPPLIERS[(index + 2) % SUPPLIERS.length].name : "";
  
  return {
    id: (50000 + index).toString(),
    pimId: `PIM2026${String(index + 1).padStart(2, '0')}`,
    partNumber: generateSKU(suffix),
    nazwa: productNames[index % productNames.length],
    ean: generateRandomEAN(),
    idDostawcyWylacznosc: supplierId,
    nazwaDostawcyWylacznosc: supplierName,
    idDostawcyWykluczony: excludedId,
    nazwaDostawcyWykluczony: excludedName,
    wylaczonyZWyboru: supplierId ? "Nie" : "Tak",
    profilMarzowyPolska: MARGIN_PROFILES_POLAND[index % MARGIN_PROFILES_POLAND.length],
    profilMarzowyEksport: index % 3 === 0 ? MARGIN_PROFILES_EXPORT[index % MARGIN_PROFILES_EXPORT.length] : "",
    groupId: GROUPS[index % GROUPS.length].id,
    drop: index % 2 === 0 ? "Tak" : "Nie",
    vpm: index % 3 === 0 ? "Tak" : "Nie",
    indeksSklonowany: index % 3 === 0 ? generateSklonowany(index) : "",
    iserwis: index % 5 === 0 ? "Tak" : "Nie",
    export: index % 2 === 0 ? "Tak" : "Nie",
    zablokowanyDoSprzedazy: "Nie",
    actionIdReczne: "",
    idProfiluBlokady: index % 6 === 0 ? LOCK_PROFILES[index % LOCK_PROFILES.length] : ""
  };
};

export const INITIAL_PRODUCTS: Product[] = suffixes.slice(0, 20).map((suffix, index) => createProduct(index, suffix));
export const AVAILABLE_PRODUCTS: Product[] = suffixes.slice(20).map((suffix, index) => createProduct(index + 20, suffix));
