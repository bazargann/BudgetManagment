import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";




function Login() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const loginHandler = async (e) => {

    e.preventDefault();


    const response = await axios.get("http://localhost:3001/users");

    const foundUser = response.data.find((user) => {
      return user.NationalID === username && user.password === password;

    });

    if (foundUser) {
      

      const loggedUser = {
        id: foundUser.id,
        FirstName: foundUser.FirstName,
        LastName: foundUser.LastName,
        role: foundUser.role
      }

      localStorage.setItem("loggedUser", JSON.stringify(loggedUser));
      navigate("/dashboard");

    } else {
      setMessage("نام کاربری یا رمز عبور اشتباه است")
    }

  };


  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-black p-3">

      <form className="card border-success shadow p-4 w-100" style={{ maxWidth: "360px" }} onSubmit={loginHandler}>
        <h3 className="text-center text-success mb-4">ورود | ثبت نام</h3>

        <input type="text" className="form-control mb-3" placeholder="نام کاربری" value={username} onChange={(e) => setUserName(e.target.value)}/>
        <input type="password" className="form-control mb-3" placeholder="رمز عبور" value={password} onChange={(e) => setPassword(e.target.value)}/>

        <button type="submit" className="btn btn-success">ورود</button>
        <p className="text-danger">{message}</p>
      </form>
    </div>
  );
}

export default Login;
