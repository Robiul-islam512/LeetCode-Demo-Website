import {useState} from "react";
import BoilerplateCode from "./BoilerplateCode.jsx";

function CoustomDropDownBox() {
    const programmingLanguage = [
        "C++","Java","Python","Python3","JavaScript","TypeScript","C#","C","GO","Kotlin","Swift","Rust","Ruby","PHP","Dart","Scala","Elixir","Erlang","Racket"
    ]
    const [selected,setSelected] = useState(programmingLanguage[0]);
    const [open, setOpen] =useState(false);

    return (
        <div className="relative w-48 h-8">

            <button
            onClick={() => {
                setOpen(!open);

            }}
            className="w-[50%] mt-1 h-7 text-sm bg-neutral-800 text-white px-5 py-1 rounded-xl hover:bg-neutral-600 border-neutral-600 text-left focus:ring-2"

            >
                {selected}&#x25BC;
            </button>

            {
                open &&(
                    <ul className="absolute mt-2 z-10  bg-neutral-800 border border-neutral-600 rounded-xl shadow-lg p-2 columns-3">
                        {
                            programmingLanguage.map((language) => (
                                <li key={language} onClick={()=>{setSelected(language);setOpen(false);}}
                                className="px-4  text-white py-2 hover:bg-neutral-700 cursor-pointer rounded-lg transition break-inside-avoid"
                                >
                                    {language}

                                </li>
                            ))
                        }
                    </ul>
                )
            }
            <BoilerplateCode lang={selected}/>
        </div>
    )

}

export default CoustomDropDownBox;