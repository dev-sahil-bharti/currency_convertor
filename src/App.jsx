import { useState } from 'react'
import { InputBox } from './components/index'
import useCurrencyInfo from "./hooks/useCurrencyInfo.js"

function App() {

  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)

  const options = Object.keys(currencyInfo || {})

  const swap = () => {
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
  }

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  }

  return (
    <div
      className="w-full min-h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat relative font-sans"
      style={{
        backgroundImage: `url('https://images.pexels.com/photos/32570603/pexels-photo-32570603.jpeg')`,
      }}
    >
      
      <div className="w-full relative z-10 px-4">
        {/* Premium Glassmorphic Card */}
        <div className="w-full max-w-md mx-auto border border-white/20 rounded-3xl p-6 md:p-8 backdrop-blur-xl bg-white/10 shadow-2xl shadow-indigo-500/20">
          
          <h1 className="text-3xl font-extrabold text-center text-white mb-8 tracking-tight">
            Currency Convertor <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Converter</span>
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert()
            }}
            className="flex flex-col gap-4"
          >
            {/* first input box */}
            <div className="w-full">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>

            {/* swap button */}
            <div className="relative w-full h-1 flex justify-center items-center z-20">
              <button
                type="button"
                className="absolute border-[6px] border-[#313745] rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white p-2.5 hover:rotate-180 hover:scale-110 active:scale-95 transition-all duration-300 shadow-xl"
                onClick={swap}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                </svg>
              </button>
            </div>

            {/* second input box */}
            <div className="w-full">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            {/* convert currency button */}
            <button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white font-bold text-lg px-4 py-4 rounded-2xl mt-4 active:scale-95 transition-all duration-200 shadow-lg shadow-blue-500/40 tracking-wide uppercase border border-indigo-500/50">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App
