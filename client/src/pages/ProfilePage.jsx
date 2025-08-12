import React, { useState } from 'react'
import assets from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const ProfilePage = () => {
  const [selectedImg, setSelectedImg] = useState(null)
  const navigate = useNavigate();
  const [name, setName] = useState("Martin Johnson")
  const [bio, setBio] = useState("Hi everyone, I am using QuickChat")
  const [isLoading, setIsLoading] = useState(false)
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
    }, 1500);
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedImg(file);
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4'>
      <div className='w-full max-w-4xl'>
                 {/* Header */}
         <div className='text-center mb-8'>
           <div className='flex items-center justify-center gap-4 mb-4'>
             <img src={assets.logo_big} alt="QuickChat Logo" className='w-16 h-16'/>
             <h1 className='text-4xl font-bold text-white'>Edit Profile</h1>
           </div>
           <p className='text-gray-300'>Update your profile information</p>
         </div>

        {/* Main Card */}
        <div className='bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 shadow-2xl'>
          <div className='grid md:grid-cols-2 gap-8 items-start'>
            
            {/* Left Side - Form */}
            <div className='space-y-6'>
              <h3 className='text-2xl font-bold text-white mb-6'>Profile Details</h3>
              
              <form onSubmit={handleSubmit} className='space-y-6'>
                
                {/* Profile Image Upload */}
                <div className='space-y-3'>
                  <label className='block text-white font-medium'>Profile Picture</label>
                  <div className='flex items-center gap-4'>
                    <div className='relative'>
                      <img 
                        src={selectedImg ? URL.createObjectURL(selectedImg) : assets.avatar_icon} 
                        alt="Profile" 
                        className={`w-20 h-20 rounded-full border-4 border-white/20 object-cover ${selectedImg ? 'ring-2 ring-purple-500' : ''}`}
                      />
                      {selectedImg && (
                        <div className='absolute -top-1 -right-1 bg-green-500 rounded-full w-6 h-6 flex items-center justify-center'>
                          <svg className='w-4 h-4 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                          </svg>
                        </div>
                      )}
                    </div>
                    <label className='flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 rounded-lg cursor-pointer hover:bg-white/20 transition-all duration-200'>
                      <svg className='w-5 h-5 text-white' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12' />
                      </svg>
                      <span className='text-white text-sm'>Upload Image</span>
                      <input 
                        onChange={handleImageChange}
                        type="file" 
                        accept='.png,.jpg,.jpeg' 
                        className='hidden' 
                      />
                    </label>
                  </div>
                </div>

                {/* Name Input */}
                <div className='space-y-2'>
                  <label className='block text-white font-medium'>Full Name</label>
                  <input 
                    onChange={(e) => setName(e.target.value)} 
                    value={name}
                    type="text" 
                    required 
                    placeholder='Enter your full name' 
                    className='w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200'
                  />
                </div>

                {/* Bio Input */}
                <div className='space-y-2'>
                  <label className='block text-white font-medium'>Bio</label>
                  <textarea 
                    onChange={(e) => setBio(e.target.value)} 
                    value={bio}
                    placeholder='Tell us about yourself...' 
                    required 
                    rows={4}
                    className='w-full p-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 resize-none'
                  />
                </div>

                {/* Submit Button */}
                <button 
                  type='submit'
                  disabled={isLoading}
                  className='w-full py-3 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 text-white rounded-lg font-semibold hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-transparent shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none'
                >
                  {isLoading ? (
                    <div className='flex items-center justify-center gap-2'>
                      <svg className='animate-spin h-5 w-5 text-white' xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24'>
                        <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                        <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                      </svg>
                      <span>Saving...</span>
                    </div>
                  ) : (
                    <div className='flex items-center justify-center gap-2'>
                      <svg className='w-5 h-5' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M5 13l4 4L19 7' />
                      </svg>
                      <span>Save Changes</span>
                    </div>
                  )}
                </button>
              </form>
            </div>

            {/* Right Side - Preview */}
            <div className='flex flex-col items-center space-y-6'>
              <h3 className='text-xl font-bold text-white'>Profile Preview</h3>
              <div className='bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-6 w-full max-w-sm'>
                <div className='text-center space-y-4'>
                  <img 
                    src={selectedImg ? URL.createObjectURL(selectedImg) : assets.avatar_icon} 
                    alt="Profile Preview" 
                    className='w-24 h-24 rounded-full border-4 border-white/20 mx-auto object-cover'
                  />
                  <div>
                    <h4 className='text-xl font-bold text-white'>{name}</h4>
                    <p className='text-gray-300 text-sm mt-1'>{bio}</p>
                  </div>
                  <div className='flex items-center justify-center gap-2 text-green-400 text-sm'>
                    <div className='w-2 h-2 bg-green-400 rounded-full animate-pulse'></div>
                    <span>Online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfilePage
