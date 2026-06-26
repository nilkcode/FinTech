import React from 'react'
import DonutChart from '../componets/DonutChart'

const Bugdget = () => {
  return (
    <>
      <div className='p-4 bg-white dark:bg-[#28272b] rounded-xl '>
        <div className='mb-8 flex justify-between items-center'>
          <h5 className='mb-2 dark:text-white!'>Budgets</h5>
          <p className='dark:text-white/85!'>View All</p>
        </div>
        <div className='grid grid-cols-[2fr_1fr] gap-x-4 items-center justify-around'>
          <div className='mt-4'>
            <DonutChart />
          </div>
          <div>
            {/* #83C8D8', '#277C72', '#F0CDAB', '#625F70 */}
            <ul className="flex flex-col gap-y-2 ">
              <li className=' flex justify-between items-center  relative after:content-[""] after:rounded after:absolute after:top-2 after:left-0 after:w-1  after:h-[85%] after:bg-[#83C8D8]'>
                <div className='flex flex-col  gap-1 ml-4'>
                  <span className='font-semibold dark:text-white!'>Entertainment</span>
                  <span className=' font-bold dark:text-white!'>$1,200</span>
                </div>
              </li>
               <li className=' flex justify-between items-center  relative after:content-[""] after:rounded after:absolute after:top-2 after:left-0 after:w-1  after:h-[85%] after:bg-[#277C72]'>
                <div className='flex flex-col  gap-1 ml-4'>
                  <span className='font-semibold dark:text-white!'>Bills</span>
                  <span className=' font-bold dark:text-white!'>$1,200</span>
                </div>
              </li>
               <li className=' flex justify-between items-center  relative after:content-[""] after:rounded after:absolute after:top-2 after:left-0 after:w-1  after:h-[85%] after:bg-[#F0CDAB]'>
                <div className='flex flex-col  gap-1 ml-4'>
                  <span className='font-semibold dark:text-white!'>Dining Out</span>
                  <span className=' font-bold dark:text-white!'>$1,200</span>
                </div>
              </li>
               <li className=' flex justify-between items-center  relative after:content-[""] after:rounded after:absolute after:top-2 after:left-0 after:w-1  after:h-[85%] after:bg-[#625F70]'>
                <div className='flex flex-col  gap-1 ml-4'>
                  <span className='font-semibold dark:text-white!'>Personal Care</span>
                  <span className=' font-bold dark:text-white!'>$1,200</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

      </div>
    </>
  )
}

export default Bugdget