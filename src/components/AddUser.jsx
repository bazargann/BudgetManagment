import { useState } from "react";

export const AddUser = () => {
    const [FirstName , setFirstName] = useState("");
    const [LastName , setLastName] = useState("");
    const [NationalID , setNationalID] = useState("");
    const [PhoneNumber , setPhoneNumber] = useState("");
    const [Email , setEmail] = useState("");
    const [password , setPassword]= useState(""); 

    const user = {
        FirstName : FirstName,
        LastName : LastName,
        NationalID : NationalID,
        PhoneNumber : PhoneNumber,
        Email : Email,
        password : password,
    }
    
    const restUser = () => {
        setFirstName("");
        setLastName("");
        setNationalID("");
        setPhoneNumber("");
        setEmail("");
        setpassword("");
    }
    

    const formhandler = (e) => {
        e.preventDefault();
        console.log(user);
        restUser();
    }


    return (
        <div>
            <h3>افزودن کاربر</h3>

            <form style={{ maxWidth: "400px" }} className="" onSubmit={formhandler}>
                <input type="text" className="form-control mb-3" placeholder="نام" value={FirstName} onChange={(e) => setFirstName(e.target.value)}/>
                <input type="text" className="form-control mb-3" placeholder="نام خانوادگی" value={LastName} onChange={(e) => setLastName(e.target.value)} />
                <input type="text" className="form-control mb-3" placeholder="کد ملی" value={NationalID} onChange={(e) => setNationalID(e.target.value)}/>
                <input type="text" className="form-control mb-3" placeholder="شماره تماس" value={PhoneNumber} onChange={(e) => setPhoneNumber(e.target.value)}/>
                <input type="text" className="form-control mb-3" placeholder="ایمیل" value={Email} onChange={(e) => setEmail(e.target.value)}/>
                <input type="password" className="form-control mb-3" placeholder="پسورد" value={password} onChange={(e) => setPassword(e.target.value)}/>

        
                <button type="submit" className="btn btn-success">ثبت</button>
            </form>
        </div>
    )
}