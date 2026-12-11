export type ProjectCategory = "drupal" | "web" | "app";

export type ProjectData = {
  key: string; // translation key prefix in "Projects"
  image: string;
  projectUrl?: string;
  sourceCodeUrl?: string;
  stack: string[];
  category: ProjectCategory;
  featured?: boolean;
};

export const projects: ProjectData[] = [
  {
    key: "labfem",
    image: "/projects/labfem.webp",
    projectUrl: "https://labfem.vercel.app/",
    sourceCodeUrl: "https://github.com/Cardozo1w/labfem",
    stack: ["Drupal", "Gatsby", "GraphQL", "Tailwind"],
    category: "drupal",
    featured: true,
  },
  {
    key: "myDreamPlace",
    image: "/projects/my-dream-place.webp",
    projectUrl: "https://com-gatsby-drupal.vercel.app/",
    sourceCodeUrl: "https://github.com/Cardoso1205/com.gatsby.drupal",
    stack: ["Drupal", "Gatsby", "GraphQL"],
    category: "drupal",
    featured: true,
  },
  {
    key: "raffleSystem",
    image: "/projects/raffle-system.webp",
    projectUrl: "https://v0-raffle-ticket-interface.vercel.app/",
    sourceCodeUrl: "https://github.com/Cardozo1w/raffle-system",
    stack: ["Next.js", "Supabase", "Tailwind"],
    category: "app",
    featured: true,
  },
  {
    key: "iosCalculator",
    image: "/projects/ios-calculator.webp",
    sourceCodeUrl: "https://github.com/Cardozo1w/calculator-react-native",
    stack: ["React Native", "TypeScript"],
    category: "app",
    featured: true,
  },
  {
    key: "blogCardoso",
    image: "/projects/blog-cardoso.webp",
    projectUrl: "https://www.oscar-cardoso.com/",
    sourceCodeUrl: "https://github.com/Cardozo1w/blog",
    stack: ["Next.js", "Sanity", "Three.js"],
    category: "web",
  },
  {
    key: "hotelGatsbySite",
    image: "/projects/hotel-gatsby-site.webp",
    projectUrl: "https://hotel-gatsby-site.netlify.app/",
    sourceCodeUrl: "https://github.com/Cardozo1w/hotel-gatsby",
    stack: ["Gatsby", "DatoCMS", "GraphQL"],
    category: "web",
  },
  {
    key: "blogCafe",
    image: "/projects/blog-cafe.webp",
    projectUrl: "https://cardoso2.netlify.app/",
    stack: ["HTML", "CSS"],
    category: "web",
  },
  {
    key: "bienesRaices",
    image: "/projects/bienes-raices.webp",
    projectUrl: "https://cardoso1.netlify.app/",
    stack: ["HTML", "CSS"],
    category: "web",
  },
];
