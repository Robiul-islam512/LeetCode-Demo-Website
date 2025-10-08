import {useParams} from "react-router-dom";
// import {problemsDescription, testallProblems} from "./InputOutput.jsx";
// import {problemSetsOne} from "./AllProblems.jsx";
// import {allProblems} from './InputOutput.jsx'
import {testallProblems} from "./InputOutput.jsx";

function ProblemsDescriptionArea() {

    const {title} = useParams();
    const problemTitle = title.replace(/-/g," ");

    const problemDifficulty = testallProblems.get(problemTitle)[0].difficulty;
    const problemKeys = Array.from(testallProblems.keys());
    const ind = problemKeys.indexOf(problemTitle);

    // const location = useLocation();
    // const{index,difficulty} = location.state || {};
    const capitalizeTitle = (title)=>{
        return title
            .split(" ")
            .map(word=>word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
    }

    // console.log(testallProblems.get(problemTitle)[0].problemStatement);
    const problemStatement = testallProblems.get(problemTitle)[0].problemStatement;
    const problemConstraints = testallProblems.get(problemTitle)[0].constraints;
    const problemWarning = testallProblems.get(problemTitle)[0].warning;

    const problemExamples = testallProblems.get(problemTitle)[0].examples;

    console.log(problemExamples);
    const lines = [];
    let line = [];

    problemStatement.split(" ")
        .map((word) => {
            line.push(word)
            if(word.endsWith(".")){
                lines.push(line);
                line = [];
            }

        })

    return (
        <>

            <div className="flex flex-row mx-auto text-white overflow-auto h-[100vh] ">
                <div className=" w-[99%] rounded-lg text-white">
                    <div className="flex flex-row bg-neutral-600 h-8 rounded-lg ">
                        <button className="px-2 mx-auto cursor-pointer hover:bg-neutral-500 rounded-lg transition-colors">Description</button>
                        <button className="px-2 mx-auto cursor-pointer hover:bg-neutral-500 rounded-lg transition-colors">Editorial</button>
                        <button className="px-2 mx-auto cursor-pointer hover:bg-neutral-500 rounded-lg transition-colors">Solutions</button>
                        <button className="px-2 mx-auto cursor-pointer hover:bg-neutral-500 rounded-lg transition-colors">Submission</button>
                    </div>
                    <div className="flex flex-col mx-3">
                        <div className="pt-2 px-2">
                            <h1 className="text-2xl md:text-3xl font-bold text-white">{`${ind+1}. ${capitalizeTitle(problemTitle)}`}</h1>
                        </div>

                        <div className="mt-5 mb-5">
                        <span className={`
                        bg-neutral-600 rounded-full px-4 py-1 text-sm m-2
                        ${problemDifficulty === 'Easy'?'text-teal-500':problemDifficulty==='Med.'?'text-yellow-600':'text-red-500'}`}>{`${problemDifficulty === 'Med.'?"Medium":problemDifficulty}`}</span>
                            <span className="bg-neutral-500 rounded-xl px-4 py-1 text-sm cursor-pointer hover:bg-neutral-400">Topics</span>
                            <span className="text-yellow-500 bg-neutral-700 rounded-xl px-4 py-1 text-sm cursor-pointer hover:bg-neutral-600 m-2">Companies</span>
                            <span className="bg-neutral-500 rounded-xl px-4 py-1 text-sm cursor-pointer hover:bg-neutral-400">Hint</span>
                        </div>
                        <div className="mx-2">
                            {
                                lines.map((line,index)=>{
                                    let para = "";
                                    line.map(word=>para+=word+" ");
                                    return(
                                        <p key={index} className="mb-4 text-sm">{para}</p>
                                    )
                                })
                            }
                        </div>
                        <div className="mx-2 mb-10">
                            {

                                problemExamples.map((problem, index)=>{

                                    return(
                                        <div key={index} className="">
                                            <p className="font-semibold my-3">Example{index+1}:</p>
                                            <div className="mx-4">
                                                <p><span className="font-semibold">Input: </span> <span className="text-neutral-500 mx-2">
                                                    {problem.input} {problemExamples.some(example => 'target' in example)? <span> ,target: {problem.target}</span>:null}</span>
                                                </p>
                                                <p><span className="font-semibold">Output: </span> <span className="text-neutral-500">{problem.output}</span></p>
                                                {(index === 0)?<p><span className="font-semibold">Explanation: </span> <span className="text-neutral-500">{problem.explanation}</span> </p>:null}
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                        <div className="mx-2 mb-15">
                            <p className="font-semibold">Constraints:</p>
                            <ul>
                                {
                                    problemConstraints.map((constraint,index)=>{
                                        return(

                                            (constraint.length-1!==index)? <li key={index} className="mx-6 list-disc text-sm marker:text-white text-neutral-300 bg-neutral-800 rounded-lg mb-3 w-[35%]">{constraint}</li>: <li className="font-semibold text-sm list-disc marker:text-white mx-6">{constraint}</li>
                                        )
                                    })
                                }
                            </ul>
                        </div>
                        <p className="mb-30 text-sm"><span className="font-semibold mx-2">{problemWarning}</span></p>
                    </div>
                </div>

            </div>
        </>

    )
}



export default ProblemsDescriptionArea;