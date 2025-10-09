import {Link, useParams} from "react-router-dom";
import axios from 'axios';
import {useEffect, useState} from "react";

function Problems() {
    const [problems,setProblems] = useState([])

    useEffect(() => {
        async function getProblems(){
            try{
                const response = await axios.get("/api/problems");
                // console.log(response.data)0;
                setProblems(response.data.problem);
            }
            catch(error){
                console.log(error);
            }
        }
        getProblems();

    },[])
    return (
        <>
            <div className="w-[70%]">
                <table className="min-w-full  border rounded-lg shadow-md overflow-hidden mt-5">
                    <thead className="text-white mx-auto border-2 text-center">
                        <tr>
                            <th>Title</th>
                            <th>Acceptance</th>
                            <th>Difficulty</th>
                        </tr>
                    </thead>
                    <tbody className="transition-colors">
                    {
                        problems.map((problem, index) => (
                            <tr key={index} className={index&1?'bg-neutral-900':'bg-gray-600'}>
                                <td className="py-3 px-4 text-white align-middle">
                                    <Link to={`/problems/${problem.problemsTitle}/description`}>
                                        {index + 1}. {problem.problemsTitle}
                                    </Link>
                                </td>
                                <td className="py-3 px-4 text-white align-middle">
                                    {problem.problemAcceptance}
                                </td>
                                <td
                                    className={`py-3 px-4 font-medium align-middle ${
                                        problem.problemDifficulty === 'Easy'
                                            ? 'text-teal-500'
                                            : problem.problemDifficulty === 'Hard'
                                                ? 'text-red-500'
                                                : 'text-yellow-600'
                                    }`}
                                >
                                    {problem.problemDifficulty}
                                </td>
                            </tr>
                        ))
                    }
                    
                    </tbody>
                </table>
            </div>
        </>
    )

}
export default Problems;

