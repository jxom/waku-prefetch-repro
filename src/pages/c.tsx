import { RouteCWidget } from '../components/route-c-only.client'

export default async function RouteCPage() {
  return (
    <main className="panel">
      <h1>Route C</h1>
      <RouteCWidget />
    </main>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
