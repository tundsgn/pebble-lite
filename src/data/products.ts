export type ProductStatus = 'Active' | 'Draft' | 'Archived';
export interface Product {
  id: string;
  name: string;
  sku: string;
  category: 'Ceramics' | 'Textiles' | 'Lighting' | 'Kitchen' | 'Decor';
  price: number;
  stock: number;
  reorderAt: number;
  status: ProductStatus;
  sold30d: number;
}

export const products: Product[] = [
  { id: 'p1', name: 'Speckled Stoneware Mug', sku: 'CER-1021', category: 'Ceramics', price: 24, stock: 142, reorderAt: 40, status: 'Active', sold30d: 318 },
  { id: 'p2', name: 'Washed Linen Throw', sku: 'TEX-2208', category: 'Textiles', price: 89, stock: 18, reorderAt: 25, status: 'Active', sold30d: 96 },
  { id: 'p3', name: 'Rattan Pendant Lamp', sku: 'LGT-3310', category: 'Lighting', price: 149, stock: 7, reorderAt: 10, status: 'Active', sold30d: 41 },
  { id: 'p4', name: 'Olive Wood Board', sku: 'KIT-4102', category: 'Kitchen', price: 56, stock: 64, reorderAt: 20, status: 'Active', sold30d: 120 },
  { id: 'p5', name: 'Hand-thrown Bud Vase', sku: 'CER-1045', category: 'Ceramics', price: 32, stock: 0, reorderAt: 15, status: 'Active', sold30d: 77 },
  { id: 'p6', name: 'Waffle Cotton Towel Set', sku: 'TEX-2251', category: 'Textiles', price: 45, stock: 230, reorderAt: 50, status: 'Active', sold30d: 204 },
  { id: 'p7', name: 'Travertine Candle Holder', sku: 'DEC-5007', category: 'Decor', price: 38, stock: 52, reorderAt: 20, status: 'Draft', sold30d: 0 },
  { id: 'p8', name: 'Enamel Pour-over Kettle', sku: 'KIT-4130', category: 'Kitchen', price: 72, stock: 33, reorderAt: 15, status: 'Active', sold30d: 58 },
  { id: 'p9', name: 'Jute Floor Cushion', sku: 'TEX-2290', category: 'Textiles', price: 64, stock: 11, reorderAt: 12, status: 'Archived', sold30d: 3 },
  { id: 'p10', name: 'Paper Lantern, Large', sku: 'LGT-3344', category: 'Lighting', price: 59, stock: 88, reorderAt: 20, status: 'Active', sold30d: 66 },
];
