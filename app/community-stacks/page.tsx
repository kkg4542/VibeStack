import { Metadata } from 'next';
import { getCommunityStacks, CommunityStackFilters } from '@/lib/data/community-stacks';
import { CommunityStacksPageClient } from './CommunityStacksPageClient';

// While no public stack exists the page is an empty list (Search Console:
// "Crawled - currently not indexed"). Keep it out of the index, and out of the
// sitemap (app/sitemap.ts), until there is something to list.
export async function generateMetadata(): Promise<Metadata> {
  const { totalCount } = await getCommunityStacks({}, 1, 0);
  return {
    title: 'Community Stacks',
    description: 'Discover and share AI tool stacks curated by the community. Find the perfect workflow for your needs.',
    alternates: { canonical: 'https://usevibestack.com/community-stacks' },
    ...(totalCount === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function CommunityStacksPage(props: {
  searchParams: Promise<{
    search?: string;
    sortBy?: 'popular' | 'newest' | 'mostSaved' | 'mostViewed';
    timeRange?: 'all' | 'week' | 'month' | 'year';
  }>;
}) {
  const searchParams = await props.searchParams;

  // Parse filters from URL
  const filters: CommunityStackFilters = {
    search: searchParams.search,
    sortBy: searchParams.sortBy || 'popular',
    timeRange: searchParams.timeRange || 'all',
  };

  // Fetch community stacks
  const { stacks, totalCount } = await getCommunityStacks(filters, 20, 0);

  return (
    <CommunityStacksPageClient
      stacks={stacks}
      totalCount={totalCount}
      filters={filters}
    />
  );
}
