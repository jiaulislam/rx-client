'use client';

import React, { useCallback, useMemo } from 'react';
import { Table, Input, Button, Space, Row, Col, Tooltip, Select, Tag } from 'antd';
import { 
  SearchOutlined, 
  ReloadOutlined, 
  FilterOutlined, 
  ClearOutlined, 
  ExportOutlined,
  CloseOutlined 
} from '@ant-design/icons';
import type { TableProps, ColumnsType } from 'antd/es/table';
import type { SorterResult } from 'antd/es/table/interface';
import { PaginatedResponse, TableColumn } from '@/types';
import { ListQueryParams } from '@/utils/urlParams';
import { APP_CONSTANTS } from '@/constants';

const { Option } = Select;

export interface ApiDataTableProps<T extends Record<string, any>, TParams extends ListQueryParams = ListQueryParams> {
  // Data and loading
  data?: PaginatedResponse<T>;
  loading?: boolean;
  
  // Columns
  columns: TableColumn<T>[];
  
  // State management
  params: TParams;
  onParamsChange: (params: Partial<TParams>) => void;
  
  // Features
  searchable?: boolean;
  searchPlaceholder?: string;
  exportable?: boolean;
  onExport?: () => void;
  onRefresh?: () => void;
  
  // Table props
  rowKey?: string | ((record: T) => string);
  scroll?: { x?: number; y?: number };
  size?: 'small' | 'middle' | 'large';
  className?: string;
  
  // Row selection
  rowSelection?: TableProps<T>['rowSelection'];
  
  // Custom filters
  customFilters?: React.ReactNode;
}

export function ApiDataTable<T extends Record<string, any>, TParams extends ListQueryParams = ListQueryParams>({
  data,
  loading = false,
  columns,
  params,
  onParamsChange,
  searchable = false,
  searchPlaceholder = 'Search...',
  exportable = false,
  onExport,
  onRefresh,
  rowKey = 'id',
  scroll,
  size = 'middle',
  className,
  rowSelection,
  customFilters,
}: ApiDataTableProps<T, TParams>) {
  
  // Convert our column format to Antd's format
  const antdColumns: ColumnsType<T> = useMemo(() => {
    return columns.map((col) => {
      const antdCol: any = {
        title: col.title,
        dataIndex: col.dataIndex,
        key: col.key,
        width: col.width,
        render: col.render,
        fixed: col.fixed,
        align: col.align,
      };

      // Handle sorting
      if (col.sorter) {
        antdCol.sorter = true;
        if (params.sortBy === col.key) {
          antdCol.sortOrder = params.sortOrder === 'desc' ? 'descend' : 'ascend';
        }
      }

      // Handle filters
      if (col.filters && col.filters.length > 0) {
        antdCol.filters = col.filters;
        const filterValue = params[col.key as keyof TParams];
        antdCol.filteredValue = Array.isArray(filterValue) ? filterValue : (filterValue ? [filterValue] : null);
        antdCol.onFilter = () => true; // We handle filtering via API
      }

      return antdCol;
    });
  }, [columns, params]);

  // Handle table changes (pagination, sorting, filtering)
  const handleTableChange = useCallback((
    pagination: any,
    filters: any,
    sorter: SorterResult<T> | SorterResult<T>[]
  ) => {
    const changes: Partial<TParams> = {};

    // Handle pagination
    if (pagination.current !== params.page) {
      changes.page = pagination.current;
    }
    if (pagination.pageSize !== params.pageSize) {
      changes.pageSize = pagination.pageSize;
    }

    // Handle sorting
    if (!Array.isArray(sorter) && sorter.field) {
      changes.sortBy = sorter.field as string;
      changes.sortOrder = sorter.order === 'descend' ? 'desc' : 'asc';
    } else if (!sorter || (Array.isArray(sorter) && sorter.length === 0)) {
      changes.sortBy = undefined;
      changes.sortOrder = undefined;
    }

    // Handle filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value && Array.isArray(value) && value.length > 0) {
        (changes as any)[key] = value;
      } else {
        (changes as any)[key] = undefined;
      }
    });

    onParamsChange(changes);
  }, [params, onParamsChange]);

  // Handle search
  const handleSearch = useCallback((value: string) => {
    onParamsChange({ 
      search: value || undefined, 
      page: 1 
    } as Partial<TParams>);
  }, [onParamsChange]);

  // Clear search
  const handleClearSearch = useCallback(() => {
    onParamsChange({ 
      search: undefined, 
      page: 1 
    } as Partial<TParams>);
  }, [onParamsChange]);

  // Clear all filters
  const handleClearFilters = useCallback(() => {
    const clearedParams: any = {
      search: undefined,
      sortBy: undefined,
      sortOrder: undefined,
      page: 1,
    };

    // Clear all filter-specific params
    columns.forEach((col) => {
      if (col.filters) {
        clearedParams[col.key] = undefined;
      }
    });

    onParamsChange(clearedParams as Partial<TParams>);
  }, [onParamsChange, columns]);

  // Count active filters
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (params.search) count++;
    if (params.sortBy) count++;
    
    columns.forEach((col) => {
      if (col.filters && params[col.key as keyof TParams]) {
        const filterValue = params[col.key as keyof TParams];
        if (Array.isArray(filterValue) && filterValue.length > 0) {
          count++;
        } else if (filterValue) {
          count++;
        }
      }
    });
    
    return count;
  }, [params, columns]);

  // Pagination config
  const paginationConfig = useMemo(() => {
    if (!data?.pagination) {
      return false;
    }

    return {
      current: params.page || 1,
      pageSize: params.pageSize || APP_CONSTANTS.DEFAULT_PAGE_SIZE,
      total: data.pagination.total,
      showSizeChanger: true,
      showQuickJumper: true,
      showTotal: (total: number, range: [number, number]) =>
        `${range[0]}-${range[1]} of ${total} items`,
      pageSizeOptions: APP_CONSTANTS.PAGE_SIZE_OPTIONS.map(String),
    };
  }, [data?.pagination, params.page, params.pageSize]);

  return (
    <div className={className}>
      {/* Header with search and actions */}
      <Row justify="space-between" align="middle" className="mb-4">
        <Col>
          <Space>
            {searchable && (
              <Input.Search
                placeholder={searchPlaceholder}
                value={params.search || ''}
                onChange={(e) => handleSearch(e.target.value)}
                onSearch={handleSearch}
                allowClear
                style={{ width: 300 }}
                enterButton={<SearchOutlined />}
              />
            )}
            
            {customFilters}
            
            {activeFiltersCount > 0 && (
              <Tag 
                closable 
                onClose={handleClearFilters}
                icon={<FilterOutlined />}
                color="blue"
              >
                {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
              </Tag>
            )}
          </Space>
        </Col>
        
        <Col>
          <Space>
            <Tooltip title="Refresh">
              <Button 
                icon={<ReloadOutlined />} 
                onClick={onRefresh}
                loading={loading}
              />
            </Tooltip>
            
            {activeFiltersCount > 0 && (
              <Tooltip title="Clear all filters">
                <Button 
                  icon={<ClearOutlined />} 
                  onClick={handleClearFilters}
                />
              </Tooltip>
            )}
            
            {exportable && (
              <Button 
                icon={<ExportOutlined />} 
                onClick={onExport}
              >
                Export
              </Button>
            )}
          </Space>
        </Col>
      </Row>

      {/* Table */}
      <Table<T>
        columns={antdColumns}
        dataSource={data?.data || []}
        loading={loading}
        rowKey={rowKey}
        size={size}
        scroll={scroll}
        rowSelection={rowSelection}
        pagination={paginationConfig}
        onChange={handleTableChange}
        className="bg-white dark:bg-gray-800"
      />
    </div>
  );
}