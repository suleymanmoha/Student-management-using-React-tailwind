import { useState,useEffect } from "react";
import SearchBar from "./Component/SearchBar";
import StudentForm from "./Component/StudentForm";
import StudentTable from "./Component/StudentTable";


function App(){
  const [students,setStudent] = useState(()=>{
    const savedStudent= localStorage.getItem("students");
    return savedStudent?JSON.parse(savedStudent):[];
});
useEffect ( ()=>{
  localStorage.setItem("students",JSON.stringify(students));

},[students]);
  const [filteredStudent,setFIlteredStudent] = useState(students)
  const addStudent = (name, regNo, course)=>{
    const newId=students.length>0 ? students[students.length-1].id+1:1
    const newStudent= {
      id: newId,
      name,
      regNo,
      course
    };
    const updatedStudent =[...students,newStudent];
    setStudent(updatedStudent);
    setFIlteredStudent(updatedStudent);

  }
  const deleteStudent = (id)=>{
    const updatedStudent = students.filter(student=>student.id !==id);
    setStudent(updatedStudent);
    setFIlteredStudent(updatedStudent);
  }
  const handleSearch = (regno)=>{
    if(!regno){
      setFIlteredStudent(students)
    return;
    }
    const result = students.filter((student) =>
      student.regNo.toString().toLowerCase().includes(regno.toLowerCase())
    );
    setFIlteredStudent(result);
  }
  return(
    <div className="min-h-screen bg-cyan-100 p-6 flex flex-cols justify-center ">
      <div className="max-w-6xl mx-auto p-4 ">
        <h1 className="text-4xl font-bold text-center mb-8">
          Student Management System
        </h1>

      <StudentForm addStudent={addStudent}/>
      <SearchBar onSearch={handleSearch}/>
      <StudentTable
        students={filteredStudent}
        deleteStudent={deleteStudent}         
      />
    </div>
    </div>

  );
}
export default App;