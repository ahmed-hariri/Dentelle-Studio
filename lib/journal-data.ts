export type JournalContentBlock =
  | {
      type: "h2";
      text: string;
    }
  | {
      type: "h3";
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
      boldPrefix?: string;
    }
  | {
      type: "label";
      text: string;
    }
  | {
      type: "list";
      items: readonly {
        boldPrefix?: string;
        text: string;
      }[];
    };

export interface JournalAuthor {
  name: string;
  role: string;
  avatar: string;
}

export interface JournalArticle {
  id: string;
  slug: string;
  title: string;
  date: string;
  dateIso: string;
  readTime: string;
  href: string;
  image: string;
  bannerImage: string;
  excerpt: string;
  quote: string;
  author: JournalAuthor;
  content: readonly JournalContentBlock[];
}

const LEAD_DENTIST_AUTHOR: JournalAuthor = {
  name: "Dr. Sarah Mitchell",
  role: "Lead Dentist",
  avatar:
    "https://framerusercontent.com/images/spYut2taKKZ5hjwHwVC6LRT9ytY.png?width=176&height=176",
};

export const ALL_JOURNAL_ARTICLES: readonly JournalArticle[] = [
  {
    id: "quiet-warning",
    slug: "the-quiet-warning-what-your-teeth-say-about-health",
    title: "The Quiet Warning: What Your Teeth Say About Health",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/the-quiet-warning-what-your-teeth-say-about-health",
    image:
      "https://framerusercontent.com/images/pN68wDMGeuTXmQYhhKSM7Ldh4IM.png?width=1312&height=1674",
    bannerImage:
      "https://framerusercontent.com/images/cInovkgpmNFI9u7wXFwknk6nBLQ.png?width=2752&height=1400",
    excerpt:
      "Rediscover what your smile has been trying to tell you — before it's too late to hear it.",
    quote:
      "Rediscover what your smile has been trying to tell you — before it's too late to hear it.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "Why Your Mouth Matters More Than You Think",
      },
      {
        type: "paragraph",
        text: "Your mouth is a window into your overall health. What happens in your teeth and gums rarely stays there — it often signals something deeper happening in your body.",
      },
      {
        type: "paragraph",
        text: "We believe the best time to listen is before pain arrives. Because by the time something hurts, the message has already been ignored for too long.",
      },
      {
        type: "h2",
        text: "The Quiet Signs You Shouldn't Ignore",
      },
      {
        type: "h2",
        text: "Sign 1 — Bleeding Gums",
      },
      {
        type: "label",
        text: "What it Means:",
      },
      {
        type: "paragraph",
        text: "Bleeding when you brush or floss isn't normal. It's often the first sign of gum inflammation — and if left untreated, it can progress to gum disease.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Don't stop brushing. Book a gum assessment. Early treatment is simple and effective.",
      },
      {
        type: "h3",
        text: "Sign 2 — Persistent Bad Breath",
      },
      {
        type: "label",
        text: "What it Means:",
      },
      {
        type: "paragraph",
        text: "Chronic bad breath that doesn't go away after brushing could indicate bacteria buildup, gum disease, or even digestive issues.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Get a professional cleaning and mention it during your visit. We'll help identify the source.",
      },
      {
        type: "h3",
        text: "Sign 3 — Sensitive Teeth",
      },
      {
        type: "label",
        text: "What it Means:",
      },
      {
        type: "paragraph",
        text: "Sensitivity to hot, cold, or sweet often means your enamel is thinning or your gums are receding — exposing the sensitive layer beneath.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "We can identify the cause and treat it before it becomes a cavity or worse.",
      },
      {
        type: "h3",
        text: "Sign 4 — Dry Mouth",
      },
      {
        type: "label",
        text: "What it Means:",
      },
      {
        type: "paragraph",
        text: "Saliva is your mouth's natural defense. A persistently dry mouth increases your risk of decay and infection.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Stay hydrated and discuss it with us. We'll help find the underlying cause.",
      },
      {
        type: "h3",
        text: "Sign 5 — Sores That Won't Heal",
      },
      {
        type: "label",
        text: "What it Means:",
      },
      {
        type: "paragraph",
        text: "Most mouth sores are harmless. But any sore that lasts more than two weeks should be checked — it could be an early warning sign.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Book an examination immediately. Early detection changes everything.",
      },
      {
        type: "h2",
        text: "The Hidden Connection to Your Body",
      },
      {
        type: "paragraph",
        text: "Your mouth doesn't exist in isolation. Research continues to link oral health to:",
      },
      {
        type: "list",
        items: [
          {
            boldPrefix: "Heart Health:",
            text: "Gum disease is associated with increased cardiovascular risk.",
          },
          {
            boldPrefix: "Diabetes:",
            text: "Uncontrolled blood sugar often shows up first as gum problems.",
          },
          {
            boldPrefix: "Pregnancy:",
            text: "Gum health affects both mother and baby.",
          },
          {
            boldPrefix: "Respiratory Issues:",
            text: "Oral bacteria can travel to the lungs.",
          },
        ],
      },
      {
        type: "h2",
        text: "When Should You Get Checked?",
      },
      {
        type: "list",
        items: [
          { text: "Gums bleed regularly when brushing or flossing" },
          { text: "Bad breath persists despite good hygiene" },
          { text: "Teeth feel sensitive to hot, cold, or sweet" },
          { text: "Your mouth feels dry most of the time" },
          { text: "Any sore or spot lasts longer than two weeks" },
          { text: "It's been more than six months since your last visit" },
        ],
      },
    ],
  },
  {
    id: "beyond-the-brush",
    slug: "beyond-the-brush-habits-that-secretly-damage-your-smile",
    title: "Beyond the Brush: Habits That Secretly Damage Your Smile",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/beyond-the-brush-habits-that-secretly-damage-your-smile",
    image:
      "https://framerusercontent.com/images/3HGzpQpu3GZYigIefku0Tbax8.jpeg?width=2528&height=1686",
    bannerImage:
      "https://framerusercontent.com/images/3HGzpQpu3GZYigIefku0Tbax8.jpeg?width=2528&height=1686",
    excerpt:
      "Even with diligent brushing, small everyday habits can quietly wear down enamel and strain your teeth.",
    quote:
      "Protecting your smile isn't just about what happens at the sink — it's about the quiet habits in between.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "Why Brushing Twice a Day Isn't Always Enough",
      },
      {
        type: "paragraph",
        text: "You can brush and floss like clockwork and still experience worn enamel, micro-fractures, or gum recession. Often, the culprit isn't poor hygiene — it's unconscious daily habits that put constant mechanical or chemical stress on your teeth.",
      },
      {
        type: "h2",
        text: "Everyday Habits to Watch Closely",
      },
      {
        type: "h3",
        text: "Habit 1 — Brushing Too Hard",
      },
      {
        type: "label",
        text: "Why It Matters:",
      },
      {
        type: "paragraph",
        text: "Scrubbing aggressively with a firm toothbrush gradually erodes protective enamel and pushes back delicate gum tissue.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Switch to a soft-bristled brush and use gentle, circular motions. Let the bristles do the cleaning — not pressure.",
      },
      {
        type: "h3",
        text: "Habit 2 — Chewing Ice or Using Teeth as Tools",
      },
      {
        type: "label",
        text: "Why It Matters:",
      },
      {
        type: "paragraph",
        text: "Tooth enamel is strong, but biting ice cubes or tearing open packaging creates microscopic cracks that can lead to sudden chips or fractures.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Keep scissors nearby for packages and let chilled drinks melt naturally instead of crunching ice.",
      },
      {
        type: "h3",
        text: "Habit 3 — Sipping Acidic Drinks Throughout the Day",
      },
      {
        type: "label",
        text: "Why It Matters:",
      },
      {
        type: "paragraph",
        text: "Sparkling water with lemon, iced coffee, and sports drinks keep your mouth in an acidic state, softening enamel over hours.",
      },
      {
        type: "label",
        text: "What to Do:",
      },
      {
        type: "paragraph",
        text: "Enjoy acidic beverages with meals, rinse with plain water afterward, and wait 30 minutes before brushing.",
      },
      {
        type: "h2",
        text: "Simple Shifts That Protect Your Enamel",
      },
      {
        type: "list",
        items: [
          { text: "Use a soft-bristled or pressure-sensing electric toothbrush" },
          { text: "Rinse with water after coffee, citrus, or sparkling drinks" },
          { text: "Wear a custom nightguard if you wake with jaw tension" },
          { text: "Schedule routine checkups to catch early wear patterns" },
        ],
      },
    ],
  },
  {
    id: "hidden-cost-sugar",
    slug: "the-hidden-cost-how-sugar-quietly-destroys-your-enamel",
    title: "The Hidden Cost: How Sugar Quietly Destroys Your Enamel",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/the-hidden-cost-how-sugar-quietly-destroys-your-enamel",
    image:
      "https://framerusercontent.com/images/HydoWHu5mo7JaTxEdMD3HyOXl0s.jpg?width=2528&height=1686",
    bannerImage:
      "https://framerusercontent.com/images/HydoWHu5mo7JaTxEdMD3HyOXl0s.jpg?width=2528&height=1686",
    excerpt:
      "Understanding the acid cycle behind sugar exposure — and how timing matters just as much as quantity.",
    quote:
      "It isn't just how much sugar you eat — it's how often your enamel is left defending itself.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "What Actually Happens When Sugar Hits Your Teeth",
      },
      {
        type: "paragraph",
        text: "Sugar itself doesn't dissolve enamel directly. Instead, naturally occurring oral bacteria feed on fermentable sugars and produce acids within minutes. Those acids strip minerals from the tooth surface in a process called demineralization.",
      },
      {
        type: "paragraph",
        text: "Your saliva works to neutralize these acids and remineralize enamel — but frequent snacking interrupts that recovery window.",
      },
      {
        type: "h2",
        text: "Where Hidden Sugars Hide",
      },
      {
        type: "list",
        items: [
          {
            boldPrefix: "Flavored Yogurts & Smoothies:",
            text: "Often combine fruit sugars with natural acidity.",
          },
          {
            boldPrefix: "Granola Bars & Dried Fruit:",
            text: "Sticky textures cling to molar grooves long after eating.",
          },
          {
            boldPrefix: "Sweetened Coffees & Teas:",
            text: "Slow sipping extends acid exposure across the entire morning.",
          },
        ],
      },
      {
        type: "h2",
        text: "How to Protect Your Enamel Without Giving Up Joy",
      },
      {
        type: "list",
        items: [
          { text: "Pair sweet treats with main meals when saliva flow is highest" },
          { text: "Follow snacks with a glass of plain water" },
          { text: "Chew sugar-free xylitol gum to stimulate natural remineralization" },
          { text: "Use fluoride toothpaste twice daily to reinforce weakened minerals" },
        ],
      },
    ],
  },
  {
    id: "beneath-the-surface",
    slug: "beneath-the-surface-why-bleeding-gums-deserve-your-attention",
    title: "Beneath the Surface: Why Bleeding Gums Deserve Your Attention",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/beneath-the-surface-why-bleeding-gums-deserve-your-attention",
    image:
      "https://framerusercontent.com/images/4Yu11J5h42NYnGFVkNSM4R5vpWY.jpeg?width=2726&height=1536",
    bannerImage:
      "https://framerusercontent.com/images/4Yu11J5h42NYnGFVkNSM4R5vpWY.jpeg?width=2726&height=1536",
    excerpt:
      "Healthy gums don't bleed. Learn what pink in the sink really means and how early care reverses inflammation.",
    quote:
      "Healthy gums are quiet, firm, and resilient — when they bleed, they are asking for care.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "Why Bleeding Gums Are Never 'Normal'",
      },
      {
        type: "paragraph",
        text: "Many people dismiss a hint of blood while brushing as a sign they brushed too hard. In reality, bleeding is the body's earliest inflammatory response to plaque collecting along the gumline.",
      },
      {
        type: "h2",
        text: "From Gingivitis to Periodontitis",
      },
      {
        type: "paragraph",
        text: "In its earliest stage — gingivitis — gum inflammation is completely reversible with professional cleaning and consistent home care. Left unaddressed, however, pockets form beneath the gums and begin affecting the supporting bone.",
      },
      {
        type: "h2",
        text: "Steps You Can Take Today",
      },
      {
        type: "list",
        items: [
          { text: "Continue gentle brushing and daily flossing — never avoid bleeding areas" },
          { text: "Angle your toothbrush 45 degrees toward the gumline" },
          { text: "Book a thorough periodontal hygiene evaluation" },
          { text: "Keep up with six-month maintenance visits to keep tartar at bay" },
        ],
      },
    ],
  },
  {
    id: "silent-strain",
    slug: "the-silent-strain-how-stress-shows-up-in-your-mouth",
    title: "The Silent Strain: How Stress Shows Up in Your Mouth",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/the-silent-strain-how-stress-shows-up-in-your-mouth",
    image:
      "https://framerusercontent.com/images/7RPPf2fHv1pXYlUHXEnb6utXRsM.png?width=1312&height=1674",
    bannerImage:
      "https://framerusercontent.com/images/7RPPf2fHv1pXYlUHXEnb6utXRsM.png?width=1312&height=1674",
    excerpt:
      "From nighttime clenching to jaw fatigue and canker sores, emotional stress leaves unmistakable clues in oral health.",
    quote:
      "Your jaw often carries the tension your mind tries to ignore — especially while you sleep.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "How Your Mouth Absorbs Daily Stress",
      },
      {
        type: "paragraph",
        text: "When stress levels rise, the jaw muscles are among the first places the body holds tension. Nighttime grinding (bruxism), daytime clenching, and elevated cortisol can quietly affect both your teeth and gums.",
      },
      {
        type: "h2",
        text: "Common Clues of Stress-Related Oral Strain",
      },
      {
        type: "list",
        items: [
          {
            boldPrefix: "Morning Headaches or Jaw Soreness:",
            text: "A hallmark sign of overnight clenching.",
          },
          {
            boldPrefix: "Flattened or Chipped Edges:",
            text: "Excessive bite force wears down enamel faster than normal chewing.",
          },
          {
            boldPrefix: "Recurring Mouth Sores:",
            text: "Stress lowers immune resilience, making small ulcers more frequent.",
          },
        ],
      },
      {
        type: "h2",
        text: "Relieving the Pressure",
      },
      {
        type: "paragraph",
        text: "A custom-fitted nightguard cushions your bite and protects enamel while you sleep. Combined with mindful jaw relaxation during the day, it can dramatically reduce discomfort and long-term wear.",
      },
    ],
  },
  {
    id: "natures-shield",
    slug: "nature-s-shield-everyday-foods-that-strengthen-your-teeth-naturally",
    title:
      "Nature's Shield: Everyday Foods That Strengthen Your Teeth Naturally",
    date: "June 11, 2026",
    dateIso: "2026-06-11T00:00:00.000Z",
    readTime: "5 Min",
    href: "/journal/nature-s-shield-everyday-foods-that-strengthen-your-teeth-naturally",
    image:
      "https://framerusercontent.com/images/4eDC0W7693Ir2c29f4TrYe4Nsps.png?width=1312&height=1674",
    bannerImage:
      "https://framerusercontent.com/images/4eDC0W7693Ir2c29f4TrYe4Nsps.png?width=1312&height=1674",
    excerpt:
      "Nutrient-rich foods do more than fuel your body — they actively remineralize enamel and support resilient gums.",
    quote:
      "Every meal is an opportunity to nourish your enamel from the inside out.",
    author: LEAD_DENTIST_AUTHOR,
    content: [
      {
        type: "h2",
        text: "Nutrition as Preventive Dental Care",
      },
      {
        type: "paragraph",
        text: "While brushing removes surface plaque, the minerals in your diet supply the building blocks your teeth need to stay dense, smooth, and cavity-resistant.",
      },
      {
        type: "h2",
        text: "Smile-Strengthening Foods to Add to Your Plate",
      },
      {
        type: "list",
        items: [
          {
            boldPrefix: "Crisp Produce (Apples, Carrots, Celery):",
            text: "Stimulate saliva flow and gently sweep away food particles.",
          },
          {
            boldPrefix: "Leafy Greens & Almonds:",
            text: "Deliver bioavailable calcium and folic acid for strong enamel and healthy gums.",
          },
          {
            boldPrefix: "Cheese & Plain Yogurt:",
            text: "Help raise oral pH while supplying calcium and casein proteins.",
          },
          {
            boldPrefix: "Green Tea:",
            text: "Contains natural polyphenols that help calm gum inflammation.",
          },
        ],
      },
      {
        type: "h2",
        text: "Small Daily Habits Add Up",
      },
      {
        type: "paragraph",
        text: "Pairing balanced nutrition with regular hydration and biannual dental cleanings gives your smile a lasting, natural shield.",
      },
    ],
  },
] as const;

export function getJournalArticleBySlug(
  slug: string,
): JournalArticle | undefined {
  return ALL_JOURNAL_ARTICLES.find((article) => article.slug === slug);
}

export function getSimilarJournalArticles(
  currentSlug: string,
  count = 3,
): readonly JournalArticle[] {
  return ALL_JOURNAL_ARTICLES.filter(
    (article) => article.slug !== currentSlug,
  ).slice(0, count);
}
