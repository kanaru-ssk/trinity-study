import { Layout } from "../layout.tsx";

type Props = { title: string };

export function ErrorPage({ title }: Props) {
  return (
    <Layout title={title} description={title} noindex>
      <main class="error-page">
        <h1>{title}</h1>
      </main>
    </Layout>
  );
}
