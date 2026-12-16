/**
 * The arms, in the order the content doc lists them.
 *
 * `token` is the design system's arm id. Finance still uses the design
 * system's Trading colours and logo until the rename is approved there
 * (see START-HERE "Pending changes"). Change `token` to 'finance' once the
 * design system ships finance-* tokens and logo files.
 */
export type ArmKey = 'digital' | 'farms' | 'finance' | 'logistics' | 'realEstate' | 'foundation';

export interface Arm {
  key: ArmKey;
  /** Language-neutral path of the arm's page. */
  path: string;
  /** Design-system arm id: tokens (--<token>-primary) and logo files. */
  token: 'digital-world' | 'farms' | 'trading' | 'logistics' | 'real-estate' | 'foundation';
  business: boolean;
}

export const arms: Arm[] = [
  { key: 'digital', path: '/arms/digital-world/', token: 'digital-world', business: true },
  { key: 'farms', path: '/arms/farms/', token: 'farms', business: true },
  { key: 'finance', path: '/arms/finance/', token: 'trading', business: true },
  { key: 'logistics', path: '/arms/logistics/', token: 'logistics', business: true },
  { key: 'realEstate', path: '/arms/real-estate/', token: 'real-estate', business: true },
  { key: 'foundation', path: '/foundation/', token: 'foundation', business: false },
];

export const businessArms = arms.filter((a) => a.business);
export const armByKey = Object.fromEntries(arms.map((a) => [a.key, a])) as Record<ArmKey, Arm>;

/** Logo file for an arm on a dark background (approved design-system file). */
export const armLogo = (token: Arm['token'] | 'group', on: 'dark' | 'light' = 'dark') => `brand/opdark-logo-${token}-on-${on}.svg`;
