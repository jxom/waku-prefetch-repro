import type { ReactNode } from 'react'
import { Link } from 'waku'

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div>
      <nav>
        <Link to="/" unstable_prefetchOnView>
          Home
        </Link>
        <Link to="/a" unstable_prefetchOnView>
          Route A
        </Link>
        <Link to="/b" unstable_prefetchOnView>
          Route B
        </Link>
        <Link to="/c" unstable_prefetchOnView>
          Route C
        </Link>
      </nav>
      {children}
    </div>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
