import bruschetta from '../assets/bruschetta.svg';
import greekSalad from '../assets/greek-salad.svg';
import lemonDessert from '../assets/lemon-dessert.svg';

export const SPECIALS = [
  {
    id: 'greek-salad',
    name: 'Greek Salad',
    price: '$12.99',
    image: greekSalad,
    imageAlt: 'A white bowl of Greek salad with tomatoes, olives, red onion and feta cheese',
    description:
      'Crunchy lettuce, ripe tomatoes, peppers and Kalamata olives topped with creamy feta and our house garlic croutons.',
  },
  {
    id: 'bruschetta',
    name: 'Bruschetta',
    price: '$5.99',
    image: bruschetta,
    imageAlt: 'Three slices of grilled bread topped with diced tomato and basil on a wooden board',
    description:
      'Grilled sourdough rubbed with garlic, piled with fresh tomato and basil, then finished with olive oil and sea salt.',
  },
  {
    id: 'lemon-dessert',
    name: 'Lemon Dessert',
    price: '$5.00',
    image: lemonDessert,
    imageAlt: 'A slice of layered lemon cake with a lemon wheel and mint on top',
    description:
      'A family recipe: soft lemon sponge layered with tangy lemon curd. Every ingredient is sourced from local growers.',
  },
];
