export const filterTransactions = (data, filters) => {
  const { searchTerm, selectedCategory, selectedStatus, dateRange } = filters;
  
  let filtered = [...data];

  // Filter by category
  if (selectedCategory !== 'All') {
    filtered = filtered.filter(item => item.type.category === selectedCategory);
  }

  // Filter by status
  if (selectedStatus !== 'All') {
    filtered = filtered.filter(item => item.status.toLowerCase() === selectedStatus.toLowerCase());
  }

  // Filter by date range
  if (dateRange.startDate && dateRange.endDate) {
    filtered = filtered.filter(item => {
      const itemDate = new Date(`${item.date} ${item.time}`);
      const startDate = new Date(dateRange.startDate);
      const endDate = new Date(dateRange.endDate);
      return itemDate >= startDate && itemDate <= endDate;
    });
  }

  // Filter by search term
  if (searchTerm) {
    const searchLower = searchTerm.toLowerCase();
    filtered = filtered.filter(item => 
      item.id.toLowerCase().includes(searchLower) ||
      item.type.name.toLowerCase().includes(searchLower) ||
      item.type.tag.toLowerCase().includes(searchLower) ||
      item.amount.toLowerCase().includes(searchLower) ||
      item.status.toLowerCase().includes(searchLower)
    );
  }

  return filtered;
};

export const calculateCounts = (data) => {
  return {
    All: data.length,
    Deposit: data.filter(item => item.type.category === "Deposit").length,
    Withdraw: data.filter(item => item.type.category === "Withdraw").length,
    Trade: data.filter(item => item.type.category === "Trade").length,
  };
};

export const getStatusCounts = (data) => {
  const statusCounts = {};
  data.forEach(item => {
    const status = item.status.toLowerCase();
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });
  return statusCounts;
};
