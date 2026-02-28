import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // ALL DAY BREAKFAST - THE LEGENDS
  {
    id: 'b1',
    name: "All Day Meal",
    description: "Homemade hashbrowns, 2 fresh eggs, toast and your choice of Bacon, Sausage, Ham or Gyros.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Popular', 'Legend']
  },
  {
    id: 'b2',
    name: "Stockmen's Special",
    description: "1/2 Pound Burger with hashbrowns, 2 fresh eggs, and toast.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Signature', 'Legend']
  },
  {
    id: 'b3',
    name: "Steak and Eggs",
    description: "Juicy steak served with 2 eggs, toast, and hashbrowns.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Hearty', 'Legend']
  },
  {
    id: 'b4',
    name: "Pork Chop and Eggs",
    description: "Pork chop served with 2 eggs, toasted bread, and hashbrowns.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend']
  },
  {
    id: 'b5',
    name: "Bacon Egg Cheese Sandwich",
    description: "Classic breakfast sandwich served with hashbrowns.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend', 'Sandwich']
  },
  {
    id: 'b6',
    name: "Sausage Egg Cheese Sandwich",
    description: "Savory sausage and egg sandwich served with hashbrowns.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend', 'Sandwich']
  },
  {
    id: 'b7',
    name: "Pancake Deuce",
    description: "2 Buttermilk Pancakes, 2 Bacon or Sausage, and 2 Eggs.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Combo', 'Legend', 'Cakes']
  },
  {
    id: 'b8',
    name: "French Toast Deuce",
    description: "2 French Toast, 2 Bacon or Sausage, and 2 Eggs.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Combo', 'Legend', 'French Toast']
  },
  {
    id: 'b9',
    name: "Simple Start",
    description: "2 Fresh Eggs, Toast & Jelly.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend']
  },
  {
    id: 'b10',
    name: "Standard Two",
    description: "2 Fresh Eggs, Toast, and choice of Bacon, Ham, or Sausage.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend']
  },
  {
    id: 'b11',
    name: "Biscuits and Gravy",
    description: "Fluffy biscuits topped with savory homemade gravy.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend', 'Specialty']
  },
  {
    id: 'b12',
    name: "Earth's Special",
    description: "Hash browns, 2 Eggs, Ham, Cheese and Onion blended together, served with toast.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Diner Classic', 'Legend', 'Loaded']
  },
  {
    id: 'b13',
    name: "O'Brian Special",
    description: "Hash browns with sautéed diced Ham, Onion & Green Peppers, served with 2 Fresh Eggs.",
    price: 0,
    category: 'Breakfast',
    image: '',
    tags: ['Legend', 'Loaded']
  },

  // OMELETTES
  { id: 'o1', name: "Sausage Omelette", description: "Fresh sausage and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o2', name: "Denver Omelette", description: "Diced ham, onion, and green peppers.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o3', name: "Bacon Omelette", description: "Crispy bacon and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o4', name: "Veggie Omelette", description: "Fresh garden vegetables and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o5', name: "Ham Omelette", description: "Diced ham and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o6', name: "Gyros Omelette", description: "Gyro meat and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },
  { id: 'o7', name: "Chili Omelette", description: "Homemade chili and cheese.", price: 0, category: 'Breakfast', image: '', tags: ['Omelette'] },

  // CAKES
  { id: 'c1', name: "3 Cakes and 2 Fresh Eggs", description: "A hearty stack with eggs.", price: 0, category: 'Breakfast', image: '', tags: ['Cakes'] },
  { id: 'c2', name: "2 Cakes and 2 Fresh Eggs", description: "The perfect morning duo.", price: 0, category: 'Breakfast', image: '', tags: ['Cakes'] },
  { id: 'c3', name: "3 Cakes", description: "Classic stack of three fluffy cakes.", price: 0, category: 'Breakfast', image: '', tags: ['Cakes'] },
  { id: 'c4', name: "2 Cakes", description: "Two golden buttermilk cakes.", price: 0, category: 'Breakfast', image: '', tags: ['Cakes'] },

  // FRENCH TOAST
  { id: 'f1', name: "3 French Toast + 2 Fresh Eggs", description: "Golden brown toast with a side of eggs.", price: 0, category: 'Breakfast', image: '', tags: ['French Toast'] },
  { id: 'f2', name: "2 French Toast + 2 Fresh Eggs", description: "Sweet cinnamon goodness and protein.", price: 0, category: 'Breakfast', image: '', tags: ['French Toast'] },
  { id: 'f3', name: "3 French Toast", description: "A classic triple stack, dusted with powdered sugar.", price: 0, category: 'Breakfast', image: '', tags: ['French Toast'] },
  { id: 'f4', name: "2 French Toast", description: "Two thick slices of artisan bread dipped and grilled.", price: 0, category: 'Breakfast', image: '', tags: ['French Toast'] },

  // BURGERS
  { id: 'br1', name: "1/4 POUND BURGER", description: "Bacon, Cheese, Lettuce, Mayo & Tomato", price: 0, category: 'Lunch', image: '', tags: ['Burger'] },
  { id: 'br2', name: "TRUCKER BURGER", description: "Double 1/4 Pound, Lettuce, Cheese, Thousand Island Dressing", price: 0, category: 'Lunch', image: '', tags: ['Burger', 'Trucker Favorite', 'Legend'] },
  { id: 'br3', name: "MUSHROOM BURGER", description: "Patty with Mushrooms, Onions & Cheese", price: 0, category: 'Lunch', image: '', tags: ['Burger'] },
  { id: 'br4', name: "FRIED EGG BURGER", description: "Patty with Bacon, Cheese & Fried Egg", price: 0, category: 'Lunch', image: '', tags: ['Burger'] },

  // SPECIALTIES
  { id: 'nys1', name: "NEW YORK SPECIAL", description: "Chicken or Gyro served over rice.", price: 0, category: 'Lunch', image: '', tags: ['Specialty', 'Legend'] },

  // SANDWICHES
  { id: 's1', name: "GRILLED HAM CHEESE", description: "Classic melted cheese and savory ham.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's2', name: "B.L.T.", description: "Bacon, lettuce, and tomato on toasted bread.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's3', name: "GRILLED CHEESE", description: "Our golden-brown signature grilled cheese.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's4', name: "FISH SANDWICH", description: "Fried fish fillet with tartar sauce and lettuce.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's5', name: "PHILLY CHEESESTEAK", description: "Thinly sliced steak with peppers, onions, and cheese.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's6', name: "PATTY MELT", description: "Hamburger topped with onions, Double Cheese on Wheat Bread", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's7', name: "CHICKEN MELT", description: "Grilled chicken with melted cheese on wheat bread.", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },
  { id: 's8', name: "ONE EYED JACK", description: "Grilled Ham Cheese with Fried Egg on Wheat Bread", price: 0, category: 'Lunch', image: '', tags: ['Sandwich'] },

  // WINGS
  { id: 'w1', name: "TWO JUMBO FRIED DRUMSTICKS", description: "Massive, crispy, and fried to perfection.", price: 0, category: 'Lunch', image: '', tags: ['Wings'] },

  // BEVERAGES
  { id: 'bev1', name: "Hot Tea", description: "Soothing hot tea, variety of blends.", price: 0, category: 'Sides', image: '', tags: ['Beverage'] },
  { id: 'bev2', name: "Coffee", description: "Freshly brewed house blend.", price: 0, category: 'Sides', image: '', tags: ['Beverage'] },
  { id: 'bev3', name: "Milk", description: "Cold and refreshing whole milk.", price: 0, category: 'Sides', image: '', tags: ['Beverage'] },
  { id: 'bev4', name: "Soft Drink", description: "Assorted soda flavors.", price: 0, category: 'Sides', image: '', tags: ['Beverage'] },
  { id: 'bev5', name: "Hot Chocolate", description: "Rich cocoa topped with whipped cream.", price: 0, category: 'Sides', image: '', tags: ['Beverage'] },
  { id: 'bev6', name: "Juice", description: "Choice of Orange, Apple, or Cranberry.", price: 0, category: 'Sides', image: '', tags: ['Juice', 'Beverage'] },

  // SHAKES
  { id: 'st1', name: "Vanilla Malt / Shake", description: "Creamy vanilla bean ice cream.", price: 0, category: 'Shakes', image: '', tags: ['Sweet Treats'] },
  { id: 'st2', name: "Chocolate Malt / Shake", description: "Rich Belgian chocolate blend.", price: 0, category: 'Shakes', image: '', tags: ['Sweet Treats'] },
  { id: 'st3', name: "Strawberry Malt / Shake", description: "Fresh summer strawberries and cream.", price: 0, category: 'Shakes', image: '', tags: ['Sweet Treats'] },
  { id: 'st4', name: "Ice Cream Float", description: "Old-fashioned Root Beer with a massive scoop of vanilla.", price: 0, category: 'Shakes', image: '', tags: ['Sweet Treats'] },

  // SIDES
  { id: 'side1', name: "O'Brian Hashbrowns", description: "Diced potatoes with sautéed onions and peppers.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side2', name: "Hash Browns", description: "Classic crispy shredded potatoes.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side3', name: "Side Meats", description: "Choice of Bacon, Ham, Sausage, or Gyro.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side4', name: "2 Eggs", description: "Fresh farm eggs prepared any style.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side5', name: "1 Egg", description: "Single farm egg prepared any style.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side6', name: "Toast", description: "Choice of White, Wheat, or Texas Toast.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side7', name: "French Fries", description: "Golden crinkle-cut or straight fries.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'side8', name: "Onion Rings", description: "Thick-cut and beer-battered.", price: 0, category: 'Sides', image: '', tags: ['Side'] },
  { id: 'specialside1', name: "CHILI CHEESE FRIES", description: "Loaded with homemade chili and melted cheddar.", price: 0, category: 'Sides', image: '', tags: ['Loaded', 'Side'] }
];