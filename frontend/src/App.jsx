import { useState, useEffect } from "react";

// components
import Navigationbar from "./components/Navigationbar";
import AddStudentModal from "./components/AddStudentModal";

// tabs
import ViewStudent from "./tabs/ViewStudent";

function App() {
  const [addModalState, setAddModalState] = useState(false);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/students")
      .then((data) => data.json())
      .then((data) => setStudents(data))
      .catch((error) => console.error("Error fectching data:", error));
  }, []);

  return (
    <div className="min-h-screen">
      <Navigationbar
        addModalState={addModalState}
        setAddModalState={setAddModalState}
      />
      <main className="relative min-h-screen pt-24 md:px-30 lg:px-50">
        <AddStudentModal
          students={students}
          setStudents={setStudents}
          addModalState={addModalState}
          setAddModalState={setAddModalState}
        />
        <ViewStudent students={students} setStudents={setStudents} />
      </main>
    </div>
  );
}

export default App;
