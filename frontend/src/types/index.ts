export interface Weaver {
  name: string;
  age: number;
  experience: string;
  avatar: string;
}

export interface PatternStory {
  history: string;
  weaving_method: string;
  weaver: Weaver;
}

export interface Pattern {
  id: string;
  name: string;
  name_en: string;
  community_id: string;
  community: string;
  tags: string[];
  pixelGrid: string;
  colors_natural: string[];
  story: PatternStory;
  generated?: boolean;
  prompt?: string;
  suggestedPalettes?: Palette[];
}

export interface Community {
  id: string;
  name: string;
  name_en: string;
  province: string;
  province_en: string;
  description: string;
  description_en: string;
  established: string;
  members: number;
  image: string;
  color: string;
}

export interface Palette {
  id: string;
  name: string;
  colors: string[];
  description: string;
  ai_recommended?: boolean;
}
