import { useState } from "react";
import axios from "axios";

export const AddUser = () => {
    const [FirstName, setFirstName] = useState("");
    const [LastName, setLastName] = useState("");
    const [NationalID, setNationalID] = useState("");
    const [PhoneNumber, setPhoneNumber] = useState("");
    const [Email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("user");

    const user = {
        FirstName: FirstName,
        LastName: LastName,
        NationalID: NationalID,
        PhoneNumber: PhoneNumber,
        Email: Email,
        password: password,
        role: role,
    }

    const restUser = () => {
        setFirstName("");
        setLastName("");
        setNationalID("");
        setPhoneNumber("");
        setEmail("");
        setPassword("");
        setRole("user");
    }


    const formHandler = async (e) => {
        e.preventDefault();
        await axios.post("http://localhost:3001/users", user);
        restUser();
    };





    return (
        <div>
            <form style={{ maxWidth: "400px" }} className="mx-auto mt-5" onSubmit={formHandler}>
                <h3>افزودن کاربر</h3>
                <input type="text" className="form-control mb-3" placeholder="نام" value={FirstName} onChange={(e) => setFirstName(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="نام خانوادگی" value={LastName} onChange={(e) => setLastName(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="کد ملی" value={NationalID} onChange={(e) => setNationalID(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="شماره تماس" value={PhoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="ایمیل" value={Email} onChange={(e) => setEmail(e.target.value)} />
                <input type="password" className="form-control mb-3" placeholder="پسورد" value={password} onChange={(e) => setPassword(e.target.value)} />
                <select className="form-select mb-3" aria-label="Default select example" onChange={(e) => setRole(e.target.value)} value={role}>
                    <option value="user">کاربر</option>
                    <option value="admin">مدیر</option>
                </select>

                <button type="submit" className="btn btn-success w-100">ثبت</button>
            </form>
        </div>
    )
}