export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  fullContent: string;
  includes: string[];
  hero: string;
  gallery: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "wedding",
    title: "Wedding Photography & Cinematic Videography",
    short: "Capture every emotion, ritual, and celebration of your special day.",
    description: "Capture every emotion, ritual, and celebration of your special day with our professional wedding photography and cinematic videography services.",
    fullContent: "Your wedding is one of the most important days of your life, and we ensure every moment is captured beautifully. From traditional rituals to candid emotions, our team blends creativity and professionalism to deliver stunning visuals. We specialize in both traditional and cinematic styles, ensuring your memories are preserved in the most artistic way possible.",
    includes: [
      "Pre-wedding photoshoots",
      "Full wedding day coverage",
      "Candid photography",
      "Cinematic wedding films",
      "High-quality photo albums",
      "Drone shots (if required)",
    ],
    hero: "https://images.unsplash.com/photo-1519741497674-611481863552?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1200&q=80",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&q=80",
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=1200&q=80",
      "https://images.unsplash.com/photo-1525772764200-be829a350797?w=1200&q=80",
    ],
    cta: "Book Your Wedding Shoot",
  },
  {
    slug: "baby-shoot",
    title: "Baby Photography & Newborn Shoots",
    short: "Capture the innocence and cuteness of your little one.",
    description: "Capture the innocence and cuteness of your little one with creative and safe baby photography sessions.",
    fullContent: "Baby moments are precious and short-lived. We create beautiful, memorable photographs that you can cherish forever. Our baby shoots are done in a safe, comfortable, and creative environment. We use themed setups, props, and soft lighting to ensure the best results.",
    includes: [
      "Newborn photography",
      "Monthly milestone shoots",
      "Themed baby photoshoots",
      "Family & baby portraits",
      "Indoor & outdoor sessions",
    ],
    hero: "https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&q=80",
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQy8hAzeZc6QZIjtwfM_734_8knSsRno6p8mA&s",
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?w=1200&q=80",
    ],
    cta: "Book Baby Shoot",
  },
  {
    slug: "puberty",
    title: "Puberty Ceremony Photography",
    short: "Elegant and culturally rich photography for traditional puberty ceremonies.",
    description: "Elegant and culturally rich photography for traditional puberty ceremonies.",
    fullContent: "Puberty ceremonies are an important cultural milestone. We capture every ritual, tradition, and celebration with respect and attention to detail. Our team ensures that every special moment is preserved beautifully for lifelong memories.",
    includes: [
      "Traditional ceremony coverage",
      "Family portraits",
      "Candid photography",
      "Ritual highlights",
      "Album design",
    ],
    hero: "https://www.jaihindhphotography.com/wp-content/uploads/2025/03/Puberty-Photography-9.jpg",
    gallery: [
      "https://sidphoto.in/wp-content/uploads/2024/09/WhatsApp-Image-2024-09-23-at-15.46.39-22.jpeg",
      "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=1200&q=80",
    ],
    cta: "Book Event Coverage",
  },
  {
    slug: "birthday",
    title: "Birthday Photography & Event Coverage",
    short: "Capture the joy, fun, and excitement of birthday celebrations.",
    description: "Capture the joy, fun, and excitement of birthday celebrations with professional photography.",
    fullContent: "From kids’ birthdays to milestone celebrations, we ensure every smile, laugh, and moment is captured perfectly. We focus on candid moments, decorations, cake cutting, and guest interactions to create a complete story of your celebration.",
    includes: [
      "Kids birthday shoots",
      "Cake cutting highlights",
      "Candid photography",
      "Event videography",
      "Decoration & setup coverage",
    ],
    hero: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=1200&q=80",
      "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=1200&q=80",
    ],
    cta: "Book Birthday Shoot",
  },
  {
    slug: "housewarming",
    title: "Housewarming Photography & Videography",
    short: "Preserve the memories of your new beginnings.",
    description: "Preserve the memories of your new beginnings with our professional housewarming coverage.",
    fullContent: "A new home marks a new journey. We capture every special moment of your housewarming ceremony—from rituals to family gatherings. Our team ensures your memories are documented with clarity, emotion, and elegance.",
    includes: [
      "Ritual photography",
      "Family moments",
      "Candid coverage",
      "Full event videography",
      "Highlight videos",
    ],
    hero: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200&q=80",
    ],
    cta: "Book Housewarming Shoot",
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);
