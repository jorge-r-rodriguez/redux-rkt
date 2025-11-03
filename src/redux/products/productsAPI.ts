import { Product } from '../../interfaces/Product';

export const getProducts = async (_request) => {
  return new Promise<Product[]>((resolve) =>
    resolve([
      {
        id: 'p1',
        title: `Title ${Math.floor(Math.random() * 1000)}`,
        price: 49.99,
        image: 'https://picsum.photos/seed/ear/160/160',
        description: 'Sonido HD, cancelación pasiva de ruido.',
      },
      {
        id: 'p2',
        title: `Title ${Math.floor(Math.random() * 1000)}`,
        price: 89.9,
        image: 'https://picsum.photos/seed/key/160/160',
        description: 'Switches rojos, retroiluminación RGB.',
      },
      {
        id: 'p3',
        title: `Title ${Math.floor(Math.random() * 1000)}`,
        price: 29.5,
        image: 'https://picsum.photos/seed/mouse/160/160',
        description: 'Sensor preciso, batería de larga duración.',
      },
      {
        id: 'p4',
        title: `Title ${Math.floor(Math.random() * 1000)}`,
        price: 299,
        image: 'https://picsum.photos/seed/monitor/160/160',
        description: 'Panel IPS, colores vibrantes, 1ms.',
      },
      {
        id: 'p5',
        title: `Title ${Math.floor(Math.random() * 1000)}`,
        price: 199,
        image: 'https://picsum.photos/seed/chair/160/160',
        description: 'Ajustes multipunto, soporte lumbar.',
      },
    ])
  );
};
