import logo from "../../assets/images/Login.png";

function Header() {
  return (

    <nav className="px-10 flex  justify-between item-center bg-blue-600  text-3xl text-white font-semibold">
      <img src={logo} className="w-20" alt="" />
      <h1>Admin Dashboard</h1>
      <button>Logout</button>
    </nav>
  )
}


export default Header;