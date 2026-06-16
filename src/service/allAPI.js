// apis

import commonAPI from "./commonAPI"
// import { serverURL } from "./serverURL"

// Add Resume
export const addResumeAPI = async (reqBody) => {
    return await commonAPI("POST", `/resumes`, reqBody)
}

// get a Resume
export const getAParticularResumeAPI = async (resumeId) => {
    return await commonAPI("GET", `/resumes/${resumeId}`,"")
}

// get all Resume
export const getAllResumeAPI = async () => {
    return await commonAPI("GET", `/resumes/`,"")
}

// update resume
export const updateResumeAPI = async (resumeId, reqBody) => {
    return await commonAPI("PUT", `/resumes/${resumeId}`, reqBody)
}

// Delete Resume
export const deleteResumeAPI = async (resumeId) => {
    return await commonAPI("DELETE", `/resumes/${resumeId}`, "")
}