import { useState } from "react";

function AddStudentModal({
  students,
  setStudents,
  addModalState,
  setAddModalState,
}) {
  const [studentName, setStudentName] = useState("");
  const [studentGrade, setStudentGrade] = useState("");

  if (!addModalState) return null;

  const handleAddStudent = () => {
    fetch("http://localhost:8080/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        studentName: studentName,
        studentGrade: studentGrade,
      }),
    })
      .then((data) => data.json())
      .then((data) => {
        console.log(data);
        setStudents(data);
        setAddModalState(false);
      })
      .catch((error) => console.error("Error adding student:", error));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#F5F3FF]/10 backdrop-blur-sm"
      onClick={() => setAddModalState(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="over-hidden w-full max-w-md transform rounded-md bg-white p-6 shadow-md"
      >
        <span className="text-4xl font-bold text-[#4338CA]">Add Student</span>
        <hr className="border-slate-200" />
        <ul className="mt-5 flex flex-col gap-2">
          <li className="flex flex-col-reverse">
            <input
              className="box-border border border-solid border-slate-200 px-2 py-2 outline-none"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              type="text"
              placeholder="Enter student full name"
            />
            <label className="font-semibold text-[#767680]">Name</label>
          </li>
          <li className="flex flex-col-reverse">
            <input
              className="box-border w-full border border-solid border-slate-200 px-2 py-2 outline-none"
              value={studentGrade}
              onChange={(e) => setStudentGrade(e.target.value)}
              type="text"
              placeholder="Enter student grade"
            />
            <label className="font-semibold text-[#767680]">Grade</label>
          </li>
          <li className="mt-5 flex flex-col-reverse">
            <button
              onClick={handleAddStudent}
              className="box-border cursor-pointer bg-[#4338CA] px-2 py-2 font-semibold text-white transition-all ease-out hover:bg-[#1E293B]"
            >
              Confirm
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AddStudentModal;
