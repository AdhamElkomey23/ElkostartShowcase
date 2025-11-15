import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  title: z.string(),
  image: z.string(),
  category: z.string(),
  price: z.number(),
});

export type Product = z.infer<typeof productSchema>;

export const products: Product[] = [
  {
    id: "1",
    title: "Contemporary Olive Jacket",
    image: "Model_in_olive_streetwear_74c70da7.png",
    category: "Outerwear",
    price: 249,
  },
  {
    id: "2",
    title: "Peach Luxury Blazer",
    image: "Model_in_peach_blazer_57ec7c78.png",
    category: "Formal",
    price: 399,
  },
  {
    id: "3",
    title: "Premium Cream Collection",
    image: "Model_in_cream_hat_eaf39f1b.png",
    category: "Accessories",
    price: 189,
  },
  {
    id: "4",
    title: "Bold Orange Streetwear",
    image: "Model_in_orange_hoodie_53eff71d.png",
    category: "Casual",
    price: 159,
  },
  {
    id: "5",
    title: "Elegant White Minimalist",
    image: "Model_in_white_turtleneck_2ea3925a.png",
    category: "Essentials",
    price: 129,
  },
];
