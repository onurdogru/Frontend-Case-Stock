import { z } from "zod";

export const stockSchema = z.object({
  productName: z.string().min(1, "Product name is required"),
  sku: z.string().min(1, "SKU is required"),
  quantity: z.coerce.number().min(0, "Quantity cannot be negative"),
  warehouse: z.enum(["IST", "ANK", "IZM"]),
  status: z.enum(["IN", "OUT"]),
  description: z.string().optional(),
  price: z.coerce.number().optional(),
});

export type StockFormData = z.infer<typeof stockSchema>;
export type StockFormInput = z.input<typeof stockSchema>;
