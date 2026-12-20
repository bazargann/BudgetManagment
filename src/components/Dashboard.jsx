import axios from "axios";
import { useEffect, useState } from "react"

export const Dashboard = () => {


    const [TotalEvent, setTotalEvent] = useState([]);
    const [TotalUsers, setTotalUsers] = useState([]);
    const [TotalAllocation, setAllocation] = useState([]);
    const [TotalQuota, setTotalQuota] = useState([]);



    useEffect(() => {
        const fetchEvent = async () => {
            const response = await axios.get("http://localhost:3001/events")
            setTotalEvent(response.data)
        }
        fetchEvent();

        const fetchUsers = async () => {
            const response = await axios.get("http://localhost:3001/users")
            setTotalUsers(response.data)
        }
        fetchUsers();


        const fetchAllocation = async () => {
            const response = await axios.get("http://localhost:3001/allocations")
            setAllocation(response.data)
        }
            fetchAllocation();

        const fetchQuota = async () => {
            const response = await axios.get("http://localhost:3001/quotas")
            setTotalQuota(response.data)
        }
            fetchQuota();

    }, []);


    let Quota = 0;
    TotalQuota.forEach((item) => {
        Quota = Quota + item.value;
    });


    return (
        <>
            <h1 className="text-center mt-5">داشبورد</h1>
            <div className="row mt-4">
                <div className="col-md-3">
                    <div className="card text-center border-success">
                        <div className="card-body">
                            <h6 className="card-title">تعداد رویدادها</h6>
                            <h2 className="text-success">{TotalEvent.length}</h2>
                        </div>
                    </div>
                </div>


                <div className="col-md-3">
                    <div className="card text-center border-warning">
                        <div className="card-body">
                            <h6 className="card-title">تعداد کاربران</h6>
                            <h2 className="text-warning">{TotalUsers.length}</h2>
                        </div>
                    </div>
                </div>


               <div className="col-md-3">
                    <div className="card text-center border-info">
                        <div className="card-body">
                            <h6 className="card-title">تعداد تخصیص ها</h6>
                            <h2 className="text-info">{TotalAllocation.length}</h2>
                        </div>
                    </div>
                </div>

             <div className="col-md-3">
                    <div className="card text-center border-danger">
                        <div className="card-body">
                            <h6 className="card-title">جمع سهمیه ها</h6>
                            <h2 className="text-danger">{Quota}</h2>
                        </div>
                    </div>
                </div>

            </div>

        </>



    )
} 