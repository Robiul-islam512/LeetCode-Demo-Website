import {Link,NavLink} from 'react-router-dom'

function Navbar() {
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center shadow-lg">
            <ul className="flex space-x-6 text-sm font-medium">
                <li><Link to="#" className="hover:text-yellow-400 transition">Explore</Link></li>
                <li><NavLink to="problems" className={({isActive})=>isActive?`
                                text-yellow-400 transition
                             `:`text-white`}>Problems</NavLink></li>
                <li><Link to="#" className="hover:text-yellow-400 transition">Contest</Link></li>
                <li><Link to="#" className="hover:text-yellow-400 transition">Discuss</Link></li>
                <li><Link to="#" className="hover:text-yellow-400 transition">Interview</Link></li>
                <li><Link to="#" className="hover:text-yellow-400 transition">Store</Link></li>
            </ul>
            <ul className="flex space-x-3 items-center text-sm">
                <li><NavLink to="signup"
                             className={({isActive})=>isActive?`
                                text-yellow-400 transition
                             `:`text-white`}>Registration</NavLink></li>
                <span>or</span>
                <li><NavLink to="login" className={({isActive})=>isActive?`
                                text-yellow-400 transition
                             `:`text-white`}>Log in</NavLink></li>
            </ul>
        </nav>
    )
}
export default Navbar;