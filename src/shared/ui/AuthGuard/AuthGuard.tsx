'use client';

import {authStore} from "@/shared/model/authStore";
import Loader from "@/shared/ui/Loader/Loader";
import {usePathname, useRouter} from "next/navigation";
import React, {useEffect} from "react";




export const AuthGuard = ({children} : {children: React.ReactNode}) => {
    const isAuth = authStore((s) => s.isAuth);
    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {

        if (!isAuth) router.push("/login");

        if (isAuth) router.push("/");

    }, [isAuth, pathname, router]);

    // hydrate
    if (!isAuth && pathname !== "/login") return  <Loader />;

    return <>{children}</>
}