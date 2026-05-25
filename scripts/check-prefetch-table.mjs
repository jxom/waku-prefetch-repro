import fs from 'node:fs/promises'
import path from 'node:path'

const publicDir = path.resolve('dist/public')

const routeMarkers = [
  { path: '/a', marker: 'route-a-only' },
  { path: '/b', marker: 'route-b-only' },
  { path: '/c', marker: 'route-c-only' },
]

const files = await collectFiles(publicDir)
const routerFile = await findRouterFile(files)

if (!routerFile) {
  throw new Error('Could not find generated __WAKU_ROUTER_PREFETCH__ code in dist/public.')
}

const source = await fs.readFile(routerFile, 'utf8')
const { ids, path2idxs } = parsePrefetchCode(source)
const failures = []

console.log(`router file: ${path.relative(process.cwd(), routerFile)}`)
console.log(`global module ids: ${ids.length}`)

for (const { path: routePath, marker } of routeMarkers) {
  const routeKey = Object.keys(path2idxs).find((key) => new RegExp(key).test(routePath))
  if (!routeKey) {
    failures.push(`${routePath}: no route key matched`)
    continue
  }

  const expectedIndex = ids.findIndex((id) => id.includes(marker))
  if (expectedIndex === -1) {
    failures.push(`${routePath}: no global module id includes "${marker}"`)
    continue
  }

  const routeIndexes = path2idxs[routeKey]
  const actualIds = routeIndexes.map((index) => ids[index])
  const actualIndex = routeIndexes.find((index) => ids[index]?.includes(marker))
  const hasRouteChunk = actualIndex !== undefined

  console.log(
    [
      `${routePath}: key=${JSON.stringify(routeKey)}`,
      `expected ${marker} at global index ${expectedIndex}`,
      `route indexes=[${routeIndexes.join(', ')}]`,
      `prefetched=${hasRouteChunk ? 'yes' : 'no'}`,
    ].join(' | '),
  )

  if (!hasRouteChunk) {
    failures.push(
      `${routePath}: expected ${marker} at ids[${expectedIndex}], but route prefetch resolves to ${JSON.stringify(
        actualIds,
      )}`,
    )
  }
}

if (failures.length) {
  console.error('\nWaku generated a broken router prefetch table:')
  for (const failure of failures) console.error(`- ${failure}`)
  process.exit(1)
}

console.log('\nWaku generated a valid router prefetch table.')

async function collectFiles(root) {
  const entries = await fs.readdir(root, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const file = path.join(root, entry.name)
      if (entry.isDirectory()) return collectFiles(file)
      return file.endsWith('.js') || file.endsWith('.html') ? [file] : []
    }),
  )
  return nested.flat()
}

async function findRouterFile(files) {
  for (const file of files) {
    const source = await fs.readFile(file, 'utf8')
    if (source.includes('__WAKU_ROUTER_PREFETCH__')) return file
  }
}

function parsePrefetchCode(source) {
  const match = source.match(
    /const\s+ids\s*=\s*(\[[\s\S]*?\]);\s*const\s+path2idxs\s*=\s*(\{[\s\S]*?\});/,
  )

  if (!match) {
    throw new Error('Could not parse ids and path2idxs from generated router prefetch code.')
  }

  return {
    ids: JSON.parse(match[1]),
    path2idxs: JSON.parse(match[2]),
  }
}
