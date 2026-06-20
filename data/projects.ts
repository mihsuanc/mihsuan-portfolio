export type ProjectCategory =
  | "E-commerce"
  | "Social content"
  | "AI-Assisted Creative"
  | "Packaging / Print Design"
  | "UI / Product Design";

export type Project = {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  coverImage: string;
  images: string[];
  excerpt: string;
  overview: string;
  challenge?: string;
  solution?: string;
  figmaPrototype?: {
    title: string;
    url: string;
  };
  gallerySections?: {
    title: string;
    description?: string;
    rows: {
      src: string;
      width: number;
      height: number;
    }[][];
  }[];
};

export const categories: ProjectCategory[] = [
  "E-commerce",
  "Social content",
  "AI-Assisted Creative",
  "Packaging / Print Design",
  "UI / Product Design"
];

export const overviewOnlyCategories: ProjectCategory[] = [
  "E-commerce",
  "Social content",
  "Packaging / Print Design"
];

export const projects: Project[] = [
  {
    slug: "campaign-visuals",
    title: "Campaign Visuals",
    year: "2026",
    category: "E-commerce",
    coverImage: "/projects/project-01-cover.jpg",
    images: [],
    excerpt:
      "A collection of e-commerce campaign visuals built for seasonal promotions, shopping moments, and conversion-focused launches.",
    overview:
      "A selection of campaign visuals created to support brand growth, customer engagement, and promotional initiatives.\n\nFrom seasonal campaigns to community milestones and member-exclusive events, each project was designed to create clear communication, memorable experiences, and a consistent visual presence across multiple channels.",
    gallerySections: [
      {
        title: "Cofit 100K Followers Celebration",
        rows: [
          [{ src: "/projects/campaign%20visual/camp01.jpg", width: 5000, height: 3125 }]
        ]
      },
      {
        title: "foodpanda x Cofit Summer Wellness Challenge",
        rows: [
          [{ src: "/projects/campaign%20visual/camp02.jpg", width: 2400, height: 1500 }],
          [{ src: "/projects/campaign%20visual/camp03.jpg", width: 5000, height: 3125 }]
        ]
      },
      {
        title: "ShopBack 38 Celebration",
        rows: [
          [{ src: "/projects/campaign%20visual/camp05.gif", width: 1500, height: 500 }],
          [
            { src: "/projects/campaign%20visual/camp06_1.png", width: 1500, height: 1000 },
            { src: "/projects/campaign%20visual/camp06_2.png", width: 1080, height: 1080 }
          ],
          [
            { src: "/projects/campaign%20visual/camp07_1.gif", width: 1500, height: 1500 },
            { src: "/projects/campaign%20visual/camp07_2.gif", width: 1500, height: 1500 },
            { src: "/projects/campaign%20visual/camp07_3.gif", width: 1500, height: 1500 },
            { src: "/projects/campaign%20visual/camp07_4.gif", width: 1500, height: 1500 }
          ]
        ]
      },
      {
        title: "ShopBack RAF campaign",
        rows: [
          [{ src: "/projects/campaign%20visual/camp08.png", width: 1500, height: 500 }],
          [
            { src: "/projects/campaign%20visual/camp09_1.png", width: 540, height: 144 },
            { src: "/projects/campaign%20visual/camp09_2.png", width: 720, height: 288 },
            { src: "/projects/campaign%20visual/camp09_3.png", width: 750, height: 300 }
          ]
        ]
      },
      {
        title: "Motion Assets of Campaign",
        rows: [
          [
            { src: "/projects/campaign%20visual/camp10_1.gif", width: 1500, height: 500 },
            { src: "/projects/campaign%20visual/camp10_2.gif", width: 1500, height: 500 }
          ],
          [
            { src: "/projects/campaign%20visual/camp11_1.gif", width: 1500, height: 500 },
            { src: "/projects/campaign%20visual/camp11_2.gif", width: 1500, height: 500 }
          ]
        ]
      }
    ]
  },
  {
    slug: "product-pages",
    title: "Product Pages",
    year: "2026",
    category: "E-commerce",
    coverImage: "/projects/project-02-cover.jpg",
    images: [],
    excerpt:
      "Product page design systems that clarify value, organize information, and support purchase decisions.",
    overview:
      "A collection of product landing pages designed for health and wellness brands, focused on communicating product benefits, ingredient science, and target-user needs through clear and conversion-oriented visual storytelling.",
    gallerySections: [
      {
        title: "Liquid Magnesium Supplement",
        rows: [
          [{ src: "/projects/product%20pages/product01.jpg", width: 5000, height: 6250 }]
        ]
      },
      {
        title: "Algae Calcium & Marine Magnesium",
        rows: [
          [{ src: "/projects/product%20pages/product02.jpg", width: 5000, height: 6250 }]
        ]
      },
      {
        title: "Bitter melon & Xanthone",
        rows: [
          [{ src: "/projects/product%20pages/product03.jpg", width: 5000, height: 6250 }]
        ]
      },
      {
        title: "Guilt-Free Meal Pack",
        rows: [
          [{ src: "/projects/product%20pages/product04.jpg", width: 5000, height: 6250 }]
        ]
      }
    ]
  },
  {
    slug: "performance-creative",
    title: "Performance Creative",
    year: "2026",
    category: "E-commerce",
    coverImage: "/projects/project-03-cover.jpg",
    images: [],
    excerpt:
      "Performance-oriented creative assets designed for testing, iteration, and marketing learning.",
    overview:
      "A collection of performance-driven advertising creatives designed for digital marketing campaigns across social media and display platforms.\n\nThe work focuses on translating product benefits, consumer insights, and lifestyle scenarios into visually engaging creatives that capture attention, communicate value quickly, and encourage user engagement.",
    gallerySections: [
      {
        title: "Benefit-Focused Creative",
        rows: [
          [
            { src: "/projects/performance%20creative/per01.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per02.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per03.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per04.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per05.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per06.png", width: 1200, height: 1200 }
          ]
        ]
      },
      {
        title: "Lifestyle Creative",
        rows: [
          [
            { src: "/projects/performance%20creative/per07.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per08.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per09.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per10.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per11.png", width: 1200, height: 1200 },
            { src: "/projects/performance%20creative/per12.png", width: 1200, height: 1200 }
          ]
        ]
      },
      {
        title: "Promotional Creative",
        rows: [
          [
            { src: "/projects/performance%20creative/per13.png", width: 1080, height: 1080 },
            { src: "/projects/performance%20creative/per14.png", width: 1080, height: 1080 },
            { src: "/projects/performance%20creative/per15.png", width: 1080, height: 1080 },
            { src: "/projects/performance%20creative/per16.png", width: 1080, height: 1080 },
            { src: "/projects/performance%20creative/per17.png", width: 1080, height: 1080 },
            { src: "/projects/performance%20creative/per18.png", width: 1080, height: 1080 }
          ]
        ]
      }
    ]
  },
  {
    slug: "social-content",
    title: "Social Content",
    year: "2025",
    category: "Social content",
    coverImage: "/projects/project-04-cover.jpg",
    images: [],
    excerpt:
      "Social media content systems for daily publishing, campaign storytelling, and platform-specific visual rhythm.",
    overview:
      "A selection of social media creatives developed for promotional campaigns, brand communication, and audience engagement.\n\nEach piece is designed to deliver key messages clearly while creating visually engaging experiences across social platforms.",
    gallerySections: [
      {
        title: "Brand & Promotional Content",
        rows: [
          [
            { src: "/projects/social%20content/So01.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/So02.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/So03.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/So04.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/So05.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/So06.png", width: 1080, height: 1080 }
          ],
          [
            { src: "/projects/social%20content/So07.png", width: 1080, height: 1920 },
            { src: "/projects/social%20content/So08.png", width: 1080, height: 1920 },
            { src: "/projects/social%20content/So09.png", width: 1080, height: 1920 },
            { src: "/projects/social%20content/So10.png", width: 1080, height: 1920 }
          ]
        ]
      },
      {
        title: "Health & Wellness Social Content",
        rows: [
          [
            { src: "/projects/social%20content/So11.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/so12.png", width: 1350, height: 1350 },
            { src: "/projects/social%20content/So13.png", width: 2250, height: 2250 },
            { src: "/projects/social%20content/so14.png", width: 1080, height: 1080 },
            { src: "/projects/social%20content/so15.png", width: 4500, height: 4500 },
            { src: "/projects/social%20content/so16.png", width: 2250, height: 2250 }
          ]
        ]
      },
      {
        title: "Motion Content",
        rows: [
          [
            { src: "/projects/social%20content/so17.gif", width: 1080, height: 1080 },
            { src: "/projects/social%20content/so18.gif", width: 600, height: 600 },
            { src: "/projects/social%20content/so19.gif", width: 1080, height: 1080 }
          ],
          [
            { src: "/projects/social%20content/so20.gif", width: 1500, height: 1500 },
            { src: "/projects/social%20content/so21.gif", width: 1080, height: 1080 },
            { src: "/projects/social%20content/so22.gif", width: 1080, height: 1920 },
            { src: "/projects/social%20content/so23.gif", width: 540, height: 960 }
          ]
        ]
      }
    ]
  },
  {
    slug: "educational-content",
    title: "Educational Content",
    year: "2025",
    category: "Social content",
    coverImage: "/projects/project-05-cover.jpg",
    images: [],
    excerpt:
      "Information-led content that turns complex topics into clear, approachable visual communication.",
    overview:
      "Educational content designed to bridge the gap between expert knowledge and everyday understanding.\n\nThrough thoughtful information hierarchy and visual storytelling, complex topics are transformed into clear, approachable content that addresses audience pain points and encourages meaningful engagement.",
    gallerySections: [
      {
        title: "Educational Content",
        rows: [
          [
            { src: "/projects/educational%20content/edu01.png", width: 2250, height: 2250 },
            { src: "/projects/educational%20content/edu02.png", width: 1080, height: 1080 },
            { src: "/projects/educational%20content/edu03.png", width: 1080, height: 1080 },
            { src: "/projects/educational%20content/edu04.png", width: 1081, height: 1080 },
            { src: "/projects/educational%20content/edu05.png", width: 1080, height: 1080 },
            { src: "/projects/educational%20content/edu06.png", width: 1080, height: 1080 },
            { src: "/projects/educational%20content/edu07.png", width: 1080, height: 1350 },
            { src: "/projects/educational%20content/edu08.png", width: 1080, height: 1350 },
            { src: "/projects/educational%20content/edu9.png", width: 1080, height: 1350 }
          ],
          [
            { src: "/projects/educational%20content/edu10.png", width: 2400, height: 1500 }
          ]
        ]
      }
    ]
  },
  {
    slug: "ai-advertising-analyzer",
    title: "AI Advertising Analyzer",
    year: "2026",
    category: "AI-Assisted Creative",
    coverImage: "/projects/project-06-cover.jpg",
    images: [],
    excerpt:
      "An AI-assisted workflow concept for reviewing advertising visuals and identifying creative performance signals.",
    overview:
      "AI Advertising Analyzer is an internal tool developed through AI-assisted coding to help bridge the gap between creative design and marketing performance.\n\nBy combining advertising metrics such as CTR, ROAS, and conversion-related data with visual asset analysis, the tool automatically categorizes design elements, identifies recurring visual patterns, and uncovers insights from high-performing creatives. The goal is to support faster decision-making and help teams develop more effective creative directions based on both design and performance data.",
    challenge:
      "Digital advertising environments move quickly, with large volumes of creatives being produced, tested, and optimized on a continuous basis.\n\nAs campaigns scaled, it became increasingly difficult to manually review performance data, compare visual differences, and identify which creative approaches were consistently driving stronger results. Valuable insights were often scattered across spreadsheets and creative assets, making it challenging to establish clear design directions efficiently.",
    solution:
      "To streamline the analysis process, an AI-powered workflow was developed using AI-assisted coding.\n\nBy uploading performance reports and creative assets, the system automatically analyzes visual components such as layout structure, messaging hierarchy, imagery, color usage, and creative themes. These design elements are then correlated with advertising performance metrics, allowing patterns from top-performing creatives to be identified and summarized.\n\nThe result is a faster and more structured approach to creative evaluation, helping teams transform large volumes of advertising data into actionable design insights and future creative strategies.",
    gallerySections: [
      {
        title: "Analysis Workflow",
        rows: [
          [
            {
              src: "/projects/AI%20Advertising%20Analyzer/AI01.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Upload Data & Analyze Creatives",
        description:
          "Upload performance reports and corresponding ad creatives. The system sends performance data and visual assets to AI models for automated analysis of design elements, layout patterns, and creative performance. Data can be manually adjusted before analysis when necessary.",
        rows: [
          [
            {
              src: "/projects/AI%20Advertising%20Analyzer/AI02.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Design Element Classification Framework",
        description:
          "A structured taxonomy defining visual components, layout patterns, messaging approaches, imagery styles, and creative attributes used throughout the analysis process.",
        rows: [
          [
            {
              src: "/projects/AI%20Advertising%20Analyzer/AI03.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Analyze top-performing creatives",
        description:
          "Rank creatives based on CTR and ROAS performance, then identify design elements, visual hierarchy, layout patterns, and creative attributes according to predefined classification rules. Analysis results can be manually reviewed and corrected.",
        rows: [
          [
            {
              src: "/projects/AI%20Advertising%20Analyzer/AI04.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Generate actionable creative insights",
        description:
          "Identify common characteristics among top-performing creatives and provide recommendations for future creative testing and optimization.",
        rows: [
          [
            {
              src: "/projects/AI%20Advertising%20Analyzer/AI05.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "ai-lifestyle-asset-creation",
    title: "AI Lifestyle Asset Creation",
    year: "2026",
    category: "AI-Assisted Creative",
    coverImage: "/projects/project-07-cover.jpg",
    images: [],
    excerpt:
      "AI-generated lifestyle imagery workflows for scalable campaign and social visual production.",
    overview:
      "AI Lifestyle Asset Creation is a creative production workflow developed to generate scalable product lifestyle imagery through AI-assisted image generation.\n\nBy combining product photography, visual references, and carefully structured prompts, the workflow enables the rapid creation of marketing-ready assets that support product launches, campaign promotions, social media content, and e-commerce initiatives.",
    challenge:
      "As the product portfolio continued to grow, new launches required visual assets at an increasingly fast pace.\n\nTraditional product photography often required significant planning, production time, and resources, while existing products frequently lacked enough imagery to support ongoing marketing needs. The challenge was to create high-quality lifestyle visuals quickly without relying solely on new photoshoots.",
    solution:
      "An AI-assisted creative workflow was established to accelerate lifestyle asset production.\n\nBy leveraging existing product photography, visual references, and prompt engineering techniques, a wide range of contextual product imagery could be generated efficiently while maintaining visual consistency and brand aesthetics. This approach provided flexible creative assets for marketing campaigns, product pages, social content, and advertising materials, significantly reducing production time while expanding creative possibilities.",
    gallerySections: [
      {
        title: "Product-Only References",
        description:
          "Using smartphone photos of the product from multiple angles, packaging details, and hand-held scenarios, AI-generated lifestyle imagery was created based on written scene descriptions.\n\nWhile this approach enabled rapid asset generation, the lack of real-world environmental references sometimes resulted in visuals that felt less realistic and lacked the authenticity of traditional product photography.",
        rows: [
          [
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto01.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Product + Scene References",
        description:
          "By providing references for lighting, environments, composition, and overall mood in addition to product photography, the AI was able to generate more realistic and visually convincing lifestyle assets.\n\nThe resulting images more closely resembled professional product photography while maintaining the speed and flexibility of AI-assisted production.",
        rows: [
          [
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto02.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      },
      {
        title: "Additional AI-Generated Lifestyle Assets",
        rows: [
          [
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto03.png",
              width: 2172,
              height: 2896
            },
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto04.png",
              width: 4200,
              height: 2528
            },
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto05.png",
              width: 2400,
              height: 1500
            }
          ],
          [
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto06.png",
              width: 10000,
              height: 3750
            }
          ],
          [
            {
              src: "/projects/AI%20Lifestyle%20Asset%20Creation/AIphoto07.png",
              width: 8500,
              height: 3149
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "propolis-gift-box",
    title: "Propolis Gift Box",
    year: "2024",
    category: "Packaging / Print Design",
    coverImage: "/projects/project-08-cover.jpg",
    images: [],
    excerpt:
      "A premium gift box concept for a health supplement product, balancing shelf appeal and trust.",
    overview:
      "Designed for a premium bee propolis gift set, this packaging project aimed to express purity, craftsmanship, and product quality through a refined visual approach.\n\nA minimal white color palette was chosen to emphasize the natural characteristics of the product, while embossed textures, selective foil stamping, and specialty print finishes were used to create depth and elevate the tactile experience. The combination of subtle details and premium production techniques reinforces the product’s positioning as a high-end wellness gift.",
    gallerySections: [
      {
        title: "Propolis Gift Box",
        rows: [
          [
            {
              src: "/projects/Propolis%20Gift%20Box/prop01.jpg",
              width: 2400,
              height: 1500
            }
          ],
          [
            {
              src: "/projects/Propolis%20Gift%20Box/prop02.png",
              width: 800,
              height: 800
            },
            {
              src: "/projects/Propolis%20Gift%20Box/prop03.png",
              width: 800,
              height: 800
            },
            {
              src: "/projects/Propolis%20Gift%20Box/prop04.png",
              width: 800,
              height: 800
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "packaging-redesign",
    title: "Packaging Redesign",
    year: "2024",
    category: "Packaging / Print Design",
    coverImage: "/projects/project-09-cover.jpg",
    images: [],
    excerpt:
      "A packaging refresh system created to improve product recognition, clarity, and brand consistency.",
    overview:
      "A packaging redesign developed to refresh the visual identity of a children's throat lozenge product.\n\nThe concept centers around a playful adventure theme, featuring animal characters flying fruit-inspired airplanes that represent different flavors. This approach transforms the packaging into a more engaging storytelling experience, encouraging children's curiosity and imagination while helping parents quickly identify product variations.\n\nBy balancing playful illustration with clear product communication, the redesign enhances shelf visibility and reinforces the brand's family-friendly character.",
    gallerySections: [
      {
        title: "Packaging Redesign",
        rows: [
          [
            {
              src: "/projects/Packaging%20Redesign/pack01.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "print-design-collection",
    title: "Print Design Collection",
    year: "2023",
    category: "Packaging / Print Design",
    coverImage: "/projects/project-10-cover.jpg",
    images: [],
    excerpt:
      "A collection of print materials including brochures, retail graphics, event assets, and presentation boards.",
    overview:
      "A collection of print communication materials developed for health and wellness brands, spanning product brochures, promotional cards, and editorial advertising.\n\nThe project focuses on translating product value and brand messaging into clear, visually engaging formats tailored to different audiences and marketing objectives. By balancing information design with brand aesthetics, each piece supports effective communication while reinforcing a cohesive brand experience across offline channels.",
    gallerySections: [
      {
        title: "Cofit 11th Anniversary Event Menu",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print01.png",
              width: 2400,
              height: 1500
            }
          ]
        ]
      },
      {
        title: "ShopBack Expo Poster",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print02.png",
              width: 2400,
              height: 1500
            }
          ]
        ]
      },
      {
        title: "ShopBack Campaign OOH",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print03.png",
              width: 2400,
              height: 1500
            }
          ]
        ]
      },
      {
        title: "Seeberger Product Brochure",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print04.png",
              width: 2400,
              height: 1500
            }
          ]
        ]
      },
      {
        title: "Glory Kingdom Corporate Brochure",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print05.jpg",
              width: 2400,
              height: 1500
            }
          ]
        ]
      },
      {
        title: "Ice Corner Restaurant Menu",
        rows: [
          [
            {
              src: "/projects/Print%20Design%20Collection/print06.jpg",
              width: 2400,
              height: 1500
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "personalize-nutrition-website-refresh",
    title: "Personalized Nutrition Website Refresh",
    year: "2024",
    category: "UI / Product Design",
    coverImage: "/projects/project-11-cover.jpg",
    images: [],
    excerpt:
      "A website refresh concept for personalized nutrition services, designed to improve trust and readability.",
    overview:
      "A website redesign project created to align a personalized nutrition platform with the brand's updated product line and visual identity.\n\nAs the business evolved, the existing website no longer reflected the positioning of the new supplement products. The redesign focused on refreshing the overall visual language, improving consistency across pages, and creating a more cohesive brand experience that better represents the company's modern approach to personalized wellness.",
    challenge:
      "Over time, the website had accumulated a variety of visual styles, illustrations, and design elements that lacked consistency across different sections.\n\nThe introduction of a new product line further highlighted the disconnect between the existing website and the evolving brand identity. The challenge was to unify the visual system while maintaining clarity, trust, and usability across a content-rich experience.",
    solution:
      "A comprehensive visual refresh was developed to establish a more consistent and scalable design system across the website.\n\nIllustrations, color usage, typography, and interface components were redesigned to create a unified visual language that better reflects the updated brand direction. The result is a cleaner, more cohesive user experience that strengthens brand recognition while providing a more polished and engaging digital experience.",
    gallerySections: [
      {
        title: "Personalized Nutrition Website Refresh",
        rows: [
          [
            {
              src: "/projects/Personalized%20Nutrition%20Website%20Refresh/person01.jpg",
              width: 5000,
              height: 3125
            }
          ],
          [
            {
              src: "/projects/Personalized%20Nutrition%20Website%20Refresh/person02.jpg",
              width: 5000,
              height: 3125
            }
          ],
          [
            {
              src: "/projects/Personalized%20Nutrition%20Website%20Refresh/person03.jpg",
              width: 5000,
              height: 3125
            }
          ],
          [
            {
              src: "/projects/Personalized%20Nutrition%20Website%20Refresh/person04.jpg",
              width: 5000,
              height: 3125
            }
          ],
          [
            {
              src: "/projects/Personalized%20Nutrition%20Website%20Refresh/person05.jpg",
              width: 5000,
              height: 3125
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "points-check-app",
    title: "PointsCheck APP",
    year: "2025",
    category: "UI / Product Design",
    coverImage: "/projects/project-12-cover.jpg",
    images: [],
    excerpt:
      "A mobile app concept for checking points, rewards, and member benefits with a clear user flow.",
    overview:
      "PointsCheck is a self-initiated mobile app concept designed to help users manage and maximize credit card benefits more efficiently.\n\nThe app provides a centralized platform for discovering card-specific promotions, cashback offers, and spending rewards across multiple banks. It also allows users to explore and apply for new credit cards directly through integrated banking links, helping them make more informed financial decisions.",
    challenge:
      "Many consumers own multiple credit cards but struggle to keep track of changing promotions, reward programs, and category-specific benefits.\n\nWith information scattered across different bank websites and marketing campaigns, it can be difficult to identify the best card to use for a particular purchase or determine whether a new card offers greater value.",
    solution:
      "PointsCheck was designed as a centralized experience that simplifies credit card benefit discovery and comparison.\n\nBy organizing promotions into clear categories, highlighting relevant offers, and providing quick access to card application resources, the app reduces information overload and helps users identify the most suitable card for different spending scenarios. The interface prioritizes clarity, accessibility, and efficient decision-making through a clean and intuitive user experience.",
    figmaPrototype: {
      title: "iOS DS PointsCheck",
      url: "https://www.figma.com/proto/eTdYGcYxiAfAACThynNxX3/iOS-DS_PointsCheck?kind=proto&node-id=1040-26322&page-id=1040%3A26321&scaling=min-zoom&starting-point-node-id=1040%3A26322&t=Y8t3bFbmdrO47iXF-1"
    },
    gallerySections: [
      {
        title: "PointsCheck APP",
        rows: [
          [
            {
              src: "/projects/PointsCheck%20APP/point01.png",
              width: 3375,
              height: 3432
            }
          ],
          [
            {
              src: "/projects/PointsCheck%20APP/point02.png",
              width: 3375,
              height: 1683
            }
          ],
          [
            {
              src: "/projects/PointsCheck%20APP/point03.png",
              width: 3375,
              height: 1011
            }
          ],
          [
            {
              src: "/projects/PointsCheck%20APP/point04.png",
              width: 3366,
              height: 2676
            }
          ],
          [
            {
              src: "/projects/PointsCheck%20APP/point05.png",
              width: 3369,
              height: 3801
            }
          ],
          [
            {
              src: "/projects/PointsCheck%20APP/point06.png",
              width: 3369,
              height: 7734
            }
          ]
        ]
      }
    ]
  },
  {
    slug: "beautiness-gym-app",
    title: "Beautiness Gym APP",
    year: "2025",
    category: "UI / Product Design",
    coverImage: "/projects/project-13-cover.jpg",
    images: [],
    excerpt:
      "A wellness and fitness app concept combining class booking, member content, and progress touchpoints.",
    overview:
      "Beautiness Gym is a mobile fitness app concept designed for women who want to maintain a healthy lifestyle despite busy schedules and limited time for traditional workouts.\n\nThe app provides quick access to online workout sessions, stretching exercises, and wellness tracking tools that can be easily integrated into daily routines. By combining exercise guidance with activity and nutrition tracking, the experience encourages users to build sustainable healthy habits over time.",
    challenge:
      "Many women struggle to maintain consistent exercise routines due to work, family responsibilities, and limited access to fitness facilities.\n\nTraditional workout programs often require dedicated time and commitment, making it difficult for users to stay motivated and incorporate healthy behaviors into their daily lives.",
    solution:
      "Beautiness Gym was designed to make fitness more accessible and approachable through short, flexible workout experiences that fit naturally into everyday schedules.\n\nThe app combines on-demand exercise content, daily activity tracking, and nutrition monitoring within a simple and intuitive interface. By reducing barriers to participation and supporting habit formation, the experience helps users develop healthier routines in a more sustainable way.",
    figmaPrototype: {
      title: "iOS DS BeautinessGym",
      url: "https://www.figma.com/proto/bxBcyiBMilbCWKVlq6klgr/iOS-DS_BeautinessGym?kind=proto&node-id=1137-25766&page-id=1137%3A25508&scaling=min-zoom&starting-point-node-id=1137%3A25766&t=kqSb83ulBheaRhWc-1"
    },
    gallerySections: [
      {
        title: "Beautiness Gym APP",
        rows: [
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau01.png",
              width: 3375,
              height: 2616
            }
          ],
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau02.png",
              width: 3375,
              height: 2115
            }
          ],
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau03.png",
              width: 3375,
              height: 2586
            }
          ],
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau04.png",
              width: 3375,
              height: 2418
            }
          ],
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau05.png",
              width: 3375,
              height: 3459
            }
          ],
          [
            {
              src: "/projects/Beautiness%20Gym%20APP/beau06.png",
              width: 3375,
              height: 6465
            }
          ]
        ]
      }
    ]
  }
];

export function shouldShowChallengeAndSolution(category: ProjectCategory) {
  return !overviewOnlyCategories.includes(category);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
