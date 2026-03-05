
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  MessageSquare, 
  Truck, 
  Package, 
  Percent, 
  FileText, 
  BarChart3, 
  ChevronRight,
  UserCircle
} from 'lucide-react';

const SidebarItem: React.FC<{ 
  icon: React.ReactNode; 
  label: string; 
  active?: boolean;
  subItems?: string[];
}> = ({ icon, label, active, subItems }) => (
  <div className="mb-1">
    <div className={`flex items-center px-4 py-2 cursor-pointer transition-colors ${active ? 'bg-gray-100 text-action-green font-semibold' : 'text-gray-600 hover:bg-gray-50'}`}>
      <span className="mr-3">{icon}</span>
      <span className="text-sm flex-1">{label}</span>
      {subItems && <ChevronRight size={14} className="text-gray-400" />}
    </div>
  </div>
);

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen sticky top-0 flex flex-col overflow-y-auto">
      <div className="p-4 flex items-center border-b border-gray-100">
        <img 
          src="https://www.gowork.pl/media/cache/company_logo_profile_large_webp/uploads/alfa/employee/max/130649.png" 
          alt="Action Logo" 
          className="h-10 object-contain"
        />
      </div>

      <nav className="flex-1 py-4">
        <div className="px-4 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Ogólne</div>
        <SidebarItem icon={<LayoutDashboard size={18} />} label="Dashboard" />

        <div className="px-4 mt-6 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Administracja</div>
        <SidebarItem icon={<Users size={18} />} label="Dostawcy" />
        <SidebarItem icon={<Users size={18} />} label="Użytkownicy" />
        <SidebarItem icon={<MessageSquare size={18} />} label="Komunikaty" />
        <SidebarItem icon={<Truck size={18} />} label="Spedytorzy" />
        <SidebarItem icon={<Package size={18} />} label="Produkty" active />
        <SidebarItem icon={<Percent size={18} />} label="Profile marżowe" />
        <SidebarItem icon={<FileText size={18} />} label="Zgłoszenia formularzy" />
        <SidebarItem icon={<BarChart3 size={18} />} label="Raporty" />

        <div className="px-4 mt-6 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Zamówienia sprzedaży</div>
        <SidebarItem icon={<Truck size={18} />} label="Zamówienia cross-docking" />
        <SidebarItem icon={<Package size={18} />} label="Zamówienia bezpośrednie - drop" />
        <SidebarItem icon={<Package size={18} />} label="Zamówienia na magazyn" />

        <div className="px-4 mt-6 mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Zamówienia zakupu</div>
        <SidebarItem icon={<Truck size={18} />} label="Zamówienia cross-docking" />
        <SidebarItem icon={<Package size={18} />} label="Zamówienia bezpośrednie - drop" />
        <SidebarItem icon={<Package size={18} />} label="Zamówienia na magazyn" />
      </nav>
    </aside>
  );
};

export default Sidebar;
