import React, { useState } from 'react'
import { RxCross1 } from 'react-icons/rx';
import { TiArrowSortedDown } from 'react-icons/ti';

const DropDown = ({
    dropdowmOptions,
    nameofelement,
    selectedElement,
    serFormdata,
    singleSelect = false,
}) => {
    
   const [showDrop, setShowDrop] = useState(false)
   const [dd, setDd] = useState(dropdowmOptions);

  return (
    <div className='border-b-2 h-10 w-full relative' onClick={handleDrop}>
        <div className='size-full flex justify-between items-center px-3'>
            <div className='overflow-x-scroll w-full mb-2'>
                {isEmpty ? (
                    <span className='capitalize'>Select Details</span>
                ) : (
                    <div className='flex w-full gap-4'>
                        {selectedArray.map((ele,index) =>(
                            <span key={index} className='bg-gray-300 text-nowrap p-2 rounded-sm min-w-fit uppercase flex gap-2 items-center'>
                                {ele}
                                <RxCross1 className='text-red-300 cursor-pointer' onClick={(e)=> handleDelete(e,ele)}/>
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <span className={`duration-100 ${showDrop ? "rotate-180" : "rotate-0"}`}>
                <TiArrowSortedDown/>
            </span>
        </div>
        {showDrop && (
            <div className='absolute bg-white rounded-br-2xl border-2 w-full top-10 overflow-y-scroll z-10'>
                {dd.map((opt, index)=>(
                    <div key={index} className='w-full p-3 hover:bg-gray-300 cursor-pointer' onClick={(e)=>handleSelect(e, opt)}>
                        <span className='uppercase font-bold'>{opt}</span>
                    </div>
                ))}
            </div>
        )}
    </div>
  )
}

export default DropDown