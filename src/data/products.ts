// Interface que define la estructura de un producto
export interface Product {
  id: number
  nombre: string
  marca: string
  precio: number
  stock: number
  img: string
}

// Array de productos de la tienda de venta de cartas Pokemon
// Cartas obtenidas via la API oficial Pokemon TCG (https://api.pokemontcg.io)
// Las imagenes usan el mismo CDN que tu ejemplo: images.pokemontcg.io
export const products: Product[] = [
  // ---------- PIKACHU ----------
  {
    id: 1,
    nombre: 'Pikachu (Base Set)',
    marca: 'Pokemon',
    precio: 8000,
    stock: 6,
    img: 'https://images.pokemontcg.io/base1/58.png'
  },
  {
    id: 2,
    nombre: 'Pikachu V',
    marca: 'Pokemon',
    precio: 3500,
    stock: 12,
    img: 'https://images.pokemontcg.io/swsh4/43.png'
  },
  {
    id: 3,
    nombre: 'Pikachu VMAX',
    marca: 'Pokemon',
    precio: 9000,
    stock: 8,
    img: 'https://images.pokemontcg.io/swsh4/44.png'
  },

  // ---------- CHARIZARD ----------
  {
    id: 4,
    nombre: 'Charizard (Base Set 1999)',
    marca: 'Pokemon',
    precio: 450000,
    stock: 1,
    img: 'https://images.pokemontcg.io/base1/4.png'
  },
  {
    id: 5,
    nombre: 'Charizard VMAX',
    marca: 'Pokemon',
    precio: 35000,
    stock: 5,
    img: 'https://images.pokemontcg.io/swsh3/20.png'
  },
  {
    id: 6,
    nombre: 'Dark Charizard (Team Rocket)',
    marca: 'Pokemon',
    precio: 60000,
    stock: 3,
    img: 'https://images.pokemontcg.io/base5/4.png'
  },
  {
    id: 7,
    nombre: 'Dragonair (Base Set 1999)',
    marca: 'Pokemon',
    precio: 40000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base4/22.png'
  },
  {
    id: 8,
    nombre: 'Blastoise (Base Set 1999)',
    marca: 'Pokemon',
    precio: 90000,
    stock: 2,
    img: 'https://images.pokemontcg.io/base1/2.png'
  },
  {
    id: 9,
    nombre: 'Blastoise (Secret Wonders)',
    marca: 'Pokemon',
    precio: 25000,
    stock: 4,
    img: 'https://images.pokemontcg.io/dp3/2.png'
  },
  {
    id: 10,
    nombre: 'Venusaur (Base Set 1999)',
    marca: 'Pokemon',
    precio: 70000,
    stock: 2,
    img: 'https://images.pokemontcg.io/base1/15.png'
  },
  {
    id: 11,
    nombre: 'Kabutops (Base Set 1999)',
    marca: 'Pokemon',
    precio: 15000,
    stock: 5,
    img: 'https://images.pokemontcg.io/base3/9.png'
  },
  {
    id: 12,
    nombre: 'Flareon (Base Set 1999)',
    marca: 'Pokemon',
    precio: 28000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base2/3.png'
  },
  {
    id: 13,
    nombre: 'Dragonite (Base Set 1999)',
    marca: 'Pokemon',
    precio: 30000,
    stock: 3,
    img: 'https://images.pokemontcg.io/base3/4.png'
  },
 {
    id: 14, 
    nombre: 'Pidgeot (Base Set 2)',
    marca: 'Pokemon',
    precio: 20000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base2/8.png'
 },
  {
    id: 15,
    nombre: 'Gyarados (Base Set 1999)',
    marca: 'Pokemon',
    precio: 25000,
    stock: 3,
    img: 'https://images.pokemontcg.io/base1/6.png'
  },
  {
    id: 16,
    nombre: 'Clefairy (Base Set 2)',
    marca: 'Pokemon',
    precio: 18000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base4/6.png'
  },
  {
    id: 17,
    nombre: 'Dark Gyarados (Team Rocket)',
    marca: 'Pokemon',
    precio: 32000,
    stock: 2,
    img: 'https://images.pokemontcg.io/base5/8.png'
  },
  {
    id: 18,
    nombre: 'Mewtwo (Base Set 1999)',
    marca: 'Pokemon',
    precio: 30000,
    stock: 3,
    img: 'https://images.pokemontcg.io/base1/10.png'
  },
  {
    id: 19,
    nombre: 'Dark Arbok (Base Set 2)',
    marca: 'Pokemon',
    precio: 20000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base5/2.png'
  },
  {
    id: 20,
    nombre: 'Mewtwo V (Pokemon GO)',
    marca: 'Pokemon',
    precio: 5500,
    stock: 9,
    img: 'https://images.pokemontcg.io/pgo/30.png'
  },
  {
    id: 21,
    nombre: 'Machamp (Base Set 1999)',
    marca: 'Pokemon',
    precio: 12000,
    stock: 5,
    img: 'https://images.pokemontcg.io/base1/8.png'
  },
  {
    id: 22,
    nombre: 'Lapras (Base Set 2)',
    marca: 'Pokemon',
    precio: 9000,
    stock: 6,
    img: 'https://images.pokemontcg.io/base3/10.png'
  },
  {
    id: 23,
    nombre: 'Ninetales (Base Set 1999)',
    marca: 'Pokemon',
    precio: 14000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base1/12.png'
  },
  {
    id: 24,
    nombre: 'Nidoqueen (Base Set 2)',
    marca: 'Pokemon',
    precio: 10000,
    stock: 5,
    img: 'https://images.pokemontcg.io/base4/12.png'
  },
  {
    id: 25,
    nombre: 'Magneton (Base Set 1999)',
    marca: 'Pokemon',
    precio: 8000,
    stock: 6,
    img: 'https://images.pokemontcg.io/base1/9.png'
  },
  {
    id: 26,
    nombre: 'Magneton (Base Set 2)',
    marca: 'Pokemon',
    precio: 6000,
    stock: 7,
    img: 'https://images.pokemontcg.io/base4/9.png'
  },

  {
    id: 27,
    nombre: 'Zapdos (Base Set 1999)',
    marca: 'Pokemon',
    precio: 16000,
    stock: 3,
    img: 'https://images.pokemontcg.io/base1/16.png'
  },
  {
    id: 28,
    nombre: 'Raichu (Base Set 1999)',
    marca: 'Pokemon',
    precio: 11000,
    stock: 4,
    img: 'https://images.pokemontcg.io/base4/16.png'
  },
  {
    id: 29,
    nombre: 'Hitmonchan (Base Set 1999)',
    marca: 'Pokemon',
    precio: 9500,
    stock: 5,
    img: 'https://images.pokemontcg.io/base1/7.png'
  },
  {
    id: 30,
    nombre: 'Lucario (POP Series 6)',
    marca: 'Pokemon',
    precio: 7000,
    stock: 6,
    img: 'https://images.pokemontcg.io/pop6/2.png'
  }
]