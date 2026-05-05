import {configureStore} from '@reduxjs/toolkit'
import userSlice from './slice.js'
import messageSlice from './message.slice.js'

export const store= configureStore({
        reducer:{
            user:userSlice,
            message:messageSlice
        }
})

