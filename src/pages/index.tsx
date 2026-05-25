export default async function HomePage() {
  return (
    <main>
      <h1>Waku router prefetch repro</h1>
      <p>
        The route links use prefetch-on-view. Open the browser network panel,
        load this page, then click between routes.
      </p>
    </main>
  )
}

export const getConfig = async () => {
  return {
    render: 'static',
  } as const
}
