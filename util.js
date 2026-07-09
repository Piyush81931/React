const restList = [
  {
    id: 'rst_001',
    name: 'KFC',
    tagline: "It's Finger Lickin' Good",
    cuisines: ['Fast Food', 'Burgers', 'Fried Chicken', 'American'],
    isVeg: false,
    rating: 4.3,
    ratingCount: 12500,
    deliveryTime: {
      min: 25,
      max: 30,
      unit: 'mins'
    },
    distanceKm: 2.1,
    priceForTwo: 60000,
    costForOnePerson: 30000,
    area: 'Sadar Bazaar',
    city: 'Meerut',
    address: 'Shop 12, Sadar Bazaar Main Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=K',
    coverImage: 'https://foodish-api.com/images/burger/burger22.jpg',
    featuredDish: {
      name: 'Hot & Crispy Chicken Bucket',
      price: 39900,
      image: 'https://foodish-api.com/images/burger/burger12.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'KFC50',
        description: 'Flat 50% OFF up to ₹100',
        type: 'PERCENT'
      },
      {
        code: 'FREEDEL',
        description: 'Free delivery above ₹199',
        type: 'DELIVERY'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Trending', 'Bulk Order']
  },
  {
    id: 'rst_002',
    name: "McDonald's",
    tagline: "I'm Lovin' It",
    cuisines: ['Burgers', 'Fast Food', 'Beverages', 'Desserts'],
    isVeg: false,
    rating: 4.4,
    ratingCount: 21300,
    deliveryTime: {
      min: 20,
      max: 25,
      unit: 'mins'
    },
    distanceKm: 1.4,
    priceForTwo: 45000,
    costForOnePerson: 22500,
    area: 'Civil Lines',
    city: 'Meerut',
    address: 'MG Plaza, Civil Lines, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=M',
    coverImage: 'https://foodish-api.com/images/burger/burger44.jpg',
    featuredDish: {
      name: 'McSpicy Paneer Burger',
      price: 17900,
      image: 'https://foodish-api.com/images/burger/burger34.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'MCD20',
        description: '20% OFF on orders above ₹149',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Trending', 'Kids Favourite']
  },
  {
    id: 'rst_003',
    name: "Domino's Pizza",
    tagline: 'Oh Yes We Did!',
    cuisines: ['Pizza', 'Italian', 'Fast Food'],
    isVeg: false,
    rating: 4.2,
    ratingCount: 18700,
    deliveryTime: {
      min: 30,
      max: 35,
      unit: 'mins'
    },
    distanceKm: 3.0,
    priceForTwo: 55000,
    costForOnePerson: 27500,
    area: 'Shastri Nagar',
    city: 'Meerut',
    address: 'Plot 4, Shastri Nagar Market, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=DP',
    coverImage: 'https://foodish-api.com/images/pizza/pizza33.jpg',
    featuredDish: {
      name: 'Farmhouse Pizza (Medium)',
      price: 29900,
      image: 'https://foodish-api.com/images/pizza/pizza10.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'PIZZA50',
        description: 'Buy 1 Get 1 Free on all pizzas',
        type: 'BOGO'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['30 min Delivery']
  },
  {
    id: 'rst_004',
    name: 'Pizza Hut',
    tagline: 'No One OutPizzas the Hut',
    cuisines: ['Pizza', 'Italian', 'Pasta'],
    isVeg: false,
    rating: 4.1,
    ratingCount: 9800,
    deliveryTime: {
      min: 35,
      max: 40,
      unit: 'mins'
    },
    distanceKm: 4.2,
    priceForTwo: 65000,
    costForOnePerson: 32500,
    area: 'Delhi Road',
    city: 'Meerut',
    address: 'Unit 3, Delhi Road Complex, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=PH',
    coverImage: 'https://foodish-api.com/images/pizza/pizza55.jpg',
    featuredDish: {
      name: 'Cheese Burst Pizza',
      price: 34900,
      image: 'https://foodish-api.com/images/pizza/pizza25.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'HUT40',
        description: 'Flat 40% OFF',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: []
  },
  {
    id: 'rst_005',
    name: 'Subway',
    tagline: 'Eat Fresh',
    cuisines: ['Sandwiches', 'Salads', 'Healthy Food'],
    isVeg: false,
    rating: 4.3,
    ratingCount: 6200,
    deliveryTime: {
      min: 20,
      max: 25,
      unit: 'mins'
    },
    distanceKm: 1.9,
    priceForTwo: 40000,
    costForOnePerson: 20000,
    area: 'Begum Bridge Road',
    city: 'Meerut',
    address: 'Shop 7, Begum Bridge Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=S',
    coverImage: 'https://foodish-api.com/images/burger/burger15.jpg',
    featuredDish: {
      name: 'Veggie Delite Footlong',
      price: 21900,
      image: 'https://foodish-api.com/images/burger/burger5.jpg',
      isBestseller: false
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Healthy Choice']
  },
  {
    id: 'rst_006',
    name: 'Burger King',
    tagline: 'Have It Your Way',
    cuisines: ['Burgers', 'Fast Food'],
    isVeg: false,
    rating: 4.2,
    ratingCount: 8300,
    deliveryTime: {
      min: 25,
      max: 30,
      unit: 'mins'
    },
    distanceKm: 2.7,
    priceForTwo: 42000,
    costForOnePerson: 21000,
    area: 'Garh Road',
    city: 'Meerut',
    address: 'Star Mall, Garh Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=BK',
    coverImage: 'https://foodish-api.com/images/burger/burger70.jpg',
    featuredDish: {
      name: 'Whopper Meal',
      price: 24900,
      image: 'https://foodish-api.com/images/burger/burger50.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'BK1PLUS1',
        description: '1+1 on Whopper',
        type: 'BOGO'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Trending']
  },
  {
    id: 'rst_007',
    name: "Haldiram's",
    tagline: 'Taste of Tradition',
    cuisines: ['North Indian', 'Sweets', 'Snacks', 'Thali'],
    isVeg: true,
    rating: 4.5,
    ratingCount: 15400,
    deliveryTime: {
      min: 30,
      max: 35,
      unit: 'mins'
    },
    distanceKm: 3.5,
    priceForTwo: 50000,
    costForOnePerson: 25000,
    area: 'Abu Lane',
    city: 'Meerut',
    address: 'Abu Lane Market, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=H',
    coverImage: 'https://foodish-api.com/images/samosa/samosa9.jpg',
    featuredDish: {
      name: 'Raj Kachori',
      price: 12000,
      image: 'https://foodish-api.com/images/samosa/samosa3.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'SWEET10',
        description: '10% OFF on sweets',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Pure Veg', 'Gold Store']
  },
  {
    id: 'rst_008',
    name: 'Barbeque Nation',
    tagline: 'Live Grill on Your Table',
    cuisines: ['North Indian', 'BBQ', 'Kebabs', 'Buffet'],
    isVeg: false,
    rating: 4.4,
    ratingCount: 7600,
    deliveryTime: {
      min: 45,
      max: 50,
      unit: 'mins'
    },
    distanceKm: 5.1,
    priceForTwo: 160000,
    costForOnePerson: 80000,
    area: 'Delhi Road',
    city: 'Meerut',
    address: '3rd Floor, Pacific Mall, Delhi Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=BN',
    coverImage:
      'https://foodish-api.com/images/butter-chicken/butter-chicken17.jpg',
    featuredDish: {
      name: 'Grilled Chicken Platter',
      price: 45000,
      image:
        'https://foodish-api.com/images/butter-chicken/butter-chicken7.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'BBQ200',
        description: 'Flat ₹200 OFF above ₹999',
        type: 'FLAT'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Fine Dine', 'Buffet']
  },
  {
    id: 'rst_009',
    name: 'Behrouz Biryani',
    tagline: 'Bring Home the Dawat',
    cuisines: ['Biryani', 'Mughlai', 'North Indian'],
    isVeg: false,
    rating: 4.3,
    ratingCount: 11200,
    deliveryTime: {
      min: 35,
      max: 40,
      unit: 'mins'
    },
    distanceKm: 4.0,
    priceForTwo: 58000,
    costForOnePerson: 29000,
    area: 'Rohta Road',
    city: 'Meerut',
    address: 'Cloud Kitchen Hub, Rohta Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=BB',
    coverImage: 'https://foodish-api.com/images/biryani/biryani25.jpg',
    featuredDish: {
      name: 'Hyderabadi Chicken Dum Biryani',
      price: 32900,
      image: 'https://foodish-api.com/images/biryani/biryani15.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Biryani Special']
  },
  {
    id: 'rst_010',
    name: 'Wow! Momo',
    tagline: 'MoMorable Bites',
    cuisines: ['Tibetan', 'Chinese', 'Momos'],
    isVeg: false,
    rating: 4.1,
    ratingCount: 5400,
    deliveryTime: {
      min: 20,
      max: 25,
      unit: 'mins'
    },
    distanceKm: 1.6,
    priceForTwo: 30000,
    costForOnePerson: 15000,
    area: 'Baccha Park',
    city: 'Meerut',
    address: 'Baccha Park Circle, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=WM',
    coverImage: 'https://foodish-api.com/images/dosa/dosa40.jpg',
    featuredDish: {
      name: 'Chicken Steam Momo (8 pcs)',
      price: 12900,
      image: 'https://foodish-api.com/images/dosa/dosa20.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'MOMO15',
        description: '15% OFF up to ₹75',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Quick Bite']
  },
  {
    id: 'rst_011',
    name: 'Chai Point',
    tagline: 'Chai Ho Toh Aisi',
    cuisines: ['Beverages', 'Snacks', 'Bakery'],
    isVeg: true,
    rating: 4.0,
    ratingCount: 3100,
    deliveryTime: {
      min: 15,
      max: 20,
      unit: 'mins'
    },
    distanceKm: 0.9,
    priceForTwo: 20000,
    costForOnePerson: 10000,
    area: 'University Road',
    city: 'Meerut',
    address: 'CCS University Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=CP',
    coverImage: 'https://foodish-api.com/images/dessert/dessert14.jpg',
    featuredDish: {
      name: 'Kulhad Masala Chai',
      price: 4500,
      image: 'https://foodish-api.com/images/dessert/dessert4.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Beverages', 'Quick Bite']
  },
  {
    id: 'rst_012',
    name: 'Faasos',
    tagline: 'Wrap Your Cravings',
    cuisines: ['Wraps', 'Rolls', 'Fast Food'],
    isVeg: false,
    rating: 3.9,
    ratingCount: 4200,
    deliveryTime: {
      min: 25,
      max: 30,
      unit: 'mins'
    },
    distanceKm: 2.3,
    priceForTwo: 32000,
    costForOnePerson: 16000,
    area: 'Kanker Khera',
    city: 'Meerut',
    address: 'Kanker Khera Market, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=F',
    coverImage: 'https://foodish-api.com/images/burger/burger75.jpg',
    featuredDish: {
      name: 'Peri Peri Chicken Wrap',
      price: 15900,
      image: 'https://foodish-api.com/images/burger/burger60.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'WRAP99',
        description: 'Wraps at ₹99',
        type: 'FLAT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: []
  },
  {
    id: 'rst_013',
    name: 'Box8',
    tagline: 'Desi Meals, Delivered',
    cuisines: ['North Indian', 'Rice Bowls', 'Combo Meals'],
    isVeg: false,
    rating: 4.0,
    ratingCount: 5900,
    deliveryTime: {
      min: 30,
      max: 35,
      unit: 'mins'
    },
    distanceKm: 3.2,
    priceForTwo: 38000,
    costForOnePerson: 19000,
    area: 'Meerut Cantt',
    city: 'Meerut',
    address: 'Cantt Area Market, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=B',
    coverImage: 'https://foodish-api.com/images/rice/rice18.jpg',
    featuredDish: {
      name: 'Punjabi Tadka Rice Bowl',
      price: 17900,
      image: 'https://foodish-api.com/images/rice/rice8.jpg',
      isBestseller: false
    },
    offers: [],
    isOpen: false,
    isPromoted: false,
    tags: ['Closed Now']
  },
  {
    id: 'rst_014',
    name: 'Sagar Ratna',
    tagline: 'Pure South Indian Delight',
    cuisines: ['South Indian', 'Dosa', 'Vegetarian'],
    isVeg: true,
    rating: 4.4,
    ratingCount: 8900,
    deliveryTime: {
      min: 30,
      max: 35,
      unit: 'mins'
    },
    distanceKm: 3.8,
    priceForTwo: 48000,
    costForOnePerson: 24000,
    area: 'Shivaji Road',
    city: 'Meerut',
    address: 'Shivaji Road Crossing, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=SR',
    coverImage: 'https://foodish-api.com/images/dosa/dosa50.jpg',
    featuredDish: {
      name: 'Masala Dosa',
      price: 14900,
      image: 'https://foodish-api.com/images/dosa/dosa30.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'SOUTH10',
        description: '10% OFF above ₹299',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Pure Veg']
  },
  {
    id: 'rst_015',
    name: 'Bikanervala',
    tagline: 'Sweetness of Tradition',
    cuisines: ['Sweets', 'North Indian', 'Chaat'],
    isVeg: true,
    rating: 4.3,
    ratingCount: 10200,
    deliveryTime: {
      min: 30,
      max: 40,
      unit: 'mins'
    },
    distanceKm: 4.5,
    priceForTwo: 52000,
    costForOnePerson: 26000,
    area: 'Bagpat Road',
    city: 'Meerut',
    address: 'Bagpat Road Circle, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=B',
    coverImage: 'https://foodish-api.com/images/samosa/samosa20.jpg',
    featuredDish: {
      name: 'Chole Bhature',
      price: 13900,
      image: 'https://foodish-api.com/images/samosa/samosa15.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Pure Veg', 'Sweets']
  },
  {
    id: 'rst_016',
    name: 'Chinese Wok Express',
    tagline: 'Authentic Indo-Chinese',
    cuisines: ['Chinese', 'Indo-Chinese', 'Noodles'],
    isVeg: false,
    rating: 3.8,
    ratingCount: 2700,
    deliveryTime: {
      min: 25,
      max: 30,
      unit: 'mins'
    },
    distanceKm: 2.9,
    priceForTwo: 35000,
    costForOnePerson: 17500,
    area: 'Jagriti Vihar',
    city: 'Meerut',
    address: 'Jagriti Vihar Sector 4, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=CW',
    coverImage: 'https://foodish-api.com/images/rice/rice30.jpg',
    featuredDish: {
      name: 'Chicken Hakka Noodles',
      price: 16900,
      image: 'https://foodish-api.com/images/rice/rice20.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'WOK20',
        description: '20% OFF on first order',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['New']
  },
  {
    id: 'rst_017',
    name: 'Cafe Coffee Day',
    tagline: 'A Lot Can Happen Over Coffee',
    cuisines: ['Cafe', 'Beverages', 'Continental', 'Sandwiches'],
    isVeg: false,
    rating: 4.0,
    ratingCount: 6700,
    deliveryTime: {
      min: 20,
      max: 25,
      unit: 'mins'
    },
    distanceKm: 1.8,
    priceForTwo: 42000,
    costForOnePerson: 21000,
    area: 'Rajendra Nagar',
    city: 'Meerut',
    address: 'Rajendra Nagar Sector B, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=CC',
    coverImage: 'https://foodish-api.com/images/dessert/dessert8.jpg',
    featuredDish: {
      name: 'Cappuccino & Brownie Combo',
      price: 22900,
      image: 'https://foodish-api.com/images/dessert/dessert18.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Cafe']
  },
  {
    id: 'rst_018',
    name: 'Starbucks',
    tagline: 'Inspiring the Human Spirit',
    cuisines: ['Cafe', 'Beverages', 'Bakery'],
    isVeg: false,
    rating: 4.5,
    ratingCount: 9100,
    deliveryTime: {
      min: 25,
      max: 30,
      unit: 'mins'
    },
    distanceKm: 3.6,
    priceForTwo: 70000,
    costForOnePerson: 35000,
    area: 'Pacific Mall',
    city: 'Meerut',
    address: 'Ground Floor, Pacific Mall, Delhi Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=S',
    coverImage: 'https://foodish-api.com/images/dessert/dessert15.jpg',
    featuredDish: {
      name: 'Caramel Frappuccino',
      price: 29500,
      image: 'https://foodish-api.com/images/dessert/dessert25.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'SBUX10',
        description: '10% OFF via app',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Premium']
  },
  {
    id: 'rst_019',
    name: 'Baskin Robbins',
    tagline: '31 Flavours of Happiness',
    cuisines: ['Ice Cream', 'Desserts'],
    isVeg: true,
    rating: 4.4,
    ratingCount: 7300,
    deliveryTime: {
      min: 20,
      max: 25,
      unit: 'mins'
    },
    distanceKm: 2.0,
    priceForTwo: 30000,
    costForOnePerson: 15000,
    area: 'Suraj Kund',
    city: 'Meerut',
    address: 'Suraj Kund Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=BR',
    coverImage: 'https://foodish-api.com/images/dessert/dessert20.jpg',
    featuredDish: {
      name: 'Double Scoop Sundae',
      price: 15900,
      image: 'https://foodish-api.com/images/dessert/dessert30.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'SCOOP50',
        description: '50% OFF on 2nd scoop',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Desserts']
  },
  {
    id: 'rst_020',
    name: 'Natural Ice Cream',
    tagline: 'Purely Natural',
    cuisines: ['Ice Cream', 'Desserts'],
    isVeg: true,
    rating: 4.6,
    ratingCount: 6100,
    deliveryTime: {
      min: 15,
      max: 20,
      unit: 'mins'
    },
    distanceKm: 1.2,
    priceForTwo: 28000,
    costForOnePerson: 14000,
    area: 'Shastri Nagar',
    city: 'Meerut',
    address: 'Shastri Nagar Chowk, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=NI',
    coverImage: 'https://foodish-api.com/images/dessert/dessert23.jpg',
    featuredDish: {
      name: 'Tender Coconut Ice Cream',
      price: 9900,
      image: 'https://foodish-api.com/images/dessert/dessert33.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: ['Local Favourite', 'Pure Veg']
  },
  {
    id: 'rst_021',
    name: 'Pind Balluchi',
    tagline: 'Farm Fresh, Truly Punjabi',
    cuisines: ['Punjabi', 'North Indian', 'Mughlai'],
    isVeg: false,
    rating: 4.2,
    ratingCount: 5800,
    deliveryTime: {
      min: 40,
      max: 45,
      unit: 'mins'
    },
    distanceKm: 5.5,
    priceForTwo: 90000,
    costForOnePerson: 45000,
    area: 'Delhi Road',
    city: 'Meerut',
    address: '2nd Floor, Delhi Road Highway, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=PB',
    coverImage:
      'https://foodish-api.com/images/butter-chicken/butter-chicken20.jpg',
    featuredDish: {
      name: 'Butter Chicken with Lachha Paratha',
      price: 38900,
      image:
        'https://foodish-api.com/images/butter-chicken/butter-chicken15.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'PIND100',
        description: 'Flat ₹100 OFF above ₹599',
        type: 'FLAT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Fine Dine']
  },
  {
    id: 'rst_022',
    name: 'Meghana Foods',
    tagline: 'Andhra Style Biryani Specialists',
    cuisines: ['Andhra', 'Biryani', 'South Indian'],
    isVeg: false,
    rating: 4.5,
    ratingCount: 9600,
    deliveryTime: {
      min: 35,
      max: 40,
      unit: 'mins'
    },
    distanceKm: 4.1,
    priceForTwo: 62000,
    costForOnePerson: 31000,
    area: 'Modipuram',
    city: 'Meerut',
    address: 'Modipuram Bypass Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=MF',
    coverImage: 'https://foodish-api.com/images/biryani/biryani50.jpg',
    featuredDish: {
      name: 'Boneless Chicken Biryani',
      price: 33900,
      image: 'https://foodish-api.com/images/biryani/biryani40.jpg',
      isBestseller: true
    },
    offers: [],
    isOpen: true,
    isPromoted: true,
    tags: ['Biryani Special', 'Trending']
  },
  {
    id: 'rst_023',
    name: 'Paradise Biryani',
    tagline: 'The Original Hyderabadi Taste',
    cuisines: ['Biryani', 'Hyderabadi', 'Mughlai'],
    isVeg: false,
    rating: 4.4,
    ratingCount: 13400,
    deliveryTime: {
      min: 35,
      max: 40,
      unit: 'mins'
    },
    distanceKm: 3.9,
    priceForTwo: 64000,
    costForOnePerson: 32000,
    area: 'Meerut Cantt',
    city: 'Meerut',
    address: 'Cantt Main Bazaar, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=PB',
    coverImage: 'https://foodish-api.com/images/biryani/biryani65.jpg',
    featuredDish: {
      name: 'Mutton Biryani (Full)',
      price: 42900,
      image: 'https://foodish-api.com/images/biryani/biryani55.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'PARA15',
        description: '15% OFF up to ₹120',
        type: 'PERCENT'
      }
    ],
    isOpen: true,
    isPromoted: false,
    tags: ['Biryani Special']
  },
  {
    id: 'rst_024',
    name: 'Truffles',
    tagline: 'Where Every Meal is a Celebration',
    cuisines: ['Continental', 'Multi-Cuisine', 'Burgers', 'Pasta'],
    isVeg: false,
    rating: 4.1,
    ratingCount: 4700,
    deliveryTime: {
      min: 30,
      max: 35,
      unit: 'mins'
    },
    distanceKm: 3.3,
    priceForTwo: 75000,
    costForOnePerson: 37500,
    area: 'West End Road',
    city: 'Meerut',
    address: 'West End Road, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=T',
    coverImage: 'https://foodish-api.com/images/pasta/pasta20.jpg',
    featuredDish: {
      name: 'Grilled Cottage Cheese Steak',
      price: 29900,
      image: 'https://foodish-api.com/images/pasta/pasta10.jpg',
      isBestseller: false
    },
    offers: [],
    isOpen: true,
    isPromoted: false,
    tags: []
  },
  {
    id: 'rst_025',
    name: "Domino's - Express Outlet",
    tagline: 'Oh Yes We Did! (Express)',
    cuisines: ['Pizza', 'Fast Food', 'Italian'],
    isVeg: false,
    rating: 3.9,
    ratingCount: 2100,
    deliveryTime: {
      min: 15,
      max: 20,
      unit: 'mins'
    },
    distanceKm: 0.8,
    priceForTwo: 50000,
    costForOnePerson: 25000,
    area: 'Delhi Gate',
    city: 'Meerut',
    address: 'Delhi Gate Chowk, Meerut, UP',
    logoImage: 'https://placehold.co/200x200/F97316/FFFFFF/png?text=D-',
    coverImage: 'https://foodish-api.com/images/pizza/pizza70.jpg',
    featuredDish: {
      name: 'Pepperoni Feast Pizza (Medium)',
      price: 34900,
      image: 'https://foodish-api.com/images/pizza/pizza60.jpg',
      isBestseller: true
    },
    offers: [
      {
        code: 'EXP15',
        description: '15 min guaranteed delivery or free dessert',
        type: 'SPECIAL'
      }
    ],
    isOpen: true,
    isPromoted: true,
    tags: ['Express Delivery', 'New']
  }
]
export default restList
