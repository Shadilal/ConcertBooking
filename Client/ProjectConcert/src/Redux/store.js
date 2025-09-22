import { configureStore } from "@reduxjs/toolkit";
import userReducer from '../Redux/user'
import concertReducer from '../Redux/concert'
import notificationReducer from '../Redux/notification'
export const store = configureStore({
    reducer:{
        auth:userReducer,
        filterValue:concertReducer,
        notificationValue:notificationReducer
    }
})