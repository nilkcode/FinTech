import "./App.css";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import Balance from "./pages/Balance";
import Pots from "./pages/Pots";
import Budget from "./pages/Budget";
import Transactions from "./pages/Transactions";
import RecurringBill from "./pages/RecurringBill";

function App() {
  return (
    <>
      <MainLayout>
        {/* <Home/> */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 min-w-0">
          <div className="col-span-1 md:col-span-2 lg:col-span-5">
            <Balance />
          </div>
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col gap-6">
            <Pots />
            <Transactions />
          </div>
          <div className="col-span-1 md:col-span-2 lg:col-start-4 lg:col-end-6 flex flex-col gap-6 grow">
            <Budget />
            <RecurringBill />
          </div>
          {/* <div className='ol-span-1 md:col-span-2 lg:col-span-3'>
         
          </div> */}

          {/* <div className='col-span-1 md:col-span-2 lg:col-start-4 lg:col-end-6'>
            
          </div> */}
        </div>
      </MainLayout>
    </>
  );
}

export default App;
