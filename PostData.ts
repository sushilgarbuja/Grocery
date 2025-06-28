export interface typePostData {
    id: number;
    title: string;
    slug: string;
    description: string;
    images: string[];
    price: number;
  }
  
  const postData: typePostData[] = [
    {
      id: 1,
      title: 'Fresh Orange',
      slug: 'fresh-orange',
      description:
        'Freshly squeezed orange juice bursts with tangy sweetness, offering a refreshing and natural taste. Paired with juicy orange slices, it’s a vibrant and healthy treat packed with vitamin C. Perfect for breakfast or a midday boost, this citrus combo energizes your day and delights your taste buds with every sip and bite.',
        price: 23209,
      images: [
        'https://cdn.pixabay.com/photo/2017/02/26/12/27/oranges-2100108_1280.jpg',
      ],
      
    },
    {
      id: 2,
      title: 'Berry Blast',
      slug: 'berry-blast',
      description:
        'A delightful blend of strawberries, blueberries, and raspberries, this berry juice is rich in antioxidants and full of flavor. It’s a perfect pick-me-up for any time of the day. Refreshing, tangy, and sweet, each sip is packed with fruity goodness that revitalizes and satisfies your cravings in the healthiest way possible.',
        price: 209,
      images: [
        'https://images.unsplash.com/photo-1573997675954-ff00272e0d72?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmVycnklMjBibGFzdHxlbnwwfHwwfHx8MA%3D%3D',
      ],
    },
    {
      id: 3,
      title: 'Tropical Punch',
      slug: 'tropical-punch',
      description:
        'This vibrant mix of pineapple, mango, and passionfruit delivers a tropical escape in every sip. Bursting with flavor and naturally sweet, it’s a summer favorite that refreshes like no other. Great for parties, brunch, or just relaxing on a sunny afternoon, this juice brings the beach vibes right to your glass.',
        price: 232,
      images: [
        'https://images.unsplash.com/photo-1553279768-865429fa0078?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWFuZ298ZW58MHx8MHx8fDA%3D',
      ],
    },
    {
      id: 4,
      title: 'Green Goodness',
      slug: 'green-goodness',
      description:
        'Made from kale, spinach, green apple, and cucumber, this nutrient-packed juice is your go-to detox drink. It’s earthy yet refreshing with a subtle sweetness that makes it incredibly drinkable. Whether you’re cleansing or just want something healthy, this green juice will leave you feeling energized and ready to take on the day.',
        price: 658,
      images: [
        'https://images.unsplash.com/photo-1648565115203-21ae69e819cc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdyZWVuJTIwYXBwbGV8ZW58MHx8MHx8fDA%3D'
      ],
    },
    {
      id: 5,
      title: 'Lemon Zest',
      slug: 'lemon-zest',
      description:
        'This tangy lemonade with a splash of mint is the ultimate refresher. Served chilled, it cools you down instantly while giving a zesty kick that lingers. Ideal for hot afternoons or post-workout recovery, it’s low in sugar and high in citrusy goodness. Enjoy a guilt-free, revitalizing experience with every glass.',
      images: [
        'https://images.unsplash.com/photo-1622126801871-047401fc5cda?q=80&w=1000'
      ],
      price: 399,
    },
    {
      id: 6,
      title: 'Carrot Kick',
      slug: 'carrot-kick',
      description:
        'A bold mix of carrots, ginger, and a hint of lemon, this juice offers a spicy kick with every sip. It’s loaded with beta-carotene and vitamins to support your eyesight and immune system. Slightly sweet and mildly spicy, it’s a powerful way to start your morning or recover after a workout.',
      images: [
        'https://images.unsplash.com/photo-1576402187878-974f3c3b1d60?q=80&w=1000'
      ],
      price: 639,
    },
    {
      id: 7,
      title: 'Apple Delight',
      slug: 'apple-delight',
      description:
        'Juicy red apples juiced to perfection, this drink is sweet, crisp, and incredibly refreshing. It’s a classic flavor that never goes out of style and appeals to all ages. Full of fiber and nutrients, this apple juice makes for a healthy companion to any meal or a standalone treat anytime.',
      images: [
        'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?q=80&w=1000',
      ],
      price: 498,
    },
    {
      id: 8,
      title: 'Watermelon Wave',
      slug: 'watermelon-wave',
      description:
        'Hydrating and sweet, this watermelon juice is your go-to drink for sunny days. It’s refreshing, juicy, and loaded with hydration and antioxidants. Whether you’re poolside, beachside, or inside, this cool drink brings summer vibes and helps keep your body cool and refreshed with every satisfying gulp.',
      images: [
        'https://images.unsplash.com/photo-1551024734-0e0b9b7f1c3b?q=80&w=1000',
      ],
      price: 438,
    },
    {
      id: 9,
      title: 'Grapefruit Glow',
      slug: 'grapefruit-glow',
      description:
        'Tart, juicy, and slightly bitter, grapefruit juice wakes up your senses and supports digestion. It’s naturally low in calories and high in vitamin C. This vibrant pink drink is perfect for morning routines, helping your skin glow and your body feel energized. A perfect balance of bold and refreshing.',
      images: [
        'https://images.unsplash.com/photo-1616699009112-c2d708c4691e?q=80&w=1000',
      ],
      price: 454,
    },
    {
      id: 10,
      title: 'Mint Mojito Juice',
      slug: 'mint-mojito-juice',
      description:
        'A non-alcoholic mojito blend with lime, mint, and sparkling water that cools and refreshes like no other. Perfect for hot days or as a dinner party mocktail, this minty drink balances citrus and sweetness in every chilled sip. It’s crisp, clean, and leaves you feeling fresh and energized.',
        price: 595,
      images: [
        'https://images.unsplash.com/photo-1598511720139-22e84f117300?q=80&w=1000',
      ],
    },
  ];
  
export default postData;