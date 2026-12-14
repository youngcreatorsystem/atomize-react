import { useState } from 'react';
import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { Pagination, paginationVariants, type PaginationProps, type PaginationVariant } from './Pagination';

const pageSizes = [10, 25, 50] as const;
const results = 2979;

/** The text Figma draws above "Load more", with the figure emphasised. */
const displaying = (shown: number) => (
  <>
    Displaying <strong>{shown.toLocaleString('en')}</strong> of {results.toLocaleString('en')} results
  </>
);

/** Page and page size kept in the parent: the number of pages follows the page size. */
function ResultsExample() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(pageSizes[0]);
  return (
    <Pagination
      count={Math.ceil(results / pageSize)}
      page={page}
      onPageChange={setPage}
      goToPage
      pageSizeOptions={pageSizes}
      pageSize={pageSize}
      onPageSizeChange={(size) => {
        setPageSize(size);
        setPage(1);
      }}
      style={{ inlineSize: '100%' }}
    />
  );
}

/** Each click on "Load more" shows one more page of results. */
function LoadMoreExample() {
  const perPage = 35;
  const count = 4;
  const [page, setPage] = useState(1);
  return (
    <Pagination
      variant="load-more"
      count={count}
      page={page}
      onPageChange={setPage}
      resultsCount={displaying(Math.min(page * perPage, results))}
    />
  );
}

const variantNotes: Record<PaginationVariant, string> = {
  pages:
    'Numbered pages between a previous and a next button. The window around the current page slides with it; below 768px the pages take a row of their own and one sibling fewer is shown.',
  'less-pages': 'The compact layout: previous, the current page over the total, next.',
  'load-more': 'A single button that asks for the next page, under an optional line about the results.',
};

const variantRender: Record<PaginationVariant, Story<PaginationProps>['render']> = {
  pages: () => (
    <Stack>
      <Labeled label="First page">
        <Pagination aria-label="Pagination, first page" count={10} defaultPage={1} />
      </Labeled>
      <Labeled label="A page in the middle">
        <Pagination aria-label="Pagination, middle page" count={10} defaultPage={5} />
      </Labeled>
      <Labeled label="Last page">
        <Pagination aria-label="Pagination, last page" count={10} defaultPage={10} />
      </Labeled>
    </Stack>
  ),
  'less-pages': () => <Pagination variant="less-pages" count={10} />,
  'load-more': () => <LoadMoreExample />,
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<PaginationProps>[] = paginationVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: variantRender[variant],
}));

export default defineStories<PaginationProps>({
  title: 'Pagination',
  level: 'molecules',
  component: Pagination,
  description:
    'Moves through a list split into pages. Numbered pages with an optional "Go to page" field and page-size select, a compact previous/next layout, or a "Load more" button.',
  usage: [
    'Use pages under tables and long lists, less-pages where space is tight or the page number matters little, and load-more for feeds where results are appended rather than replaced.',
    'Drive it with page and onPageChange, or let it keep its own state with defaultPage. Pass getPageHref when each page has a URL: the controls become real links, which can be opened in a new tab and followed by crawlers.',
    'The page-size select appears when pageSizeOptions is set. Changing the size changes the number of pages: update count and go back to the first page in onPageSizeChange.',
    'It is a navigation landmark named "Pagination". With more than one on a page, give each its own aria-label. Translate the built-in texts with previousLabel, nextLabel, getPageLabel, loadMoreLabel, goToPageLabel and pageSizeLabel.',
  ],
  figma: { page: 'Pagination', components: ['Pagination'] },
  args: {
    variant: 'pages',
    count: 10,
    defaultPage: 1,
    siblingCount: 2,
    boundaryCount: 1,
    goToPage: true,
    pageSizeOptions: pageSizes,
    resultsCount: 'Displaying 35 of 2979 results',
    style: { inlineSize: '100%' },
  },
  controls: {
    variant: { type: 'radio', options: paginationVariants },
    count: { type: 'number', min: 1, max: 500, step: 1 },
    siblingCount: { type: 'number', min: 0, max: 5, step: 1 },
    boundaryCount: { type: 'number', min: 0, max: 3, step: 1 },
    goToPage: { type: 'boolean' },
    goToPageLabel: { type: 'text' },
    goToPagePlaceholder: { type: 'text' },
    goToPageButtonLabel: { type: 'text' },
    pageSizeLabel: { type: 'text' },
    previousLabel: { type: 'text' },
    nextLabel: { type: 'text' },
    loadMoreLabel: { type: 'text' },
    resultsCount: { type: 'text', description: 'Text above the button in load-more.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      layout: 'padded',
    },
    ...variantStories,
    {
      name: 'Go to page and results per page',
      description:
        'The two extras Figma draws after the pages, here with the state kept in the parent. Below 768px only the page size stays, under the pages.',
      layout: 'padded',
      controls: false,
      render: () => <ResultsExample />,
    },
    {
      name: 'Truncation',
      description:
        'siblingCount pages on each side of the current one, boundaryCount at each end, an ellipsis wherever pages are skipped.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Few pages: no ellipsis">
            <Pagination aria-label="Pagination, five pages" count={5} defaultPage={2} />
          </Labeled>
          <Labeled label="siblingCount 1">
            <Pagination aria-label="Pagination, one sibling" count={20} defaultPage={10} siblingCount={1} />
          </Labeled>
          <Labeled label="siblingCount 1, boundaryCount 2">
            <Pagination
              aria-label="Pagination, two boundary pages"
              count={20}
              defaultPage={10}
              siblingCount={1}
              boundaryCount={2}
            />
          </Labeled>
          <Labeled label="Long numbers">
            <Pagination aria-label="Pagination, many pages" count={1250} defaultPage={640} />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'As links',
      description:
        'With getPageHref every control is an anchor; the one to a page that does not exist is disabled.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Pagination aria-label="Pagination, links" count={10} getPageHref={(page) => `#page-${page}`} />
          <Pagination
            aria-label="Compact pagination, links"
            variant="less-pages"
            count={10}
            getPageHref={(page) => `#page-${page}`}
          />
        </Stack>
      ),
    },
  ],
});
