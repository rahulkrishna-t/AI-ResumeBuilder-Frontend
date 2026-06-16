import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      {/* landing */}
      <div style={{
        height: "100vh", backgroundImage: 'url("https://ai-r-builder-dec25.vercel.app/landing.png")'
      }} className="d-flex justify-content-center align-items-center">
        <div className="row container-fluid">
          <div className="col-4"></div>
          <div className="col-4 rounded shadow p-5 text-center text-light" style={{ backgroundColor: "rgba(151,152,143,0.7)" }}>
            <h3>
              Designed To Get Hired.
              Your Skills, Your Story,
              Your Next Job - All In One.
            </h3>

            <Link to={"/steps"} style={{ backgroundColor: "black" }} className="btn text-light">
              Make your Resume With Ai
            </Link>
          </div>
          <div className="col-4"></div>
        </div>
      </div>
      {/*  */}

      <div className="container mb-5">
        <h1 className="text-center my-5 font-bolder">What's Ai ResumeBuilder</h1>
        <div className="row">
          <div className="col-1"></div>
          <div className="col-5 p-3">
            <p>An AI Builder is a web application that helps users create professional resumes quickly and efficiently using artificial intelligence. Traditional resume creation can be time-consuming and difficult, especially for freshers who may not know the correct format or keywords required for modern recruitment systems.</p>
            <p>The system can suggest job-specific keywords, professional summaries, and skill recommendations to make the resume more effective and ATS (Applicant Tracking System) friendly.</p>
            <p>The main goal of the AI Builder is to simplify the resume creation process and help job seekers build professional, well-structured resumes in a few minutes. Users can edit content, preview their resume, and download it in formats such as PDF.</p>
            <p>This type of system is especially useful for students & fresh graduates, who want to create high-quality resumes that increase their chances of getting shortlisted for job interviews.</p>
          </div>
          <div className="col-1"></div>
          <div className="col-5">
            <img src="https://ai-r-builder-dec25.vercel.app/resume.png" width={"100%"} height={"500px"}
              alt="image" />
          </div>
        </div>
      </div>

      {/*  */}
      <div style={{ backgroundImage: 'url("https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?cs=srgb&dl=pexels-fauxels-3184360.jpg&fm=jpg")', height: "80vh", backgroundPosition: "center", backgroundSize: "cover", backgroundAttachment: "fixed" }}></div>

      {/* testimony */}

      <div className="container mb-5">
        <h1 className="text-center my-5">Testimony</h1>
        <div className="row align-items-center">
          <div className="col-lg-1"></div>
          <div className="col-lg-5">

            <h5>Trusted by professionals worldwide.</h5>

            <p>
              At LiveCareer, we don't just help you create resumes - we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
            </p>

            <p>
              In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
            </p>

            <p>
              Join thousands of job-seekers who've fast-tracked their careers with a résumé that truly stands out.
            </p>

          </div>

          <div className="col-lg-1"></div>
          <div className="col-lg-5">
            <div className="row">
              <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/D4D03AQFUVStrb4CxTw/profile-displayphoto-shrink_400_400/B4DZYA5rF4G8Ak-/0/1743771842358?e=2147483647&v=beta&t=RJU3cES5GsI3vZ7BfOhLcrExIExoubpZDLo5nUNBl28"
                  alt="user" />
              </div>
              <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0KWqTo_injNkK5BBBd6_2ETeUi6XdW1hrnQ&s"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/C4D03AQEEIoznn5RBHA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1646850323590?e=2147483647&v=beta&t=gm0twoJswxn8cssZUJhAZz_VuT2nOxoBQiMMr1J1Si4"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/D5603AQE1w9B7ybQ0nA/profile-displayphoto-scale_400_400/B56Z27wLqgHEAg-/0/1776971466548?e=2147483647&v=beta&t=gdTPhl9CpWzoX5sRTGdW1vrxXlJrxrMiLAfMuj2KcMc"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/D5603AQHNm1cCQdHp4w/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1731869249888?e=2147483647&v=beta&t=kqhCjnRoGUg-GnEFk1ca9-Ie9snBOLvKMw02s2pQZFU"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwme89cM8YZvHcybGrZl_Obd9U9p5QabozJQ&s"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://pbs.twimg.com/profile_images/1844429783637110799/a94PqgW7.jpg"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://blog-pixomatic.s3.appcnt.com/image/22/01/26/61f166e1377d4/_orig/pixomatic_1572877223091.png"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/D5603AQE-eJghw8LKjg/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1719332952332?e=2147483647&v=beta&t=Iv3Mar5OR3DvFQOfyv2qbqK16vlEG1TLHYdVtvbTG9M"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://www.vmcdn.ca/f/files/localprofile/import/2023_08_image-3.png"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://www.salesforce.com/blog/wp-content/uploads/sites/2/2020/10/Marie_Rosecrans_Salesforce1-1-e1623432465949.jpg?w=500"
                  alt="user" />
              </div>
               <div className="col-lg-3">
                <img
                  className="w-100 p-2"
                  src="https://media.licdn.com/dms/image/v2/C4E03AQEsO2rgdvRtzA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1649772665776?e=2147483647&v=beta&t=yX4SUGm9s70fHWN7G9YadjeXVfWUqw1h-dWqEXbY5JY"
                  alt="user" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Home
