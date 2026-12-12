// One list of "Number of guests" choices used by every form on the website.
// Change it here and the contact page and property page update.
export const MAX_GUESTS = 20
export const MAX_GUESTS_NOTE = `Maximum ${MAX_GUESTS} guests allowed at this property`

export const GUEST_OPTIONS = ['1', '2', '2-4', '5-10', '11-15', '16-20'] as const

export const guestLabel = (v: string) => (v === '1' ? '1 Guest' : `${v} Guests`)
