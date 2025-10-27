import React, { useState } from 'react'

function Content() {
    const [price,setPrice]=useState('')
    const [discount,setDiscount]=useState('')
    const [finalprice,setFinalprice]=useState('')
    const[savings,setSavings]=useState('')

    const calculateDiscount=()=>{
      const p=price
      const d=discount

      if(isNaN(p)||isNaN(d)||p<=0||d>100||d<0){
        alert("enter valid details")
        
      }

      const save=(p*d)/100
      const final=p-save;
      setFinalprice(final)
      setSavings(save)
    }

    const restall=()=>{
      setDiscount("")
      setPrice("")
      setSavings('')
      setFinalprice('')
    }
  return (
    <div>
      <div >
        <h1 className='text-center' style={{color:'black'}}>Discount Calculator</h1>
        <p className='text-center' style={{color:'black'}}>"Calculate your savings in seconds! The ultimate discount calculator at your fingertips."</p>
        <div className="row">
            <div  className="col-6 rounded  w-50" style={{marginLeft:'30px', height:'500px',border:"solid 3px yellow",backgroundColor:'white', opacity:'0.6'}}>
              <img src="https://cdn.dribbble.com/users/2613050/screenshots/7347945/discount_logo.gif"  width={'230px'} height={'150px'} style={{marginLeft:"220px"}} alt="discount" />
              <h3 className='text-center' style={{color:"black"}}>Amount Paid</h3>
              <h5 className='text-center' style={{color:"black"}}>New Price</h5>
              <h1 className='text-center' style={{color:"black"}}>₹ {finalprice}</h1>
              <div className="row " style={{marginLeft:'200px'}}>
                <div className="col-3 me-5">
                    <h5 className='text-center' style={{color:"black"}}>Amount Saved</h5>
                    <h1 className='text-center' style={{color:"black"}}>₹{savings}</h1>
                </div>
                <div className="col-3">
                    <h5 className='text-centern me-5' style={{color:"black"}}>Price Differenace</h5>
                    <h1 className='text-center' style={{color:"black"}}>₹ {savings}</h1>
                </div>
              </div>
            </div>
           
            <div className="col-5 ">
                {/* <img src="https://tse1.mm.bing.net/th/id/OIP.ZQvMRw8-HJmckUJFaO2rQAAAAA?pid=ImgDet&w=208&h=208&c=7&dpr=1.5&o=7&rm=3" width={'150px'} height={'150px'} style={{marginLeft:"207px"}} alt="" /> */}
                <h5 className='text-center' style={{marginTop:'200px',color:'black'}}> Amount $</h5>
                <input type="text" placeholder='Enter amount' className='form-control' width={'100px'} style={{marginRight:"70px"}}
                value={price}  onChange={(e)=>setPrice(e.target.value)}/>
                <h5  className='text-center' style={{color:'black'}}>Discount (%)</h5>
                <input type="text" placeholder='Enter Discount' className='form-control'value={discount}
                onChange={(e)=>setDiscount(e.target.value)}/>
                <button className='btn btn-primary me-5' style={{marginLeft:'150px', marginTop:'50px'}} onClick={calculateDiscount}>submit</button>
                <button className='btn btn-warning ' style={{ marginTop:'50px'}} onClick={restall}>reset</button>
            </div>
         </div>
      </div>
    </div>
  )
}

export default Content
