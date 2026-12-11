// One list of "Number of guests" choices used by every form on the website.
// Change it here and the Gallery search, property page and contact page all update.
export const GUEST_OPTIONS = ['1', '2', '2-4', '5-10', '11-15', '16-20', '21-25', '26-40', '41-70', '70+'] as const

export const guestLabel = (v: string) => (v === '1' ? '1 Guest' : `${v} Guests`)
