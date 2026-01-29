import { useState } from "react";
import { MdEmail} from "react-icons/md";
import InputField from "./InputField";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import userServices from "../service/userServices";
import { validatePassword } from "val-pass";
import useUserContext from "../hooks/useUserContext"
const Register = () => {
  let [formData,SetFormData] = useState({
    email:"",
    name:"",
    mobile:"",
    password:"",
    Confirmpassword:"",
    positionApplyingFor:"",
    skills:[],
    YearOfPassout:"",
    joinedInstitute:false,
    instituteName:"",
    college:"",
  })

  const navigate = useNavigate()
  let [errorMessage, setErrorMessage] = useState("")
  const [isBlack,setIsBlack] = useState(false)
  let {validateAll} = validatePassword(formData.password,8)


  const handleChange=(e)=>{
    let {name,value, type, checked} = e.target;
    if(name == "password"){
      let {getAllValidationErrorMessage} = validatePassword(value,8)
      setErrorMessage(getAllValidationErrorMessage())
      if(value == ""){
        setErrorMessage("")
      }
    }

    if(name == "Confirmpassword"){
      if(value!= ""){
        if(value!=formData.password){
          setIsBlack(true)
        }else{
          setIsBlack(false)
        }
      }else{
        setIsBlack(false)
      }
    }
    SetFormData((preVal)=>({...preVal,[name]:type === "checkbox" ? checked : value}))
  }

  const {globalState} = useUserContext()
  console.log(globalState);
  
  const handleSubmit = async(e)=>{
    e.preventDefault()
    let {email, password, Confirmpassword, name, mobile, skills,college, joinedInstitute, YearOfPassout,instituteName, positionApplyingFor} = formData
    if(!email || !password || !Confirmpassword || !name || !mobile || !skills.length || !YearOfPassout || !positionApplyingFor || !college){
      toast.error("All fields are Mandatory")
      return;
    }
    if(password != Confirmpassword){
      toast.error("Password and Confirmpassword should Match")
      return;
    }
    if(joinedInstitute && !instituteName){
      toast.error("Enter Institute Name")
      return;
    }
    console.log(formData);

    try {
      let {data, status} = await userServices.registerUser(formData)
      if(status == "201"){
        toast.success(`${data.message}`)
        navigate("/verify-otp", {
          state:{
            email:formData.email,
            userId:data.userId
          }
        })
      }
    } catch (error) {
      console.log(error);
      toast.error("Something Went Wrong")
    }
  }
  
  
  const {email,name,password,mobile,Confirmpassword,YearOfPassout,instituteName,college}  = formData
  return (
    <div className=' size-full flex justify-center items-center bg-black'>
      <div className=' w-1/3 h-9/10 p-10 shadow-2xl backdrop-grayscale-200 rounded-2xl hover:scale-105 transition-all absolute'>
        <form action="" className='size-full flex flex-col gap-2' onSubmit={handleSubmit}>
            <div className='flex justify-center items-center w-full h-10'>
              <h1 className='text-2xl font-bold text-white'>Register</h1>
            </div>
            <InputField name="name" value={name} handleChange={handleChange}></InputField>
            <InputField name="email" value={email} handleChange={handleChange}></InputField>
            <InputField name="mobile" value={mobile} handleChange={handleChange}></InputField>
            <InputField name="password" value={password} handleChange={handleChange}></InputField>
            <InputField name="Confirmpassword" value={Confirmpassword} handleChange={handleChange}></InputField>
            <InputField name="YearOfPassout" value={YearOfPassout} handleChange={handleChange}></InputField>

              <div className="flex text-white gap-10 justify-between pl-2">
              <h3>JoinedInstitute</h3>
                <div>
                  <input type="radio" name="Topping" value="Yes" id="Yes"/>
                  <label htmlFor="Yes" className="text-white">Yes</label>
                </div>
                <div>
                  <input type="radio" name="Topping" value="No" id="No" />
                  <label htmlFor="No" className="text-white">No</label>
                </div>
              </div>
              
            <InputField name="instituteName" value={instituteName} handleChange={handleChange}></InputField>
            <InputField name="college" value={college} handleChange={handleChange}></InputField>
            <div className="flex justify-end items-center ">
              <button className="bg-red-600 p-2 rounded-2xl text-white">Register</button>
            </div>
        </form>
      </div>
    </div>
    
  )
}

export default Register