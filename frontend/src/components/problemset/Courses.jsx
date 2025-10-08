import img1 from '../../assets/interview1.jpeg'
import img2 from '../../assets/interview2.png'
import img3 from '../../assets/interview3.png'
import {Link} from "react-router-dom";

function Courses() {

    return (
        <div className="relative w-full mt-10 justify-center">
            <div  className="flex overflow-x-auto gap-4 w-[90%] sm:w-[80%] md:w-[70%] lg:w-[60%] mx-5">
                <Link to="#"><img src={img1} className="rounded-lg w-full sm:w-[48%] lg:w-[32%] min-w-[200px] object-cover" alt=""/></Link>
                <Link to="#">
                    <img src={img2} className="rounded-lg w-full sm:w-[48%] lg:w-[32%] min-w-[200px] object-cover" alt=""/>
                </Link>

                <Link to="#">
                    <img src={img3} className="rounded-lg w-full sm:w-[48%] lg:w-[32%] min-w-[200px] object-cover" alt=""/>
                </Link>

            </div>
        </div>

    )
}
export default Courses;