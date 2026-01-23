import {createSlice} from "@reduxjs/toolkit";


const authSlice = createSlice({
    name:"auth",
    initialState:{
        user: JSON.parse(localStorage.getItem("user")),
        token:localStorage.getItem("token"),
        adminToken: localStorage.getItem("adminToken")
    },
    reducers:{
        userLoginSuccess:(state,action)=>{
            state.user = action.payload.user;
            state.token = action.payload.token;
            localStorage.setItem("token",action.payload.token);
            localStorage.setItem("user",JSON.stringify(action.payload.user))

        },
        adminLoginSuccess:(state,action)=>{
            state.user = action.payload.user;
            state.adminToken = action.payload.token;
            localStorage.setItem("adminToken",action.payload.token);
            localStorage.setItem("user",JSON.stringify(action.payload.user))
        },
        userLogOut:(state)=>{
            state.token = null;
            localStorage.removeItem("token");
            if(!state.adminToken){
                state.user= null;
                localStorage.removeItem("user")
            }
        },
        adminLogout:(state)=>{
            state.adminToken = null;
            localStorage.removeItem("adminToken")
        }
    }
});

export const {userLoginSuccess,adminLoginSuccess,adminLogout,userLogOut} = authSlice.actions;
export default authSlice.reducer;