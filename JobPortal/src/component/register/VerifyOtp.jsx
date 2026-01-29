import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import InputField from "./InputField"
import { BiRename } from 'react-icons/bi'
import userServices from '../service/userServices'
import toast from 'react-hot-toast'

const VerifyOtp = () => {
    let {state:{email,userId}} = useLocation()
    const [formData, setFormData] = useState({
        userId:userId,
        otp:""
        
    })
    const navigate = useNavigate()

    const handleChange=(e)=>{
        let {name,value} = e.target
        setFormData((preVal)=>({...preVal, [name]:value}))
    }
    let handleSubmit= async (e)=>{
        e.preventDefault()
        console.log(formData);

        try {
            let {data,status} = await userServices.verifyUser(formData)
            if(status == 200){
                toast.success(`${data.message}`)
                navigate("/login")
            }else{
                toast.error("Something Went Wrong")
            }
        } catch (error) {
            console.log(error);
            toast.error("Something went Wrong")
        }
    }
    
  return (
    <div className='size-full flex justify-center items-center'>
        <div className='w-1/3 shadow-[0px_0px_15px_2px_#0005] p-10 rounded-2xl max-md:w-1/2 max-sm:w-9/10'>
            <form action="" className='size-full flex flex-col gap-5' onSubmit={handleSubmit}>
                <h1 className='text-2xl font-bold text-center'>Verify OTP</h1>
                <div className='w-full h-10'>
                    <span>Email: </span>
                    <span>{email}</span>
                </div>
                <InputField name="otp" type='text' handleChange={handleChange} value={formData.otp}>
                    <BiRename />
                </InputField>
                <button className='w-full bg-black text-white py-2 rounded-lg'>Verify OTP</button>
            </form>
        </div>
    </div>
  )
}

export default VerifyOtp