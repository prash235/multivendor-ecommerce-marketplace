export const applySearchFilter = (query, queryParams) => {
  const filterConditions = {};

  if (queryParams.keyword) {
    const keyword = queryParams.keyword.trim();
    filterConditions.$or = [
      { name: { $regex: keyword, $options: "i" } },
      { description: { $regex: keyword, $options: "i" } },
    ];
  }

  if (queryParams.category) {
    filterConditions.category = queryParams.category;
  }

  if (Object.keys(filterConditions).length > 0) {
    query = query.find(filterConditions);
  }

  return query;
};
