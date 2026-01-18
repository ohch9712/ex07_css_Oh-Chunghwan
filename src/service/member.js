let data_set = [
  { username: "aaa", password: "111", role: "USER" },
  { username: "bbb", password: "111", role: "USER" },
  { username: "ccc", password: "111", role: "USER" },
];

export const getList = () => {
  return data_set;
};

export const getOne = (id) => {
  const result = data_set.filter(data => data.username === id);
  return result;
};

export const deleteMember = (id) => {
  data_set = data_set.filter(user => user.username !== id);
  return data_set; 
};

export const updateMember = (updatedData) => {
  data_set = data_set.filter(user => user.username !== updatedData.username);
  data_set.push(updatedData);
  
  return updatedData; 
};