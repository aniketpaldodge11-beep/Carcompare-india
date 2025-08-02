import { CarBrand } from '../types/car';

export const carBrands: CarBrand[] = [
  {
    id: 'maruti-suzuki',
    name: 'Maruti Suzuki',
    logo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'India\'s largest car manufacturer with reliable and fuel-efficient vehicles.',
    models: [
      {
        id: 'alto-k10',
        name: 'Alto K10',
        brand: 'Maruti Suzuki',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 389000,
        variants: [
          {
            id: 'alto-k10-std',
            name: 'STD',
            price: 389000,
            engineType: '1.0L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 24.39,
            features: ['Power Steering', 'Central Locking']
          }
        ],
        specifications: {
          engine: '1.0L K-Series',
          power: '67 bhp',
          torque: '89 Nm',
          fuelCapacity: '35L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'swift',
        name: 'Swift',
        brand: 'Maruti Suzuki',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'swift-lxi',
            name: 'LXI',
            price: 599000,
            engineType: '1.2L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 23.2,
            features: ['Power Steering', 'Central Locking', 'Front Power Windows']
          },
          {
            id: 'swift-vxi',
            name: 'VXI',
            price: 679000,
            engineType: '1.2L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 23.2,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Music System']
          }
        ],
        specifications: {
          engine: '1.2L K-Series',
          power: '89 bhp',
          torque: '113 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'baleno',
        name: 'Baleno',
        brand: 'Maruti Suzuki',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 649000,
        variants: [
          {
            id: 'baleno-sigma',
            name: 'Sigma',
            price: 649000,
            engineType: '1.2L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 22.35,
            features: ['Power Steering', 'Central Locking', 'Front Power Windows']
          }
        ],
        specifications: {
          engine: '1.2L K-Series',
          power: '89 bhp',
          torque: '113 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'dzire',
        name: 'Dzire',
        brand: 'Maruti Suzuki',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 649000,
        variants: [
          {
            id: 'dzire-lxi',
            name: 'LXI',
            price: 649000,
            engineType: '1.2L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 22.41,
            features: ['Power Steering', 'Central Locking', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L K-Series',
          power: '89 bhp',
          torque: '113 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'vitara-brezza',
        name: 'Vitara Brezza',
        brand: 'Maruti Suzuki',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 849000,
        variants: [
          {
            id: 'brezza-lxi',
            name: 'LXI',
            price: 849000,
            engineType: '1.5L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.03,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.5L K-Series',
          power: '103 bhp',
          torque: '138 Nm',
          fuelCapacity: '48L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      }
    ]
  },
  {
    id: 'hyundai',
    name: 'Hyundai',
    logo: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Premium features and design with excellent build quality.',
    models: [
      {
        id: 'grand-i10-nios',
        name: 'Grand i10 Nios',
        brand: 'Hyundai',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 549000,
        variants: [
          {
            id: 'nios-era',
            name: 'Era',
            price: 549000,
            engineType: '1.2L Kappa',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 20.7,
            features: ['Power Steering', 'Central Locking']
          }
        ],
        specifications: {
          engine: '1.2L Kappa',
          power: '82 bhp',
          torque: '114 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'i20',
        name: 'i20',
        brand: 'Hyundai',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 699000,
        variants: [
          {
            id: 'i20-magna',
            name: 'Magna',
            price: 699000,
            engineType: '1.2L Kappa',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 20.35,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Kappa',
          power: '82 bhp',
          torque: '114 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'aura',
        name: 'Aura',
        brand: 'Hyundai',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 649000,
        variants: [
          {
            id: 'aura-e',
            name: 'E',
            price: 649000,
            engineType: '1.2L Kappa',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 20.5,
            features: ['Power Steering', 'Central Locking', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Kappa',
          power: '82 bhp',
          torque: '114 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'venue',
        name: 'Venue',
        brand: 'Hyundai',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 749000,
        variants: [
          {
            id: 'venue-e',
            name: 'E',
            price: 749000,
            engineType: '1.2L Kappa',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.52,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Kappa',
          power: '82 bhp',
          torque: '114 Nm',
          fuelCapacity: '45L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'creta',
        name: 'Creta',
        brand: 'Hyundai',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1099000,
        variants: [
          {
            id: 'creta-e',
            name: 'E',
            price: 1099000,
            engineType: '1.5L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.4,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.5L Petrol',
          power: '113 bhp',
          torque: '144 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'alcazar',
        name: 'Alcazar',
        brand: 'Hyundai',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1699000,
        variants: [
          {
            id: 'alcazar-prestige',
            name: 'Prestige',
            price: 1699000,
            engineType: '1.5L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 14.2,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'Sunroof']
          }
        ],
        specifications: {
          engine: '1.5L Petrol',
          power: '113 bhp',
          torque: '144 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 7,
          bodyType: '7-Seater SUV'
        }
      }
    ]
  },
  {
    id: 'tata',
    name: 'Tata Motors',
    logo: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Indian automotive giant known for safety and innovation.',
    models: [
      {
        id: 'tiago',
        name: 'Tiago',
        brand: 'Tata Motors',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 549000,
        variants: [
          {
            id: 'tiago-xe',
            name: 'XE',
            price: 549000,
            engineType: '1.2L Revotron',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 19.28,
            features: ['Power Steering', 'Central Locking']
          }
        ],
        specifications: {
          engine: '1.2L Revotron',
          power: '85 bhp',
          torque: '113 Nm',
          fuelCapacity: '35L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'tigor',
        name: 'Tigor',
        brand: 'Tata Motors',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'tigor-xe',
            name: 'XE',
            price: 599000,
            engineType: '1.2L Revotron',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 19.28,
            features: ['Power Steering', 'Central Locking', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Revotron',
          power: '85 bhp',
          torque: '113 Nm',
          fuelCapacity: '35L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'punch',
        name: 'Punch',
        brand: 'Tata Motors',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'punch-pure',
            name: 'Pure',
            price: 599000,
            engineType: '1.2L Revotron',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.82,
            features: ['ABS', 'Airbags', 'Power Steering']
          }
        ],
        specifications: {
          engine: '1.2L Revotron',
          power: '85 bhp',
          torque: '113 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Micro SUV'
        }
      },
      {
        id: 'nexon',
        name: 'Nexon',
        brand: 'Tata Motors',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 799000,
        variants: [
          {
            id: 'nexon-xe',
            name: 'XE',
            price: 799000,
            engineType: '1.2L Revotron',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.57,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Revotron',
          power: '118 bhp',
          torque: '170 Nm',
          fuelCapacity: '44L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'harrier',
        name: 'Harrier',
        brand: 'Tata Motors',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1549000,
        variants: [
          {
            id: 'harrier-xe',
            name: 'XE',
            price: 1549000,
            engineType: '2.0L Kryotec',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 14.63,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '2.0L Kryotec Diesel',
          power: '168 bhp',
          torque: '350 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'safari',
        name: 'Safari',
        brand: 'Tata Motors',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1699000,
        variants: [
          {
            id: 'safari-xe',
            name: 'XE',
            price: 1699000,
            engineType: '2.0L Kryotec',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 14.08,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '2.0L Kryotec Diesel',
          power: '168 bhp',
          torque: '350 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 7,
          bodyType: '7-Seater SUV'
        }
      }
    ]
  },
  {
    id: 'mahindra',
    name: 'Mahindra',
    logo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Leading SUV manufacturer with rugged and reliable vehicles.',
    models: [
      {
        id: 'bolero',
        name: 'Bolero',
        brand: 'Mahindra',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 949000,
        variants: [
          {
            id: 'bolero-b4',
            name: 'B4',
            price: 949000,
            engineType: '1.5L mHawk',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 17.0,
            features: ['Power Steering', 'Central Locking']
          }
        ],
        specifications: {
          engine: '1.5L mHawk Diesel',
          power: '75 bhp',
          torque: '210 Nm',
          fuelCapacity: '60L',
          seatingCapacity: 7,
          bodyType: 'MUV'
        }
      },
      {
        id: 'scorpio-n',
        name: 'Scorpio-N',
        brand: 'Mahindra',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1349000,
        variants: [
          {
            id: 'scorpio-n-z2',
            name: 'Z2',
            price: 1349000,
            engineType: '2.2L mHawk',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 15.45,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '2.2L mHawk Diesel',
          power: '130 bhp',
          torque: '300 Nm',
          fuelCapacity: '57L',
          seatingCapacity: 7,
          bodyType: 'SUV'
        }
      },
      {
        id: 'xuv300',
        name: 'XUV300',
        brand: 'Mahindra',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 849000,
        variants: [
          {
            id: 'xuv300-w4',
            name: 'W4',
            price: 849000,
            engineType: '1.2L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.0,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Turbo Petrol',
          power: '109 bhp',
          torque: '200 Nm',
          fuelCapacity: '42L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'xuv700',
        name: 'XUV700',
        brand: 'Mahindra',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1399000,
        variants: [
          {
            id: 'xuv700-mx',
            name: 'MX',
            price: 1399000,
            engineType: '2.0L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 13.0,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'Sunroof']
          }
        ],
        specifications: {
          engine: '2.0L Turbo Petrol',
          power: '197 bhp',
          torque: '380 Nm',
          fuelCapacity: '60L',
          seatingCapacity: 7,
          bodyType: 'SUV'
        }
      },
      {
        id: 'thar',
        name: 'Thar',
        brand: 'Mahindra',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1349000,
        variants: [
          {
            id: 'thar-ax',
            name: 'AX',
            price: 1349000,
            engineType: '2.0L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 15.2,
            features: ['ABS', 'Airbags', 'Power Steering', '4WD']
          }
        ],
        specifications: {
          engine: '2.0L Turbo Petrol',
          power: '150 bhp',
          torque: '300 Nm',
          fuelCapacity: '57L',
          seatingCapacity: 4,
          bodyType: 'Off-Road SUV'
        }
      }
    ]
  },
  {
    id: 'honda',
    name: 'Honda',
    logo: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Japanese reliability with advanced technology and fuel efficiency.',
    models: [
      {
        id: 'amaze',
        name: 'Amaze',
        brand: 'Honda',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 749000,
        variants: [
          {
            id: 'amaze-e',
            name: 'E',
            price: 749000,
            engineType: '1.2L i-VTEC',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.3,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L i-VTEC',
          power: '89 bhp',
          torque: '110 Nm',
          fuelCapacity: '35L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'city',
        name: 'City',
        brand: 'Honda',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1199000,
        variants: [
          {
            id: 'city-v',
            name: 'V',
            price: 1199000,
            engineType: '1.5L i-VTEC',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.8,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.5L i-VTEC',
          power: '119 bhp',
          torque: '145 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'jazz',
        name: 'Jazz',
        brand: 'Honda',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 799000,
        variants: [
          {
            id: 'jazz-v',
            name: 'V',
            price: 799000,
            engineType: '1.2L i-VTEC',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.1,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L i-VTEC',
          power: '89 bhp',
          torque: '110 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'wr-v',
        name: 'WR-V',
        brand: 'Honda',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 899000,
        variants: [
          {
            id: 'wrv-s',
            name: 'S',
            price: 899000,
            engineType: '1.2L i-VTEC',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 16.5,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L i-VTEC',
          power: '89 bhp',
          torque: '110 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 5,
          bodyType: 'Crossover'
        }
      }
    ]
  },
  {
    id: 'toyota',
    name: 'Toyota',
    logo: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Global leader in hybrid technology and reliability.',
    models: [
      {
        id: 'glanza',
        name: 'Glanza',
        brand: 'Toyota',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 699000,
        variants: [
          {
            id: 'glanza-e',
            name: 'E',
            price: 699000,
            engineType: '1.2L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 22.35,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L K-Series',
          power: '89 bhp',
          torque: '113 Nm',
          fuelCapacity: '37L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'urban-cruiser',
        name: 'Urban Cruiser',
        brand: 'Toyota',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 899000,
        variants: [
          {
            id: 'urban-cruiser-mid',
            name: 'Mid',
            price: 899000,
            engineType: '1.5L K-Series',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 17.03,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.5L K-Series',
          power: '103 bhp',
          torque: '138 Nm',
          fuelCapacity: '48L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'innova-crysta',
        name: 'Innova Crysta',
        brand: 'Toyota',
        category: 'MPV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1699000,
        variants: [
          {
            id: 'innova-gx',
            name: 'GX',
            price: 1699000,
            engineType: '2.4L Diesel',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 15.6,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '2.4L Diesel',
          power: '148 bhp',
          torque: '343 Nm',
          fuelCapacity: '65L',
          seatingCapacity: 8,
          bodyType: 'MPV'
        }
      },
      {
        id: 'fortuner',
        name: 'Fortuner',
        brand: 'Toyota',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 3299000,
        variants: [
          {
            id: 'fortuner-4x2',
            name: '4x2',
            price: 3299000,
            engineType: '2.7L Petrol',
            fuelType: 'Petrol',
            transmission: 'Automatic',
            mileage: 10.01,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'Leather Seats']
          }
        ],
        specifications: {
          engine: '2.7L Petrol',
          power: '164 bhp',
          torque: '245 Nm',
          fuelCapacity: '80L',
          seatingCapacity: 7,
          bodyType: 'SUV'
        }
      }
    ]
  },
  {
    id: 'kia',
    name: 'Kia',
    logo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Korean innovation with stylish design and advanced features.',
    models: [
      {
        id: 'sonet',
        name: 'Sonet',
        brand: 'Kia',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 749000,
        variants: [
          {
            id: 'sonet-hte',
            name: 'HTE',
            price: 749000,
            engineType: '1.2L Kappa',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.4,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.2L Kappa',
          power: '82 bhp',
          torque: '115 Nm',
          fuelCapacity: '45L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'seltos',
        name: 'Seltos',
        brand: 'Kia',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1099000,
        variants: [
          {
            id: 'seltos-hte',
            name: 'HTE',
            price: 1099000,
            engineType: '1.5L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 16.8,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.5L Petrol',
          power: '113 bhp',
          torque: '144 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'carens',
        name: 'Carens',
        brand: 'Kia',
        category: 'MPV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 999000,
        variants: [
          {
            id: 'carens-premium',
            name: 'Premium',
            price: 999000,
            engineType: '1.5L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 16.5,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.5L Petrol',
          power: '113 bhp',
          torque: '144 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 7,
          bodyType: 'MPV'
        }
      }
    ]
  },
  {
    id: 'nissan',
    name: 'Nissan',
    logo: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Japanese engineering with innovative technology and design.',
    models: [
      {
        id: 'magnite',
        name: 'Magnite',
        brand: 'Nissan',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'magnite-xe',
            name: 'XE',
            price: 599000,
            engineType: '1.0L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.75,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.0L Petrol',
          power: '71 bhp',
          torque: '96 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      },
      {
        id: 'kicks',
        name: 'Kicks',
        brand: 'Nissan',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 999000,
        variants: [
          {
            id: 'kicks-xl',
            name: 'XL',
            price: 999000,
            engineType: '1.5L Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 14.2,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.5L Petrol',
          power: '105 bhp',
          torque: '142 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      }
    ]
  },
  {
    id: 'renault',
    name: 'Renault',
    logo: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'French elegance with innovative design and technology.',
    models: [
      {
        id: 'kwid',
        name: 'Kwid',
        brand: 'Renault',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/544542/pexels-photo-544542.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 449000,
        variants: [
          {
            id: 'kwid-std',
            name: 'STD',
            price: 449000,
            engineType: '0.8L SCe',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 22.3,
            features: ['Power Steering', 'Central Locking']
          }
        ],
        specifications: {
          engine: '0.8L SCe',
          power: '53 bhp',
          torque: '72 Nm',
          fuelCapacity: '28L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'triber',
        name: 'Triber',
        brand: 'Renault',
        category: 'MPV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'triber-rxe',
            name: 'RXE',
            price: 599000,
            engineType: '1.0L SCe',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.29,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.0L SCe',
          power: '71 bhp',
          torque: '96 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 7,
          bodyType: 'MPV'
        }
      },
      {
        id: 'kiger',
        name: 'Kiger',
        brand: 'Renault',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 599000,
        variants: [
          {
            id: 'kiger-rxe',
            name: 'RXE',
            price: 599000,
            engineType: '1.0L SCe',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.37,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.0L SCe',
          power: '71 bhp',
          torque: '96 Nm',
          fuelCapacity: '40L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      }
    ]
  },
  {
    id: 'skoda',
    name: 'Skoda',
    logo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'European engineering with premium build quality and performance.',
    models: [
      {
        id: 'kushaq',
        name: 'Kushaq',
        brand: 'Skoda',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1199000,
        variants: [
          {
            id: 'kushaq-active',
            name: 'Active',
            price: 1199000,
            engineType: '1.0L TSI',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.09,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.0L TSI',
          power: '114 bhp',
          torque: '178 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'slavia',
        name: 'Slavia',
        brand: 'Skoda',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1199000,
        variants: [
          {
            id: 'slavia-active',
            name: 'Active',
            price: 1199000,
            engineType: '1.0L TSI',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.07,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.0L TSI',
          power: '114 bhp',
          torque: '178 Nm',
          fuelCapacity: '45L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      }
    ]
  },
  {
    id: 'volkswagen',
    name: 'Volkswagen',
    logo: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'German precision engineering with superior build quality.',
    models: [
      {
        id: 'polo',
        name: 'Polo',
        brand: 'Volkswagen',
        category: 'Hatchback',
        image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 649000,
        variants: [
          {
            id: 'polo-trendline',
            name: 'Trendline',
            price: 649000,
            engineType: '1.0L MPI',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.24,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC']
          }
        ],
        specifications: {
          engine: '1.0L MPI',
          power: '75 bhp',
          torque: '95 Nm',
          fuelCapacity: '45L',
          seatingCapacity: 5,
          bodyType: 'Hatchback'
        }
      },
      {
        id: 'vento',
        name: 'Vento',
        brand: 'Volkswagen',
        category: 'Sedan',
        image: 'https://images.pexels.com/photos/1729986/pexels-photo-1729986.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 949000,
        variants: [
          {
            id: 'vento-trendline',
            name: 'Trendline',
            price: 949000,
            engineType: '1.0L TSI',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 16.35,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.0L TSI',
          power: '109 bhp',
          torque: '175 Nm',
          fuelCapacity: '55L',
          seatingCapacity: 5,
          bodyType: 'Sedan'
        }
      },
      {
        id: 'taigun',
        name: 'Taigun',
        brand: 'Volkswagen',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1199000,
        variants: [
          {
            id: 'taigun-trendline',
            name: 'Trendline',
            price: 1199000,
            engineType: '1.0L TSI',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 18.32,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen']
          }
        ],
        specifications: {
          engine: '1.0L TSI',
          power: '114 bhp',
          torque: '178 Nm',
          fuelCapacity: '50L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      }
    ]
  },
  {
    id: 'mg',
    name: 'MG Motor',
    logo: 'https://images.pexels.com/photos/210607/pexels-photo-210607.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'British heritage with modern technology and connected features.',
    models: [
      {
        id: 'hector',
        name: 'Hector',
        brand: 'MG Motor',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1499000,
        variants: [
          {
            id: 'hector-style',
            name: 'Style',
            price: 1499000,
            engineType: '1.5L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 13.96,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'Connected Features']
          }
        ],
        specifications: {
          engine: '1.5L Turbo Petrol',
          power: '141 bhp',
          torque: '250 Nm',
          fuelCapacity: '60L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'astor',
        name: 'Astor',
        brand: 'MG Motor',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 999000,
        variants: [
          {
            id: 'astor-style',
            name: 'Style',
            price: 999000,
            engineType: '1.3L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 16.8,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'AI Assistant']
          }
        ],
        specifications: {
          engine: '1.3L Turbo Petrol',
          power: '138 bhp',
          torque: '220 Nm',
          fuelCapacity: '45L',
          seatingCapacity: 5,
          bodyType: 'Compact SUV'
        }
      }
    ]
  },
  {
    id: 'jeep',
    name: 'Jeep',
    logo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=400',
    description: 'Legendary off-road capability with rugged American engineering.',
    models: [
      {
        id: 'compass',
        name: 'Compass',
        brand: 'Jeep',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/3752204/pexels-photo-3752204.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 1899000,
        variants: [
          {
            id: 'compass-sport',
            name: 'Sport',
            price: 1899000,
            engineType: '1.4L Turbo Petrol',
            fuelType: 'Petrol',
            transmission: 'Manual',
            mileage: 14.1,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', '4WD']
          }
        ],
        specifications: {
          engine: '1.4L Turbo Petrol',
          power: '161 bhp',
          torque: '250 Nm',
          fuelCapacity: '60L',
          seatingCapacity: 5,
          bodyType: 'SUV'
        }
      },
      {
        id: 'meridian',
        name: 'Meridian',
        brand: 'Jeep',
        category: 'SUV',
        image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=800',
        startingPrice: 2999000,
        variants: [
          {
            id: 'meridian-longitude',
            name: 'Longitude',
            price: 2999000,
            engineType: '2.0L Turbo Diesel',
            fuelType: 'Diesel',
            transmission: 'Manual',
            mileage: 13.2,
            features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Touchscreen', 'Sunroof', '4WD']
          }
        ],
        specifications: {
          engine: '2.0L Turbo Diesel',
          power: '168 bhp',
          torque: '350 Nm',
          fuelCapacity: '60L',
          seatingCapacity: 7,
          bodyType: '7-Seater SUV'
        }
      }
    ]
  }
];