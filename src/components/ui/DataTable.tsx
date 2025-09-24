'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Table, Input, Select, Button, Space, Card, Row, Col, Tooltip, message, Tag } from 'antd';
import { SearchOutlined, ReloadOutlined, FilterOutlined, ClearOutlined, ExportOutlined, CloseOutlined } from '@ant-design/icons';
import type { TableProps, ColumnsType } from 'antd/es/table';
import type { TableColumn, PaginationConfig, SortConfig, FilterConfig } from '@/types';
import { APP_CONSTANTS } from '@/constants';

const { Option } = Select;

interface DataTableProps<T extends Record<string, any>> {
  columns: TableColumn<T>[];
  data: T[];
  loading?: boolean;
  onChange?: (pagination: PaginationConfig, sorter: SortConfig, filters: FilterConfig) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  exportable?: boolean;
  onExport?: () => void;
  rowKey?: string | ((record: T) => string);
  pagination?: boolean | PaginationConfig;
  scroll?: { x?: number; y?: number };
  size?: 'small' | 'middle' | 'large';
  className?: string;
}

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  loading = false,
  onChange,
  searchable = false,
  searchPlaceholder = 'Search...',
  exportable = false,
  onExport,
  rowKey = 'id',
  pagination = true,
  scroll,
  size = 'middle',
  className,
}: DataTableProps<T>) {
  const [mounted, setMounted] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [filters, setFilters] = useState<FilterConfig>({});
  const [columnFilters, setColumnFilters] = useState<Record<string, any[]>>({});
  const [sorter, setSorter] = useState<SortConfig>({ field: '', order: 'ascend' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(APP_CONSTANTS.DEFAULT_PAGE_SIZE);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Generate filters for columns dynamically
  const generateColumnFilters = (dataIndex: keyof T, data: T[]) => {
    const uniqueValues = [...new Set(data.map(item => item[dataIndex]))];
    return uniqueValues
      .filter(value => value !== null && value !== undefined && value !== '')
      .map(value => ({
        text: String(value),
        value: value,
      }))
      .sort((a, b) => a.text.localeCompare(b.text));
  };

  // Convert custom columns to Ant Design format
  const antColumns: ColumnsType<T> = useMemo(() => {
    return columns.map(col => {
      const hasCustomFilters = col.filters && col.filters.length > 0;
      const shouldGenerateFilters = col.dataIndex && !hasCustomFilters && data.length > 0;
      
      return {
        title: col.title,
        dataIndex: col.dataIndex as string,
        key: col.key,
        sorter: col.sorter,
        width: col.width,
        render: col.render,
        filters: hasCustomFilters 
          ? col.filters 
          : shouldGenerateFilters && col.dataIndex
          ? generateColumnFilters(col.dataIndex, data)
          : undefined,
        onFilter: (col.filters || shouldGenerateFilters) ? (value: any, record: T) => {
          const fieldValue = record[col.dataIndex as keyof T];
          if (typeof fieldValue === 'string' && typeof value === 'string') {
            return fieldValue.toLowerCase().includes(value.toLowerCase());
          }
          return fieldValue === value;
        } : undefined,
        filterSearch: shouldGenerateFilters ? true : false,
        filterMode: 'tree' as const,
      };
    });
  }, [columns, data]);

  // Handle table changes
  const handleTableChange: TableProps<T>['onChange'] = (pagination, tableFilters, sorter) => {
    const newPagination: PaginationConfig = {
      current: pagination?.current || 1,
      pageSize: pagination?.pageSize || APP_CONSTANTS.DEFAULT_PAGE_SIZE,
      total: pagination?.total || data.length,
    };

    const sorterObj = Array.isArray(sorter) ? sorter[0] : sorter;
    const newSorter: SortConfig = {
      field: typeof sorterObj?.field === 'string' ? sorterObj.field : '',
      order: sorterObj?.order === 'ascend' || sorterObj?.order === 'descend' ? sorterObj.order : 'ascend',
    };
    
    // Process column filters
    const processedColumnFilters: Record<string, any[]> = {};
    Object.entries(tableFilters || {}).forEach(([key, value]) => {
      if (value && Array.isArray(value) && value.length > 0) {
        processedColumnFilters[key] = value;
      }
    });
    
    const newFilters: FilterConfig = {
      ...processedColumnFilters,
      search: searchText,
    };

    setCurrentPage(newPagination.current);
    setPageSize(newPagination.pageSize);
    setSorter(newSorter);
    setFilters(newFilters);
    setColumnFilters(processedColumnFilters);

    onChange?.(newPagination, newSorter, newFilters);
  };

  // Handle search
  const handleSearch = (value: string) => {
    setSearchText(value);
    setCurrentPage(1); // Reset to first page on search
    
    const newFilters = { ...filters, search: value };
    setFilters(newFilters);
    
    onChange?.({
      current: 1,
      pageSize,
      total: data.length,
    }, sorter, newFilters);
  };

  // Clear individual column filter
  const handleClearColumnFilter = (columnKey: string) => {
    const newColumnFilters = { ...columnFilters };
    delete newColumnFilters[columnKey];
    
    const newFilters = {
      ...newColumnFilters,
      search: searchText,
    };
    
    setColumnFilters(newColumnFilters);
    setFilters(newFilters);
    setCurrentPage(1);
    
    onChange?.({
      current: 1,
      pageSize,
      total: data.length,
    }, sorter, newFilters);
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchText('');
    setFilters({});
    setColumnFilters({});
    setCurrentPage(1);
    
    onChange?.({
      current: 1,
      pageSize,
      total: data.length,
    }, { field: '', order: 'ascend' }, {});
  };

  // Refresh data
  const handleRefresh = () => {
    onChange?.({
      current: currentPage,
      pageSize,
      total: data.length,
    }, sorter, filters);
  };

  // Handle export
  const handleExport = () => {
    if (onExport) {
      onExport();
    } else {
      // Default export logic
      const csvContent = generateCSV(data, columns);
      downloadCSV(csvContent, 'export.csv');
    }
  };

  // Generate CSV content
  const generateCSV = (data: T[], columns: TableColumn<T>[]): string => {
    const headers = columns.map(col => col.title).join(',');
    const rows = data.map(row => 
      columns.map(col => {
        const value = row[col.dataIndex as keyof T];
        return typeof value === 'string' ? `"${value}"` : value;
      }).join(',')
    );
    return [headers, ...rows].join('\n');
  };

  // Download CSV file
  const downloadCSV = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Pagination configuration
  const paginationConfig = typeof pagination === 'object' ? {
    showSizeChanger: true,
    pageSizeOptions: [...APP_CONSTANTS.PAGE_SIZE_OPTIONS],
    ...pagination,
    current: currentPage,
    pageSize: pageSize,
    total: data.length,
  } : {
    current: currentPage,
    pageSize: pageSize,
    total: data.length,
    showSizeChanger: true,
    pageSizeOptions: [...APP_CONSTANTS.PAGE_SIZE_OPTIONS],
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className={className}>
        <Card className="mb-4" styles={{ body: { padding: '16px' } }}>
          <div className="h-12 bg-gray-100 dark:bg-gray-700 animate-pulse rounded"></div>
        </Card>
        <div className="bg-white dark:bg-gray-800 rounded-lg mb-4">
          <div className="h-96 bg-gray-100 dark:bg-gray-700 animate-pulse rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Table Controls */}
      {(searchable || exportable) && (
        <Card styles={{ body: { padding: '16px' } }}>
          <Row gutter={[16, 16]} justify="space-between" align="middle">
            <Col flex="auto">
              {searchable && (
                <Input.Search
                  placeholder={searchPlaceholder}
                  allowClear
                  enterButton={<SearchOutlined />}
                  size="middle"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onSearch={handleSearch}
                  style={{ maxWidth: 400 }}
                />
              )}
            </Col>
            <Col>
              <Space>
                <Tooltip title="Refresh">
                  <Button
                    icon={<ReloadOutlined />}
                    onClick={handleRefresh}
                    loading={loading}
                  />
                </Tooltip>
                <Tooltip title="Clear All Filters">
                  <Button
                    icon={<ClearOutlined />}
                    onClick={handleClearFilters}
                    disabled={Object.keys(columnFilters).length === 0 && !searchText}
                  />
                </Tooltip>
                {exportable && (
                  <Button
                    icon={<ExportOutlined />}
                    onClick={handleExport}
                  >
                    Export
                  </Button>
                )}
              </Space>
            </Col>
          </Row>
        </Card>
      )}
      <div className="my-2" />
      {/* Active Filters Summary */}
      {(Object.keys(columnFilters).length > 0 || searchText) && (
            <Card styles={{ body: { padding: '12px 16px' } }}>
              <div className="flex items-center flex-wrap gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400 mr-2">
                  <FilterOutlined /> Active Filters:
                  </span>
                  
                  {searchText && (
                  <Tag
                      closable
                      onClose={() => {
                      setSearchText('');
                      handleSearch('');
                      }}
                      color="blue"
                  >
                      Search: "{searchText}"
                  </Tag>
                  )}
                  
                  {Object.entries(columnFilters).map(([columnKey, values]) => {
                  const column = columns.find(col => col.key === columnKey);
                  const columnTitle = column?.title || columnKey;
                  
                  return values.map((value, index) => (
                      <Tag
                      key={`${columnKey}-${index}`}
                      closable
                      onClose={() => handleClearColumnFilter(columnKey)}
                      color="green"
                      >
                      {columnTitle}: {String(value)}
                      </Tag>
                  ));
                  })}
                  
                  <Button
                  type="link"
                  size="small"
                  onClick={handleClearFilters}
                  className="text-red-500 hover:text-red-700 p-0 h-auto"
                  >
                  Clear All
                  </Button>
              </div>
            </Card>
      )}
      <div className="my-2" />

      {/* Data Table */}
            <div className="rounded-lg overflow-hidden">
              <Table<T>
                columns={antColumns}
                dataSource={data}
                loading={loading}
                rowKey={rowKey}
                pagination={pagination ? {
                  ...paginationConfig,
                } : false}
                onChange={handleTableChange}
                scroll={scroll}
                size={size}
                className="!mb-0"
                rowClassName="hover:bg-gray-50 dark:hover:bg-gray-700"
              />
          </div>
    </div>

  );
}

