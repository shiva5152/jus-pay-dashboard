import { createSlice } from '@reduxjs/toolkit';
import { tableData } from '../../constants.js';

const initialState = {
  data: tableData,
  filteredData: tableData,
  searchTerm: '',
  selectedCategory: 'All',
  selectedStatus: 'All',
  dateRange: {
    startDate: null,
    endDate: null,
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 8,
    totalItems: tableData.length,
  },
  counts: {
    All: tableData.length,
    Deposit: tableData.filter(item => item.type.category === "Deposit").length,
    Withdraw: tableData.filter(item => item.type.category === "Withdraw").length,
    Trade: tableData.filter(item => item.type.category === "Trade").length,
  },
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
      state.pagination.currentPage = 1;
    },
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.pagination.currentPage = 1;
    },
    setSelectedStatus: (state, action) => {
      state.selectedStatus = action.payload;
      state.pagination.currentPage = 1;
    },
    setDateRange: (state, action) => {
      state.dateRange = action.payload;
      state.pagination.currentPage = 1;
    },
    setCurrentPage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    setItemsPerPage: (state, action) => {
      state.pagination.itemsPerPage = action.payload;
      state.pagination.currentPage = 1;
    },
    updateFilteredData: (state, action) => {
      state.filteredData = action.payload;
      state.pagination.totalItems = action.payload.length;
    },
    updateCounts: (state, action) => {
      state.counts = action.payload;
    },
    resetFilters: (state) => {
      state.searchTerm = '';
      state.selectedCategory = 'All';
      state.selectedStatus = 'All';
      state.dateRange = { startDate: null, endDate: null };
      state.pagination.currentPage = 1;
    },
  },
});

export const {
  setSearchTerm,
  setSelectedCategory,
  setSelectedStatus,
  setDateRange,
  setCurrentPage,
  setItemsPerPage,
  updateFilteredData,
  updateCounts,
  resetFilters,
} = transactionSlice.actions;

export default transactionSlice.reducer;
