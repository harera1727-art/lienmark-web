import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Lienmark — Asset lien registry',
    short_name: 'Lienmark',
    description: 'A shared asset registry for lenders on Stellar testnet.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f5f7f6',
    theme_color: '#f5f7f6',
    icons: [
      {
        src: '/icon-light-32x32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  }
}
