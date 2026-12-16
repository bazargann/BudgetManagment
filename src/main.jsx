import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.rtl.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Login";
import AdminPanel from "./AdminPanel";
import { Dashboard } from "./components/Dashboard";
import { QuotaAssign } from "./components/QuotaAssign";
import { QuotaList } from "./components/QuotaList";
import { AddUser } from "./components/AddUser";
import {UserList} from "./components/UserList";
import { AddEvent } from "./components/AddEvent";
import { EventList } from "./components/EventList";
import { AddQuota } from "./components/AddQuota";
import { AllocationQuotaList } from "./AllocationQuotaList";


document.documentElement.dir = "rtl";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<AdminPanel />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="QuotaAssign" element={<QuotaAssign />} />
                <Route path="QuotaList" element={<QuotaList />} />
                <Route path="AddUser" element={<AddUser />} />
                <Route path="UserList" element={<UserList />} />
                <Route path="AddEvent" element={<AddEvent />} />
                <Route path="EventList" element={<EventList />} />
                <Route path="AddQuota" element={<AddQuota />} />
                <Route path="AllocationQuotaList" element={<AllocationQuotaList />}/>
                <Route path="*" element={<h1>صفحه مورد نظر یافت نشد</h1>} />
            </Route>

            <Route path="/login" element={<Login />} />
        </Routes>
    </BrowserRouter>
);
