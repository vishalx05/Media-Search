import { createSlice } from "@reduxjs/toolkit";

const searchSlice=createSlice({
    name:"search",
    initialState:{
        query:'',
        activeTab:'photos',
        result:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery:(state,action)=>{
            state.query=action.payload
        },
        setActiveTabs:(state,action)=>{
            state.activeTab=action.payload

        },
        setLoading:(state)=>{
            state.loading=true
            state.error=null


        },
        setResults:(state,action)=>{
            state.result=action.payload
            state.loading=false
        },
        setError:(state,action)=>{
            state.error=action.payload
            state.loading=false
        },
        clearResults(state){
            state.result=[]
        }
    }
})


export const {setQuery,setError,setLoading,setResults,setActiveTabs,clearResults}=searchSlice.actions
export default searchSlice.reducer
