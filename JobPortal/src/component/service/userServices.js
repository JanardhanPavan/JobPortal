import AxioxInstance from "../instance/axiosinstance"
const userServices={
    registerUser: async(payload)=>{
        let data = await AxioxInstance.post("/api/users/register",payload)
        return data
    },
        verifyUser: async(payload)=>{
            let data = await AxioxInstance.post("/api/users/verify-otp",payload)
            return data
        }
}
export default userServices 