import { RouteAWidget } from '../components/route-a-only.client'

export default async function RouteAPage() {
  return (
    <main className="panel">
      <h1>Route A</h1>
      <RouteAWidget />
    </main>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
