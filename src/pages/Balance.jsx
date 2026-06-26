import React from 'react'

const Balance = () => {
  return (
    <>
          <div className='grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4'>
              <div className='p-6 bg-white dark:bg-[#28272b] dark:text-white rounded-xl '>
                  <p className='mb-3'>Current Balance</p>
                  <h3 className='dark:text-white!'>$1,250.00</h3>
              </div>
              <div className='p-6 bg-white dark:bg-[#28272b] dark:text-white  rounded-xl '>
                  <p className='mb-3'>Income</p>
                  <h3 className='dark:text-white!'   >$2,500.00</h3>
              </div>
              <div className='p-6 bg-white dark:bg-[#28272b] dark:text-white rounded-xl'>
                  <p className='mb-3'>Expenses</p>
                  <h3 className='dark:text-white!'>$1,250.00</h3>
              </div>
          </div>
     
    </>
  )
}

export default Balance