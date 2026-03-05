
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { PricingSettings } from '../types';
import { 
  GROUPS, 
  MARGIN_PROFILES_POLAND, 
  MARGIN_PROFILES_EXPORT, 
  LOCK_PROFILES,
  SUPPLIERS
} from '../constants';

interface Props {
  onApply: (settings: PricingSettings) => void;
}

const PricingSettingsForm: React.FC<Props> = ({ onApply }) => {
  const [formData, setFormData] = useState<PricingSettings>({
    profilMarzowyPolska: '',
    profilMarzowyEksport: '',
    idProfiluBlokady: '',
    groupId: '',
    idDostawcyWylacznosc: '',
    idDostawcyWykluczony: '',
    actionIdReczne: '',
    drop: false,
    vpm: false,
    iserwis: false,
    export: false,
    zablokowanyDoSprzedazy: false,
  });

  const [groupSearch, setGroupSearch] = useState('');
  const [isGroupOpen, setIsGroupOpen] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (groupRef.current && !groupRef.current.contains(event.target as Node)) {
        setIsGroupOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredGroups = useMemo(() => {
    const s = groupSearch.toLowerCase();
    return GROUPS.filter(g => 
      g.id.toLowerCase().includes(s) || 
      g.name.toLowerCase().includes(s) ||
      g.subgroup.toLowerCase().includes(s)
    );
  }, [groupSearch]);

  const handleChange = (field: keyof PricingSettings, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleApply = () => {
    onApply(formData);
  };

  const selectClassName = "w-full appearance-none bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs text-black focus:outline-none focus:ring-1 focus:ring-action-green transition-shadow";

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">Profilowanie oferty</h2>
        <button 
          onClick={handleApply} 
          className="bg-action-green text-white px-6 py-1.5 rounded-md text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-sm"
        >
          Zastosuj dla wybranych
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-x-6 gap-y-4">
        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-bold uppercase">Profil marżowy - Cena Polska</label>
          <div className="relative">
            <select 
              className={selectClassName}
              value={formData.profilMarzowyPolska}
              onChange={(e) => handleChange('profilMarzowyPolska', e.target.value)}
            >
              <option value="">Wybierz...</option>
              {MARGIN_PROFILES_POLAND.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-bold uppercase">Profil marżowy - Cena Eksport</label>
          <div className="relative">
            <select 
              className={selectClassName}
              value={formData.profilMarzowyEksport}
              onChange={(e) => handleChange('profilMarzowyEksport', e.target.value)}
            >
              <option value="">Wybierz...</option>
              {MARGIN_PROFILES_EXPORT.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-bold uppercase">Id profilu blokady</label>
          <div className="relative">
            <select 
              className={selectClassName}
              value={formData.idProfiluBlokady}
              onChange={(e) => handleChange('idProfiluBlokady', e.target.value)}
            >
              <option value="">Wybierz...</option>
              {LOCK_PROFILES.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="space-y-1" ref={groupRef}>
          <label className="text-[10px] text-gray-500 font-bold uppercase">GroupId</label>
          <div className="relative">
            <div 
              onClick={() => setIsGroupOpen(!isGroupOpen)}
              className="w-full bg-white border border-gray-300 rounded-md px-3 py-1.5 text-xs cursor-pointer flex justify-between items-center hover:border-action-green transition-colors"
            >
              <span className={formData.groupId ? 'text-black font-bold' : 'text-gray-400'}>
                {formData.groupId ? `${formData.groupId}` : 'Szukaj...'}
              </span>
              <ChevronDown className={`text-gray-400 transition-transform ${isGroupOpen ? 'rotate-180' : ''}`} size={14} />
            </div>

            {isGroupOpen && (
              <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 rounded-md shadow-2xl z-50 w-[500px] flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-3 bg-[#f8f9fa] border-b border-gray-200">
                  <div className="relative">
                    <input 
                      autoFocus
                      type="text"
                      className="w-full pl-8 pr-4 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-action-green bg-white text-black"
                      placeholder="Szukaj..."
                      value={groupSearch}
                      onChange={(e) => setGroupSearch(e.target.value)}
                    />
                    <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
                  </div>
                </div>
                
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                   <div className="grid grid-cols-[80px_1fr_1fr] bg-[#e9ecef] border-b border-gray-300 text-[10px] font-bold text-gray-600 uppercase divide-x divide-gray-300">
                      <div className="px-2 py-1.5">Id</div>
                      <div className="px-2 py-1.5">Grupa</div>
                      <div className="px-2 py-1.5">Podgrupa</div>
                   </div>
                   <div className="bg-white">
                      {filteredGroups.map(g => (
                        <div 
                          key={g.id}
                          onClick={() => { handleChange('groupId', g.id); setIsGroupOpen(false); }}
                          className={`grid grid-cols-[80px_1fr_1fr] hover:bg-blue-600 hover:text-white cursor-pointer border-b border-gray-100 last:border-0 divide-x divide-gray-100 items-center group text-[11px] ${formData.groupId === g.id ? 'bg-blue-100' : ''}`}
                        >
                          <div className={`px-2 py-1.5 font-bold ${formData.groupId === g.id ? 'text-blue-700 group-hover:text-white' : 'text-gray-900'}`}>{g.id}</div>
                          <div className="px-2 py-1.5 truncate text-gray-500 group-hover:text-blue-100">{g.name}</div>
                          <div className="px-2 py-1.5 truncate text-gray-500 group-hover:text-blue-100">{g.subgroup}</div>
                        </div>
                      ))}
                   </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-bold uppercase">Dostawca na wyłączność</label>
          <div className="relative">
            <select 
              className={selectClassName}
              value={formData.idDostawcyWylacznosc}
              onChange={(e) => handleChange('idDostawcyWylacznosc', e.target.value)}
            >
              <option value="">Wybierz...</option>
              <option value="MANY" className="font-bold text-emerald-700">Wielu dostawców - Tak</option>
              {SUPPLIERS.map(s => <option key={s.id} value={s.id}>{s.id} - {s.name}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] text-gray-500 font-bold uppercase">Wykluczony dostawca</label>
          <div className="relative">
            <select 
              className={selectClassName}
              value={formData.idDostawcyWykluczony}
              onChange={(e) => handleChange('idDostawcyWykluczony', e.target.value)}
            >
              <option value="">Wybierz...</option>
              {SUPPLIERS.map(s => <option key={s.id} value={s.id}>{s.id} - {s.name}</option>)}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
          </div>
        </div>

        <div className="col-span-2 flex flex-wrap items-center gap-x-6 gap-y-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100 mt-auto">
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-action-green focus:ring-action-green cursor-pointer" checked={formData.drop} onChange={(e) => handleChange('drop', e.target.checked)} />
            <span className="text-[11px] text-gray-700 font-medium group-hover:text-action-green transition-colors">DROP</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-action-green focus:ring-action-green cursor-pointer" checked={formData.vpm} onChange={(e) => handleChange('vpm', e.target.checked)} />
            <span className="text-[11px] text-gray-700 font-medium group-hover:text-action-green transition-colors">VPM</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-action-green focus:ring-action-green cursor-pointer" checked={formData.iserwis} onChange={(e) => handleChange('iserwis', e.target.checked)} />
            <span className="text-[11px] text-gray-700 font-medium group-hover:text-action-green transition-colors">I-serwis</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-action-green focus:ring-action-green cursor-pointer" checked={formData.export} onChange={(e) => handleChange('export', e.target.checked)} />
            <span className="text-[11px] text-gray-700 font-medium group-hover:text-action-green transition-colors">Eksport</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer group">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-gray-300 text-action-green focus:ring-action-green cursor-pointer" checked={formData.zablokowanyDoSprzedazy} onChange={(e) => handleChange('zablokowanyDoSprzedazy', e.target.checked)} />
            <span className="text-[11px] text-gray-700 font-medium group-hover:text-action-green transition-colors">Blokada sprzedaży</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default PricingSettingsForm;
