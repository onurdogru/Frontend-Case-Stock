import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { stockSchema } from "../../schemas/stock"
import type { StockFormData, StockFormInput } from "../../schemas/stock"
import { Modal } from "../ui/Modal"
import { Input } from "../ui/Input"
import { Label } from "../ui/Label"
import { Select } from "../ui/Select"
import { Button } from "../ui/Button"
import { useStocks } from "../../hooks/useStocks"
import type { Stock } from "../../data/mock-data"

interface StockModalProps {
  isOpen: boolean;
  onClose: () => void;
  stock?: Stock | null;
}

export function StockModal({ isOpen, onClose, stock }: StockModalProps) {
  const { addStock, updateStock } = useStocks();

  const { register, handleSubmit, reset, formState: { errors } } = useForm<StockFormInput>({
    resolver: zodResolver(stockSchema),
    defaultValues: {
      productName: "",
      sku: "",
      quantity: 0,
      warehouse: "IST",
      status: "IN",
      description: "",
      price: 0,
    }
  });

  useEffect(() => {
    if (stock) {
      reset({
        productName: stock.productName,
        sku: stock.sku,
        quantity: stock.quantity,
        warehouse: stock.warehouse,
        status: stock.status,
        description: stock.description || "",
        price: stock.price || 0,
      });
    } else {
      reset({
        productName: "",
        sku: "",
        quantity: 0,
        warehouse: "IST",
        status: "IN",
        description: "",
        price: 0,
      });
    }
  }, [stock, reset, isOpen]);

  const onSubmit = (data: StockFormInput) => {
    // Validated data is effectively StockFormData
    const parsedData = data as StockFormData;
    if (stock) {
      updateStock(stock.id, parsedData);
    } else {
      addStock(parsedData);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={stock ? "Stok Güncelle" : "Yeni Stok Ekle"}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="productName">Ürün Adı *</Label>
            <Input id="productName" {...register("productName")} placeholder="Örn: Nike Air Max" />
            {errors.productName && <p className="text-sm text-destructive">{errors.productName.message}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="sku">SKU *</Label>
            <Input id="sku" {...register("sku")} placeholder="Örn: SKU-1001" />
            {errors.sku && <p className="text-sm text-destructive">{errors.sku.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="quantity">Adet *</Label>
            <Input id="quantity" type="number" {...register("quantity")} />
            {errors.quantity && <p className="text-sm text-destructive">{errors.quantity.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Birim Fiyatı</Label>
            <Input id="price" type="number" step="0.01" {...register("price")} />
            {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="warehouse">Depo *</Label>
            <Select id="warehouse" {...register("warehouse")}>
              <option value="IST">İstanbul (IST)</option>
              <option value="ANK">Ankara (ANK)</option>
              <option value="IZM">İzmir (IZM)</option>
            </Select>
            {errors.warehouse && <p className="text-sm text-destructive">{errors.warehouse.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Durum *</Label>
            <Select id="status" {...register("status")}>
              <option value="IN">Giriş (IN)</option>
              <option value="OUT">Çıkış (OUT)</option>
            </Select>
            {errors.status && <p className="text-sm text-destructive">{errors.status.message}</p>}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Açıklama</Label>
          <Input id="description" {...register("description")} placeholder="Ek ürün bilgisi" />
        </div>

        <div className="flex justify-end space-x-2 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>İptal</Button>
          <Button type="submit" variant="success">{stock ? "Güncelle" : "Ekle"}</Button>
        </div>
      </form>
    </Modal>
  );
}
