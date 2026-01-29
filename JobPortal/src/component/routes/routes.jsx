import { createBrowserRouter } from "react-router-dom";
import Register from "../register/Register";
import Login from "../login/Login";
import VerifyOtp from "../register/VerifyOtp";

const routes = createBrowserRouter(
    [
        {
            path:"/login",
            element:<Login></Login>
        },
        {
            path:"/",
            element:<Register></Register>
        },{
            path:"/verify-otp",
            element:<VerifyOtp></VerifyOtp>
        }
    ]
)
export default routes