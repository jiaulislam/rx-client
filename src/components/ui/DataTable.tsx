'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Table, Input, Select, Button, Space, Card, Row, Col, Tooltip, message } from 'antd';
import { SearchOutlined, ReloadOutlined, FilterOutlined, ClearOutlined, ExportOutlined } from '@ant-design/icons';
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
  const [sorter, setSorter] = useState<SortConfig>({ field: '', order: 'ascend' });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(APP_CONSTANTS.DEFAULT_PAGE_SIZE);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Convert custom columns to Ant Design format
  const antColumns: ColumnsType<T> = useMemo(() => {
    return columns.map(col => ({
      title: col.title,
      dataIndex: col.dataIndex as string,
      key: col.key,
      sorter: col.sorter,
      width: col.width,
      render: col.render,
      filters: col.filters,
      onFilter: col.filters ? (value: any, record: T) => {
        const fieldValue = record[col.dataIndex as keyof T];
        return fieldValue === value;
      } : undefined,
    }));
  }, [columns]);

  // Handle table changes
  const handleTableChange: TableProps<T>['onChange'] = (pagination, filters, sorter) => {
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
    
    const newFilters: FilterConfig = {
      ...filters,
      search: searchText,
    };

    setCurrentPage(newPagination.current);
    setPageSize(newPagination.pageSize);
    setSorter(newSorter);
    setFilters(newFilters);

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

  // Clear all filters
  const handleClearFilters = () => {
    setSearchText('');
    setFilters({});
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
    showQuickJumper: true,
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
    showQuickJumper: true,
    pageSizeOptions: [...APP_CONSTANTS.PAGE_SIZE_OPTIONS],
  };

  // Prevent hydration mismatch by not rendering until mounted
  if (!mounted) {
    return (
      <div className={className}>
        <Card className="mb-4" styles={{ body: { padding: '16px' } }}>
          <div className="h-12 bg-gray-100 dark:bg-gray-700 animate-pulse rounded"></div>
        </Card>
        <div className="bg-white dark:bg-gray-800 rounded-lg">
          <div className="h-96 bg-gray-100 dark:bg-gray-700 animate-pulse rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      {/* Table Controls */}
      {(searchable || exportable) && (
        <Card className="mb-4" styles={{ body: { padding: '16px' } }}>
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
                <Tooltip title="Clear Filters">
                  <Button
                    icon={<ClearOutlined />}
                    onClick={handleClearFilters}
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

      {/* Data Table */}
      <Table<T>
        columns={antColumns}
        dataSource={data}
        loading={loading}
        rowKey={rowKey}
        pagination={pagination ? paginationConfig : false}
        onChange={handleTableChange}
        scroll={scroll}
        size={size}
        className="bg-white dark:bg-gray-800"
        rowClassName="hover:bg-gray-50 dark:hover:bg-gray-700"
      />
    </div>
  );
}

export default DataTable;