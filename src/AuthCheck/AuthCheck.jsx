import { useLocation , Navigate } from "react-router";

export default function AuthCheck({children}) {
    
         const isAuthenticate = false;
            const location = useLocation();  

            if (!isAuthenticate) {
                return <Navigate to='/auth/login' state={
                    {
                        from: location
                    }
                } />
            }
            return children

    
}