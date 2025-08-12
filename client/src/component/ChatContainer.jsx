import React, { useEffect, useRef } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../lib/utils'

const ChatContainer = ({selectedUser, setSelectedUser}) => {
  const scrollEnd=useRef()
  useEffect(()=>{
    if(scrollEnd.current){
      scrollEnd.current.scrollIntoView({})
    }
  },[])  



  return selectedUser ?(
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
                               {/* header */}
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img src={assets.profile_martin} alt="" className='w-8 rounded-full' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          Martin Johnson
          <span className='w-2  h-2 rounded-full bg-green-500'></span>
        </p>
        <img onClick={()=>setSelectedUser(null)} src={assets.arrow_icon} alt="" className='md:hidden max-w-7' />
        <img src={assets.help_icon} alt="" className='max-md:hidden max-w-5'/>
      </div>
                {/* chat AREA */}
                <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 p-6'>
                  {messagesDummyData.map((msg,index)=>(
                    <div key={index} className={`flex items-end gap-2 justify-end ${msg.senderId !== '680f50e4f10f3cd28382ecf9' && 'flex-row-reverse'}`}>
                      {msg.image ? (
                        <img src={msg.image} alt="" className='max-w-[230px]  border border-gray-700 rounded-lg overflow-hidden mb-8'/>
                           ):(
                           <p className={`p-2 max-w-[200px] md:text-sm font-light rounded-lg mb-8 break-all bg-violet-500/3 text-white ${msg.senderId ==='680f50e4f10f3cd28382ecf9' ?'rounded-br-none':'rounded-bl-none'}`}>{msg.text}</p>
                          )}
                          <div className='text-center text-xs'>
                            <img src={msg.senderId=='680f50e4f10f3cd28382ecf9' ? assets.avatar_icon: assets.profile_martin} alt="" className='w-7 rounded-full'/>
                            <p className='text-gray-500'>{formatMessageTime(msg.createdAt)}</p>

                          </div>
                      </div>
                  ))}

                  <div ref={scrollEnd}></div>
                </div>
{/* bottom area */}
<div className='absolute bottom-0 left-0 right-0 flex items-center gap-4 p-4 bg-gradient-to-t from-black/20 to-transparent backdrop-blur-sm border-t border-white/10'>
  <div className='flex-1 flex items-center bg-white/5 backdrop-blur-md border border-white/10 px-4 py-2 rounded-2xl shadow-lg hover:bg-white/8 transition-all duration-300'>
    <input 
      type="text" 
      placeholder='Type your message...'
      className='flex-1 text-sm p-2 border-none rounded-lg outline-none text-white placeholder-gray-400 bg-transparent'
    />
    <div className='flex items-center gap-2'>
      <input type="file" id="image" accept="image/png, image/jpeg" hidden />
      <label htmlFor="image" className='cursor-pointer p-1 rounded-full hover:bg-white/10 transition-colors duration-200'>
        <img src={assets.gallery_icon} alt="" className="w-5 opacity-70 hover:opacity-100 transition-opacity duration-200"/>
      </label>
    </div>
  </div>
  <button className='p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-white/10 rounded-full hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 shadow-lg hover:shadow-xl'>
    <img src={assets.send_button} alt="" className='w-5 opacity-80 hover:opacity-100 transition-opacity duration-200' />
  </button>
</div>


    </div>
  ):(
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden'>
      <img src={assets.logo_icon} className='max-w-16' alt="" />
      <p className='text-lg font-medium text-white'>Chat anytime, anywhere</p>
    </div>
  )
}

export default ChatContainer
