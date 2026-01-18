import { createAsyncThunk } from "@reduxjs/toolkit";
import { getOne, deleteMember, updateMember } from "./member"; 

let data_set = [
    {username:"aaa", password :"aaa", role : "USER"},
    {username:"bbb", password :"bbb", role : "USER"},
    {username:"ccc", password :"ccc", role : "USER"},
];

export const loginThunk = createAsyncThunk(
    "auth/login", 
    async (user) => {
        const data = data_set.filter(data => data.username === user.username);
        let result = 1; 
        if (data?.password === user.password) {
            result = 0; 
        }
        return { result, username: user.username }; 
    }
);

export const getMemberListThunk = createAsyncThunk(
  'member/getList', 
  async () => {
    return data_set; 
  }
);

export const getMemberThunk = createAsyncThunk(
  'member/getOne',
  async (id) => {
    const data = getOne(id); 
    return data; 
  }
);

export const deleteMemberThunk = createAsyncThunk(
  'member/delete',
  async (id) => {
    const response = deleteMember(id); 
    return response; 
  }
);

export const updateMemberThunk = createAsyncThunk(
  'member/update',
  async (updatedData) => {
    const response = updateMember(updatedData); 
    return response; 
  }
);