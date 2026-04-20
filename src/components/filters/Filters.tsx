import { useState, useEffect } from "react";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Label } from "../ui/Label";
import { useDebounce } from "../../hooks/useDebounce";
import { Button } from "../ui/Button";

export interface FilterState {
  search: string;
  warehouse: string;
  status: string;
  startDate: string;
  endDate: string;
}

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void;
}

export function Filters({ onFilterChange }: FiltersProps) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  
  const [warehouse, setWarehouse] = useState("");
  const [status, setStatus] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    onFilterChange({
      search: debouncedSearch,
      warehouse,
      status,
      startDate,
      endDate,
    });
  }, [debouncedSearch, warehouse, status, startDate, endDate, onFilterChange]);

  const clearFilters = () => {
    setSearch("");
    setWarehouse("");
    setStatus("");
    setStartDate("");
    setEndDate("");
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-8 gap-4 p-4 bg-card rounded-lg shadow-sm border border-border mb-6 items-end">
      <div className="space-y-2 lg:col-span-2">
        <Label htmlFor="search">Arama</Label>
        <Input 
          id="search" 
          placeholder="Ürün adı veya SKU ile ara..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="space-y-2 lg:col-span-1">
        <Label htmlFor="filter-warehouse">Depo</Label>
        <Select id="filter-warehouse" value={warehouse} onChange={(e) => setWarehouse(e.target.value)}>
          <option value="">Tümü</option>
          <option value="IST">İstanbul (IST)</option>
          <option value="ANK">Ankara (ANK)</option>
          <option value="IZM">İzmir (IZM)</option>
        </Select>
      </div>

      <div className="space-y-2 lg:col-span-1">
        <Label htmlFor="filter-status">Durum</Label>
        <Select id="filter-status" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Tümü</option>
          <option value="IN">Giriş (IN)</option>
          <option value="OUT">Çıkış (OUT)</option>
        </Select>
      </div>

      <div className="space-y-2 lg:col-span-3">
        <Label>Tarih Aralığı</Label>
        <div className="flex space-x-2">
          <Input 
            type="date" 
            value={startDate} 
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full"
            aria-label="Başlangıç Tarihi"
          />
          <Input 
            type="date" 
            value={endDate} 
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full"
            aria-label="Bitiş Tarihi"
          />
        </div>
      </div>
      
      <div className="lg:col-span-1 flex justify-end">
        <Button variant="yellow" className="w-full xl:w-5/6" onClick={clearFilters}>
          Temizle
        </Button>
      </div>
    </div>
  );
}
