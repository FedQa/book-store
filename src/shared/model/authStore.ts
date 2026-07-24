
import {create} from "zustand/react";
import {persist} from "zustand/middleware";



type User = {id: string; login: string};

interface IAuthStore {
    isAuth: boolean;
    user: User | null;
    token: string | null;
    setAuth: (user: User, token:string) => void;
    logout: () => void;
}

export const authStore = create<IAuthStore>()(
    persist((set) => ({
        isAuth: false,
        user: null,
        token: null,
        setAuth: (user,token) => set({isAuth: true, user, token}),
        logout: () => set({isAuth: false, user: null, token: null}),
    }), {name: 'auth-storage'})
);