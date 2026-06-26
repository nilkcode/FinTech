import React from 'react'
import { CircleUser } from 'lucide-react'

const RecurringBill = () => {
  return (
    <>
          <div className='p-4 bg-white dark:bg-[#28272b] rounded-xl flex flex-col grow'>
              <div className='mb-8 flex justify-between items-center'>
                  <h5 className='mb-2 dark:text-white!'>Recurring Bills</h5>
                  <p className='dark:text-white/85!'>See Details</p>
              </div>
              <div>
                  <ul className="flex flex-col gap-4">
                      <li className='flex justify-between items-center rounded-xl bg-orange-50 dark:bg-[#2c2c31]  p-2 py-6 border-l-4 border-emerald-700 '>

                          <div className='flex  items-center gap-2'>
                              
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                          <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                             
                          </div>
                      </li>
                       <li className='flex justify-between items-center rounded-xl bg-orange-50 dark:bg-[#2c2c31] p-2 py-6 border-l-4 border-orange-200 '>

                          <div className='flex  items-center gap-2'>
                              
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                          <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                             
                          </div>
                      </li>
                       <li className='flex justify-between items-center rounded-xl bg-orange-50 dark:bg-[#2c2c31] p-2 py-6 border-l-4 border-emerald-100 '>

                          <div className='flex  items-center gap-2'>
                              
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                          <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                             
                          </div>
                      </li>
                  </ul>
              </div>
          </div>
         
    </>
  )
}

export default RecurringBill