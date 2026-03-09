export const PUBLIC_WIDGET_REPO_URL = 'PUBLIC_WIDGET_REPO_URL';

export interface MarketplaceManifest {
  name: string;
  widgets: Array<{ id: string; svg: string; script: string }>;
}

export const initializeMarketplace = async (): Promise<void> => {
  const repos = [PUBLIC_WIDGET_REPO_URL, ...(JSON.parse(localStorage.getItem('repos') ?? '[]') as string[])];
  await Promise.all(repos.map(async (repo) => fetchManifest(repo)));
};

export const fetchManifest = async (repoUrl: string): Promise<MarketplaceManifest | null> => {
  try {
    const res = await fetch(`${repoUrl}/manifest.json`);
    if (!res.ok) return null;
    return (await res.json()) as MarketplaceManifest;
  } catch {
    return null;
  }
};
