import { Fragment } from "react"

const Hero = () => {
    return(
        <Fragment>
            <div>
                <div className="text-center">
                    <h2 className="text-lg font-bold">
                        <i className="fi fi-sr-globe-pointer text-blue-600 text-xl mr-2"/>
                        <span className="text-blue-500">سفارش آنلاین غذا</span>&nbsp;
                        <span className="text-zinc-900">با تخفیف</span>
                    </h2>
                </div>
            </div>
        </Fragment>
    )
}

export default Hero;