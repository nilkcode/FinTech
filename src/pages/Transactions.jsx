import React from 'react'
import { CircleUser, Receipt } from 'lucide-react'

const Transactions = () => {
  return (
    <>
          <div className='p-6 bg-white dark:bg-[#28272b] rounded-xl '>
              <div className='mb-8 flex justify-between items-center'>
                  <h5 className='dark:text-white!'>Transactions List</h5>
                  <p className='dark:text-white/85!'>View All</p>
              </div>
              <div>
                  <ul className="flex flex-col gap-4 overflow-auto min-h-50 ">
                      <li className='flex justify-between items-center border-b border-gray-100 dark:border-[#40404091] p-2'>
                        
                          <div className='flex  items-center gap-2'> 
                            <CircleUser  className='h-11 w-11 text-neutral-400' />
                            <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                            <div className='flex flex-col gap-2'>
                              <h6 className='text-emerald-600!'>$1,250.00</h6>
                              <p className='dark:text-white/85!'>12/02/2023</p>
                          </div>
                      </li>
                      <li className='flex justify-between items-center border-b border-gray-100 dark:border-[#40404091]   p-2'>
                        
                           <div className='flex  items-center gap-2'> 
                            <CircleUser  className='h-11 w-11 text-neutral-400' />
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                            <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                              <p className='dark:text-white/85!'>12/02/2023</p>
                          </div>
                      </li>
                      <li className='flex justify-between items-center border-b border-gray-100 dark:border-[#40404091] p-2'>
                        
                          <div className='flex  items-center gap-2'> 
                            <CircleUser  className='h-11 w-11 text-neutral-400' />
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                            <div className='flex flex-col gap-2'>
                              <h6 className='text-red-500!'> $1,250.00</h6>
                              <p className='dark:text-white/85!'>12/02/2023</p>
                          </div>
                      </li>
                       <li className='flex justify-between items-center border-b border-gray-100 dark:border-[#40404091] p-2'>
                        
                           <div className='flex  items-center gap-2'> 
                            <CircleUser  className='h-11 w-11 text-neutral-400' />
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                            <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                              <p className='dark:text-white/85!'>12/02/2023</p>
                          </div>
                      </li>
                      <li className='flex justify-between items-center border-b border-gray-100 dark:border-[#40404091] p-2'>
                        
                          <div className='flex  items-center gap-2'> 
                            <CircleUser  className='h-11 w-11 text-neutral-400' />
                              <p className='font-medium dark:text-white/85!'>User 1</p>
                          </div>
                            <div className='flex flex-col gap-2'>
                              <h6 className='dark:text-white!'>$1,250.00</h6>
                              <p className='dark:text-white/85!'>12/02/2023</p>
                          </div>
                      </li>
                  </ul>
              </div>
          </div>
    </>
  )
}

export default Transactions