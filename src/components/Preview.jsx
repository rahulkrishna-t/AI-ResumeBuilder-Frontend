import React from 'react'
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';


function Preview({ userData }) {
  console.log(userData);

  return (
    <>
      <div className="container w-100">

        <h2>{userData.fullName}</h2>
        <h4>{userData.jobTitle}</h4>
        <p>Phone : {userData.contact}</p>
        <p>Email : {userData.email}</p>
        <p>LinkedIn Link : {userData.linkedin}</p>
        <p>GitHub Link : {userData.github}</p>
        <p>Location : {userData.location}</p>
        <Divider>Professional Summary</Divider>
        <p>{userData.summary}</p>
        <Divider>Technical Skills</Divider>
        {
          userData?.skills?.map((skill) => (
            <span key={skill}>
              <Button variant="text">{skill}</Button>
            </span>
          ))
        }

        <Divider>Education</Divider>
        <p>Bachelor's Degree in {userData.degree}</p>
        <p>University/College Name : {userData.university}</p>
        <p>Year of Graduation : {userData.passout}</p>
      </div>
    </>
  )
}

export default Preview
