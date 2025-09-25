'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useMemo } from 'react';
import { 
  parseUrlParams, 
  objectToUrlParams, 
  cleanParams,
  type QueryParams,
  type ListQueryParams 
} from '@/utils/urlParams';

export function useUrlParams() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // Get current params as object
  const params = useMemo(() => {
    return parseUrlParams(searchParams);
  }, [searchParams]);

  // Update URL params
  const updateParams = useCallback((newParams: QueryParams, replace = true) => {
    const cleanedParams = cleanParams(newParams);
    const urlParams = objectToUrlParams(cleanedParams);
    const url = `${pathname}?${urlParams.toString()}`;
    
    if (replace) {
      router.replace(url);
    } else {
      router.push(url);
    }
  }, [router, pathname]);

  // Merge new params with existing ones
  const mergeParams = useCallback((newParams: QueryParams, replace = true) => {
    const merged = { ...params, ...newParams };
    updateParams(merged, replace);
  }, [params, updateParams]);

  // Remove specific params
  const removeParams = useCallback((keysToRemove: string[], replace = true) => {
    const filtered = Object.fromEntries(
      Object.entries(params).filter(([key]) => !keysToRemove.includes(key))
    );
    updateParams(filtered, replace);
  }, [params, updateParams]);

  // Clear all params
  const clearParams = useCallback((replace = true) => {
    if (replace) {
      router.replace(pathname);
    } else {
      router.push(pathname);
    }
  }, [router, pathname]);

  return {
    params,
    updateParams,
    mergeParams,
    removeParams,
    clearParams,
  };
}

/**
 * Specialized hook for list page URL parameters
 */
export function useListUrlParams(defaults: Partial<ListQueryParams> = {}) {
  const { params, updateParams, mergeParams, removeParams, clearParams } = useUrlParams();

  // Parse list-specific parameters with defaults
  const listParams = useMemo((): ListQueryParams => {
    return {
      page: defaults.page || 1,
      pageSize: defaults.pageSize || 10,
      sortBy: defaults.sortBy,
      sortOrder: defaults.sortOrder,
      search: defaults.search,
      ...defaults,
      ...params,
    } as ListQueryParams;
  }, [params, defaults]);

  // Update pagination
  const updatePagination = useCallback((page: number, pageSize?: number) => {
    const newParams: QueryParams = { page };
    if (pageSize) {
      newParams.pageSize = pageSize;
    }
    mergeParams(newParams);
  }, [mergeParams]);

  // Update sorting
  const updateSort = useCallback((sortBy: string, sortOrder: 'asc' | 'desc' = 'asc') => {
    mergeParams({ sortBy, sortOrder });
  }, [mergeParams]);

  // Update search
  const updateSearch = useCallback((search: string) => {
    // Reset to page 1 when searching
    mergeParams({ search, page: 1 });
  }, [mergeParams]);

  // Update filters
  const updateFilters = useCallback((filters: Record<string, any>) => {
    // Reset to page 1 when filtering
    mergeParams({ ...filters, page: 1 });
  }, [mergeParams]);

  // Clear search
  const clearSearch = useCallback(() => {
    removeParams(['search']);
  }, [removeParams]);

  // Clear filters (but keep pagination and sorting)
  const clearFilters = useCallback((filterKeys: string[]) => {
    removeParams(filterKeys);
  }, [removeParams]);

  // Reset all to defaults
  const resetParams = useCallback(() => {
    updateParams(defaults);
  }, [updateParams, defaults]);

  return {
    params: listParams,
    updateParams,
    mergeParams,
    removeParams,
    clearParams,
    updatePagination,
    updateSort,
    updateSearch,
    updateFilters,
    clearSearch,
    clearFilters,
    resetParams,
  };
}