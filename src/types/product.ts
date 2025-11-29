export type ProductBadge = 'Summer' | 'LifeStyle' | 'Sale';

export interface Product {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUrl: string;
    badges: ProductBadge[];
    onSale: boolean;
    salePrice?: number;
}

export const products: Product[] = [
    {
    id: 'Product1',
    name: 'CAMISA 100% LINO',
    price: 69.95,
    description: 'Camisa relaxed fi confeccionada en tejido de lino. Cuello solapa con abertura frontal. Manga larga acabada en puño con botón. Cierre frontal de botonadura.',
    imageUrl: 'https://static.zara.net/assets/public/c1c8/abcd/816149d9ac8c/3d2ef82b4ec7/05901010800-p/05901010800-p.jpg?ts=1755013713472&w=1700',
    badges: ['Summer', 'LifeStyle'],
    onSale: false,
}, {
    id: 'Product2',
    name: 'CAMISA LINO - ALGODÓN',
    price: 49.95,
    description: 'Camisa relaxed fit confeccionada en tejido con mezcla de lino y algodón. Cuello abotonado y manga larga acabada en puño con botón. Bolsillo plastrón en pecho. Cierre frontal de botonadura.',
    imageUrl: 'https://static.zara.net/assets/public/c251/46f8/5b1b44e3aeaa/0102499038dc/01450300044-p/01450300044-p.jpg?ts=1747229333227&w=1700',
    badges: ['Summer', 'LifeStyle'],
    onSale: false
}, {
    id: 'Product3',
    name: 'CAMISA 100% LINO',
    price: 49.95,
    description: 'Camisa relaxed fit confeccionada en tejido de lino. Cuello bowling y manga corta. Bolsillos plastrón en pecho. Bajo con aberturas laterales. Cierre frontal de botonadura.',
    imageUrl: 'https://static.zara.net/assets/public/375f/3689/a6be4af4a58b/96c318b61139/01618306710-p/01618306710-p.jpg?ts=1739957115866&w=1700',
    badges: ['Summer', 'LifeStyle', 'Sale'],
    onSale: true,
    salePrice: 35.95
}
];
