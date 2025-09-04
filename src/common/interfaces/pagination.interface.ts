export interface PaginationResult<T> {
  data: T[];
  limit: number | string;
  page: number | string;
  totalCount: number;
  totalPages: number;
}