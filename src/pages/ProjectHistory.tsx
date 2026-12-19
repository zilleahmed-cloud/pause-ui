import { ThemeProvider } from "../components/theme/ThemeProvider";
import { Navbar } from "../components/layout/Navbar/Navbar";
import commits from "../data/commitHistory.json";

interface Commit {
  hash: string;
  date: string;
  subject: string;
  body: string;
  filesChanged: number;
  insertions: number;
  deletions: number;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function CommitEntry({ commit, isFirst }: { commit: Commit; isFirst: boolean }) {
  return (
    <div className="relative pl-8">
      <span
        className={`absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 ${
          isFirst ? "border-[var(--color-amber)] bg-[var(--color-amber)]" : "border-[var(--color-line)] bg-[var(--color-surface)]"
        }`}
      />
      {!isFirst && <span className="absolute left-[5px] top-[-24px] h-6 w-px bg-[var(--color-line)]" />}

      <div className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[var(--color-muted)]">{formatDate(commit.date)}</span>
          <span className="rounded-full bg-[var(--color-surface-2)] px-2 py-0.5 font-mono text-xs text-[var(--color-muted)]">
            {commit.hash}
          </span>
        </div>

        <h3 className="mt-2 text-[length:var(--font-size-body)] font-medium text-[var(--color-paper)]">
          {commit.subject}
        </h3>

        {commit.body && (
          <p className="mt-2 whitespace-pre-line text-sm text-[var(--color-muted)]">{commit.body}</p>
        )}

        <p className="mt-3 text-xs text-[var(--color-muted)]">
          {commit.filesChanged} file{commit.filesChanged === 1 ? "" : "s"} changed
          {commit.insertions > 0 && ` · ${commit.insertions} added`}
          {commit.deletions > 0 && ` · ${commit.deletions} removed`}
        </p>
      </div>
    </div>
  );
}

function ProjectHistoryContent() {
  const list = commits as Commit[];

  return (
    <div className="w-full py-16">
      <div className="mx-auto max-w-[900px] px-6">
        <div className="text-left">
          <h1 className="text-[length:var(--font-size-subheading)] font-extralight text-white light:text-black">
            Project history
          </h1>
          <p className="mt-2 max-w-xl text-[length:var(--font-size-body)] text-white/55 light:text-black/55">
            Every checkpoint saved for this project, newest first. Each one is a full snapshot of the project at
            that moment, with a note describing what changed.
          </p>
        </div>

        {list.length === 0 ? (
          <p className="mt-10 text-sm text-[var(--color-muted)]">No checkpoints yet.</p>
        ) : (
          <div className="mt-10 flex flex-col gap-6">
            {list.map((commit, i) => (
              <CommitEntry key={commit.hash} commit={commit} isFirst={i === 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectHistory() {
  return (
    <ThemeProvider>
      <Navbar brand="Brandmark" />
      <ProjectHistoryContent />
    </ThemeProvider>
  );
}
