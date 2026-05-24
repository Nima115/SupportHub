import { BookOpen, FilePenLine } from "lucide-react";
import { AppShell, PageHeader } from "@/app/components/app-shell";
import { knowledge } from "@/lib/operations-data";

export default function KnowledgePage() {
  return (
    <AppShell activePath="/knowledge">
      <PageHeader
        title="Knowledge base"
        description="Runbooks, draft operational notes, and stale articles that need owner review."
      />

      <section className="record-grid">
        {knowledge.map((article) => (
          <article className="record-card" key={article.title}>
            <div className="record-title">
              <BookOpen size={20} />
              <div>
                <strong>{article.category}</strong>
                <h2>{article.title}</h2>
              </div>
            </div>
            <dl>
              <div>
                <dt>Status</dt>
                <dd><span className="status-pill">{article.status}</span></dd>
              </div>
              <div>
                <dt>Owner</dt>
                <dd>{article.owner}</dd>
              </div>
              <div>
                <dt>Freshness</dt>
                <dd>{article.freshness}</dd>
              </div>
            </dl>
            <button className="quiet-button" type="button">
              <FilePenLine size={16} />
              Review article
            </button>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
