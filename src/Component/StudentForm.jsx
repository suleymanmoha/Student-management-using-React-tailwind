import { useState } from "react"

const StudentForm = ({addStudent}) => {
    const [name,setName] = useState("");
    const [regNo,setRegno] = useState("");
    const [course,setCourse] = useState("");
    const handleSubmit = ()=>{
        if(!name || ! regNo || !course) return;
        addStudent(name,regNo,course);

        setName("");
        setRegno("");
        setCourse("");
    }

  return (
    <div className=" p-6 bg-white rounded-lg shadow-md mb-6 w-[600px]">
        <h1 className="text-2xl font-bold mb-4">Add student</h1>
        <div className="grid grid-cols-1 gap-4">
            <input
            type="text"
            value={name}
            onChange={(e)=> setName(e.target.value)}
            placeholder="Enter  your name"
            className="p-2 border rounded-md "
            />
             <input
            type="text"
            value={regNo}
            onChange={(e)=> setRegno(e.target.value)}
            placeholder=" Enter your regNumber"
            className="p-2 border rounded-md"
            />
             <input
            type="text"
            value={course}
            onChange={(e)=> setCourse(e.target.value)}
            placeholder=" Enter your course"
            className="p-2 border rounded-md"
            />
            <button
            onClick={handleSubmit}
            className="bg-blue-400 rounded-lg mt-4 py-2 px-4">Add Student</button>
        </div>
      
    </div>
  )
}

export default StudentForm
