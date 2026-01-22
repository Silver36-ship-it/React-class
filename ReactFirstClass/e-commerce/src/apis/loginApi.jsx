import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";

export const loginApi = createApi({
    reducerPath: "login",
    baseQuery: fetchBaseQuery({baseUrl: "https://fakestoreapi.com"}),
    endpoints: (builder)=>({
        login:builder.mutation({  //used to DELETE,POST,PATCH,PUT, while query is used to GET
            query:(data)=>({
                url:"/auth/login",
                method:"POST",
                body: data
            })
        }) 
    
    })
})
export const {useLoginMutation} = loginApi