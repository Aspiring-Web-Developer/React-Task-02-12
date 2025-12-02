import React, { useState } from 'react'

function Normel() {
    const[details,setdetail]=useState()
    function handelchange(e){
        setdetail({...details,[e.target.name]:e.target.value})
    }

function handelsubmit(e){
    e.preventDefault()
    console.log(details)

}

  return (
    <div>
    <form onSubmit={handelsubmit}>
      <input type="text" name='username' placeholder='Enter Your name' onChange={handelchange} />
      <input type="text" name='email' placeholder='Enter Your Gmail' onChange={handelchange} />
      <button>Submit</button>
    </form>
    </div>
  )
}

export default Normel
