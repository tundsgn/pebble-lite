import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Select } from './Select';

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  pageSizes?: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
}

export function usePageSlice<T>(rows: T[], page: number, pageSize: number): T[] {
  return rows.slice((page - 1) * pageSize, page * pageSize);
}

export function Pagination({ page, pageSize, total, pageSizes = [5, 10, 20], onPageChange, onPageSizeChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  return (
    <>
      <span aria-live="polite">
        Showing {from}–{to} of {total}
      </span>
      <nav className="pb-pager" aria-label="Pagination">
        {onPageSizeChange && (
          <span className="pb-pager__rows">
            Rows
            <Select
              aria-label="Rows per page"
              value={String(pageSize)}
              options={pageSizes.map((s) => ({ value: String(s), label: String(s) }))}
              onChange={(v) => onPageSizeChange(Number(v))}
            />
          </span>
        )}
        <Button size="sm" variant="ghost" icon={<ChevronLeft size={14} />} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          Prev
        </Button>
        <span className="pb-pager__page" aria-current="page" aria-label={`Page ${page} of ${pages}`}>
          {page} / {pages}
        </span>
        <Button size="sm" variant="ghost" iconRight={<ChevronRight size={14} />} disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
          Next
        </Button>
      </nav>
    </>
  );
}
