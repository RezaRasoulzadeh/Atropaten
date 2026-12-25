export type LayoutAreas = { printed: number; consumed: number; waste: number }

export function printLayoutAreas(layout: {
  areaM2?: string
  consumedAreaM2?: string
  printedAreaM2?: string
  wasteAreaM2?: string
  finishedWidthMM?: string
  finishedHeightMM?: string
  quantity?: string
}): LayoutAreas {
  const consumed = Number(layout.consumedAreaM2 ?? layout.areaM2) || 0
  const printed = layout.printedAreaM2 !== undefined
    ? Number(layout.printedAreaM2) || 0
    : Number(layout.finishedWidthMM || 0) * Number(layout.finishedHeightMM || 0) * Number(layout.quantity || 0) / 1e24
  const waste = layout.wasteAreaM2 !== undefined ? Number(layout.wasteAreaM2) || 0 : Math.max(0, consumed - printed)
  return { printed, consumed, waste }
}
