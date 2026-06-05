function ViewStudent({ students, setStudents }) {
  const handleDeleteStudent = (studentId) => {
    setStudents((prev) => prev.filter((student) => student.id != studentId));

    fetch("http://localhost:8080/api/students", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id: studentId }),
    })
      .then((res) => {
        if (!res.ok) {
          // If it failed, reload the original list back
          fetch("http://localhost:8080/api/students")
            .then((data) => data.json())
            .then((data) => setStudents(data));
        }
      })
      .catch(() => {
        // On error, reload the original list back
        fetch("http://localhost:8080/api/students")
          .then((data) => data.json())
          .then((data) => setStudents(data));
      });
  };

  const calculateClassAverage = () => {
    if (students.length === 0) {
      return 0;
    }

    let total = 0;

    students.forEach((student) => {
      total += Number(student.grade);
    });
    let average = total / students.length;

    return average.toFixed(1);
  };

  const classStudentAmount = () => {
    return students.length;
  };

  return (
    <div className="relative min-h-full">
      {/* HERO SECTION */}
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-[4fr_1fr]">
        <div className="border border-slate-200 bg-[#4338CA] p-8 shadow-sm md:rounded-xl">
          <span className="text-2xl font-bold text-white md:text-6xl">
            Welcome back, Professor Ven
          </span>
          <p className="mt-2 font-semibold text-white">
            This is the view list for your {classStudentAmount()} students
            enrolled this semester. Keep up the great mentorship!
          </p>
        </div>
        <div className="flex flex-col border border-slate-200 p-8 shadow-sm md:rounded-xl">
          <span className="font-semibold text-[#767680] uppercase">
            Class Average GPA
          </span>
          <span className="text-6xl font-bold text-[#4338CA]">
            {calculateClassAverage()}%
          </span>
        </div>
      </div>

      {/* WHERE THE ACTUAL LIST OF STUDENTS GO */}
      <div className="mt-10 flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="grid grid-cols-4 bg-[#E3DFFF] px-8 py-4">
          {["Student Name", "Student ID", "Student Grade", "Actions"].map(
            (header) => (
              <span
                key={header}
                className="text-xs font-bold tracking-wider text-[#767680] uppercase"
              >
                {header}
              </span>
            ),
          )}
        </div>

        <div className="flex h-full max-h-120 scrollbar-thin scrollbar-thumb-[#4338CA] flex-col divide-y divide-slate-100 overflow-y-auto scroll-smooth">
          {students.map((student) => (
            <div
              key={student.id || student._id}
              className="grid grid-cols-4 items-center px-8 py-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              <span className="font-semibold text-[#1E293B]">
                {student.name}
              </span>
              <span className="font-semibold text-[#1E293B]">
                #{student.id}
              </span>
              <span>{student.grade}</span>

              <div>
                <button
                  onClick={() => handleDeleteStudent(student.id)}
                  className="cursor-pointer font-bold text-[#4338CA] hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          {students.length === 0 && (
            <p className="py-10 text-center font-medium text-slate-400">
              No students found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewStudent;
