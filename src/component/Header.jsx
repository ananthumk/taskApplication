import React from 'react'
import arrow from '../assets/arrow.png'
import logo from '../assets/group.png'
import search from '../assets/search-normal.png'
import calendar from '../assets/calendar-2.png'
import message from '../assets/message-question.png'
import notification from '../assets/notification.png'
import downArrow from '../assets/arrow-down.png'
import profile from '../assets/Mask.png'

const Header = () => {
  return (
    <div className='bg-white border-b border-gray-200 px-4 py-2  flex items-center'>
       <div className='border-r-2 w-[230px] px-2 border-gray-200 flex items-center justify-between'>
        <div className='flex items-center gap-2'>
         <img src={logo} alt='logo' />
         <h1 className='text-lg font-semibold text-[#0D062D]'>Project M.</h1>
       </div>
       <img src={arrow} alt='arrow' className='w-5 h-5' />
       </div>
       <div className='flex w-full items-center justify-between px-10'>
          <div className='w-[300px] bg-[#787486]/50 border-0 flex items-center px-2 rounded'>
              <img src={search} alt='search' className='w-4 h-4'/>
              <input type='search' placeholder='search for anything' className='text-sm 
              border-0 bg-transparent text-[#737179] outline-0 p-2' />
          </div>
          <div className='flex items-center gap-10'>
          <div className='flex items-center gap-4'>
            <img src={calendar} alt='calendar' className='w-5 h-5' />
            <img src={message} alt='message' className='w-5 h-5' />
            <img src={notification} alt='notification' className='w-5 h-5' />
            </div>
            <div className='flex items-center gap-4'>
              <div className=''>
                  <h2 className='text-md font-medium text-[#0D062D] text-right'>Palak Jain</h2>
                  <p className='text=[#787486] text-[13px] font-light text-right'>
                    Rajathan, India
                  </p>
              </div>
              <img src={profile} alt='profile' className='w-8 h-8' />
              <img src={downArrow} alt='down-arrow' className='w-3 h-3' />
            </div>
            </div>
       </div>
    </div>
  )
}

export default Header
