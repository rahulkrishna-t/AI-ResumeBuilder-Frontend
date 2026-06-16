import React from 'react'
import { Link } from 'react-router-dom'
import { MdDeleteForever } from "react-icons/md";
import { deleteResumeAPI, getAllResumeAPI } from '../service/allAPI';

function History() {

  const [allResumes, setAllResumes] = useState([])

  const getAllResume = async () => {
    const result = await getAllResumeAPI()
    console.log(result);
    setAllResumes(result?.data)
  }
  console.log(allResumes);

  const handleDeleteResume = async (resumeID) => {
    const result = await deleteResumeAPI(resumeID)
    console.log(result);
    getAllResume()

}

  return (
    <>
      <div className="row mt-5">
        {
          allResumes?.map((resume, index) => (
            <div key={index} className="col-lg-4 mb-3">
              <div className="shadow rounded p-3">

                <div className="d-flex justify-content-between">
                  <h6>Review at : 12:15:20</h6>

                  <button onClick={()=>handleDeleteResume(resume?.id)} className="btn fs-5 text-danger">
                    <MdDeleteForever />
                  </button>
                </div>

                <div>
                  <h4>Name : {resume?.fullName}</h4>
                  <h5>{resume?.jobTitle}</h5>
                </div>

              </div>
            </div>
          ))
        }
      </div>

      {/* <div>
          <h1 className="text-center fw-bolder my-5">No Resumes are Downloaded Yet!!!</h1>
        </div> */}

    </>
  )
}

export default History
