
const InputField = ({
    name,
    value,
    handleChange,
    children,
    type="text",
    
}) => {
  return (
        <div className={`w-full h-10 flex justify-center items-center border-b-2 border-b-white p-2 relative capitalize group focus-within:rounded-sm transition ${value ? "rounded-sm":"border-b-2 border-b-white"} `}>
            <input type={type} id={name} className='size-full outline-0 text-white'
                value={value}
                name={name}
                onChange={handleChange}
            />
            <label htmlFor={name} className={`absolute left-2 group-focus-within:-top-1 group-focus-within:bg-transparent  duration-300 text-white ${value?"-top-1 left-2 bg-transparent text-[12px]" :"text-white"} `}>{name}</label>
            {
                children
            }
            
        </div>
  )
}

export default InputField