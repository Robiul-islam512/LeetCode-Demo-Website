import leetcodeLogo from '../assets/logo.c36eaf5e6.svg'
import {Link} from "react-router-dom";
import {useState} from "react";

function Registration() {
    const [email,setEmail] = useState("");
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    return(
        <div className="min-h-screen flex items-center justify-center bg-gray-600">
            <div className="bg-white/80 backdrop-blur-sm shadow-lg rounded-2xl p-8 w-full max-w-md">
                <div className="flex justify-center mb-4">
                    <img src={leetcodeLogo} alt="leetcode logo" className="h-12"/>
                </div>

                <form method="POST" className="space-y-4">
                    <input type="email" name="_token" required={true} placeholder="E-mail address" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none" onChange={(e) => setEmail(e.target.value)}/>
                    <input type="text" name="_token" required={true} placeholder="Username" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none" onChange={(e) => setUsername(e.target.value)}/>
                    <input type="password" name="_token" required={true} placeholder="Password" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none" onChange={(e) => setPassword(e.target.value)}/>
                    {/*<input password type="password" name="_token" placeholder="Confirm Password" className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:right-2 focus:ring-yellow-400 focus:outline-none"/>*/}
                    <button type="submit" className="w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded-lg hover:bg-yellow-300 transition" onClick={async (e)=> {
                        e.preventDefault();
                        const res  = await fetch('http://localhost:3000/signup', {
                            method: 'POST',
                            headers: {'Content-Type': 'application/json'},
                            body: JSON.stringify({
                                email: email,
                                username: username,
                                password: password
                            })
                        })
                        .then(res => res.json()).then(
                            res => console.log(res)
                            )
                            .catch(err => console.log(err))
                    }}>Sign Up</button>
                </form>
                <p className="text-center text-gray-600 mt-4">Have an Account? <Link to="/login" className="text-yellow-500 font-medium hover:text-yellow-600 transition-colors">Sign In</Link> </p>
            </div>
        </div>
    )
}
export default Registration;