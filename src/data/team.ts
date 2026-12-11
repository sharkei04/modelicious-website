export interface TeamMember {
  id: number;
  name: string;
  position: string;
  abbreviation: "CEO" | "CFO" | "COO" | "CMO" | "CAO";
  image: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: "Keisya Rizkyka",
    position: "Chief Executive Officer",
    abbreviation: "CEO",
    image: "/assets/brand/keisya.jpeg",
  },
  {
    id: 2,
    name: "Nidya Dwi Rahma",
    position: "Chief Financial Officer",
    abbreviation: "CFO",
    image: "/assets/brand/nidya.jpeg",
  },
  {
    id: 3,
    name: "Rachel Syahira",
    position: "Chief Operating Officer",
    abbreviation: "COO",
    image: "/assets/brand/rachel.jpeg",
  },
  {
    id: 4,
    name: "Vanesa Hasanah Azzahra",
    position: "Chief Marketing Officer",
    abbreviation: "CMO",
    image: "/assets/brand/vanesa.jpeg",
  },
  {
    id: 5,
    name: "Anindya Salsabila",
    position: "Chief Administrative Officer",
    abbreviation: "CAO",
    image: "/assets/brand/anindya.jpeg",
  },
];
