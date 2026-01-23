import {Navigate} from "react-router-dom";
import {useSelector,useDispatch} from "react-redux";
import { adminLogout } from "../features/auth/authSlice";

const AdminProtectedRoute = ({children})=>{
    const {adminToken, user} = useSelector((state)=>state.auth);
    const dispatch = useDispatch();

    if(!adminToken){
        return <Navigate to='/admin/login' replace />
    }
     
    if(!user || user.role !== "admin"){
        dispatch(adminLogout());
        return <Navigate to='/admin/login' />
    };

    return children
};

export default AdminProtectedRoute;