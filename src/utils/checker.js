import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router"
import auth from "../appwrite/auth"
import { login, logout } from "../store/authSlice"

export default function checker(){
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        auth.getCurrentUser()
            .then((userData) => {
                if(userData){
                    dispatch(login({
                        $id: userData.$id, 
                        name: userData.name, 
                        email: userData.email
                    }))
                    navigate('/home')
                }
                else    dispatch(logout())
            })
    })
}