
import React, { useState, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import PricingSettingsForm from './components/PricingSettingsForm';
import ProductTable from './components/ProductTable';
import AddProductModal from './components/AddProductModal';
import { INITIAL_PRODUCTS, SUPPLIERS } from './constants';
import { Product, PricingSettings } from './types';
import { ChevronRight, Plus, ArrowLeft } from 'lucide-react';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(
    () => INITIAL_PRODUCTS.map(p => ({ ...p, selected: false, editedFields: [] }))
  );
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const toggleSelect = (id: string) => {
    setProducts(prev => prev.map(p => 
      p.id === id ? { ...p, selected: !p.selected } : p
    ));
  };

  const toggleSelectAll = () => {
    const allSelected = products.length > 0 && products.every(p => p.selected);
    setProducts(prev => prev.map(p => ({ ...p, selected: !allSelected })));
  };

  const handleUpdateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(p => {
      if (p.id !== id) return p;
      
      const newEditedFields = [...(p.editedFields || [])];
      
      const actualUpdates = { ...updates };
      if ('idDostawcyWylacznosc' in actualUpdates) {
        actualUpdates.wylaczonyZWyboru = actualUpdates.idDostawcyWylacznosc ? 'Nie' : 'Tak';
      }

      Object.keys(actualUpdates).forEach(key => {
        const k = key as keyof Product;
        if (actualUpdates[k] !== undefined && actualUpdates[k] !== p[k] && !newEditedFields.includes(key)) {
          newEditedFields.push(key);
        }
      });

      return { ...p, ...actualUpdates, editedFields: newEditedFields };
    }));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleDeleteSelected = () => {
    setProducts(prev => prev.filter(p => !p.selected));
  };

  const handleApplySettings = (settings: PricingSettings) => {
    setProducts(prev => prev.map(p => {
      if (!p.selected) return p;

      const updates: Partial<Product> = {};
      
      if (settings.profilMarzowyPolska) updates.profilMarzowyPolska = settings.profilMarzowyPolska;
      if (settings.profilMarzowyEksport) updates.profilMarzowyEksport = settings.profilMarzowyEksport;
      if (settings.idProfiluBlokady) updates.idProfiluBlokady = settings.idProfiluBlokady;
      if (settings.groupId) updates.groupId = settings.groupId;
      
      if (settings.idDostawcyWylacznosc) {
        if (settings.idDostawcyWylacznosc === 'MANY') {
          updates.idDostawcyWylacznosc = '';
          updates.nazwaDostawcyWylacznosc = '';
          updates.wylaczonyZWyboru = 'Tak';
        } else {
          updates.idDostawcyWylacznosc = settings.idDostawcyWylacznosc;
          const supplier = SUPPLIERS.find(s => s.id === settings.idDostawcyWylacznosc);
          updates.nazwaDostawcyWylacznosc = supplier?.name || '';
          updates.wylaczonyZWyboru = 'Nie';
        }
      }

      if (settings.idDostawcyWykluczony) {
        updates.idDostawcyWykluczony = settings.idDostawcyWykluczony;
        const supplier = SUPPLIERS.find(s => s.id === settings.idDostawcyWykluczony);
        updates.nazwaDostawcyWykluczony = supplier?.name || '';
      }

      updates.drop = settings.drop ? 'Tak' : 'Nie';
      updates.vpm = settings.vpm ? 'Tak' : 'Nie';
      updates.iserwis = settings.iserwis ? 'Tak' : 'Nie';
      updates.export = settings.export ? 'Tak' : 'Nie';
      updates.zablokowanyDoSprzedazy = settings.zablokowanyDoSprzedazy ? 'Tak' : 'Nie';

      const newEditedFields = [...(p.editedFields || [])];
      Object.keys(updates).forEach(key => {
        const k = key as keyof Product;
        if (updates[k] !== p[k] && !newEditedFields.includes(key)) {
          newEditedFields.push(key);
        }
      });

      return { ...p, ...updates, editedFields: newEditedFields };
    }));
  };

  const allSelected = products.length > 0 && products.every(p => p.selected);

  const handleAddProducts = (newProducts: Product[]) => {
    const productsToAdd = newProducts.map(p => ({ ...p, selected: false, editedFields: [] }));
    setProducts(prev => [...prev, ...productsToAdd]);
  };

  const currentProductIds = useMemo(() => new Set(products.map(p => p.id)), [products]);

  return (
    <div className="flex h-screen bg-[#f3f6f9] overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <Header />
        
        <main className="flex-1 flex flex-col p-6 overflow-hidden">
          <div className="flex-shrink-0">
            <nav className="flex items-center text-[10px] text-gray-400 mb-4 space-x-2">
              <span>Strona Główna</span>
              <ChevronRight size={10} />
              <span className="text-gray-500 font-medium">Produkty</span>
            </nav>

            <div className="mb-4 flex justify-between items-end">
              <div>
                <h1 className="text-xl font-bold text-gray-800">Produkty</h1>
                <p className="text-[11px] text-gray-500 mt-0.5">Zarządzaj ustawieniami i flagami dla asortymentu vendorów</p>
              </div>
              <div className="flex items-center space-x-2">
                <button 
                  className="flex items-center px-4 py-1.5 text-white bg-orange-500 rounded-md text-xs font-semibold hover:bg-orange-600 transition-colors shadow-sm"
                >
                  <ArrowLeft size={14} className="mr-2" />
                  Powrót do filtrów
                </button>
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-action-green text-white px-4 py-1.5 rounded-md text-xs font-semibold shadow-sm hover:bg-emerald-700 transition-colors flex items-center group"
                >
                  <Plus size={16} className="mr-2 group-hover:scale-110 transition-transform" />
                  Dodaj produkt
                </button>
              </div>
            </div>

            <PricingSettingsForm onApply={handleApplySettings} />
          </div>

          <div className="flex-1 min-h-0 flex flex-col">
            <ProductTable 
              products={products} 
              onToggleSelect={toggleSelect} 
              onToggleSelectAll={toggleSelectAll}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onDeleteSelected={handleDeleteSelected}
              allSelected={allSelected}
            />
          </div>
        </main>
      </div>

      <AddProductModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddProducts}
        currentProductIds={currentProductIds}
      />
    </div>
  );
};

export default App;
