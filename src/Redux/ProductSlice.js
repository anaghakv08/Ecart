import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

 export const fetchAllProducts =createAsyncThunk("products/fethAllProducts",async ()=>{  //asyncthunk-used to access asynchronous function
    const result =await axios.get("https://dummyjson.com/products")
    // console.log(result.data.products);
    sessionStorage.setItem("allProducts",JSON.stringify(result.data.products))
    return result.data.products
    
})

const ProductSlice =createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        dummyAllProducts:[],
        loading:false,
        error:""
    },
    reducers:{
        searchProduct:(state,action)=>{ 
             // synchronous action/function

           state.allProducts= state.dummyAllProducts?.filter(product=>product?.title.toLowerCase().includes(action.payload.toLowerCase()))
        }
    },
        // it is asynchronous action/function then we use extra reducers
       // buid object used to define  3 cases pending,fullfilled,rejected 
    extraReducers:(builder)=>{   //extrereducers used to handle asynchronous actions
        builder.addCase(fetchAllProducts.pending,(state,action)=>{
            state.loading=true
            state.allProducts=[]
            state.dummyAllProducts=[]
            state.error=""
        }),
         builder.addCase(fetchAllProducts.fulfilled,(state,action)=>{
            state.loading=false
            state.allProducts=action.payload
            state.dummyAllProducts=action.payload
            state.error=""
        })
         builder.addCase(fetchAllProducts.rejected,(state,action)=>{
            state.loading=false
            state.allProducts=[]
            state.dummyAllProducts=[]
            state.error="API CALL FAILED"
        })
    }
})
export const {searchProduct}=ProductSlice.actions
export default ProductSlice.reducer
