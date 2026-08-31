export interface Product {
    id: string;
    name: string;
    brand: string;
    category: 'Whisky' | 'Wine' | 'Vodka' | 'Rum' | 'Gin' | 'Beer' | 'Other';
    size: string;
    price: number;
    stock: number;
    rating: number;
    image: string;
    description: string;
    specs: {
        abv: string;
        origin: string;
        type?: string;
    };
}

export const demoProducts: Product[] = [
    {
        id: 'p1',
        name: 'The Glenlivet 18 Year',
        brand: 'The Glenlivet',
        category: 'Whisky',
        size: '750ml',
        price: 149.99,
        stock: 24,
        rating: 4.8,
        image: '/images/p1.png',
        description: 'A distinguished single malt scotch with notes of dark chocolate, dried fruits, and a hint of smoke.',
        specs: { abv: '43%', origin: 'Scotland (Demo)' }
    },
    {
        id: 'p2',
        name: 'Jagermeister 56',
        brand: 'Jagermeister',
        category: 'Other',
        size: '750ml',
        price: 89.50,
        stock: 12,
        rating: 4.9,
        image: '/images/p2.png',
        description: 'An elegant Bordeaux-style blend featuring rich blackcurrant, velvet tannins, and a long finish.',
        specs: { abv: '14.5%', origin: 'France (Demo)' }
    },
    {
        id: 'p3',
        name: 'Jack Daniels Old No. 7',
        brand: 'Jack Daniels',
        category: 'Whisky',
        size: '1L',
        price: 34.99,
        stock: 120,
        rating: 4.5,
        image: '/images/p3.png',
        description: 'Quadruple distilled from winter wheat for an exceptionally smooth, clean taste.',
        specs: { abv: '40%', origin: 'Sweden (Demo)' }
    },
    {
        id: 'p4',
        name: 'Johnnie Walker Black Ruby',
        brand: 'Johnnie Walker',
        category: 'Whisky',
        size: '750ml',
        price: 42.00,
        stock: 45,
        rating: 4.6,
        image: '/images/p4.png',
        description: 'Aged in charred oak barrels, offering robust flavors of molasses, vanilla, and spice.',
        specs: { abv: '40%', origin: 'Caribbean (Demo)' }
    },
    {
        id: 'p5',
        name: 'Hennessy Berry',
        brand: 'Hennessy',
        category: 'Other',
        size: '750ml',
        price: 55.00,
        stock: 5, // Low stock demo
        rating: 4.7,
        image: '/images/p5.png',
        description: 'Craft gin distilled with 12 rare botanicals including juniper, coriander, and citrus peel.',
        specs: { abv: '47%', origin: 'UK (Demo)' }
    },
    {
        id: 'p6',
        name: 'Smirnoff No. 21',
        brand: 'Smirnoff',
        category: 'Vodka',
        size: '700ml',
        price: 24.99,
        stock: 0, // Out of stock demo
        rating: 4.5,
        image: '/images/p6.png',
        description: 'Classic Recipe No. 21. Triple distilled and remarkably smooth. The world\'s number one premium vodka.',
        specs: { abv: '37.5%', origin: 'UK (Demo)' }
    },
];

export const demoSalesData = [
    { name: 'Mon', revenue: 1200 },
    { name: 'Tue', revenue: 1800 },
    { name: 'Wed', revenue: 1500 },
    { name: 'Thu', revenue: 2400 },
    { name: 'Fri', revenue: 4200 },
    { name: 'Sat', revenue: 5800 },
    { name: 'Sun', revenue: 3100 },
];
