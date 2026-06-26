import React,{useContext} from 'react'
import { ArrowLeftRight, Home, LayoutGrid, PiggyBank, Repeat2, Wallet } from 'lucide-react'
import { ThemeContext } from '../contexts/ThemeContext'

const Sidebar = () => {
  const { theme } = useContext(ThemeContext);

  
  

  return (
    <div className='dark:bg-[#F8F5F0] bg-[#201F24] sidebar'>
      <div className='py-9 flex justify-center items-center'>
        <h2 className='text-2xl font-bold text-white! dark:text-black!'><span className='text-emerald-700!'>f</span>inance</h2>
      </div>

      <div className='flex flex-col gap-y-2'>
        <ul className='pl-0 text-white dark:text-black text-lg font-semibold flex flex-col gap-y-3 px-4'>
          <li className='flex items-center gap-3 cursor-pointer rounded-r-lg border-l-4 border-transparent transition duration-300 hover:bg-white hover:text-black p-3 hover:border-emerald-800'>
            <LayoutGrid className='h-5 w-5' />
            <span>Overview</span>
          </li>
          <li className='flex items-center gap-3 cursor-pointer rounded-r-lg border-l-4 border-transparent transition duration-300 hover:bg-white hover:text-black p-3 hover:border-emerald-800'>
            <ArrowLeftRight className='h-5 w-5' />
            <span>Transactions</span>
          </li>
          <li className='flex items-center gap-3 cursor-pointer rounded-r-lg border-l-4 border-transparent transition duration-300 hover:bg-white hover:text-black p-3 hover:border-emerald-800'>
            <Wallet className='h-5 w-5' />
            <span>Budget</span>
          </li>
          <li className='flex items-center gap-3 cursor-pointer rounded-r-lg border-l-4 border-transparent transition duration-300 hover:bg-white hover:text-black p-3 hover:border-emerald-800'>
            <PiggyBank className='h-5 w-5' />
            <span>Pots</span>
          </li>
          <li className='flex items-center gap-3 cursor-pointer rounded-r-lg border-l-4 border-transparent transition duration-300 hover:bg-white hover:text-black p-3 hover:border-emerald-800'>
            <Repeat2 className='h-5 w-5' />
            <span>Recurring Bills</span>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Sidebar
