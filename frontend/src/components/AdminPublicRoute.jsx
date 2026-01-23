import {Navigate} from "react-router-dom";
import {useSelector}  from "react-redux";

const AdminPublicRoute = ({children})=>{
    const {adminToken} = useSelector((state)=>state.auth);

    if(adminToken){
        return <Navigate to="/admin" replace />
    };

    return children
};

export default AdminPublicRoute;