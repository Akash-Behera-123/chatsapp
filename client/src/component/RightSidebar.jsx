import React from 'react'
import assets, { imagesDummyData } from '../assets/assets'

const RightSidebar = ({selectedUser}) => {
  return selectedUser && (
    <div className={`bg-[#8185B2]/10 text-white w-full relative overflow-y-scroll ${selectedUser?"max-md:hidden":""}`}>
      <div className='pt-16 flex flex-col items-center gap-2 text-xs font-light mx-auto'>
        <img src={selectedUser?.profilePic || assets.avatar_icon} alt=""
        className='w-20 aspect-[1/1] rounded-full' />
        <h1 className='px-10 text-xl font-medium mx-auto flex items-center gap-2'>
          <p className='w-2 h-2 rounded-full bg-green-500'></p>
          {selectedUser.fullName}
          </h1>
          <p className='px-10 mx-auto'>{selectedUser.bio}</p>
      </div>
         
         <hr className="border-[#ffffff50] my-4"/>
         <div className="px-5  text-xs">
           <p>Media</p>
           <div className='mt-2 max-h-[200px] overflow-y-scroll grid grid-cols-2 gap-4 opacity-80'>
             {imagesDummyData.map((url,index)=>(
              <div key={index} onClick={()=>window.open(url)}
              className='cursor-pointer rounded'>
                <img src={url} alt="" className='h-full rounded-md'/>
                
                </div>
             ))}
           </div>
         </div>
         <button className='absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white border-none text-sm font-medium py-3 px-8 rounded-full cursor-pointer shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 active:scale-95'>
          <span className='flex items-center gap-2'>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </span>
         </button>
    </div>
  )
}

export default RightSidebar
