import React from 'react'
import { Receipt } from 'lucide-react'

const Pots = () => {
  return (
    <>
          <div className='p-6 bg-white  dark:bg-[#28272b] rounded-xl '>
              <div className='mb-8 flex justify-between items-center'>
                <h5 className='mb-2 dark:text-white!'>Pots</h5>
                <p className='dark:text-white/85!'>See Details</p>
                </div>
              <div className='grid lg:grid-cols-2 md:grid-cols-2 sm:grid-cols-1 gap-4'>
                  <div className='p-6 bg-orange-50 dark:bg-orange-300/10  rounded-xl  flex '>
                    
                      <div className='flex items-center gap-4'>
                          <Receipt className='h-7 w-7' className='text-emerald-700/60'/>
                          <div className='flex flex-col'>
                              <p className='mb-3 dark:text-white/85!'>Current Balance</p>
                              <h3 className='dark:text-white!'>$1,250.00</h3>
                          </div>
                      </div>

                  </div>
              <div className=' bg-white dark:bg-[#28272b] rounded-xl flex flex-col grow'>
                   <ul className="*:p-1 grid grid-cols-2 gap-4  *:grow grow">
                          <li>
                              <div className='flex flex-col border-l-4 border-emerald-700 p-2'>
                                  <p className='mb-3 dark:text-white/85!'>Current Balance</p>
                                  <h6 className='dark:text-white!'>$1,250.00</h6>
                              </div>
                          </li>
                          <li>
                              <div className='flex flex-col border-l-4 border-emerald-700/50 p-2  '>
                                  <p className='mb-3 dark:text-white/85!   '>Current Balance</p>
                                  <h6 className='dark:text-white!'  >$1,250.00</h6>
                              </div>
                          </li>
                          <li>
                              <div className='flex flex-col border-l-4 border-emerald-900 p-2 '>
                                  <p className='mb-3 dark:text-white/85!'>Current Balance</p>
                                  <h6 className='dark:text-white!'>$1,250.00</h6>
                              </div>
                          </li>
                          <li>
                              <div className='flex flex-col border-l-4  border-orange-200 p-2 '>
                                  <p className='mb-3 dark:text-white!'>Current Balance</p>
                                  <h6 className='dark:text-white!'>$1,250.00</h6>
                              </div>
                          </li>
                      </ul>
              </div>
              </div>
          </div>
    </>
  )
}

export default Pots