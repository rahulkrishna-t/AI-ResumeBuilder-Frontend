import React, { useState } from 'react'
import UserInputs from '../components/UserInputs'
import Preview from '../components/Preview'


function Form() {
   const [userData, setUserData] = useState({
      fullName: "",
      location: "",
      jobTitle: "",
      email: "",
      contact: "",
      linkedin: "",
      github: "",
      degree: "",
      university: "",
      passout: "",
      skills: [],
      summary: ""
    })
  return (
    <>
     <div className="container my-5">
      <div className="row">
        <div className="col-6"><UserInputs userData={userData} setUserData={setUserData}/></div>
          <div className="col-6">
            {userData.fullName && <Preview userData={userData}/>}
            </div>
      </div>
     </div>
    </>
  )
}

export default Form
