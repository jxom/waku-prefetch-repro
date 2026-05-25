import { RouteBWidget } from '../components/route-b-only.client'

export default async function RouteBPage() {
  return (
    <main className="panel">
      <h1>Route B</h1>
      <RouteBWidget />
    </main>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
