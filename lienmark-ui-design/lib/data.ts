export type SigningRequest = {
  id: string
  title: string
  asset: string
  party: string
  time: string
  state: string
  kind: 'lien' | 'refinance'
}

export type AssetRecord = {
  title: string
  asset: string
  status: string
  detail: string
  tone: 'hold' | 'active' | 'clear'
}

export const initialRequests: SigningRequest[] = [
  { id: 'REQ-2841', title: 'Lien registration', asset: '2022 Toyota Hilux · ···8K42', party: 'Harborline Capital', time: 'Received 18 min ago', state: 'Needs your signature', kind: 'lien' },
  { id: 'REQ-2837', title: 'Refinance · step 2 of 3', asset: 'Caterpillar 320 GC · ···M119', party: 'Northstar Equipment Finance', time: 'Received yesterday', state: 'Waiting on you', kind: 'refinance' },
]

export const records: AssetRecord[] = [
  { title: 'Disbursement hold', asset: '2021 Isuzu D-Max · ···4P83', status: 'Active hold', detail: 'Expires in 11h 42m', tone: 'hold' },
  { title: 'Lien registration', asset: 'Yamaha EF7200E · ···Q021', status: 'Active lien', detail: 'Expires 14 Sep 2027', tone: 'active' },
  { title: 'Refinance', asset: 'Komatsu PC210 · ···881D', status: 'Complete', detail: 'Recorded 21 Jun 2027', tone: 'clear' },
]
