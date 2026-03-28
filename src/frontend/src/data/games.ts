import { Variant_A_AA_AAA } from "../backend.d";
import type { Specs } from "../backend.d";

export interface GameSeed {
  name: string;
  category: Variant_A_AA_AAA;
  low: Specs;
  medium: Specs;
  high: Specs;
}

function specs(cpu: string, gpu: string, ram: number, storage: number): Specs {
  return { cpu, gpu, ram: BigInt(ram), storage: BigInt(storage) };
}

export const GAME_SEEDS: GameSeed[] = [
  // AAA Games
  {
    name: "GTA V",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-3470", "NVIDIA GTX 660", 4, 72),
    medium: specs("Intel Core i5-6600k", "NVIDIA GTX 780", 8, 72),
    high: specs("Intel Core i7-8700k", "NVIDIA GTX 1080", 16, 72),
  },
  {
    name: "Red Dead Redemption 2",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i7-4770k", "NVIDIA GTX 770", 8, 150),
    medium: specs("AMD Ryzen 5 1600", "NVIDIA GTX 1060", 12, 150),
    high: specs("Intel Core i7-8700", "NVIDIA RTX 2080", 32, 150),
  },
  {
    name: "Cyberpunk 2077",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i7-6700k", "NVIDIA GTX 1060", 8, 70),
    medium: specs("Intel Core i7-9700", "NVIDIA RTX 2060", 12, 70),
    high: specs("Intel Core i9-10900", "NVIDIA RTX 3080", 16, 70),
  },
  {
    name: "Forza Horizon 5",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-8400", "NVIDIA GTX 970", 8, 110),
    medium: specs("Intel Core i7-8700", "NVIDIA RTX 2060", 12, 110),
    high: specs("Intel Core i9-10900", "NVIDIA RTX 3080", 16, 110),
  },
  {
    name: "Elden Ring",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-8600k", "NVIDIA GTX 1060 6GB", 12, 60),
    medium: specs("Intel Core i7-8700k", "NVIDIA RTX 2080", 16, 60),
    high: specs("Intel Core i9-10900", "NVIDIA RTX 3070", 16, 60),
  },
  {
    name: "Hogwarts Legacy",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-6600", "NVIDIA GTX 960", 8, 85),
    medium: specs("Intel Core i7-8700", "NVIDIA RTX 2080", 16, 85),
    high: specs("Intel Core i9-9900", "NVIDIA RTX 3090 Ti", 32, 85),
  },
  {
    name: "God of War",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-6600k", "NVIDIA GTX 1650", 8, 70),
    medium: specs("Intel Core i7-8700", "NVIDIA RTX 2070", 12, 70),
    high: specs("Intel Core i9-9900", "NVIDIA RTX 3080", 16, 70),
  },
  {
    name: "The Witcher 3",
    category: Variant_A_AA_AAA.AAA,
    low: specs("Intel Core i5-2500k", "NVIDIA GTX 660", 6, 35),
    medium: specs("Intel Core i7-3770", "NVIDIA GTX 1070", 8, 35),
    high: specs("Intel Core i7-4790", "NVIDIA GTX 1080 Ti", 16, 35),
  },
  // AA Games
  {
    name: "Fortnite",
    category: Variant_A_AA_AAA.AA,
    low: specs("Intel Core i5-7300U", "NVIDIA GTX 960", 8, 29),
    medium: specs("Intel Core i7-8700", "NVIDIA RTX 3070", 16, 29),
    high: specs("Intel Core i9-9900", "NVIDIA RTX 3080", 32, 29),
  },
  {
    name: "Apex Legends",
    category: Variant_A_AA_AAA.AA,
    low: specs("Intel Core i5-3570", "NVIDIA GTX 970", 6, 56),
    medium: specs("Intel Core i9-9900", "NVIDIA GTX 1080 Ti", 8, 56),
    high: specs("Intel Core i9-10900", "NVIDIA RTX 3080", 16, 56),
  },
  {
    name: "Call of Duty: Warzone",
    category: Variant_A_AA_AAA.AA,
    low: specs("Intel Core i5-6600k", "NVIDIA GTX 970", 8, 175),
    medium: specs("Intel Core i7-8700k", "NVIDIA RTX 2060 Super", 16, 175),
    high: specs("Intel Core i9-10900", "NVIDIA RTX 3080", 32, 175),
  },
  {
    name: "FIFA 24",
    category: Variant_A_AA_AAA.AA,
    low: specs("Intel Core i5-6600", "NVIDIA GTX 970", 8, 50),
    medium: specs("Intel Core i7-6700", "NVIDIA RTX 2070", 12, 50),
    high: specs("Intel Core i9-9900", "NVIDIA RTX 3070", 16, 50),
  },
  // A Games
  {
    name: "Minecraft",
    category: Variant_A_AA_AAA.A,
    low: specs("Intel Core i3-3210", "NVIDIA GTX 400 Series", 4, 4),
    medium: specs("Intel Core i5-4690", "NVIDIA GTX 700 Series", 8, 4),
    high: specs("Intel Core i7-6500", "NVIDIA GTX 1070", 16, 4),
  },
  {
    name: "Valorant",
    category: Variant_A_AA_AAA.A,
    low: specs("Intel Core i3-370M", "Intel HD 4000", 4, 10),
    medium: specs("Intel Core i3-4150", "NVIDIA GTX 1050 Ti", 4, 10),
    high: specs("Intel Core i5-9400F", "NVIDIA GTX 1080 Ti", 16, 10),
  },
  {
    name: "CS2",
    category: Variant_A_AA_AAA.A,
    low: specs("Intel Core i5-4460", "NVIDIA GTX 970", 8, 85),
    medium: specs("Intel Core i7-4770", "NVIDIA GTX 1080 Ti", 16, 85),
    high: specs("Intel Core i7-9700", "NVIDIA RTX 2080", 32, 85),
  },
];
