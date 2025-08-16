import { getUserService } from "@/services/auth";
import Link from "next/link";
import { Fragment, useEffect, useState } from "react"

const Header = () => {
    const [user, setUser] = useState<any>(null);
    const getUser = async () => {
        await getUserService(setUser);
    }
    useEffect(() => { getUser() }, [])
    return (
        <Fragment>
            <div className="flex justify-between text-rtl p-2">
                <div className="text-rlt">
                    {user ?
                        <Link href="/user">
                            <button className="w-24 h-10 rounded-xl bg-base-200 text-blue-500 font-black text-rtl cursor-pointer">
                                <i className="fi fi-sr-crown ml-2" />&nbsp;
                                <span>{user.first_name}</span>
                            </button>
                        </Link>
                        :
                        <Link href="/login">
                            <button className="btn btn-ghost rounded-full">ورود</button>
                        </Link>}
                </div>
                <div>
                    <Link href="/">
                        <h1 className="font-fredoka text-lg pt-2 text-blue-600">Pizza</h1>
                    </Link>
                </div>
                <div>
                    <Link href="/user/basket">
                        <button className="btn btn-ghost rounded-full text-blue-600">
                            <i className="fi fi-sr-basket-shopping-simple" />
                        </button>
                    </Link>
                </div>
            </div>
        </Fragment>
    )
}

export default Header;