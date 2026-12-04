type Trail = {
  id: string;
  name: string;
  description: string;
};

// Add a trail here with a unique, URL-friendly id. Keep ids stable for shared links.
export const trails: Trail[] = [
  {
    id: "south-table",
    name: "South Table",
    description: "One of Golden's most famous landmarks.",
  },
  {
    id: "lookout",
    name: "Lookout",
    description: "Trail near Mines Campus.",
  },
  {
    id: "chukar-trail",
    name: "Chukar Trail",
    description: "A trail out in the adobes near Olathe.",
  },
];
