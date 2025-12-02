import React, { useState } from 'react'

function Role() {
    const [role,setRole]=useState("")
    const [result,setResult]=useState({})
    function handelchange(e){
              setResult({...result,[e.target.name]:e.target.value})
    }
    function handelsubmit(e){
        e.preventDefault()
        console.log(result)
    }
  return (
    <div>
        <h2>User Table</h2>
        <form onSubmit={handelsubmit}>
        <label>Role:</label>
        <select value={role} name="role" onChange={(e) => {setRole(e.target.value);handelchange(e);}}>
        <option value="">Select Roll</option>
        <option value="teacher">Teacher</option>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
        </select><br/><br/>

        <label >Name</label><input type="text" onChange={handelchange} />
        <label>Email</label>
        <input type="text" onChange={handelchange} />

        {role=="teacher"&&(
            <>
            <label>Subject</label>
            <input type="text" onChange={handelchange} />

            <label>Experience</label>
            <input type='number' onChange={handelchange} />
            </>
        )}
        {role=="student"&&(
            <>
            <label>Grade</label>
            <input type="text" onChange={handelchange} />
            <label >Rollno</label>
            <input type="text" onChange={handelchange} />
            </>
        )

        }
           {role=="admin"&&(
            <>
            <label>AccessCode</label>
            <input type="text" onChange={handelchange} />
            </>
        )

        }
        <br/><br/><button>submit</button>

        </form>
      
    </div>
  )
}

export default Role
