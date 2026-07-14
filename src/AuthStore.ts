// Node/Express + TypeScript auth API (build variant 2)

export interface Auth {
  id: number
  name: string
  category?: string
}

const items: Auth[] = []
let seq = 0

export function all(): Auth[] {
  return items
}

export function add(name: string): Auth {
  const item: Auth = { id: ++seq, name }
  items.push(item)
  return item
}
