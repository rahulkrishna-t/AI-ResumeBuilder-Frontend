import React, { useState } from 'react'
import { FaFileDownload } from 'react-icons/fa';
import { FaBackward } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';
import Preview from '../components/Preview';
import Edit from '../components/Edit';
import { useEffect } from 'react';
import { getAParticularResumeAPI } from '../service/allAPI';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function ViewResume() {
    const [userData, setUserData] = useState({})
    const { id } = useParams()
    console.log(id);

    const getAResume = async () => {
        try {

            const result = await getAParticularResumeAPI(id)
            console.log(result);
            console.log(result.data);
            setUserData(result.data)
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        getAResume()
    }, [id])

    const downloadPDF = async () => {
        const input = document.getElementById("result") // to get the id
        const canvas = await html2canvas(input, { scale: 2 }) // convert the selected html to canvas (screenshot)
        const imgData = canvas.toDataURL("image/png") // convert canvas into image url

        // pdf
        const pdf = new jsPDF("p", "mm", "a4")
        const pdfWidth = pdf.internal.pageSize.getWidth()
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width
        pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfHeight)
        pdf.save("Resume.pdf")
    }

    return (
        <>
            <div className="container">
                <div className="row my-3">
                    <div className="col-lg-2"></div>
                    <div className="col-lg-8">
                        <div className="d-flex justify-content-center align-content-center gap-5">
                            <button onClick={downloadPDF} className="btn fs-3 me-2"><FaFileDownload /></button>
                            <Edit userData={userData} setUserData={setUserData} />
                            <Link to={"/form"} className='btn fs-2 me-2'><FaBackward /></Link>
                        </div>
                        <div id='result' className="mt-5"><Preview userData={userData} /></div>
                    </div>
                    <div className="col-lg-2"></div>
                </div>
            </div>
        </>
    )
}

export default ViewResume
