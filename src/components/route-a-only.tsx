'use client'

import { useState } from 'react'

export function RouteAWidget() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Route A count: {count}
    </button>
  )
}
