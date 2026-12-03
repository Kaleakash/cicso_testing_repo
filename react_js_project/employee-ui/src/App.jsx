import Footer from "./Footer";
import Header from "./Header";
import Employee from "./Employee"
import EmployeeList from "./EmployeeList";
import UserComponent from "./UserComponent";
function App() {
  return (
    <div>
      <Header></Header>
      <h1>Welcome to the Employee UI</h1>
      <Employee></Employee>
      <EmployeeList></EmployeeList>
      <UserComponent></UserComponent>
      <Footer></Footer>
    </div>
  );
}
export default App;