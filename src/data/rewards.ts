export const TOTAL_UNITS = 25
export const UNIT_CLEAR_XP = 500

export type ChaiHat = 'none' | 'party' | 'grad' | 'wizard' | 'crown' | 'halo'

export interface ChaiHatDef {
  id: ChaiHat
  label: string
  unitsRequired: number
  accent: string
}

export const CHAI_HATS: ChaiHatDef[] = [
  { id: 'none', label: 'No Hat', unitsRequired: 0, accent: '#d6d0c0' },
  { id: 'party', label: 'Party Cone', unitsRequired: 1, accent: '#FF4D9D' },
  { id: 'grad', label: 'Grad Cap', unitsRequired: 1, accent: '#38BDF8' },
  { id: 'wizard', label: 'Wizard Hat', unitsRequired: 3, accent: '#C084FC' },
  { id: 'crown', label: 'Gold Crown', unitsRequired: 7, accent: '#FFE14D' },
  { id: 'halo', label: 'Pixel Halo', unitsRequired: 25, accent: '#4DFF88' },
]

export type RewardId =
  | 'chai-hats'
  | 'pixel-trail'
  | 'voxel-tree'
  | 'theme-synthwave'
  | 'confetti-cannon'
  | 'coin-fountain'
  | 'chiptune-synth'
  | 'voxel-trophy'
  | 'theme-gold'
  | 'god-mode'

export interface UnitRewardDef {
  id: RewardId
  unitsRequired: number
  title: string
  shortTitle: string
  category: 'MASCOT' | 'SCREEN FX' | '3D ISLAND' | 'THEME' | 'TOY' | 'ARCADE' | 'FINALE'
  accent: string
  description: string
}

export const UNIT_REWARDS: UnitRewardDef[] = [
  {
    id: 'chai-hats',
    unitsRequired: 1,
    title: 'Chai-mon Hat Wardrobe',
    shortTitle: 'Chai-mon Hats',
    category: 'MASCOT',
    accent: '#FF4D9D',
    description: 'Dress Chai-mon in a Party Cone or Grad Cap (and unlock more hats as you clear more units!).',
  },
  {
    id: 'pixel-trail',
    unitsRequired: 2,
    title: 'Sparkle Pixel Cursor Trail',
    shortTitle: 'Pixel Trail',
    category: 'SCREEN FX',
    accent: '#47D1FF',
    description: 'Leave crisp 8-bit rainbow pixel sparkles behind your pointer wherever you study.',
  },
  {
    id: 'voxel-tree',
    unitsRequired: 3,
    title: '3D Voxel Bonsai & Flag + Wizard Hat',
    shortTitle: 'Voxel Bonsai',
    category: '3D ISLAND',
    accent: '#4DFF88',
    description: 'Grows a chunky 3D pixel tree & checkpoint flag on your floating island, plus Chai-mon’s Wizard Hat.',
  },
  {
    id: 'theme-synthwave',
    unitsRequired: 4,
    title: '1984 Synthwave Sunset Theme',
    shortTitle: 'Synthwave Theme',
    category: 'THEME',
    accent: '#FF2E97',
    description: 'Deep neon-violet sky, hot-pink & cyan 3D floor grid, and a striped retro pixel sun rising on the horizon.',
  },
  {
    id: 'confetti-cannon',
    unitsRequired: 5,
    title: 'Pocket Confetti Cannon',
    shortTitle: 'Confetti Cannon',
    category: 'TOY',
    accent: '#FFE14D',
    description: 'Adds a permanent PARTY! button in the bottom-left corner to blast 8-bit confetti on demand.',
  },
  {
    id: 'coin-fountain',
    unitsRequired: 7,
    title: 'Coin Rain + Diamond ? Block + Crown',
    shortTitle: 'Coin Rain',
    category: '3D ISLAND',
    accent: '#FF9F1C',
    description: 'Upgrades your 3D ? block to a gleaming Diamond Block, unlocks the COINS! shower button & Chai-mon’s Gold Crown.',
  },
  {
    id: 'chiptune-synth',
    unitsRequired: 10,
    title: '8-Bit Pocket Synth & Beat Pad',
    shortTitle: '8-Bit Synth',
    category: 'ARCADE',
    accent: '#C084FC',
    description: 'Unlocks a playable 1-octave chiptune keyboard + 8-step retro drum sequencer inside Backbench Arcade.',
  },
  {
    id: 'voxel-trophy',
    unitsRequired: 14,
    title: '3D Trophy Pillar & Shooting Stars',
    shortTitle: 'Trophy & Stars',
    category: '3D ISLAND',
    accent: '#2CE6B8',
    description: 'Places a golden 3D trophy tower on your island and launches 8-bit shooting stars across the sky.',
  },
  {
    id: 'theme-gold',
    unitsRequired: 18,
    title: 'Golden Cartridge Theme + Rainbow Titles',
    shortTitle: 'Gold Cartridge',
    category: 'THEME',
    accent: '#FACC15',
    description: 'Legendary classic gold-cartridge palette plus a toggle for shimmering 8-bit rainbow headings.',
  },
  {
    id: 'god-mode',
    unitsRequired: 25,
    title: '10 CGPA God-Mode Finale',
    shortTitle: 'God-Mode',
    category: 'FINALE',
    accent: '#B8F229',
    description: 'Orbiting 3D voxel satellite around your island, Rainbow Disco floor grid, and Chai-mon’s Pixel Halo!',
  },
]

export const COURSE_MASTER_STICKERS: Record<string, string> = {
  '100102': 'master-100102',
  '100104': 'master-100104',
  '100111': 'master-100111',
  '100108': 'master-100108',
  '100109': 'master-100109',
}

export const UNIT_CLEAR_QUIPS = [
  'STAGE CLEAR! That entire unit just dropped its loot!',
  'Zero backlogs detected in this sector. Keep rolling!',
  'Dr. Verma just scribbled "wait, they actually read this?" in his diary.',
  'Textbook boss defeated! Save point reached — grab a sip of water!',
  'Your neural network just leveled up (+100% syllabus clarity).',
  'Another unit stamped into retro gold! One step closer to 10 CGPA.',
  'Achievement unlocked: Out-studying yesterday’s you in 8-bit glory!',
  'Hostel corridor rumors say you’re unstoppable right now.',
]

export function hasReward(clearedCount: number, id: RewardId): boolean {
  const def = UNIT_REWARDS.find((r) => r.id === id)
  return def ? clearedCount >= def.unitsRequired : false
}

export function getNextReward(clearedCount: number): UnitRewardDef | null {
  return UNIT_REWARDS.find((r) => r.unitsRequired > clearedCount) ?? null
}

export function getCoinMultiplier(clearedCount: number): number {
  return 1 + clearedCount
}
