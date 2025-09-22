import { createSlice } from "@reduxjs/toolkit";

const storedNotificationValue = localStorage.getItem("notification");
const notificationSlice = createSlice({
    name: "notification",
    initialState: {
    notification: storedNotificationValue ? JSON.parse(storedNotificationValue) : null,
    },
    reducers: {
    setNotification: (state, action) => {
        state.notification = action.payload;
      localStorage.setItem("notification", JSON.stringify(action.payload)); // save to storage
    },
      removeNotification: (state, action) => {
        state.notification = action.payload;
      localStorage.setItem("notification", JSON.stringify(action.payload)); // save to storage
    }
    },
});

export const { setNotification,removeNotification} = notificationSlice.actions;
export default notificationSlice.reducer;