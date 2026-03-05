
import React, { useState, useRef, useEffect, useMemo } from 'react';
import { 
  MoreVertical, 
  Filter, 
  X, 
  Search,
  Check,
  XCircle,
  ChevronDown,
  Trash2,
  Pencil
} from 'lucide-react';
import { Product } from '../types';
import { 
  MARGIN_PROFILES_POLAND, 
  MARGIN_PROFILES_EXPORT, 
  LOCK_PROFILES,
  GROUPS,
  SUPPLIERS
} from '../constants';

interface Props {
  products: Product[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onUpdateProduct: (id: string, updates: Partial<Product>) => void;
  onDeleteProduct: (id: string) => void;
  onDeleteSelected: () => void;
  allSelected: boolean;
}

const EditButton: React.FC<{ onClick: () => void, isEdited?: boolean }> = ({ onClick, isEdited }) => (
  <button 
    onClick={(e) => { e.stopPropagation(); onClick(); }}
    className={`mt-0.5 p-1 rounded-md border transition-all flex-shrink-0 shadow-sm ${
      isEdited 
        ? 'bg-red-100 border-red-300 text-red-700 hover:bg-red-200' 
        : 'bg-emerald-100 border-emerald-200 text-action-green hover:bg-emerald-200'
    }`}
    title="Edytuj"
  >
    <Pencil size={12} strokeWidth={2.5} />
  </button>
);

const EditableCell: React.FC<{
  field: string;
  isEdited?: boolean;
  value: string;
  onSave: (newValue: string) => void;
  className?: string;
  textClassName?: string;
  placeholder?: string;
}> = ({ field, isEdited, value, onSave, className, textClassName, placeholder }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [currentValue, setCurrentValue] = useState(value);

  if (isEditing) {
    return (
      <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-xl border-2 border-action-green z-[100] absolute left-0 right-0 top-0 min-w-[220px]">
        <textarea
          autoFocus
          rows={3}
          placeholder={placeholder}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-action-green/20 focus:border-action-green bg-white text-black font-medium resize-none shadow-inner"
          value={currentValue}
          onChange={(e) => setCurrentValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onSave(currentValue);
              setIsEditing(false);
            }
            if (e.key === 'Escape') {
              setCurrentValue(value);
              setIsEditing(false);
            }
          }}
        />
        <div className="flex flex-col space-y-2">
          <button onClick={() => { onSave(currentValue); setIsEditing(false); }} className="text-white bg-action-green hover:bg-emerald-700 p-2 rounded-md shadow-sm transition-colors"><Check size={18} strokeWidth={3} /></button>
          <button onClick={() => { setCurrentValue(value); setIsEditing(false); }} className="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 p-2 rounded-md transition-colors"><XCircle size={18} /></button>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start justify-between group/cell py-1 px-1 rounded hover:bg-emerald-50/50 transition-colors relative min-h-[40px] ${className || ''}`}>
      <span className={`whitespace-normal break-words mr-2 flex-1 leading-tight self-center ${textClassName || 'text-sm text-gray-700'}`}>
        {value || <span className="text-gray-300 italic">Brak danych</span>}
      </span>
      <EditButton onClick={() => setIsEditing(true)} isEdited={isEdited} />
    </div>
  );
};

const EditableSelectCell: React.FC<{
  field: string;
  isEdited?: boolean;
  value: string;
  options: string[];
  onSave: (newValue: string) => void;
  className?: string;
  textClassName?: string;
}> = ({ field, isEdited, value, options, onSave, className, textClassName }) => {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <div className="z-[100] absolute left-0 right-0 top-0 bg-white shadow-xl border-2 border-action-green rounded-md p-1 min-w-[120px]">
        <select 
          autoFocus
          className="w-full p-2 text-sm border-none outline-none bg-white text-black font-semibold"
          value={value}
          onChange={(e) => { onSave(e.target.value); setIsEditing(false); }}
          onBlur={() => setIsEditing(false)}
        >
          <option value="">Wybierz...</option>
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
      </div>
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)}
      className={`flex items-center justify-between group/cell py-2 px-1 rounded hover:bg-emerald-50/50 transition-colors cursor-pointer relative min-h-[40px] ${className || ''}`}
    >
      <span className={`text-sm font-semibold truncate pr-1 ${textClassName || 'text-gray-700'}`}>{value || '---'}</span>
      <div className={`flex items-center ml-1 space-x-1 p-1 rounded border transition-all shadow-sm ${
        isEdited ? 'bg-red-100 border-red-300 text-red-700' : 'bg-emerald-100 border-emerald-200 text-action-green'
      }`}>
        <Pencil size={12} strokeWidth={2.5} />
        <ChevronDown size={12} className="text-gray-400" />
      </div>
    </div>
  );
};

const EditableGroupSearchCell: React.FC<{
  field: string;
  isEdited?: boolean;
  value: string;
  onSave: (newValue: string) => void;
  className?: string;
}> = ({ field, isEdited, value, onSave, className }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsEditing(false);
      }
    };
    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isEditing]);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return GROUPS.filter(g => 
      g.id.toLowerCase().includes(s) || 
      g.name.toLowerCase().includes(s) ||
      g.subgroup.toLowerCase().includes(s)
    );
  }, [search]);

  if (isEditing) {
    return (
      <div ref={dropdownRef} className="z-[100] absolute left-0 top-0 bg-white shadow-2xl border-2 border-action-green rounded-md flex flex-col w-[600px] overflow-hidden -translate-x-1/2 left-1/2">
        <div className="p-3 bg-[#f8f9fa] border-b border-gray-200">
           <div className="flex items-center space-x-3">
             <div className="text-sm font-bold text-gray-700">Znajdź grupę</div>
             <div className="relative flex-1">
               <input 
                 autoFocus
                 type="text"
                 className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded outline-none focus:ring-1 focus:ring-action-green bg-white text-black"
                 placeholder="Szukaj w Id, Grupie lub Podgrupie..."
                 value={search}
                 onChange={e => setSearch(e.target.value)}
               />
               <Search className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
             </div>
           </div>
        </div>
        
        <div className="max-h-64 flex flex-col overflow-hidden">
           <div className="grid grid-cols-[100px_1fr_1fr] bg-[#e9ecef] border-b border-gray-300 text-[10px] font-bold text-gray-600 uppercase divide-x divide-gray-300">
              <div className="px-2 py-1.5">Id grupy</div>
              <div className="px-2 py-1.5">Grupa</div>
              <div className="px-2 py-1.5">Podgrupa</div>
           </div>
           <div className="overflow-y-auto custom-scrollbar bg-white">
              {filtered.map(g => (
                <div 
                  key={g.id}
                  onClick={() => { onSave(g.id); setIsEditing(false); }}
                  className={`grid grid-cols-[100px_1fr_1fr] hover:bg-blue-600 hover:text-white cursor-pointer border-b border-gray-50 last:border-0 items-center group/item divide-x divide-gray-100 ${value === g.id ? 'bg-blue-50' : ''}`}
                >
                  <div className={`px-2 py-1.5 text-xs font-bold ${value === g.id ? 'text-blue-700 group-hover/item:text-white' : 'text-gray-900 group-hover/item:text-white'}`}>{g.id}</div>
                  <div className="px-2 py-1.5 text-xs truncate text-gray-400 group-hover/item:text-blue-100">{g.name}</div>
                  <div className="px-2 py-1.5 text-xs truncate text-gray-400 group-hover/item:text-blue-100">{g.subgroup}</div>
                </div>
              ))}
              {filtered.length === 0 && <div className="p-8 text-center text-gray-400 text-sm">Brak wyników</div>}
           </div>
        </div>
        
        <div className="p-2 bg-[#f8f9fa] border-t border-gray-200 flex justify-end space-x-2">
            <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-xs border border-gray-300 bg-white rounded font-medium hover:bg-gray-50 transition-colors">Anuluj</button>
            <button disabled={!search && !value} onClick={() => setIsEditing(false)} className="px-3 py-1 text-xs bg-[#e9ecef] border border-gray-300 rounded font-medium disabled:opacity-50">Zastosuj</button>
        </div>
      </div>
    );
  }

  return (
    <div 
      onClick={() => setIsEditing(true)}
      className={`flex items-center justify-between group/cell py-2 px-1 rounded hover:bg-emerald-50/50 transition-colors cursor-pointer relative min-h-[40px] ${className || ''}`}
    >
      <span className="text-sm font-bold text-gray-700 truncate pr-1">{value || '---'}</span>
      <div className={`flex items-center ml-1 space-x-1 p-1 rounded border transition-all shadow-sm ${
        isEdited ? 'bg-red-100 border-red-300 text-red-700' : 'bg-emerald-100 border-emerald-200 text-action-green'
      }`}>
        <Pencil size={12} strokeWidth={2.5} />
        <ChevronDown size={12} className="text-gray-400" />
      </div>
    </div>
  );
};

const EditableSupplierSearchCell: React.FC<{
  isEdited?: boolean;
  value: string;
  onSave: (id: string, name: string) => void;
  className?: string;
  allowMany?: boolean;
  label?: string;
}> = ({ isEdited, value, onSave, className, allowMany = true, label = 'Znajdź dostawcę' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [search, setSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsEditing(false);
      }
    };
    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isEditing]);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return SUPPLIERS.filter(sup => 
      sup.id.toLowerCase().includes(s) || 
      sup.name.toLowerCase().includes(s)
    );
  }, [search]);

  if (isEditing) {
    return (
      <div ref={dropdownRef} className="z-[100] absolute left-0 top-0 bg-white shadow-2xl border-2 border-action-green rounded-md flex flex-col w-[400px] overflow-hidden">
        <div className="p-3 bg-[#f8f9fa] border-b border-gray-200">
           <div className="flex items-center space-x-3">
             <div className="text-sm font-bold text-gray-700">{label}</div>
             <div className="relative flex-1">
               <input 
                 autoFocus
                 type="text"
                 className="w-full px-2 py-1.5 text-sm border border-gray-300 rounded outline-none focus:ring-1 focus:ring-action-green bg-white text-black"
                 placeholder="Szukaj po ID lub Nazwie..."
                 value={search}
                 onChange={e => setSearch(e.target.value)}
               />
               <Search className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
             </div>
           </div>
        </div>
        
        <div className="max-h-64 flex flex-col overflow-hidden">
           <div className="grid grid-cols-[100px_1fr] bg-[#e9ecef] border-b border-gray-300 text-[10px] font-bold text-gray-600 uppercase divide-x divide-gray-300">
              <div className="px-2 py-1.5">ID</div>
              <div className="px-2 py-1.5">Nazwa firmy</div>
           </div>
           <div className="overflow-y-auto custom-scrollbar bg-white">
              {allowMany && (
                <div 
                  onClick={() => { onSave('', ''); setIsEditing(false); }}
                  className="px-2 py-2 text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 cursor-pointer border-b border-emerald-100 flex items-center justify-between"
                >
                  <span>Wielu dostawców - Tak</span>
                  <Check size={14} />
                </div>
              )}
              {filtered.map(sup => (
                <div 
                  key={sup.id}
                  onClick={() => { onSave(sup.id, sup.name); setIsEditing(false); }}
                  className={`grid grid-cols-[100px_1fr] hover:bg-blue-600 hover:text-white cursor-pointer border-b border-gray-50 last:border-0 items-center group/item divide-x divide-gray-100 ${value === sup.id ? 'bg-blue-50' : ''}`}
                >
                  <div className={`px-2 py-1.5 text-xs font-bold ${value === sup.id ? 'text-blue-700 group-hover/item:text-white' : 'text-gray-900 group-hover/item:text-white'}`}>{sup.id}</div>
                  <div className="px-2 py-1.5 text-xs truncate text-gray-500 group-hover/item:text-blue-100">{sup.name}</div>
                </div>
              ))}
              {filtered.length === 0 && <div className="p-8 text-center text-gray-400 text-sm">Brak wyników</div>}
           </div>
        </div>
        
        <div className="p-2 bg-[#f8f9fa] border-t border-gray-200 flex justify-end space-x-2">
            <button onClick={() => setIsEditing(false)} className="px-3 py-1 text-xs border border-gray-300 bg-white rounded font-medium hover:bg-gray-50 transition-colors">Anuluj</button>
        </div>
      </div>
    );
  }

  const currentSupplier = SUPPLIERS.find(s => s.id === value);

  return (
    <div 
      onClick={() => setIsEditing(true)}
      className={`flex flex-col group/cell py-2 px-1 rounded hover:bg-emerald-50/50 transition-colors cursor-pointer relative min-h-[40px] ${className || ''}`}
    >
      <div className="flex items-center justify-between w-full">
        <div className="flex items-center">
          <span className="text-[10px] font-bold text-gray-400 mr-1">ID:</span>
          <span className="text-sm font-bold text-gray-900">{value || '---'}</span>
        </div>
        <div className={`flex items-center ml-1 space-x-1 p-1 rounded border transition-all shadow-sm ${
          isEdited ? 'bg-red-100 border-red-300 text-red-700' : 'bg-emerald-100 border-emerald-200 text-action-green'
        }`}>
          <Pencil size={12} strokeWidth={2.5} />
          <ChevronDown size={12} className="text-gray-400" />
        </div>
      </div>
      <div className="text-[10px] text-gray-500 truncate font-medium mt-0.5">
        {currentSupplier?.name || (value === '' && allowMany ? 'Wielu dostawców' : '---')}
      </div>
    </div>
  );
};

const ProductTable: React.FC<Props> = ({ 
  products, 
  onToggleSelect, 
  onToggleSelectAll, 
  onUpdateProduct, 
  onDeleteProduct,
  onDeleteSelected,
  allSelected 
}) => {
  const selectedCount = products.filter(p => p.selected).length;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col flex-1 min-h-0">
      <div className="p-3 border-b border-gray-100 flex flex-col md:flex-row md:items-center gap-3 bg-gray-50/30">
        <div className="relative flex-1">
          <input 
            type="text" 
            placeholder="Szukaj po EAN, Nazwie, ActionId..." 
            className="w-full pl-4 pr-10 py-1.5 bg-white border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-action-green"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
        </div>
        <div className="flex items-center space-x-2">
          <button className="flex items-center px-3 py-1.5 bg-action-green text-white rounded-md text-xs font-semibold shadow-sm hover:bg-emerald-700 transition-colors">
            <Filter size={14} className="mr-2" /> Filtry
          </button>
          <button className="flex items-center px-3 py-1.5 text-gray-500 hover:bg-gray-100 rounded-md text-xs font-medium border border-gray-200 transition-colors">
            <X size={14} className="mr-1" /> Wyczyść
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto custom-scrollbar relative">
        <table className="w-full text-left text-sm border-collapse min-w-[3000px] table-fixed">
          <thead className="bg-gray-100 text-gray-600 font-bold uppercase tracking-wider text-[10px] border-b border-gray-200 sticky top-0 z-30">
            <tr className="divide-x divide-gray-200">
              <th className="px-3 py-3 w-12 sticky left-0 bg-gray-100 z-40 border-r border-gray-200 shadow-[2px_0_5px_rgba(0,0,0,0.05)]">
                <div className="flex justify-center"><input type="checkbox" checked={allSelected} onChange={onToggleSelectAll} className="rounded border-gray-300 text-action-green w-4 h-4 cursor-pointer" /></div>
              </th>
              <th className="px-3 py-3 w-[160px]">EAN</th>
              <th className="px-3 py-3 w-[160px]">ActionId</th>
              <th className="px-3 py-3 w-[180px] text-center font-bold text-gray-900 bg-emerald-50/30 text-[12px]">Indeks sklonowany (Numer pozycji)</th>
              <th className="px-3 py-3 w-[350px]">Nazwa produktu</th>
              <th className="px-2 py-3 w-[120px] text-center whitespace-normal leading-tight font-bold text-action-green">Wielu dostawców?</th>
              <th className="px-3 py-3 w-[240px] whitespace-normal leading-tight">Id. dostawcy na wyłączność (Nazwa firmy)</th>
              <th className="px-3 py-3 w-[240px] whitespace-normal leading-tight bg-orange-50/30">Wykluczony dostawca (Nazwa firmy)</th>
              <th className="px-3 py-3 w-[180px] whitespace-normal leading-tight">Profil marżowy Cena Polska</th>
              <th className="px-3 py-3 w-[180px] whitespace-normal leading-tight">Profil marżowy Cena Eksport</th>
              <th className="px-3 py-3 w-[150px]">GroupId</th>
              <th className="px-2 py-3 w-[60px] text-center">DROP</th>
              <th className="px-2 py-3 w-[60px] text-center">VPM</th>
              <th className="px-2 py-3 w-[70px] text-center">Iserwis</th>
              <th className="px-2 py-3 w-[70px] text-center">Export</th>
              <th className="px-3 py-3 w-[100px] text-center whitespace-normal leading-tight">Zablokowany do sprzedaży?</th>
              <th className="px-3 py-3 w-[180px] whitespace-normal leading-tight">Id profilu blokady cenowej</th>
              <th className="px-3 py-3 w-24 sticky right-0 bg-gray-100 z-30 shadow-[-2px_0_5px_rgba(0,0,0,0.05)] border-l border-gray-200 text-center">Akcje</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-blue-50/40 transition-colors group divide-x divide-gray-100 odd:bg-white even:bg-gray-50/20">
                <td className="px-3 py-2 sticky left-0 bg-inherit group-hover:bg-blue-50/40 z-20 border-r border-gray-200 shadow-[2px_0_5px_rgba(0,0,0,0.02)]">
                  <div className="flex justify-center"><input type="checkbox" checked={product.selected} onChange={() => onToggleSelect(product.id)} className="rounded border-gray-300 text-action-green w-4 h-4 cursor-pointer" /></div>
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableCell field="ean" isEdited={product.editedFields?.includes('ean')} value={product.ean} textClassName="text-black font-medium text-sm" onSave={(v) => onUpdateProduct(product.id, { ean: v })} />
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableCell field="partNumber" isEdited={product.editedFields?.includes('partNumber')} value={product.partNumber} onSave={(v) => onUpdateProduct(product.id, { partNumber: v })} textClassName="text-gray-500 text-sm font-medium" />
                </td>
                <td className="px-3 py-2 relative align-top bg-emerald-50/10">
                   <EditableCell 
                    field="indeksSklonowany" 
                    isEdited={product.editedFields?.includes('indeksSklonowany')} 
                    value={product.indeksSklonowany} 
                    onSave={(v) => onUpdateProduct(product.id, { indeksSklonowany: v })} 
                    textClassName="text-black font-extrabold text-sm font-mono tracking-tighter" 
                    placeholder="Wprowadź indeks..."
                   />
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableCell field="nazwa" isEdited={product.editedFields?.includes('nazwa')} value={product.nazwa} onSave={(v) => onUpdateProduct(product.id, { nazwa: v })} textClassName="font-semibold text-gray-800 text-sm" />
                </td>
                <td className="px-2 py-3 text-center align-top relative min-h-[40px]">
                   <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold shadow-sm border ${
                     product.wylaczonyZWyboru === 'Tak' ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-gray-50 border-gray-200 text-gray-400'
                   }`}>
                     {product.wylaczonyZWyboru}
                   </span>
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableSupplierSearchCell 
                    isEdited={product.editedFields?.includes('idDostawcyWylacznosc')} 
                    value={product.idDostawcyWylacznosc} 
                    onSave={(id, name) => onUpdateProduct(product.id, { idDostawcyWylacznosc: id, nazwaDostawcyWylacznosc: name })} 
                  />
                </td>
                <td className="px-3 py-2 relative align-top bg-orange-50/10">
                  <EditableSupplierSearchCell 
                    isEdited={product.editedFields?.includes('idDostawcyWykluczony')} 
                    value={product.idDostawcyWykluczony} 
                    allowMany={false}
                    label="Znajdź dostawcę do wykluczenia"
                    onSave={(id, name) => onUpdateProduct(product.id, { idDostawcyWykluczony: id, nazwaDostawcyWykluczony: name })} 
                  />
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableSelectCell field="profilMarzowyPolska" isEdited={product.editedFields?.includes('profilMarzowyPolska')} value={product.profilMarzowyPolska} options={MARGIN_PROFILES_POLAND} onSave={(v) => onUpdateProduct(product.id, { profilMarzowyPolska: v })} />
                </td>
                <td className="px-3 py-2 relative align-top">
                  <EditableSelectCell field="profilMarzowyEksport" isEdited={product.editedFields?.includes('profilMarzowyEksport')} value={product.profilMarzowyEksport} options={MARGIN_PROFILES_EXPORT} onSave={(v) => onUpdateProduct(product.id, { profilMarzowyEksport: v })} />
                </td>
                <td className="px-3 py-2 relative align-top">
                   <EditableGroupSearchCell field="groupId" isEdited={product.editedFields?.includes('groupId')} value={product.groupId} onSave={(v) => onUpdateProduct(product.id, { groupId: v })} />
                </td>
                <td className="px-2 py-3 text-center align-top relative">
                   <input type="checkbox" checked={product.drop === 'Tak'} onChange={(e) => onUpdateProduct(product.id, { drop: e.target.checked ? 'Tak' : 'Nie' })} className={`w-5 h-5 rounded cursor-pointer ${product.editedFields?.includes('drop') ? 'text-red-700 ring-2 ring-red-300' : 'text-action-green'}`} />
                </td>
                <td className="px-2 py-3 text-center align-top relative">
                   <input type="checkbox" checked={product.vpm === 'Tak'} onChange={(e) => onUpdateProduct(product.id, { vpm: e.target.checked ? 'Tak' : 'Nie' })} className={`w-5 h-5 rounded cursor-pointer ${product.editedFields?.includes('vpm') ? 'text-red-700 ring-2 ring-red-300' : 'text-action-green'}`} />
                </td>
                <td className="px-2 py-3 text-center align-top relative">
                   <input type="checkbox" checked={product.iserwis === 'Tak'} onChange={(e) => onUpdateProduct(product.id, { iserwis: e.target.checked ? 'Tak' : 'Nie' })} className={`w-5 h-5 rounded cursor-pointer ${product.editedFields?.includes('iserwis') ? 'text-red-700 ring-2 ring-red-300' : 'text-action-green'}`} />
                </td>
                <td className="px-2 py-3 text-center align-top relative">
                   <input type="checkbox" checked={product.export === 'Tak'} onChange={(e) => onUpdateProduct(product.id, { export: e.target.checked ? 'Tak' : 'Nie' })} className={`w-5 h-5 rounded cursor-pointer ${product.editedFields?.includes('export') ? 'text-red-700 ring-2 ring-red-300' : 'text-action-green'}`} />
                </td>
                <td className="px-2 py-3 text-center align-top relative">
                   <input type="checkbox" checked={product.zablokowanyDoSprzedazy === 'Tak'} onChange={(e) => onUpdateProduct(product.id, { zablokowanyDoSprzedazy: e.target.checked ? 'Tak' : 'Nie' })} className={`w-5 h-5 rounded cursor-pointer ${product.editedFields?.includes('zablokowanyDoSprzedazy') ? 'text-red-700 ring-2 ring-red-300' : 'text-action-green'}`} />
                </td>
                <td className="px-3 py-2 relative align-top">
                   <EditableSelectCell field="idProfiluBlokady" isEdited={product.editedFields?.includes('idProfiluBlokady')} value={product.idProfiluBlokady} options={LOCK_PROFILES} onSave={(v) => onUpdateProduct(product.id, { idProfiluBlokady: v })} />
                </td>
                <td className="px-3 py-2 sticky right-0 bg-inherit group-hover:bg-blue-50/40 z-20 border-l border-gray-200 shadow-[-2px_0_5px_rgba(0,0,0,0.02)] flex items-center justify-center space-x-3">
                  <button 
                    onClick={(e) => { e.stopPropagation(); onDeleteProduct(product.id); }}
                    className="p-2 rounded-lg bg-red-50 text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm border border-red-100"
                    title="Usuń produkt"
                  >
                    <Trash2 size={12} />
                  </button>
                  <button className="p-2 rounded-lg bg-gray-50 text-gray-400 hover:bg-gray-200 hover:text-gray-700 transition-all shadow-sm border border-gray-200">
                    <MoreVertical size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-3 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center bg-gray-50 shadow-[0_-2px_10px_rgba(0,0,0,0.03)] flex-shrink-0 gap-3">
        <div className="flex items-center space-x-4">
          <div className="text-[11px] text-gray-500">Wyświetlono <span className="font-bold text-gray-700">{products.length}</span> pozycji</div>
          {selectedCount > 0 && (
            <button 
              onClick={onDeleteSelected}
              className="flex items-center px-3 py-1 bg-red-50 text-red-600 border border-red-100 rounded text-[11px] font-bold hover:bg-red-100 transition-colors shadow-sm"
            >
              <Trash2 size={14} className="mr-1.5" />
              Usuń zaznaczone ({selectedCount})
            </button>
          )}
        </div>
        
        <div className="flex items-center space-x-1">
          <button className="w-8 h-8 flex items-center justify-center rounded bg-action-green text-white text-xs font-bold shadow-sm">1</button>
          <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white border border-transparent hover:border-gray-300 text-gray-600 text-xs transition-all">2</button>
          <span className="px-1 text-gray-400 text-xs">...</span>
          <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-white border border-transparent hover:border-gray-300 text-gray-600 text-xs transition-all">10</button>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
