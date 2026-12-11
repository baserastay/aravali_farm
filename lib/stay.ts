/** Nights of a stay: check-in day up to (not including) check-out day, as YYYY-MM-DD */
export function stayNights(checkIn: string, checkOut: string): string[] {
  const out: string[] = []
  const d = new Date(checkIn + 'T00:00:00'), end = new Date(checkOut + 'T00:00:00')
  if (isNaN(d.getTime()) || isNaN(end.getTime())) return out
  while (d < end && out.length < 366) {
    out.push(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
    d.setDate(d.getDate() + 1)
  }
  return out
}

// Shown (whole) when a property has no photo yet
export const NO_PHOTO = '/Images/Aravali Farm Images/Aravali logo.png'
