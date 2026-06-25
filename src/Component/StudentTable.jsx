
const StudentTable = ({students,deleteStudent}) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md mb-6 w-[600px] ">
        <div className="flex justify-between text-2xl font-bold">
            <h1>Student</h1>
            <span>Total:{students.length}</span>
        </div>
        <table className="w-full border-collapse">
            <thead>
                <tr className="bg-gray-100 text-left  border-b-2">
                    <th className="p-3">ID</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">RegNumber</th>
                    <th className="p-3">Course</th>
                    <th className="p-3">Action</th>
                </tr>
            </thead>
            <tbody>
                {students.map((student)=>(
                    <tr key={student.id} className=" border-b-1">
                        <td className="p-3">{student.id}</td>
                        <td className="p-3">{student.name}</td>
                        <td className="p-3">{student.regNo}</td>
                        <td className="p-3">{student.course}</td>
                        <td className="p-3">
                            <button
                            onClick={() => deleteStudent && deleteStudent(student.id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                            >Delete</button>
                        </td>

                    </tr>
                ))}
            </tbody>
        </table>
      
    </div>
  )
}

export default StudentTable
