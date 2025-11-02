export interface productType {
  id: number;
  title: string;
  description: string;
  thumbnail: string;
  price: number;
}

export interface itemProps {
  product: productType;
}
