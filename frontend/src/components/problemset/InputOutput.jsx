import axios from "axios";

export const fetchProblemInfo = async ({params}) => {
    const decodeTitle = decodeURIComponent(params.title).toLowerCase();
    const response = await axios.get(`/api/problems/${decodeTitle}`)
    return response.data;
}

