import React, { useState } from 'react'
import './App.css'

function Calculator() {
  const [price,setPrice]=useState("");
  const[discount,setDiscount]=useState("");
  const[savings,setSavings]=useState(null);
  const[finalprice,setFinalprice]=useState(null);
  const[error,setError]=useState({price:"",discount:""});

  const handleCalculate = () => {
    setError({ price: "", discount: "" });

    const priceVal = parseFloat(price);
    const discountVal = parseFloat(discount);
    let valid=true;

    if (isNaN(priceVal) || priceVal <= 0) {
      setError((prev) => ({ ...prev, price: "Enter valid price (>0)" }));
      valid = false;
    }
    if (isNaN(discountVal) || discountVal < 0  || discountVal > 100) {
      setError((prev) => ({ ...prev, discount: "discount must be 0-100%" }));
      valid = false;
    }
    if (!valid) return;

    const saved = (priceVal * discountVal)/100;
    const newPrice = priceVal -saved;

    setSavings(saved.toFixed(2));
    setFinalprice(newPrice.toFixed(2));
  };

  const handleReset = () =>{
    setPrice("");
    setDiscount("");
    setSavings(null);
    setFinalprice(null);
    setError({price:"",discount:""});

  }

  return (
    <div >
      <div className='border'>
        <h1>Discount Calculator</h1>
        <p>Find out how much you save!</p>
        <div className="input-box">
          <label>Price (₹)</label>
          <input type="number" value={price} onChange={(e)=>setPrice(e.target.value)} />
          {error.price && <span className="error">{error.price}</span>}
        </div>
        <div className="discount-box">
          <label>Discount (%)</label>
          <input type="number" value={discount} onChange={(e)=>setDiscount(e.target.value)} />
          {error.discount && <span className="error">{error.discount}</span>}
        </div>
        <div className='buttons'>
          <button className='btn1' onClick={handleCalculate}>Calculate</button>
          <button className='btn2' onClick={handleReset}>Reset</button>

        </div>

        {savings && finalprice && (
        <div className="result">
          <div>
            You Save:<span className='amount'>₹{savings}</span>
          </div>
          <div>
            New Price: <span className='amount'>₹{finalprice}</span>
          </div>
        </div>
      )}
        
      </div>
      
    </div>
  )
}

export default Calculator

