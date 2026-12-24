import type { Child } from "hono/jsx";

type Props = { title?: Child; description?: Child; children: Child };

export function Card({ title, description, children }: Props) {
  return (
    <div class="card">
      {(title || description) && (
        <div class="header">
          {title && <div class="title">{title}</div>}
          {description && <div class="description">{description}</div>}
        </div>
      )}
      <div class="content">{children}</div>
    </div>
  );
}
