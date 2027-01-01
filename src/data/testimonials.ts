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
    name: "Dave Miller",
    business: "Miller Plumbing",
    result: "4.8 stars on Google",
    quote: "Ordered 15 reviews through WhatsApp and they were all live within a week. My rating went from 4.1 to 4.8 and I have had three new customers mention it on calls.",
    rating: 5,
  },
  {
    name: "Sana Iqbal",
    business: "Curry Leaf Kitchen",
    result: "Top 3 on Maps",
    quote: "The restaurant website was ready in six days, not the ten they quoted. Menu looks clean on mobile and we get WhatsApp orders every day now.",
    rating: 5,
  },
  {
    name: "Rob Chen",
    business: "Chen Dental Studio",
    result: "Double the calls",
    quote: "Was skeptical about buying reviews but the funnel they set up is legit, real customers leave real reviews. Site copy was good too, appointment calls doubled.",
    rating: 4,
  },
  {
    name: "Fatima Noor",
    business: "Noor Boutique",
    result: "Sold out first drop",
    quote: "They rewrote all 80 product descriptions in four days. Shoppers actually read them now and my last drop sold out faster than expected.",
    rating: 5,
  },
  {
    name: "Marcus Webb",
    business: "Webb Fitness Club",
    result: "Reach up 3x",
    quote: "Did the 60 day organic plan for Instagram. Took about three weeks to see movement but reach is triple now and followers are actually local people.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    business: "Sharma Electrical",
    result: "Site live in 5 days",
    quote: "Ordered the contractor website on a Sunday night, had a draft link by Wednesday. Quote requests through the site paid for it within a month honestly.",
    rating: 5,
  },
];
