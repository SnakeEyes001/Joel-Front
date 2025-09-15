import './globals.css';
import 'leaflet/dist/leaflet.css';

export const metadata = {
  title: 'Joël - Services',
  description: 'Demo app for Joël',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  )
}
