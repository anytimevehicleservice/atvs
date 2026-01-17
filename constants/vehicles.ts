import { Vehicle, VehicleCategory } from '../types';

const optimizeUrl = (url: string, width: number = 800) => {
  if (url.includes('cloudinary.com')) {
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width}/`);
  }
  return url;
};

export const MOCK_VEHICLES: Vehicle[] = [
  {
    id: 'car',
    model: 'Car',
    category: VehicleCategory.CAR,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768558485/1_jum4f5.webp', 600),
    subCategories: ['Sedan', 'Hatchback', 'SUV']
  },
  {
    id: 'van',
    model: 'Van',
    category: VehicleCategory.VAN,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768558977/srm_rrz73y.webp', 600),
    subCategories: ['4 Seater', '7 Seater', '11 Seater']
  },
  {
    id: 'hiace',
    model: 'Hiace',
    category: VehicleCategory.VAN,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768559391/hiace_eemeeq.webp', 600),
    subCategories: ['Nissan', 'Toyota', 'EV']
  },
  {
    id: 'jeep',
    model: 'Jeep',
    category: VehicleCategory.JEEP,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768558191/jeep_qarppv.webp', 600),
    subCategories: ['Scorpio', 'Toyota', 'Isuzu', 'Ford', 'Nissan']
  },
  {
    id: 'coaster',
    model: 'Coaster',
    category: VehicleCategory.BUS,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768559749/coaster_jrtgv7.webp', 600),
    subCategories: ['18 Seater', '20 Seater', '22 Seater']
  },
  {
    id: 'sutlej',
    model: 'Sutlej',
    category: VehicleCategory.BUS,
    imageUrl: optimizeUrl('https://res.cloudinary.com/dolg49ujj/image/upload/v1768560098/sutlej_yguf6l.webp', 600),
    subCategories: ['35 Seater']
  }
];