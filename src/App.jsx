import React, { useState } from 'react'
import { BiLike } from "react-icons/bi";
import { BiSolidLike } from "react-icons/bi";
import { FaRegComment } from "react-icons/fa";
import { IoIosShareAlt } from "react-icons/io";
import { IoMdSend } from "react-icons/io";
const App = () => {
    const [like, setLike] = useState(false)
    const [isShow, setIsShow] = useState(false)
    const [input, setInput] = useState('')
    const [massage,setMassage]=useState([])
    const handleSubmit=(e)=>{
       e.preventDefault()
       if(input.trim()==="") return;
       setMassage([...massage,input])
       setInput("")
    }
    return (
        <>
            <div className='w-screen h-[100vh] bg-indigo-300 flex flex-col justify-start items-center'>
                <div className='mt-5'>
                    <div className='flex justify-start flex-col gap-4 w-[350px] h-[auto] bg-gray-300 rounded-t-lg'>
                        <div className='mt-2 flex items-center justify-center'>
                            <img className='w-[330px] h-[330px] object-cover rounded-lg' src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNhcnxlbnwwfHwwfHx8MA%3D%3D" alt="" />
                        </div>
                        <div className='flex gap-8 justify-around mb-5'>
                            <div>
                                {
                                    like ? <BiSolidLike className='text-2xl text-red-600 cursor-pointer' onClick={() => setLike(!like)} /> : <BiLike className='text-2xl cursor-pointer' onClick={() => setLike(!like)} />
                                }
                            </div>
                            <div className='flex flex-col gap-2'>
                                <FaRegComment className='text-2xl cursor-pointer' onClick={() => setIsShow(!isShow)} />
                            </div>
                            <div>
                                <IoIosShareAlt className='text-2xl cursor-pointer' />
                            </div>
                        </div>
                        {massage.map((comment,index)=>(
                            <ul className='px-5 mb-3'>
                                <li key={index}>{comment}</li>
                            </ul>
                        ))}
                    </div>
                </div>
                {isShow &&
                    <div className='bg-gray-300 rounded-sm border-2 w-[350px] relative '>
                        <textarea className='border-0 mt-2 w-[350px] px-2 outline-0' placeholder='Comment here...' value={input} onChange={(e) => setInput(e.target.value)} />
                        <div className=''><IoMdSend className='text-blue-800 text-xl cursor-pointer absolute right-0 bottom-0 mr-2 mb-2 hover:text-gray-900' onClick={handleSubmit} /></div>
                    </div>}
            </div>
        </>
    )
}

export default App