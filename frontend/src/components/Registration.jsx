import leetcodeLogo from '../assets/logo.c36eaf5e6.svg'
import {Link} from "react-router-dom";

function Registration() {
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-600">
            <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl p-8 w-full max-w-md">
                <div className="flex justify-center mb-4">
                    <img src={leetcodeLogo} alt="leetcode logo" className="h-12"/>
                </div>

                <form method="post" className="space-y-4">
                    <input type="text" name="_token" placeholder="Username" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                    <input type="password" name="_token" placeholder="Password" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                    <input password type="password" name="_token" placeholder="Confirm Password" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                    <input type="email" name="_token" placeholder="E-mail address" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                    <button type="submit" className="w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition">Sign Up</button>
                </form>
                <p className="text-center text-gray-600 mt-4">Have an Account? <Link to="/login" className="text-yellow-500 font-medium hover:text-yellow-600 transition-colors">Sign In</Link> </p>
            </div>
        </div>
    )
}
export default Registration;