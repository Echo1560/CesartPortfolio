import raw from './sections.json'

export interface SectionLink {
  label: string
  href: string
}

/** Entry of sections.json. `position` is optional: when omitted the platform is auto-laid out. */
export interface SectionData {
  id: string
  label: string
  title: string
  color: string
  body: string[]
  links?: SectionLink[]
  position?: [number, number, number]
  size?: [number, number]
}

export interface Section extends SectionData {
  position: [number, number, number]
  size: [number, number]
}

const DEFAULT_SIZE: [number, number] = [8, 8]
const SPACING = 11.5 // center-to-center; leaves a ~3.5 gap that is jumpable on foot
const RISE = 0.8

/** Winding path along -z so that every platform stays within a normal jump of the previous one. */
function autoPosition(index: number): [number, number, number] {
  const x = Math.sin(index * 1.3) * 4
  return [x, index * RISE, -index * SPACING]
}

export const sections: Section[] = (raw as SectionData[]).map((s, i) => ({
  ...s,
  size: s.size ?? DEFAULT_SIZE,
  position: s.position ?? autoPosition(i),
}))
