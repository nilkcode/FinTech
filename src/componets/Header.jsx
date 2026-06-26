import { useContext } from 'react';
import { Eclipse, Sun } from 'lucide-react';
import { ThemeContext } from '../contexts/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className={`px-8 pt-8 flex items-center justify-between`}>
      <h3 className='text-lg font-bold dark:text-white!'>Overview</h3>
      <button onClick={toggleTheme} className='flex items-center'>
        {theme === 'dark' ? (
          <Sun width={30} height={30} className='text-yellow-400 cursor-pointer' />
        ) : (
          <Eclipse width={30} height={30} className='text-gray-500 cursor-pointer' />
        )}
      </button>
    </div>
  );
};

export default Header
