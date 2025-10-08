function BoilerplateCode(props) {
    const languageBoilerplateCode = [
        {
            'C++':[
                "class Solution {",
                "public:",
                "vector<int> twoSum(vector<int>& nums, int target) {",
                " ",
                "   } ",
                "};"
            ],
            'Java':[
                "class Solution {",
                "public int[] twoSum(int[] nums, int target) {",
                "        ",
                "    }",
                "}"
            ],
            "Python3":[
                "class Solution:",
                "def twoSum(self, nums: List[int], target: int) -> List[int]:"
            ],
            "Python":[
                "class Solution(object):",
                "def twoSum(self, nums, target):",
                `                """
                :type nums: List[int]
                :type target: int
                :rtype: List[int]
                """
                `
            ],
            "JavaScript":[
                "/**\n" +
                " * @param {number[]} nums\n" +
                " * @param {number} target\n" +
                " * @return {number[]}\n" +
                " */",
                "var twoSum = function(nums, target) {",
                " ",
                "};"
            ],
            "TypeScript":[
                "function twoSum(nums: number[], target: number): number[] {",
                "\n",
                "};",
            ],
            "C#":[
                "public class Solution {\n",
                "public int[] TwoSum(int[] nums, int target) {\n",
                "\n",
                "}\n",
                "}",
            ],
            "C":[
                "/**\n" +
                " * Note: The returned array must be malloced, assume caller calls free().\n" +
                " */\n",
                "int* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n",
                "\n",
                "}"
            ]
            // ...
        }
    ]

    const lang = props.lang;

    const codeLines = languageBoilerplateCode[0][lang]||[];
    // const line1 = languageBoilerplateCode[0][lang][0];
    // const line2 = languageBoilerplateCode[0][lang][1];
    // const line3 = languageBoilerplateCode[0][lang][2];
    // const line4 = languageBoilerplateCode[0][lang][3];
    // const line5 = languageBoilerplateCode[0][lang][4];
    // const line6 = languageBoilerplateCode[0][lang][5];
    return (
        <div className='flex flex-col list-none mx-3'>
            {
                codeLines.map((line, i) => {
                    return(
                        <div key={i} className="flex items-start">
                            <span className={(i===0)?"text-white":"text-neutral-500"}>{i+1}</span>
                            <span className={`${(i&1)?"text-blue-400":"text-teal-500"} whitespace-pre mx-3`}>{line}</span>
                        </div>
                    )
                })
            }
            {/*<p><span className='text-white'>{'1'}</span> <span className="text-teal-500 mx-3">{line1}</span></p>*/}
            {/*<p><span className='text-neutral-500'>{'2'}</span> <span className="text-blue-400 mx-3">{line2}</span></p>*/}
            {/*<div className='m-0'><span className='text-neutral-500'>{'3'}</span> <span className="text text-teal-500 mx-11 whitespace-pre w-full">{line3}</span></div>*/}
            {/*<p><span className='text-neutral-500'>{'4'}</span> <span className='text-blue-400'>{line4}</span></p>*/}
            {/*<p><span className='text-neutral-500'>{'5'}</span> <span className='text-teal-500 mx-8'>{line5}</span></p>*/}
            {/*<p><span className='text-neutral-500'>{'6'}</span> <span className='text-blue-400 mx-3'>{line6}</span></p>*/}
        </div>
    )
}
export default BoilerplateCode;