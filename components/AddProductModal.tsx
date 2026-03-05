
import React, { useState, useMemo } from 'react';
import { X, Search, Check, Plus } from 'lucide-react';
import { Product } from '../types';
import { AVAILABLE_PRODUCTS } from '../constants';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (products: Product[]) => void;
  currentProductIds: Set<string>;
}

const AddProductModal: React.FC<Props> = ({ isOpen, onClose, onAdd, currentProductIds }) => {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filteredProducts = useMemo(() => {
    return AVAILABLE_PRODUCTS.filter(p => 
      !currentProductIds.has(p.id) && 
      (p.nazwa.toLowerCase().includes(search.toLowerCase()) || 
       p.partNumber.toLowerCase().includes(search.toLowerCase()) ||
       p.ean.includes(search))
    );
  }, [search, currentProductIds]);

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleAdd = () => {
    const toAdd = AVAILABLE_PRODUCTS.filter(p => selectedIds.has(p.id));
    onAdd(toAdd);
    setSelectedIds(new Set());
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl flex flex-col max-h-[80vh] overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">Dodaj produkty do zestawienia</h2>
            <p className="text-xs text-gray-500">Wybierz produkty z katalogu dostępnego dla Twojego konta</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-4 bg-gray-50 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text"
              placeholder="Szukaj po nazwie, ActionId lub EAN..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-action-green/20 focus:border-action-green outline-none transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
          {filteredProducts.length > 0 ? (
            <div className="space-y-1">
              {filteredProducts.map(product => (
                <div 
                  key={product.id}
                  onClick={() => toggleSelect(product.id)}
                  className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors border ${selectedIds.has(product.id) ? 'bg-emerald-50 border-action-green' : 'hover:bg-gray-50 border-transparent'}`}
                >
                  <div className={`w-5 h-5 rounded border flex items-center justify-center mr-4 transition-colors ${selectedIds.has(product.id) ? 'bg-action-green border-action-green text-white' : 'bg-white border-gray-300'}`}>
                    {selectedIds.has(product.id) && <Check size={12} strokeWidth={3} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-gray-800 truncate">{product.nazwa}</div>
                    <div className="flex space-x-3 text-[10px] text-gray-500 mt-0.5">
                      <span>ActionId: <span className="text-gray-700 font-medium">{product.partNumber}</span></span>
                      <span>EAN: <span className="text-gray-700 font-medium">{product.ean}</span></span>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded">
                    {product.groupId}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-400">
              <Search size={48} className="mb-4 opacity-20" />
              <p className="text-sm">Nie znaleziono produktów spełniających kryteria</p>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="text-sm text-gray-600">
            Wybrano: <span className="font-bold text-action-green">{selectedIds.size}</span> produktów
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
            >
              Anuluj
            </button>
            <button 
              disabled={selectedIds.size === 0}
              onClick={handleAdd}
              className="px-6 py-2 bg-action-green text-white rounded-lg text-sm font-bold shadow-md hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center"
            >
              <Plus size={16} className="mr-2" />
              Dodaj wybrane
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductModal;
