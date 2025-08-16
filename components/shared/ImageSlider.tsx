import { Fragment } from "react"

const ImageSlider = () => {
    const images = ["/images/slider1.jpg"]
    return(
        <Fragment>
            <div>
                <div className="m-auto">
                    <img 
                    className="w-[80%] h-40 rounded-xl mx-auto m-5"
                    src={images[0]}/>
                </div>
            </div>
        </Fragment>
    )
}


export default ImageSlider;