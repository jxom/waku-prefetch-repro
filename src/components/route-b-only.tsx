'use client'

import { useState } from 'react'

export function RouteBWidget() {
  const [count, setCount] = useState(0)

  return (
    <button onClick={() => setCount((value) => value + 1)}>
      Route B count: {count}
    </button>
  )
}
