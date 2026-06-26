import React,{useContext} from 'react'
import Sidebar from '../componets/Sidebar'
import Header from '../componets/Header'
import Footer from '../componets/Footer'
import { ThemeContext } from '../contexts/ThemeContext'

const MainLayout = ({children}) => {

  const {theme} = useContext(ThemeContext);

  return (
    <> 
        <div className={`flex ${theme === 'dark' ? 'bg-[#201F24]' : 'bg-[#F8F5F0]'} h-screen overflow-hidden`}>
           <Sidebar />
           <div className='screen-container grid grid-rows-[auto_1fr_auto] gap-y-1 h-screen grow overflow-auto'>
              <Header />
              <div className=' p-8'  >

                 <main className='flex flex-col h-full overflow-auto grow'>
                    {children}
                 </main>
                 {/* <Footer/> */}
              </div>
           </div>
        </div>
    </>
  )
}

export default MainLayout
