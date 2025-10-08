// import {problemSetsOne} from "./AllProblems.jsx";

// export const allProblems = [
//     {
//         "two sum":[
//             {
//                 problemStatement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
//                 examples:[
//                     {
//                         input: "[2,7,11,15]",
//                         target: "9",
//                         output: "[0,1]",
//                         explanation: "Because nums[0] + nums[1] == 9, we return [0,1]",
//                     },
//                     {
//                         input: "[3,2,4]",
//                         target: "6",
//                         output: "[1,2]",
//                     },
//                     {
//                         input: "[3,3]",
//                         target: "6",
//                         output: "[0,1]]",
//                     }
//                 ],
//                 constraints: [
//                     "2 <= nums.length <= 10^4",
//                     "-10^9 <= nums[i] <= 10^9",
//                     "-10^9 <= target <= 10^9",
//                     "Only one valid answer exists."
//                 ],
//                 warning: "Can you come up with an algorithm that is less than O(n2) time complexity?",
//                 acceptance: "58.9%",
//                 difficulty: "Easy",
//             }
//         ],
//     },
//     {
//         "Add Two Numbers":[
//                 {
//                     problemStatement: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.You may assume the two numbers do not contain any leading zero, except the number 0 itself.",
//                     examples:[
//                         {
//                             input: "l1 = [2,4,3], l2=[5,6,4]",
//                             output: "[7,0,8]",
//                             explanation: "342 + 465 = 807"
//                         },
//                         {
//                             input: "l1 = [0] ,l2 = [0]",
//                             output: "[0]",
//                         },
//                         {
//                             input: "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
//                             Output: "[8,9,9,9,0,0,0,1]"
//                         }
//                     ],
//                     constraints: [
//                         "The number of nodes in each linked list is in the range [1, 100].",
//                         "0 <= Node.val <= 9",
//                         "It is guaranteed that the list represents a number that does not have leading zeros."
//                     ],
//                     acceptance: "56.4%",
//                     difficulty: "Med.",
//                 }
//         ]
//     },
//     {
//         "Longest Substring Without Repeating Characters":[
//             {
//                 problemStatement:"Given a string s, find the length of the longest substring without duplicate characters.",
//                 examples:[
//                     {
//                         input: "s = \"abcabcbb\"",
//                         output: "3",
//                         explanation:"The answer is \"abc\", with the length of 3. Note that \"bca\" and \"cab\" are also correct answers."
//                     },
//                     {
//                         input: "s = \"bbbbb\"",
//                         output: "3",
//                         explanation:"The answer is \"wke\", with the length of 3.\n" +
//                             "Notice that the answer must be a substring, \"pwke\" is a subsequence and not a substring.",
//                     }
//                 ],
//                 constraints: [
//                     "0 <= s.length <= 5 * 104",
//                     "s consists of English letters, digits, symbols and spaces.",
//                 ],
//                 acceptance: "37.7%",
//                 difficulty: "Med.",
//             },
//
//         ],
//
//     }
// ]

export const testallProblems = new Map([
    ["two sum",[
        {
            problemStatement: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
            examples:[
                {
                    input: "nums = [2,7,11,15]",
                    target: "9",
                    output: "[0,1]",
                    explanation: "Because nums[0] + nums[1] == 9, we return [0,1]",
                },
                {
                    input: "nums = [3,2,4]",
                    target: "6",
                    output: "[1,2]",
                },
                {
                    input: "nums = [3,3]",
                    target: "6",
                    output: "[0,1]]",
                }
            ],
            constraints: [
                "2 <= nums.length <= 10^4",
                "-10^9 <= nums[i] <= 10^9",
                "-10^9 <= target <= 10^9",
                "Only one valid answer exists."
            ],
            warning: "Can you come up with an algorithm that is less than O(n2) time complexity?",
            acceptance: "58.9%",
            difficulty: "Easy",
        }
    ]],
    ["add two numbers",[
        {
            problemStatement: "You are given two non-empty linked lists representing two non-negative integers. The digits are stored in reverse order, and each of their nodes contains a single digit. Add the two numbers and return the sum as a linked list.You may assume the two numbers do not contain any leading zero, except the number 0 itself.",
            examples:[
                {
                    input: "l1 = [2,4,3], l2 = [5,6,4]",
                    output: "[7,0,8]",
                    explanation: "342 + 465 = 807"
                },
                {
                    input: "l1 = [0] ,l2 = [0]",
                    output: "[0]",
                },
                {
                    input: "l1 = [9,9,9,9,9,9,9], l2 = [9,9,9,9]",
                    Output: "[8,9,9,9,0,0,0,1]"
                }
            ],
            constraints: [
                "The number of nodes in each linked list is in the range [1, 100].",
                "0 <= Node.val <= 9",
                "It is guaranteed that the list represents a number that does not have leading zeros."
            ],
            acceptance: "56.4%",
            difficulty: "Med.",
        }
    ]],
    ["longest substring without repeating characters",[
        {
            problemStatement:"Given a string s, find the length of the longest substring without duplicate characters.",
            examples:[
                {
                    input: "s = \"abcabcbb\"",
                    output: "3",
                    explanation:"The answer is \"abc\", with the length of 3. Note that \"bca\" and \"cab\" are also correct answers."
                },
                {
                    input: "s = \"bbbbb\"",
                    output: "3",
                    explanation:"The answer is \"wke\", with the length of 3.\n" +
                        "Notice that the answer must be a substring, \"pwke\" is a subsequence and not a substring.",
                }
            ],
            constraints: [
                "0 <= s.length <= 5 * 104",
                "s consists of English letters, digits, symbols and spaces.",
            ],
            acceptance: "37.7%",
            difficulty: "Med.",
        },
    ]],
    ["median of two sorted arrays",[
        {
            problemStatement:"Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.The overall run time complexity should be O(log (m+n)).",
            examples:[
                {
                    input: "nums1 = [1,3], nums2 = [2]",
                    output: "2.00000",
                    explanation: "merged array = [1,2,3] and median is 2."
                },
                {
                    input: "nums1 = [1,2], nums2 = [3,4]",
                    output: "2.50000",
                    explanation: "merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5."
                }
            ],
            constraints: [
                "nums1.length == m",
                "nums2.length == n",
                "0 <= m <= 1000",
                "0 <= n <= 1000",
                "1 <= m + n <= 2000",
                "-10^6 <= nums1[i], nums2[i] <= 10^6"
            ],
            acceptance: "44.9%",
            difficulty: "Hard",

        }
    ]]
])


// console.log(testallProblems.get("two sum")[0]);
// export const problemsDescription = [
//     {
//         captions: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.",
//         examples:[
//             {
//                 input: "[2,7,11,15]",
//                 target: "9",
//                 output: "[0,1]",
//                 explanation: "Because nums[0] + nums[1] == 9, we return [0,1]",
//             },
//             {
//                 input: "[3,2,4]",
//                 target: "6",
//                 output: "[1,2]",
//             },
//             {
//                 input: "[3,3]",
//                 target: "6",
//                 output: "[0,1]]",
//             }
//         ],
//         constraints: [
//             "2 <= nums.length <= 10^4",
//             "-10^9 <= nums[i] <= 10^9",
//             "-10^9 <= target <= 10^9",
//             "Only one valid answer exists."
//         ],
//         warning: "Can you come up with an algorithm that is less than O(n2) time complexity?",
//     }
// ];


// const problemStatement = problems[]
// console.log(problems["Two sum"]);

// console.log(problemSetsOne);

