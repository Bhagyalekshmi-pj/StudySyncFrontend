import { commonAPI } from "./commonAPI";
import { serverURL } from "./serverURL";

// register api
export const registerAPI = async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/register`,reqBody)
}

// login api
export const loginAPI = async(reqBody)=>{
    return await commonAPI("POST",`${serverURL}/login`,reqBody)
}

// admin add course api
export const addCourseAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/admin/add-course`,reqBody,reqHeader)
}

// user get course api
export const getAllCoursesAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/courses`,null,reqHeader)     //http request,url,reqBody,reqHeader
}

// to make payment
export const makePaymentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/make-payment`,reqBody,reqHeader)
}

// for  enrollment 
export const courseEnrollmentAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/course-enroll`,reqBody,reqHeader)
}

// get my courses   
export const getMyCoursesAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/my-courses`,null,reqHeader)
}

// get course content   
export const getCourseContentAPI = async(courseId,reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/course-content/${courseId}`,null,reqHeader)
}

// create group    
export const createGroupAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/create-group`,reqBody,reqHeader)
}

// get all groups    
export const getAllGroupsAPI = async(reqHeader)=>{
    
    return await commonAPI("GET",`${serverURL}/groups`,null,reqHeader)
}

// get  group by id    
export const getGroupByIdAPI = async(groupId,reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/groups/${groupId}`,null,reqHeader)
}

// add notes to   group     
export const addGroupNotesAPI = async(groupId,reqBody,reqHeader)=>{
    return await commonAPI("POST",`${serverURL}/groups/${groupId}/notes`,reqBody,reqHeader)
}

// get user    profile     
export const getUserProfileAPI = async(reqHeader)=>{
    return await commonAPI("GET",`${serverURL}/user/profile`,null,reqHeader)
}

// get user    profile     
export const updateUserProfileAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/user/profile`,reqBody,reqHeader)
}

// change password     
export const changePasswordAPI = async(reqBody,reqHeader)=>{
    return await commonAPI("PUT",`${serverURL}/user/change-password`,reqBody,reqHeader)
}