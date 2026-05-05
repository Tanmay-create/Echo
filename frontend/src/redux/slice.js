import { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
    name: "user",
    initialState:{
        userData:null,
        otherUserData:null,
        onlineUsers:null,
        socket:null
    },
    reducers:{
        setUserData:(state,action)=>{
            state.userData=action.payload;
        },
        clearData:(state)=>{
            state.userData=null
        },
        setOtherUserData:(state,action)=>{
            state.otherUserData=action.payload
        },
        getOnlineUsers:(state,action)=>{
            state.onlineUsers=action.payload
        },
        setSocket:(state,action)=>{
            state.socket=action.payload
        }
    }
})

export const {setUserData, clearData, setOtherUserData, getOnlineUsers, setSocket}=userSlice.actions;
export default userSlice.reducer