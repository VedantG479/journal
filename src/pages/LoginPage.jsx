import { Link, useNavigate } from 'react-router'
import signing from '../assets/signing.png'
import { useId, useState } from 'react'
import { useDispatch } from 'react-redux'
import auth from '../appwrite/auth'
import { login } from '../store/authSlice'
import checker from '../utils/checker'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const emailId = useId()
    const passwordId = useId()

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const loginHandler = () => {
        if(!email.trim() || !password.trim())   return

        auth.loginAccount(email, password)
            .then(() => {
                auth.getCurrentUser()
                    .then((userData) => {
                        if(userData)    dispatch(login({
                            $id: userData.$id, 
                            name: userData.name, 
                            email: userData.email
                        }))
                        navigate('/home')
                    })
            })
            .catch((error) => {
                console.log('error logging in account: ', error)
            })
            .finally(() => {
                setEmail('')
                setPassword('')
            })
    }

    checker()

    return (
        <section className="min-h-screen bg-[#F7F6F2] flex overflow-hidden">
            <div className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-20 py-12">
                <div className="w-full max-w-xl">
                    <div className="flex items-center gap-3 mb-14">
                        <div className="w-11 h-11 rounded-full bg-[#B8D8BE] flex items-center justify-center shadow-sm">
                            <span className="text-xl">✦</span>
                        </div>

                        <h1 className="text-2xl font-semibold text-[#3A312D] tracking-tight">Journal</h1>
                    </div>

                    <div className="mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F1E8] text-[#5D735F] text-sm mb-6">
                            🌿 Welcome back
                        </div>

                        <h2 className="text-5xl leading-[1.05] font-semibold tracking-tight text-[#2F2926]">
                            Continue your
                            <span className="text-[#8EB497]"> mindful </span>
                            journey.
                        </h2>

                        <p className="mt-5 text-lg leading-8 text-[#6C6561] max-w-lg">
                            Your thoughts are waiting for you. Reflect, breathe, and write again.
                        </p>
                    </div>

                    <form className="space-y-3" onSubmit={(e) => {
                        e.preventDefault()
                        loginHandler()
                    }}>
                        <div className="bg-white/70 backdrop-blur-xl border border-[#E7E1DB] rounded-[25px] px-6 py-3 shadow-sm">
                            <label className="text-sm text-[#847D78] block mb-2" htmlFor={emailId}>
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                id={emailId}
                                autoComplete='on'
                                className="w-full bg-transparent outline-none text-[#2F2926] text-sm placeholder:text-[#B5AEA9]"
                            />
                        </div>

                        <div className="bg-white/70 backdrop-blur-xl border border-[#E7E1DB] rounded-[25px] px-6 py-3 shadow-sm">
                            <div className="flex items-center justify-between mb-2">
                                <label className="text-sm text-[#847D78]" htmlFor={passwordId}>
                                    Password
                                </label>

                                <button
                                    type="button"
                                    className="text-sm text-[#7F9E84] hover:text-[#5E7D63] transition">
                                    Forgot?
                                </button>
                            </div>

                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                id={passwordId}
                                autoComplete='on'
                                className="w-full bg-transparent outline-none text-[#2F2926] text-sm placeholder:text-[#B5AEA9]"
                            />
                        </div>

                        <button className="w-full mt-8 py-5 rounded-full bg-[#B8D8BE] text-[#2E3B2F] text-lg font-semibold shadow-md hover:scale-[1.01] transition-all duration-300"
                            type="submit">
                            Start Writing →
                        </button>
                        <p className="text-center text-[#7D7671] mt-6">
                            Don’t have an account?
                            <Link className="text-[#6F9275] font-medium cursor-pointer ml-2" to='/register'>
                                Create one
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            <div className="hidden lg:flex w-1/2 relative items-center justify-center bg-gradient-to-br from-[#EAF6EB] to-[#F6F3EC] overflow-hidden">
                <div className="absolute w-[650px] h-[650px] rounded-full bg-[#DDEEDC] blur-3xl opacity-70"></div>

                <div className="relative w-[500px] h-[500px] flex items-center justify-center overflow-hidden">
                    <img src={signing} alt="signing image" className='rounded-full'/>
                </div>

                <div className="absolute top-24 left-20 bg-white/80 backdrop-blur-xl px-6 py-5 rounded-[32px] shadow-xl w-64">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-full bg-[#DCEEDC] flex items-center justify-center">
                            😊
                        </div>

                        <div>
                            <p className="text-xs uppercase text-[#7A837A]">Happy</p>
                            <h4 className="text-[#334234] font-medium">A peaceful day.</h4>
                        </div>
                    </div>

                    <p className="text-sm text-[#667066] leading-6">
                        Writing helped me slow down and understand what I was feeling.
                    </p>
                </div>

                <div className="absolute bottom-20 right-16 bg-[#E7E9F8]/90 backdrop-blur-xl px-6 py-5 rounded-[32px] shadow-xl w-64">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-11 h-11 rounded-full bg-[#D4D8F6] flex items-center justify-center">
                            🌙
                        </div>

                        <div>
                            <p className="text-xs uppercase text-[#787A91]">Calm</p>
                            <h4 className="text-[#43475A] font-medium">Quiet reflections.</h4>
                        </div>
                    </div>

                    <p className="text-sm text-[#66697B] leading-6">
                        Sometimes the softest moments stay with us the longest.
                    </p>
                </div>
            </div>
        </section>
    )
}