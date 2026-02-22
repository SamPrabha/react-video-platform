import { useMemo, useRef, useState } from "react"
import { findNthPrime } from "../Utils/helper";

export const MemoRefCallBack = () => {
    const [darkTheme, setDarkTheme] = useState(false);
    const baseClass = "h-[300px] w-[300px] flex p-2 m-2 mx-auto border ";
    const themeClass = (darkTheme === false) ? "border-gray-300 bg-white text-black" : "border-blue-400 bg-blue-800 text-white";
    // prime number 
    const [primeNumber, setPrimeNumber] = useState(0);
    const primeNum = useMemo(() => findNthPrime(primeNumber), [primeNumber]);

    let letCounter = 0;
    const letIncrease = () => {
        console.log(`letCounter = ${letCounter}`);
        return letCounter++;
    }
    // state var
    const [increase, setIncrease] = useState(0);
    const stateIncrease = () => {
        setIncrease(increase + 1);
    }
    // const refIncrease =
    let refIncrease = useRef(0);
    const refIncreaseHandler = () => {
        console.log('this is ref', refIncrease);
        return refIncrease.current++
    }
    return (
        <>
            <button type="button" className="border border-green-600 bg-green-500 text-white font-bold p-2"
                onClick={() => setDarkTheme(!darkTheme)} >Toggle Theme</button>
            <div className={`${baseClass}` + `${themeClass}`}>
                <input type="number" value={primeNumber} onChange={(e) => setPrimeNumber(e.target.value)} />
                <p> {primeNum} </p>
            </div>

            <div className="flex p-2">
                <button className="bg-green-500 border border-green-200 p-2" onClick={() => letIncrease()}>Increase with let</button>
                <p className="p-2"> {letCounter} </p>
            </div>

            <div className="flex p-2">
                <button className="bg-green-500 border border-green-200 p-2" onClick={() => stateIncrease()}>Increase with state</button>
                <p className="p-2"> {increase} </p>
            </div>

            <div className="flex p-2">
                <button className="bg-green-500 border border-green-200 p-2" onClick={() => refIncreaseHandler()}>Increase with useRef</button>
                <p className="p-2"> {refIncrease.current} </p>
            </div>
        </>
    )
}