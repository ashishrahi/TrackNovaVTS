import { createSlice } from "@reduxjs/toolkit";

export interface Admin {
    name: string;
    email: string;
    phone: string;
    role: string;
}

export interface Subscription {
    plan: string;
    fromDate: string;
    toDate: string;
    status: string;
}

export interface Database {
    dbName: string;
    backupEnabled: boolean;
}

export interface Company {
    _id: string;
    companyName: string;
    industryType: string;
    fleetSize: number;
    companyPhone: string;
    companyEmail: string;
    pan: string;
    aadhaar: string;
    companyAddress: string;
    pincode: string;
    city: string;
    state: string;
    country: string;
    admin: Admin;
    subscription: Subscription;
    database: Database;
}

export interface CompanyDataState {
    companies: Company[];
}

const initialState: CompanyDataState = {
    companies: [],

}

const companySlice = createSlice({
    name: "company",
    initialState,
    reducers: {
        addCompanies: (state, action) =>{
            state.companies = action.payload;
        },
        removeCompanies: (state)=>{
            state.companies = [];
        }
    }
})

export const { addCompanies, removeCompanies } = companySlice.actions;
export default companySlice.reducer;

