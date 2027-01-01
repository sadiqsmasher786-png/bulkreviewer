export type Testimonial = {
  name: string;
  business: string;
  result: string;
  quote: string;
  rating: number;
};

/**
 * Customer testimonials shown on the homepage and services page.
 * Replace these with real customer quotes as they come in. Each entry
 * needs a real person, business, and outcome to stay compliant and credible.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sarah M.",
    business: "Local plumbing company",
    result: "Google rating up to 4.8",
    quote: "Clear reporting, fast onboarding, and steady local pack growth. Our Google rating climbed to 4.8 and the reviews keep coming in every week.",
    rating: 5,
  },
  {
    name: "David K.",
    business: "Restaurant owner",
    result: "Map ranking in 2 weeks",
    quote: "Our map ranking jumped within two weeks of delivery. The WhatsApp ordering setup paid for itself in the first month.",
    rating: 5,
  },
  {
    name: "Ayesha R.",
    business: "Ecommerce store",
    result: "100 product pages live",
    quote: "They rewrote our entire catalog with SEO descriptions and our product pages started ranking for terms we never touched before.",
    rating: 5,
  },
  {
    name: "Tom W.",
    business: "Dental clinic",
    result: "50% more appointment calls",
    quote: "The new website and copy package made a real difference. Appointment calls from the site went up by half in the first month.",
    rating: 5,
  },
  {
    name: "Maria G.",
    business: "Fitness studio",
    result: "3x Instagram reach",
    quote: "The organic growth plan was clear and honest. Our reach tripled in six weeks without buying a single follower.",
    rating: 5,
  },
  {
    name: "James L.",
    business: "Contractor",
    result: "Quote requests doubled",
    quote: "Professional website, honest pricing, and they answered on WhatsApp the same day. Quote requests doubled after launch.",
    rating: 5,
  },
];
