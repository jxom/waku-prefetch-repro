import { RouteCWidget } from '../components/route-c-only'

export default async function RouteCPage() {
  return (
    <main>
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
