import CoustomDropDownBox from "./CoustomDropDownBox.jsx";
import {Link, NavLink,useParams} from "react-router-dom";
import {useState} from "react";

import {testallProblems} from "./InputOutput.jsx";

function CodingArea() {
    const {title} = useParams();
    const problemTitle = title.replace(/-/g," ");
    const [isActive, setActive] = useState(true);
    const hasRunCode = false;
    const [isCaseOneActive,setCaseOneIsActive] = useState(true);
    const [isCaseTwoActive,setCaseTwoIsActive] = useState(false);
    const [isCaseThreeActive,setCaseThreeIsActive] = useState(false);
    const problemExamples = testallProblems.get(problemTitle)[0].examples;


    function testCases(example) {

        return(
            <>
                <div className="text-white mx-2 overflow-auto">
                    <p>
                        <span className='text-neutral-200 block mt-3 mb-3 text-sm'>nums = </span>
                        <span className="bg-neutral-700 px-5 py-3 block rounded-lg text-white">{example.input}</span>
                    </p>
                    {
                        example.target&&(
                            <p>
                                <span className='text-neutral-200 block mt-3 mb-3 text-sm'>target=</span>
                                <span className="bg-neutral-700 px-5 py-3 block rounded-lg text-white">{example.target}</span>
                            </p>
                        )
                    }

                </div>
            </>

        )
    }

    return (
        <div className="flex flex-col w-[80%] rounded-lg h-[60vh] border-none shadow-lg">
            <div className="flex flex-col mb-3 rounded-lg h-[60vh] border-none shadow-lg ">
                <div className="h-[52vh] ">
                    <div className="w-full text-white p-2 m-0 bg-neutral-600 rounded">
                        <span className="hover:bg-neutral-500 transition-colors rounded-lg p-2">Code</span>
                    </div>
                    <div className="bg-neutral-800 ">
                        <CoustomDropDownBox />
                    </div>
                </div>
                <div>
                    <div className='text-neutral-500 text-sm mx-2 mb-3'>Saved</div>
                    <div className='text-neutral-300 rounded-l h-10  bg-[#0A84FF2F]'>
                        <p className='mx-2'>You need need <NavLink to="/login" className={(isActive)=>isActive?"text-blue-500":null}>login/sing up</NavLink>to run or submit
                        </p>
                    </div>
                </div>
            </div>
            <div className="flex-none rounded-lg border-1 border-neutral-500 h-[40vh] overflow-auto">
                <div className="bg-neutral-700 shadow-lg">
                    <button className= {`${(isActive)?"text-white":"text-neutral-400"} text-sm m-1 p-2 hover:bg-neutral-500 rounded-lg`} onClick={()=>setActive(true)}>TestCase</button>
                    <button className= {`${(!isActive)?"text-white":"text-neutral-400"} text-sm m-1 p-2 hover:bg-neutral-500 rounded-lg`} onClick={()=>setActive(false)}>
                        Test Result
                    </button>
                </div>
                    {
                        (!hasRunCode && !isActive)?
                            <div
                                className='mt-5 h-20 flex justify-center items-center'
                            >
                                <p className=" mt-30 text-center mx-auto text-neutral-500">You must run your code first</p>
                            </div>:null
                    }
                    {
                        (isActive)?
                            <div>
                                <div className="text-neutral-300 text-sm mt-4">
                                    <span className={`${isCaseOneActive?"bg-neutral-700":""}mx-2 p-2 rounded-lg cursor-pointer hover:bg-neutral-500`}onClick={()=>{setCaseOneIsActive(true);setCaseTwoIsActive(false);setCaseThreeIsActive(false)}}>Case 1</span>
                                    <span className="mx-2 cursor-pointer hover:bg-neutral-500 p-2 rounded-lg"
                                        onClick={()=>{setCaseTwoIsActive(true);setCaseOneIsActive(false);setCaseThreeIsActive(false)}}
                                    >Case 2</span>
                                    <span className="mx-2 cursor-pointer hover:bg-neutral-500 p-2 rounded-lg"
                                          onClick={()=>{setCaseTwoIsActive(false);setCaseOneIsActive(false);setCaseThreeIsActive(true)}}
                                    >Case 3</span>
                                    <span className="text-xl cursor-pointer mx-2">+</span>
                                </div>
                                {
                                    (isCaseOneActive)?
                                        testCases(problemExamples[0]):null
                                }
                                {
                                    (isCaseTwoActive)?
                                        testCases(problemExamples[1]):null
                                }
                                {
                                    (isCaseThreeActive && problemExamples.length>2)?
                                        testCases(problemExamples[2]):null
                                }
                            </div>
                            :null

                    }
            </div>
        </div>

    )
}

export default CodingArea;
