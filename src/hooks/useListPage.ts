import { useCallback, useMemo } from 'react';
import { useListUrlParams } from './useUrlParams';
import { type ListQueryParams } from '@/utils/urlParams';

export interface UseListPageOptions<TParams extends ListQueryParams = ListQueryParams> {
  defaultParams?: Partial<TParams>;
  defaultPageSize?: number;
  enableUrlSync?: boolean;
}

export interface ListPageState<TParams extends ListQueryParams = ListQueryParams> {
  params: TParams;
  isLoading: boolean;
  
  // Pagination
  updatePage: (page: number) => void;
  updatePageSize: (pageSize: number) => void;
  
  // Search
  updateSearch: (search: string) => void;
  clearSearch: () => void;
  
  // Sorting
  updateSort: (field: string, order?: 'asc' | 'desc') => void;
  clearSort: () => void;
  
  // Filters
  updateFilter: (key: string, value: any) => void;
  updateFilters: (filters: Record<string, any>) => void;
  clearFilter: (key: string) => void;
  clearFilters: (keys?: string[]) => void;
  
  // General parameter update
  mergeParams: (params: Partial<TParams>) => void;
  
  // Reset
  reset: () => void;
}

/**
 * Reusable hook for managing list page state with URL synchronization
 */
export function useListPage<TParams extends ListQueryParams = ListQueryParams>(
  options: UseListPageOptions<TParams> = {}
): ListPageState<TParams> {
  const {
    defaultParams = {} as Partial<TParams>,
    defaultPageSize = 10,
    enableUrlSync = true,
  } = options;

  // Set up default parameters
  const defaults = useMemo(() => ({
    page: 1,
    pageSize: defaultPageSize,
    ...defaultParams,
  }), [defaultParams, defaultPageSize]);

  // Use URL parameter management if enabled
  const urlParams = useListUrlParams(enableUrlSync ? defaults : {});

  // Current parameters (either from URL or local state)
  const params = useMemo(() => {
    if (enableUrlSync) {
      return urlParams.params as TParams;
    }
    return defaults as TParams;
  }, [enableUrlSync, urlParams.params, defaults]);

  // Update functions
  const updatePage = useCallback((page: number) => {
    if (enableUrlSync) {
      urlParams.updatePagination(page);
    }
  }, [enableUrlSync, urlParams]);

  const updatePageSize = useCallback((pageSize: number) => {
    if (enableUrlSync) {
      urlParams.updatePagination(params.page || 1, pageSize);
    }
  }, [enableUrlSync, urlParams, params.page]);

  const updateSearch = useCallback((search: string) => {
    if (enableUrlSync) {
      urlParams.updateSearch(search);
    }
  }, [enableUrlSync, urlParams]);

  const clearSearch = useCallback(() => {
    if (enableUrlSync) {
      urlParams.clearSearch();
    }
  }, [enableUrlSync, urlParams]);

  const updateSort = useCallback((field: string, order: 'asc' | 'desc' = 'asc') => {
    if (enableUrlSync) {
      urlParams.updateSort(field, order);
    }
  }, [enableUrlSync, urlParams]);

  const clearSort = useCallback(() => {
    if (enableUrlSync) {
      urlParams.removeParams(['sortBy', 'sortOrder']);
    }
  }, [enableUrlSync, urlParams]);

  const updateFilter = useCallback((key: string, value: any) => {
    if (enableUrlSync) {
      urlParams.updateFilters({ [key]: value });
    }
  }, [enableUrlSync, urlParams]);

  const updateFilters = useCallback((filters: Record<string, any>) => {
    if (enableUrlSync) {
      urlParams.updateFilters(filters);
    }
  }, [enableUrlSync, urlParams]);

  const clearFilter = useCallback((key: string) => {
    if (enableUrlSync) {
      urlParams.removeParams([key]);
    }
  }, [enableUrlSync, urlParams]);

  const clearFilters = useCallback((keys?: string[]) => {
    if (enableUrlSync) {
      if (keys) {
        urlParams.clearFilters(keys);
      } else {
        // Clear all filters except pagination and sorting
        const keysToRemove = Object.keys(params).filter(
          key => !['page', 'pageSize', 'sortBy', 'sortOrder'].includes(key)
        );
        urlParams.removeParams(keysToRemove);
      }
    }
  }, [enableUrlSync, urlParams, params]);

  const reset = useCallback(() => {
    if (enableUrlSync) {
      urlParams.resetParams();
    }
  }, [enableUrlSync, urlParams]);

  const mergeParams = useCallback((newParams: Partial<TParams>) => {
    if (enableUrlSync) {
      urlParams.mergeParams(newParams);
    }
  }, [enableUrlSync, urlParams]);

  return {
    params,
    isLoading: false, // This will be managed by the query hook
    updatePage,
    updatePageSize,
    updateSearch,
    clearSearch,
    updateSort,
    clearSort,
    updateFilter,
    updateFilters,
    clearFilter,
    clearFilters,
    mergeParams,
    reset,
  };
}