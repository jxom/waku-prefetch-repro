export default async function HomePage() {
  return (
    <main className="panel">
      <h1>Waku router prefetch repro</h1>
      <p>
        The route links are configured with prefetch-on-view. The reproduction is
        verified by parsing Waku's generated prefetch table after build.
      </p>
    </main>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
