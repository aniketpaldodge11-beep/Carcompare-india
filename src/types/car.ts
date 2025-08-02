export interface CarVariant {
  id: string;
  name: string;
  price: number;
  engineType: string;
  fuelType: string;
  transmission: string;
  mileage: number;
  features: string[];
}

export interface CarModel {
  id: string;
  name: string;
  brand: string;
  category: string;
  image: string;
  startingPrice: number;
  variants: CarVariant[];
  specifications: {
    engine: string;
    power: string;
    torque: string;
    fuelCapacity: string;
    seatingCapacity: number;
    bodyType: string;
  };
}

export interface CarBrand {
  id: string;
  name: string;
  logo: string;
  description: string;
  models: CarModel[];
}