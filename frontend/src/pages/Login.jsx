import {useState,useEffect} from "react";
import API from "../services/api";
import { useDispatch } from "react-redux";
import { userLoginSuccess } from "../features/auth/authSlice";
import { useNavigate,Link } from "react-router-dom";
import "../App.css";

const Login = ()=>{
    const [form,setForm] = useState({email:"",password:""});
    const [error,setError]= useState("");
    const [isLoading,setIsLoading]=useState(false);
    const [validationErrors,setValidationError] = useState({
        email:"",
        password:""
    });

    const [touched,setTouched] = useState({
        email:false,
        password:false
    })

    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(()=>{
        const errors = {}

        if(touched.email){
            if(!form.email){
                errors.email = "Email is required"
            }else if(!/\S+@\S+\.\S+/.test(form.email)){
                errors.email = "Email is invalid"
            }else{
                errors.email = ""
            }
        }

        if(touched.password){
            if(!form.password){
                errors.password = "Password is required"
            }else if(form.password.length<6){
                errors.password ="Password must be at least 6 charecters"
            }else{
                errors.password = ""
            }
        };
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setValidationError(errors)
    },[form,touched]);

    const handleBlur = (field)=>{
        setTouched({
            ...touched,
            [field]:true
        })
    };

    const handleSubmit = async (e)=>{
        e.preventDefault();

        if(validationErrors.email || validationErrors.password){
            return
        };

        setIsLoading(true)
        setError("")

        try{
            const res = await API.post("/auth/login",form)
            dispatch(userLoginSuccess(res.data));
            navigate("/",{replace:true})
        }catch(error){
            if(error.response && error.response.status ===401 ){
                setError("Invalid email or password")
            }else{
                setError("Something went wrong. Please try again later.")
            }
            setIsLoading(false)
        }
    };

    return (
        <div className="user-login-container">
            <div className="user-login-card" >
                <div className="user-login-header">
                    <h1>Welcome Back</h1>
                    <p>Sign in to continue to your account</p>
                </div>

                {error && (
                    <div className="user-error-message">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="12" y1="8" x2="12" y2="12"></line>
                            <line x1="12" y1="16" x2="12.01" y2="16"></line>
                        </svg>
                        <span>{error}</span>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="user-login-form">
                    <div className="user-form-group" >
                        <label htmlFor="email" >Email Adress</label>
                        <input 
                        id = "email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onBlur={()=>handleBlur("email")}
                        onChange={(e)=>setForm({...form,email:e.target.value})}
                        className={validationErrors.email && touched.email ? 'input-error' : ''}
                        required 
                         />
                        {touched.email && validationErrors.email && (
                            <div className="validation-message">{validationErrors.email}</div>
                        )}
                    </div>

                    <div className="user-form-group">
                        <label htmlFor="password">Password</label>
                        <input 
                            id="password"
                            type="password" 
                            placeholder="Enter your password" 
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            onBlur={() => handleBlur('password')}
                            className={validationErrors.password && touched.password ? 'input-error' : ''}
                            required 
                        />
                        {touched.password && validationErrors.password && (
                            <div className="validation-message">{validationErrors.password}</div>
                        )}
                    </div>
                        
                     <button 
                        type="submit"
                        className="user-login-button"
                        disabled={isLoading || validationErrors.email || validationErrors.password}
                     >
                        {isLoading ? 'Signing in...' : 'Sign In'}
                    </button>   
                </form>                

                <div className="user-login-footer">
                    <p>Don't have an account? <Link to="/register">Sign up</Link></p>
                </div>

            </div>

        </div>
    )

}

export default Login;