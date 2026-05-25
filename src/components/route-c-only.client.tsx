'use client'

import { useState } from 'react'

export function RouteCWidget() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Route C count: {count}
    </button>
  )
}
