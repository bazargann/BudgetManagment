import { useState } from "react";
import { Link, Outlet } from "react-router-dom";

function AdminPanel() {
  const [IsEvent, setIsEvent] = useState(false);
  const [IsUsers, setIsUsers] = useState(false);
  const [IsAllocation, setIsAllocation] = useState(false);
  const [IsQuota , setIsQuota] = useState (false);

  const handlerEvent = () => {
    setIsEvent(!IsEvent);
  };

  const handlerIsAllocation = () => {
    setIsAllocation(!IsAllocation);
  };

  const handlerUsers = () => {
    setIsUsers(!IsUsers);
  };


  const handlerQuota = () => {
      setIsQuota(!IsQuota)
  }



  return (

    <div className="d-flex min-vh-100 bg-white">
      <aside className="bg-black text-white p-3" style={{ width: "230px" }}>

        <section className="profile bg-dark w-100 h-30 ">
          <span>logo</span>
          <h2>سامانه رویداد</h2>
        </section>


        <nav className="nav flex-column">

          <ul>
            <li className="nav-item list-unstyled p-0 m-0 ">
              <Link to="/dashboard" className="btn btn-outline-light mb-3 w-100 text-start">
                داشبورد
              </Link>

            </li>


            {/* سهمیه */}
            
            <li className="nav-item list-unstyled p-0 m-0">
              <button className="btn btn-outline-light mb-3 w-100 text-start" onClick={handlerQuota}>
                سهمیه
              </button>

              {IsQuota && (
                <ul className="list-unstyled p-2">
                  <li className="py-1">
                      <Link to="/AddQuota" className="text-decoration-none text-white">افزودن سهمیه</Link>
                  </li>
                  
                  <li className="py-1 pb-3">
                      <Link to="/AllocationQuotaList" className="text-decoration-none text-white">لیست سهمیه ها</Link>
                  </li>
                  
                </ul>
              )}
            </li>




            {/* رویداد */}


            <li className="nav-item list-unstyled p-0 m-0">
              <button className="btn btn-outline-light mb-3 w-100 text-start" onClick={handlerEvent}>
                رویداد
              </button>

              {IsEvent && (
                <ul className="list-unstyled p-2">
                  <li className="py-1">
                      <Link to="/AddEvent" className="text-decoration-none text-white">افزودن رویداد</Link>
                  </li>
                  
                  <li className="py-1 pb-3">
                      <Link to="/EventList" className="text-decoration-none text-white">لیست رویدادها</Link>
                  </li>
                  
                </ul>
              )}
            </li>


            {/* تخصیص */}
            <li className="nav-item list-unstyled p-0 m-0">
              <button className="btn btn-outline-light mb-3 w-100 text-start" onClick={handlerIsAllocation}>
                تخصیص
              </button>

              {IsAllocation && (
                <ul className="list-unstyled p-2">
                  <li className="py-1">
                      <Link to="/QuotaAssign" className="text-decoration-none text-white">تخصیص</Link>
                  </li>
                  
                  <li className="py-1 pb-3">
                      <Link to="/QuotaList" className="text-decoration-none text-white">لیست تخصیص ها</Link>
                  </li>
                  
                </ul>
              )}
            </li>


            <li className="nav-item list-unstyled p-0 m-0">

              <button className="btn btn-outline-light mb-3 w-100 text-start" onClick={handlerUsers}>
                کاربران
              </button>
              {IsUsers && (
                <ul className="list-unstyled p-2">
                  
                  <li className="py-1 ">
                    <Link to="/AddUser" className="text-decoration-none text-white">افزودن کاربر</Link>
                  </li>
                  <li className="py-1 pb-3 ">
                    <Link to="/UserList" className="text-decoration-none text-white">لیست کاربران</Link>
                  </li>
                </ul>
              )}
            </li>


            <li className="nav-item list-unstyled p-0 m-0 ">
              <Link to="/login" className="btn btn-outline-light mb-3 w-100 text-start">
                خروج
              </Link>

            </li>

          </ul>

        </nav>
      </aside>

      {/* بالای صفحه */}

      <div className="flex-grow-1">
        <header className="bg-white border-bottom border-success border-3 p-3" style={{ height: "64px" }}>

        </header>
        {/* محتوا */}
        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminPanel;
