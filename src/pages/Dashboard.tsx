import { useState, useMemo, useEffect } from "react";
import { Filters } from "../components/filters/Filters";
import type { FilterState } from "../components/filters/Filters";
import { DataTable } from "../components/table/DataTable";
import { StockModal } from "../components/modal/StockModal";
import { useStocks } from "../hooks/useStocks";
import type { Stock } from "../data/mock-data";
import { Button } from "../components/ui/Button";
import { Download, Plus } from "lucide-react";

export function Dashboard() {
  const { stocks, deleteStock } = useStocks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);

  // Initialize filters from URL
  const [filters, setFilters] = useState<FilterState>(() => {
    const searchParams = new URLSearchParams(window.location.search);
    return {
      search: searchParams.get("search") || "",
      warehouse: searchParams.get("warehouse") || "",
      status: searchParams.get("status") || "",
      startDate: searchParams.get("startDate") || "",
      endDate: searchParams.get("endDate") || "",
    };
  });

  // Sync filters to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.search) params.set("search", filters.search);
    if (filters.warehouse) params.set("warehouse", filters.warehouse);
    if (filters.status) params.set("status", filters.status);
    if (filters.startDate) params.set("startDate", filters.startDate);
    if (filters.endDate) params.set("endDate", filters.endDate);

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({ path: newUrl }, '', newUrl);
  }, [filters]);

  // Apply filters memoized
  const filteredStocks = useMemo(() => {
    return stocks.filter((stock) => {
      // Search
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchName = stock.productName.toLowerCase().includes(query);
        const matchSku = stock.sku.toLowerCase().includes(query);
        if (!matchName && !matchSku) return false;
      }

      // Warehouse
      if (filters.warehouse && stock.warehouse !== filters.warehouse) {
        return false;
      }

      // Status
      if (filters.status && stock.status !== filters.status) {
        return false;
      }

      // Date Range
      if (filters.startDate) {
        if (new Date(stock.createdAt) < new Date(filters.startDate)) return false;
      }
      if (filters.endDate) {
        if (new Date(stock.createdAt) > new Date(filters.endDate)) return false;
      }

      return true;
    });
  }, [stocks, filters]);

  const handleEdit = (stock: Stock) => {
    setEditingStock(stock);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingStock(null);
    setIsModalOpen(true);
  };

  const exportCSV = () => {
    if (filteredStocks.length === 0) return alert("Dışa aktarılacak veri yok.");

    const headers = ["ID", "Ürün Adı", "SKU", "Adet", "Depo", "Durum", "Oluşturulma", "Son Güncelleme"];
    const rows = filteredStocks.map(s => [
      s.id,
      `"${s.productName}"`,
      s.sku,
      s.quantity,
      s.warehouse,
      s.status,
      s.createdAt,
      s.lastUpdated
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(e => e.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", "stok_raporu.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Enable easy toggle for dark mode manually if needed, or default system
  useEffect(() => {
    document.documentElement.classList.add('dark'); // Since dark mode is an advanced feature, default to it
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-4 border-b border-border">
          <div className="flex items-center">
            <img src="/logo.jpg" alt="Şirket Logosu" className="h-12 w-auto mr-4 object-contain rounded-md shadow-sm" />
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Stok Yönetimi</h1>
            </div>
          </div>
          <div className="flex space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" onClick={exportCSV}>
              <Download className="mr-2 h-4 w-4" /> CSV İndir
            </Button>
            <Button variant="purple" onClick={handleAddNew}>
              <Plus className="mr-2 h-4 w-4" /> Yeni Stok
            </Button>
          </div>
        </header>

        <main>
          <Filters onFilterChange={setFilters} />
          
          <DataTable 
            data={filteredStocks} 
            onEdit={handleEdit} 
            onDelete={deleteStock} 
          />
        </main>
      </div>

      <StockModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        stock={editingStock} 
      />
    </div>
  );
}
