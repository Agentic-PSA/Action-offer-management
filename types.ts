
export interface Product {
  id: string;
  pimId: string;
  partNumber: string;
  nazwa: string;
  ean: string;
  wylaczonyZWyboru: string;
  idDostawcyWylacznosc: string;
  nazwaDostawcyWylacznosc?: string;
  idDostawcyWykluczony: string;
  nazwaDostawcyWykluczony?: string;
  profilMarzowyPolska: string;
  profilMarzowyEksport: string;
  groupId: string;
  drop: string;
  vpm: string;
  indeksSklonowany: string;
  iserwis: string;
  export: string;
  zablokowanyDoSprzedazy: string;
  actionIdReczne: string;
  idProfiluBlokady: string;
  selected?: boolean;
  editedFields?: string[];
}

export interface PricingSettings {
  profilMarzowyPolska: string;
  profilMarzowyEksport: string;
  idProfiluBlokady: string;
  groupId: string;
  idDostawcyWylacznosc: string;
  idDostawcyWykluczony: string;
  actionIdReczne: string;
  drop: boolean;
  vpm: boolean;
  iserwis: boolean;
  export: boolean;
  zablokowanyDoSprzedazy: boolean;
}
