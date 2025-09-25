/**
 * URL query parameter utilities for managing shareable URLs
 */

export interface QueryParams {
  [key: string]: string | string[] | number | boolean | undefined;
}

export interface PaginationParams {
  page?: number;
  pageSize?: number;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface FilterParams {
  [key: string]: string | string[] | number | boolean | undefined;
}

export interface ListQueryParams extends PaginationParams, SortParams {
  search?: string;
  [key: string]: string | string[] | number | boolean | undefined;
}

/**
 * Parse URL search params into an object
 */
export function parseUrlParams(searchParams: URLSearchParams): QueryParams {
  const params: QueryParams = {};
  
  for (const [key, value] of searchParams.entries()) {
    // Handle multiple values for the same key
    if (params[key]) {
      if (Array.isArray(params[key])) {
        (params[key] as string[]).push(value);
      } else {
        params[key] = [params[key] as string, value];
      }
    } else {
      // Try to parse as number or boolean
      if (value === 'true') {
        params[key] = true;
      } else if (value === 'false') {
        params[key] = false;
      } else if (/^\d+$/.test(value)) {
        params[key] = parseInt(value, 10);
      } else {
        params[key] = value;
      }
    }
  }
  
  return params;
}

/**
 * Convert an object to URL search params
 */
export function objectToUrlParams(obj: QueryParams): URLSearchParams {
  const params = new URLSearchParams();
  
  Object.entries(obj).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        value.forEach(v => {
          if (v !== undefined && v !== null && v !== '') {
            params.append(key, String(v));
          }
        });
      } else {
        params.append(key, String(value));
      }
    }
  });
  
  return params;
}

/**
 * Update URL without triggering navigation
 */
export function updateUrl(params: QueryParams, basePath?: string) {
  if (typeof window === 'undefined') return;
  
  const searchParams = objectToUrlParams(params);
  const url = basePath 
    ? `${basePath}?${searchParams.toString()}`
    : `${window.location.pathname}?${searchParams.toString()}`;
  
  window.history.replaceState({}, '', url);
}

/**
 * Get current URL params
 */
export function getCurrentUrlParams(): QueryParams {
  if (typeof window === 'undefined') return {};
  
  return parseUrlParams(new URLSearchParams(window.location.search));
}

/**
 * Build API query string from list parameters
 */
export function buildApiQueryString(params: ListQueryParams): string {
  const apiParams = new URLSearchParams();
  
  // Pagination
  if (params.page !== undefined) {
    apiParams.append('page', String(params.page));
  }
  if (params.pageSize !== undefined) {
    apiParams.append('pageSize', String(params.pageSize));
  }
  
  // Search
  if (params.search) {
    apiParams.append('search', params.search);
  }
  
  // Sorting
  if (params.sortBy) {
    apiParams.append('sortBy', params.sortBy);
  }
  if (params.sortOrder) {
    apiParams.append('sortOrder', params.sortOrder);
  }
  
  // Filters
  Object.entries(params).forEach(([key, value]) => {
    if (!['page', 'pageSize', 'search', 'sortBy', 'sortOrder'].includes(key) && value !== undefined) {
      if (Array.isArray(value)) {
        value.forEach(v => {
          if (v !== undefined && v !== null && v !== '') {
            apiParams.append(key, String(v));
          }
        });
      } else if (value !== null && value !== '') {
        apiParams.append(key, String(value));
      }
    }
  });
  
  return apiParams.toString();
}

/**
 * Merge new params with existing URL params
 */
export function mergeUrlParams(newParams: QueryParams): QueryParams {
  const currentParams = getCurrentUrlParams();
  return { ...currentParams, ...newParams };
}

/**
 * Remove undefined/null/empty values from params object
 */
export function cleanParams(params: QueryParams): QueryParams {
  const cleaned: QueryParams = {};
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      if (Array.isArray(value)) {
        const cleanedArray = value.filter(v => v !== undefined && v !== null && v !== '');
        if (cleanedArray.length > 0) {
          cleaned[key] = cleanedArray;
        }
      } else {
        cleaned[key] = value;
      }
    }
  });
  
  return cleaned;
}