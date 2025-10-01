import { useState } from 'react'

import './App.css'

function App() {
  
const [userInput, setUserInput] = useState({
    name: "",
    phone: "",
    event: "",
    attendees: ""
  });

  const buttonalert=(e) =>{
    e.preventDefault();
    alert(`
      Full Name: ${userInput.name}
       Phone Number: ${userInput.phone}
       Selected Event: ${userInput.event}
       Number of Attendees: ${userInput.attendees}
      
      `);
  }

  const clearButton = () =>{
    setUserInput({
      name: "",
      phone: "",
      event: "",
     attendees: ""
     });
  }

  
  


  

  return (
    <>
     <div className='container mt-5'>
                <h2 className='text-center text-danger'>Event Registration Form</h2>
                  <form >

                    <div className='mb-3'>
                        <label className='form-label'>Full Name:</label>
                        <input value={userInput.name} onChange={(e)=>setUserInput({...userInput,name:e.target.value})}id='name' type="text" className='form-control' placeholder='Enter full name..' />

                    </div>

                     <div className='mb-3'>
                        <label className='form-label'>Phone Number:</label>
                        <input  value={userInput.phone} onChange={(e)=>setUserInput({...userInput,phone:e.target.value})}id='phone' type="text" className='form-control' placeholder='Enter phone number..' />

                    </div>

                     <div className='mb-3'>
                        <label className='form-label'>Select Event:</label>
                       <select  id="event" className='form-select'value={userInput.event} onChange={(e)=>setUserInput({...userInput,event:e.target.value})}>

                        <option value="">Choose an event</option>
                        <option value="tech">Tech Conference</option>
                        <option value="design">Design workshop</option>
                        <option value="startup">startup meeting</option>
                       </select>

                    </div>

                    <div className='mb-3'>
                        <label className='form-label'>Number of Attendees:</label>
                        <input  value={userInput.attendees} onChange={(e)=>setUserInput({...userInput,attendees:e.target.value})} id='attendees' type="text" className='form-control' placeholder='Enter number of attendees..' />

                    </div>

                    <button  type='submit' className='btn btn-success' onClick={buttonalert} >Submit</button>
                    <button type='button ' className='btn btn-danger ms-3' onClick={clearButton}  >Clear</button>

                  </form>
            </div>
     
    </>
  )
}

export default App
