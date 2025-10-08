import {Link} from "react-router-dom";
// import {allProblems} from "./InputOutput.jsx";
import {testallProblems} from './InputOutput.jsx';

function Problems() {

    const problemsTitles = Array.from(testallProblems.keys());
    // console.log(problemsTitles);

    // allProblems.map(problem => {
    //     console.log(problem[Object.keys(problem)[0]][0].difficulty);
    // })
    const captalizedTitle = problemsTitles.map((title, index) => {
        return title
            .split(" ")
            .map(word=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

    })
    console.log(captalizedTitle);
    return (
        <>
            <div className="w-[70%]">
                <table className="min-w-full  border rounded-lg shadow-md overflow-hidden">
                    <tbody className="transition-colors">
                {
                    //                                                   updated code
                    captalizedTitle.map((title,index) =>(
                        <tr key={index}  className={`
                            ${index&1?'bg-neutral-900':'bg-gray-600'}
                            `}>
                            <td className="py-3 px-4 text-white align-middle"><Link to={`/problems/${title.replace(/\s+/g,'-').toLowerCase()}/description`} state={{index:index,difficulty:testallProblems.get(title.toLowerCase())[0].difficulty}}>{`${index+1}. ${title}`}</Link></td>
                            <td className="py-3 px-4 text-white align-middle">{testallProblems.get(title.toLowerCase())[0].acceptance}</td>
                            <td className={` py-3 px-4 font-medium align-middle
                                ${testallProblems.get(title.toLowerCase())[0].difficulty === 'Easy'?'text-teal-500':testallProblems.get(title.toLowerCase())[0].difficulty === 'Hard'?'text-red-500':
                                'text-yellow-600'}`}
                            >{testallProblems.get(title.toLowerCase())[0].difficulty}</td>
                        </tr>

                    ))
                    //                                           old code
                    // allProblems.map((problem,index) =>(
                    //
                    //     <tr key={index}  className={`
                    //         ${index&1?'bg-neutral-900':'bg-gray-600'}
                    //         `}>
                    //         <td className="py-3 px-4 text-white align-middle"><Link to={`/problems/${Object.keys(problem)[0].replace(/\s+/g,'-').toLowerCase()}/description`} state={{index:index,difficulty:problem[Object.keys(problem)[0]][0].difficulty}}>{`${index+1}. ${Object.keys(problem)[0]}`}</Link></td>
                    //         <td className="py-3 px-4 text-white align-middle">{problem[Object.keys(problem)[0]][0].acceptance}</td>
                    //         <td className={` py-3 px-4 font-medium align-middle
                    //             ${problem[Object.keys(problem)[0]][0].difficulty === 'Easy'?'text-teal-500':problem[Object.keys(problem)[0]][0].difficulty === 'Hard'?'text-red-500':
                    //             'text-yellow-600'}`}
                    //         >{problem[Object.keys(problem)[0]][0].difficulty}</td>
                    //     </tr>
                    //
                    // ))
            }
                    </tbody>
                </table>
            </div>
        </>
    )

}
export default Problems;

