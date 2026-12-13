export interface ServiceItem {
  title: string;
  slug: string;
  description: string;
  image: string;
  benefits: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    title: "Pet Grooming",
    slug: "grooming",
    description:
      "Professional grooming and pet hygiene to help your pet look and feel their best.",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Professional grooming and hygiene",
      "Care tailored to your pet",
      "Convenient enquiry and scheduling",
    ],
  },
  {
    title: "Dog Hikes",
    slug: "hikes",
    description:
      "Outdoor adventures and exercise for dogs who love to explore and stay active.",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Outdoor exercise and exploration",
      "Adventure-based activity",
      "A great option for active dogs",
    ],
  },
  {
    title: "Group & Solo Walks",
    slug: "walks",
    description:
      "Individual and group dog walking options designed around your dogâ€™s routine and needs.",
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Individual or group options",
      "Consistent dog walker service",
      "A dependable daily routine",
    ],
  },
  {
    title: "Dog Adventure Daycare",
    slug: "daycare",
    description:
      "Activity-based daytime care that gives dogs opportunities for play, activity and stimulation.",
    image:
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Activity-based daytime care",
      "Play and stimulation",
      "A more engaging day",
    ],
  },
  {
    title: "Boarding & In-Home Sitting",
    slug: "boarding",
    description:
      "Overnight boarding and in-home pet sitting for times when you cannot be there.",
    image:
      "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Overnight care options",
      "In-home sitting option",
      "Care while you are away",
    ],
  },
  {
    title: "Board & Train",
    slug: "board-train",
    description:
      "A boarding experience combined with structured training and guidance.",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Boarding and structured training",
      "Learning through a dedicated stay",
      "Training-focused care",
    ],
  },
  {
    title: "Training",
    slug: "training",
    description:
      "Training services designed to help dogs develop better habits and stronger relationships with their people.",
    image:
      "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Structured training support",
      "Better everyday habits",
      "A stronger pet-parent bond",
    ],
  },
  {
    title: "Pet Visits",
    slug: "visits",
    description:
      "Scheduled visits for pets who need care and attention in the comfort of home.",
    image:
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Scheduled home visits",
      "Care for pets at home",
      "Support around your schedule",
    ],
  },
  {
    title: "Pet Waste Removal & Sanitation",
    slug: "sanitation",
    description:
      "Pet waste removal and sanitation services for a cleaner outdoor space.",
    image:
      "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=800&q=80",
    benefits: [
      "Pet waste removal",
      "Outdoor sanitation",
      "A cleaner environment",
    ],
  },
];