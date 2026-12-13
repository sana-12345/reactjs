import UserAdd from "./UserAdd"
import UserList from "./UserList"
import {Routes,Route} from 'react-router'
import {NavLink} from 'react-router'
import './header.css'
import UserEdit from "./UserEdit"
function App() {
    return (
      <>
      <ul className="ul-list">
        <li>
          <NavLink to='/'>Home</NavLink>
        </li>
        <li>
          <NavLink to='/add'>Add User</NavLink>
        </li>
      </ul>
      <Routes>
      <Route path="/" element={<UserList/>}/>
      <Route path="/add" element={<UserAdd/>}/>
      <Route path="/edit/:id" element={<UserEdit/>}/>
      </Routes>
  
      </>
    )
}
export default App
