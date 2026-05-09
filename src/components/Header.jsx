import { LogOut } from "lucide-react"
import auth from "../appwrite/auth"
import { useDispatch } from "react-redux"
import { logout } from "../store/authSlice"
import { useNavigate } from "react-router"

export default function Header(){
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const logoutHandler = () => {
        auth.logoutAccount()
            .then(() => {
                dispatch(logout())
            })
    }

    return (
        <header className="h-24 px-8 lg:px-14 flex items-center justify-between bg-[#F7F6F2]/80 backdrop-blur-xl">
            <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#B8D8BE] flex items-center justify-center shadow-sm">
                    <span className="text-xl">✦</span>
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-[#342D29]">
                    Journal
                </h1>
            </div>

            <button className="w-12 h-12 rounded-full bg-white border border-[#E6E0DA] flex items-center justify-center text-[#655D58] shadow-sm hover:bg-[#EEF6EF] transition"
                onClick={logoutHandler}>
                <LogOut size={20} strokeWidth={2} />
            </button>
        </header>
    )
}
