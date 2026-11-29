import "server-only";

/**
 * The few GitHub calls the content-hub connector needs: read files, and write
 * several files as one commit on the branch Keystatic and Vercel use. A commit
 * redeploys the site, like a save in Keystatic does.
 *
 *   CONTENT_HUB_GITHUB_TOKEN   fine-grained token, this repo only, Contents: read and write
 *   CONTENT_HUB_GITHUB_REPO    owner/name (default Zakeri-labs/zakeri-labs-website)
 *   CONTENT_HUB_GITHUB_BRANCH  default main
 */
const API = "https://api.github.com";

export type Repo = { token: string; repo: string; branch: string };

export function repoFromEnv(): Repo | null {
  const token = process.env.CONTENT_HUB_GITHUB_TOKEN?.trim();
  if (!token) return null;
  return {
    token,
    repo: process.env.CONTENT_HUB_GITHUB_REPO?.trim() || "Zakeri-labs/zakeri-labs-website",
    branch: process.env.CONTENT_HUB_GITHUB_BRANCH?.trim() || "main",
  };
}

async function gh<T>(
  r: Repo,
  path: string,
  init: RequestInit = {},
): Promise<{ status: number; body: T }> {
  const res = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${r.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const text = await res.text();
  return { status: res.status, body: (text ? JSON.parse(text) : null) as T };
}

/** A text file on the branch, or null when it does not exist. */
export async function readText(r: Repo, path: string): Promise<string | null> {
  const res = await gh<{ content?: string; encoding?: string }>(
    r,
    `/repos/${r.repo}/contents/${path.split("/").map(encodeURIComponent).join("/")}?ref=${encodeURIComponent(r.branch)}`,
  );
  if (res.status === 404) return null;
  if (res.status !== 200) throw new Error(`GitHub read ${path}: HTTP ${res.status}`);
  return Buffer.from(res.body.content ?? "", "base64").toString("utf8");
}

/** Every file in a folder with its text, in one GraphQL call. */
export async function readFolder(
  r: Repo,
  folder: string,
): Promise<{ name: string; text: string }[]> {
  const [owner, name] = r.repo.split("/");
  const res = await gh<{
    data?: {
      repository?: {
        object?: { entries?: { name: string; object?: { text?: string | null } }[] } | null;
      };
    };
    errors?: unknown;
  }>(r, "/graphql", {
    method: "POST",
    body: JSON.stringify({
      query: `query($o:String!,$n:String!,$e:String!){repository(owner:$o,name:$n){object(expression:$e){... on Tree{entries{name object{... on Blob{text}}}}}}}`,
      variables: { o: owner, n: name, e: `${r.branch}:${folder}` },
    }),
  });
  if (res.status !== 200 || res.body.errors)
    throw new Error(`GitHub folder ${folder}: HTTP ${res.status}`);
  return (res.body.data?.repository?.object?.entries ?? [])
    .filter((e) => typeof e.object?.text === "string")
    .map((e) => ({ name: e.name, text: e.object!.text! }));
}

export type FileChange = { path: string; content: Buffer | string };

/**
 * Writes the files as one commit on the branch. Retries once when the branch
 * moved meanwhile (an editor saved in Keystatic at the same moment).
 */
export async function commitFiles(r: Repo, files: FileChange[], message: string): Promise<string> {
  for (let attempt = 0; ; attempt++) {
    const ref = await gh<{ object: { sha: string } }>(
      r,
      `/repos/${r.repo}/git/ref/heads/${encodeURIComponent(r.branch)}`,
    );
    if (ref.status !== 200) throw new Error(`GitHub ref: HTTP ${ref.status}`);
    const parent = ref.body.object.sha;
    const head = await gh<{ tree: { sha: string } }>(r, `/repos/${r.repo}/git/commits/${parent}`);
    if (head.status !== 200) throw new Error(`GitHub commit read: HTTP ${head.status}`);

    const tree = [];
    for (const f of files) {
      const blob = await gh<{ sha: string }>(r, `/repos/${r.repo}/git/blobs`, {
        method: "POST",
        body: JSON.stringify({
          content: Buffer.from(f.content).toString("base64"),
          encoding: "base64",
        }),
      });
      if (blob.status !== 201) throw new Error(`GitHub blob: HTTP ${blob.status}`);
      tree.push({ path: f.path, mode: "100644", type: "blob", sha: blob.body.sha });
    }
    const newTree = await gh<{ sha: string }>(r, `/repos/${r.repo}/git/trees`, {
      method: "POST",
      body: JSON.stringify({ base_tree: head.body.tree.sha, tree }),
    });
    if (newTree.status !== 201) throw new Error(`GitHub tree: HTTP ${newTree.status}`);
    const commit = await gh<{ sha: string }>(r, `/repos/${r.repo}/git/commits`, {
      method: "POST",
      body: JSON.stringify({ message, tree: newTree.body.sha, parents: [parent] }),
    });
    if (commit.status !== 201) throw new Error(`GitHub commit: HTTP ${commit.status}`);
    const moved = await gh(r, `/repos/${r.repo}/git/refs/heads/${encodeURIComponent(r.branch)}`, {
      method: "PATCH",
      body: JSON.stringify({ sha: commit.body.sha, force: false }),
    });
    if (moved.status === 200) return commit.body.sha;
    if (moved.status === 422 && attempt === 0) continue; // not a fast-forward: someone else committed; redo on top
    throw new Error(`GitHub ref update: HTTP ${moved.status}`);
  }
}
