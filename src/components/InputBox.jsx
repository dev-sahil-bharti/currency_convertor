import React, { useId } from 'react'

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {
    const amountInputId = useId()

    return (
        <div className={`bg-white/80 dark:bg-slate-800/90 backdrop-blur-md p-4 md:p-5 rounded-2xl text-sm flex gap-4 shadow-inner border border-white/30 dark:border-slate-700 transition-all hover:shadow-md ${className}`}>
            
            <div className="w-1/2 flex flex-col justify-between">
                <label htmlFor={amountInputId} className="text-slate-500 dark:text-slate-400 font-semibold mb-2 inline-block text-xs uppercase tracking-wider">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5 text-slate-800 dark:text-white font-bold text-xl md:text-2xl [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none transition-colors focus:text-indigo-600 dark:focus:text-indigo-400"
                    type="number"
                    placeholder="0"
                    disabled={amountDisable}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(e.target.value === '' ? '' : Number(e.target.value))}
                />
            </div>

            <div className="w-1/2 flex flex-col items-end justify-between text-right">
                <p className="text-slate-500 dark:text-slate-400 font-semibold mb-2 w-full text-xs uppercase tracking-wider">Currency Type</p>
                <select
                    className="rounded-xl px-3 py-2 bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-white font-bold cursor-pointer outline-none shadow-sm transition-all hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700/50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >

                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency}>
                            {currency.toUpperCase()}
                        </option>
                    ))}

                </select>
            </div>
            
        </div>
    );
}

export default InputBox;