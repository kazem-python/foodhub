import { Fragment } from "react"

const Counter = ({count, setCount, max} : {count: number, setCount: CallableFunction, max: number}) => {
    const increase = () => {
        if (count < max){
            setCount(count + 1);
        }
    }
    const reduce = () => {
        if (count){
            setCount(count - 1);
        }
    }
    return(
        <Fragment>
            <div className="flex items-center text-rtl gap-x-2">
                <button 
                onClick={()=> increase()}
                className="w-10 h-10 rounded-xl bg-base-200 text-blue-600 cursor-pointer">
                    <i className="fi fi-sr-add"/>
                </button>
                <p className="">
                    <span className="text-blue-600 farsi">{count}</span>&nbsp;
                    <span>عدد</span>
                </p>
                <button 
                onClick={()=> reduce()}
                className="w-10 h-10 rounded-xl bg-base-200 text-blue-600 cursor-pointer">
                    <i className="fi fi-sr-minus-circle"/>
                </button>
            </div>
        </Fragment>
    )
}

export default Counter;