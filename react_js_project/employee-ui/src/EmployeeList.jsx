import { useState } from "react";
import "./EmployeeList.css";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [salary, setSalary] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setEmployees((current) => [
      ...current,
      { id: id.trim(), name: name.trim(), salary },
    ]);
    setId("");
    setName("");
    setSalary("");
  }

  return (
    <section className="employee-list">
      <h2>Employee List</h2>
      <form className="employee-form" onSubmit={handleSubmit}>
        <label>
          ID
          <input
            type="text"
            value={id}
            onChange={(event) => setId(event.target.value)}
            pattern=".*\S.*"
            title="Enter an ID that is not blank."
            required
          />
        </label>
        <label>
          Name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            pattern=".*\S.*"
            title="Enter a name that is not blank."
            required
          />
        </label>
        <label>
          Salary
          <input
            type="number"
            min="0"
            step="any"
            value={salary}
            onChange={(event) => setSalary(event.target.value)}
            required
          />
        </label>
        <button type="submit">Add Employee</button>
      </form>

      <div className="employee-table">
        <table>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Salary</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee, index) => (
              <tr key={index}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.salary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {employees.length === 0 && <p>No employees added yet.</p>}
    </section>
  );
}

export default EmployeeList;
