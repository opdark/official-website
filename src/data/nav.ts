/**
 * Header navigation per section (content doc: "Header navigation").
 * Group pages show the Group menu; each arm's pages show only that arm's menu.
 * "Our arms" sits in every header.
 */
import type { Dict } from '../i18n';
import { arms, type Arm } from './arms';

export interface NavLink { label: string; path: string }
export interface Section {
  arm?: Arm;
  /** Where the logo links: Group home, or the arm's own page. */
  home: string;
  items: NavLink[];
  /** Where "Our arms" sits among the items. */
  armsAt: number;
  button: NavLink;
}

/** Which arm a page belongs to, from its language-neutral path. */
export function armForPath(path: string): Arm | undefined {
  return arms.find((a) => path === a.path || path.startsWith(a.path));
}

export function sectionFor(path: string, d: Dict, armOverride?: Arm): Section {
  const arm = armOverride ?? armForPath(path);
  const m = d.menus;
  if (!arm) {
    return {
      home: '/',
      items: [
        { label: d.nav.about, path: '/about/' },
        { label: d.nav.foundation, path: '/foundation/' },
        { label: d.nav.careers, path: '/careers/' },
        { label: d.nav.news, path: '/news/' },
      ],
      armsAt: 1,
      button: { label: d.nav.contact, path: '/contact/' },
    };
  }
  const base = arm.path;
  switch (arm.key) {
    case 'digital':
      return {
        arm, home: base, armsAt: 4,
        items: [
          { label: m.digital.services, path: `${base}services/` },
          { label: m.digital.platforms, path: `${base}platforms/` },
          { label: m.digital.howWeWork, path: `${base}how-we-work/` },
          { label: m.digital.whoWeServe, path: `${base}who-we-serve/` },
        ],
        button: { label: m.digital.button, path: `${base}start/` },
      };
    case 'farms':
      return {
        arm, home: base, armsAt: 5,
        items: [
          { label: m.farms.produce, path: `${base}produce/` },
          { label: m.farms.order, path: `${base}order/` },
          { label: m.farms.buyers, path: `${base}buyers/` },
          { label: m.farms.farmers, path: `${base}farmers/` },
          { label: m.farms.ourFarms, path: `${base}our-farms/` },
        ],
        button: { label: m.farms.button, path: `${base}order/` },
      };
    case 'foundation':
      return {
        arm, home: base, armsAt: 4,
        items: [
          { label: m.foundation.programmes, path: `${base}#programmes` },
          { label: m.foundation.funded, path: `${base}#funded` },
          { label: m.foundation.promises, path: `${base}#promises` },
          { label: m.foundation.involved, path: `${base}#get-involved` },
        ],
        button: { label: m.foundation.button, path: `${base}#pledge` },
      };
    default:
      // Finance, Logistics, Real Estate: sections of their single page until they launch.
      return {
        arm, home: base, armsAt: 2,
        items: [
          { label: m.future.whatsComing, path: `${base}#whats-coming` },
          { label: m.future.getUpdates, path: `${base}#updates` },
        ],
        button: { label: m.future.button, path: `${base}#updates` },
      };
  }
}

/** Contact topics that exist in the contact form, by arm. */
export const contactTopic: Partial<Record<Arm['key'], string>> = { digital: 'digital', farms: 'farms', foundation: 'foundation' };
