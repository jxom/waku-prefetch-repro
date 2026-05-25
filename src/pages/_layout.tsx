import type { ReactNode } from 'react'
import { Link } from 'waku'

import '../style.css'

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <nav className="nav">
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
