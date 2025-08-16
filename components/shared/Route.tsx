import { RouteProps } from "@/interfaces/shared";
import Link from "next/link";
import { Fragment } from "react";

const Route = ({ route }: { route: RouteProps }) => {
    return (
        <Fragment>
            <Link href={route.link}>
                <div className="flex w-80 h-12 rounded-md border-1 border-gray-200">
                    <p>
                        <i className={`${route.icon} text-blue-600`}/>
                        <span>{route.name}</span>
                    </p>
                </div>
            </Link>
        </Fragment>
    )
}


export default Route;