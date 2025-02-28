import { createSlice } from "@reduxjs/toolkit";

interface DashboardSliceData {
    dashboardSlice:any
}
const initialState:DashboardSliceData = {
    dashboardSlice: null,
}

export const dashboardSlice:any = createSlice({
    name: "dashboardSlice",
    initialState,
    reducers: {
        addDashboardData: (state, action) =>{
            state.dashboardSlice = action.payload;
        },
    }
    

})

export const { addDashboardData } = dashboardSlice.actions
export default dashboardSlice.reducer;