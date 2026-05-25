import { RouteBWidget } from '../components/route-b-only'

export default async function RouteBPage() {
  return (
    <main>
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
