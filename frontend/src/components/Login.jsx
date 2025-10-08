import {Link} from 'react-router-dom'
import leetcodeLogo from '../assets/logo.c36eaf5e6.svg'

function Login() {
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-600">

            <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl p-15 w-full max-w-md">
                <div className="flex justify-center mb-10">
                    <img src={leetcodeLogo} alt="leetcode logo" className="h-12"/>
                </div>
            <form method="post" className="space-y-4">
                <input type="email" name="email" placeholder="User or E-mail" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                <input type="password" name="password" placeholder="Password" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>
                <button type="submit" className="w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition">Sign In</button>
            </form>
            <div className="flex justify-between items-center mt-5 text-sm text-gray-600">
                <p className="hover:text-yellow-500 cursor-pointer transition">
                    Forgot Password?
                </p>
                <p>
                    Don’t have an account?{" "}
                    <Link
                        to="/signup"
                        className="text-yellow-500 font-medium hover:text-yellow-600 transition"
                    >
                        Sign Up
                    </Link>
                </p>
            </div>
            </div>
        </div>
    )
}
export default Login;