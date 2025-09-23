import React from 'react'
import menu from '../assets/category.png'
import message from '../assets/message.png'
import tasks from '../assets/task-square.png'
import member from '../assets/profile-2user.png'
import setting from '../assets/setting-2.png'
import add from '../assets/add-square.png'
import union from '../assets/Union.png'
import lamp from '../assets/lamp-on.png'

const Sidebar = () => {
  return (
    <div className='w-[220px] min-h-[90vh] overflow-hidden p-3 h-full border-r-2 border-gray-200'>
       <div className='flex p-4 flex-col gap-4'>
          <div className='flex items-center gap-3'>  
               <img src={menu} alt='menu' className='w-5 h-5' />
               <h2 className='text-[#787486] text-sm font-medium'>Menu</h2>
          </div>
          <div className='flex items-center gap-3'>  
               <img src={message} alt='message' className='w-5 h-5'  />
               <h2 className='text-[#787486] text-sm font-medium'>Message</h2>
          </div>
          <div className='flex items-center gap-3'>  
               <img src={tasks} alt='tasks' className='w-5 h-5' />
               <h2 className='text-[#787486] text-sm font-medium'>Tasks</h2>
          </div>
          <div className='flex items-center gap-3'>  
               <img src={member} alt='member' className='w-5 h-5'  />
               <h2 className='text-[#787486] text-sm font-medium'>Member</h2>
          </div>
          <div className='flex items-center gap-3'>  
               <img src={setting} alt='setting' className='w-5 h-5' />
               <h2 className='text-[#787486] text-sm font-medium'>Settings</h2>
          </div>
       </div>
       <hr className='text-[#DBDBDB]  w-full' />

       <div>
          <div className='flex flex-col gap-3 py-3'>
            <div className='flex items-center justify-between'>
                <h2 className='text-[#787486] text-[16px] font-medium'>my projects</h2>
                <img src={add} alt='add' className='w-4 h-4' />
            </div>
            <div className='flex p-1 rounded bg-[#5030E514] justify-between items-center'>
                <div className='flex gap-3 items-center'>
                    <div className='w-2 h-2 rounded-full bg-green-400'>

                    </div>
                    <h2 className='text-sm text-[#0D062D] font-semibold'>Mobile App</h2>
                </div>
                <p className='pb-3 text-lg'>...</p>
            </div>
            <div className='flex p-1 rounded gap-4 items-center'>
                    <div className='w-2 h-2 rounded-full bg-[#FFA500]'></div>
                    <h2 className='text-sm font-medium text-[#787486]'>Website Redesign</h2>   
            </div>
            <div className='flex p-1 rounded gap-4 items-center'>
                    <div className='w-2 h-2 rounded-full bg-[#E4CCFD]'></div>
                    <h2 className='text-sm font-medium text-[#787486]'>Design System</h2>   
            </div>
            <div className='flex p-1 rounded gap-4 items-center'>
                    <div className='w-2 h-2 rounded-full bg-[#76A5EA]'></div>
                    <h2 className='text-sm font-medium text-[#787486]'>Wireframes</h2>   
            </div>
          </div>
       </div>

       <div className='flex flex-col gap-2 justify-around items-center p-3 relative z-1' style={{backgroundImage: `url(${union})`}}>
           <img src={lamp} alt='lamp' className='w-6 h-6' />
           <h2 className='text-sm text-[#000000] font-medium'>Thoughts Time</h2>
           <p className='text-[#787486] text-center text-[10px]'>We don’t have any notice for you,
            till then you can share your thoughts with your peers.</p>
            <button className='rounded-md bg-white text-sm text-[#000000] w-full font-medium
            py-2'>Write a message</button>
       </div>
    </div>
  )
}

export default Sidebar
