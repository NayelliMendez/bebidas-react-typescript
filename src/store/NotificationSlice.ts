import type { StateCreator } from "zustand/vanilla"
import type { FavoriteSliceType } from "./favoriteRecipeSlice"

type Notification = {
    text: string
    error: boolean
    show: boolean
}
export type NotificationSliceType = {
    notification: Notification
    showNotification: (payload: Pick<Notification, 'error' | 'text'>) => void
    closeNotification: () => void
}

export const createNotificationSlice: StateCreator<NotificationSliceType & FavoriteSliceType, [], [], NotificationSliceType> = (set,get) => ({
    notification: {
        text: '',
        error: false,
        show: false
    },
    showNotification: (payload) => {
        set({
            notification: {
                text: payload.text,
                error: payload.error,
                show: true
            }
        })
        setTimeout(() => {
            get().closeNotification()
           }, 5000);
    },
    closeNotification: () => {
        set({
            notification: {
                text: '',
                error: false,
                show: false
            }
        })
    }

})