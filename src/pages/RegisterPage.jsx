import { useId, useState } from 'react'
import signing from '../assets/signing.png'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router'
import auth from '../appwrite/auth'
import { login } from '../store/authSlice'
import checker from '../utils/checker'

export default function RegisterPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [freq, setFreq] = useState(1)

    const nameId = useId()
    const emailId = useId()
    const passwordId = useId()

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const registerHandler = () => {
        if(!name.trim() || !email.trim() || !password.trim())   return   
        auth.createAccount(name, email, password)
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
                console.log('error creating account: ', error)
            })
            .finally(() => {
                setEmail('')
                setName('')
                setPassword('')
                setFreq(1)
            })
    }

    checker()

    return (
        <section className="min-h-screen bg-[#F7F6F2] flex overflow-hidden">
            <div className="w-full lg:w-1/2 flex items-center justify-center px-8 lg:px-20 py-12">
                <div className="w-full max-w-xl">
                    <div className="flex items-center gap-3 mb-12">
                        <div className="w-11 h-11 rounded-full bg-[#B8D8BE] flex items-center justify-center shadow-sm">
                            <span className="text-xl">✦</span>
                        </div>

                        <h1 className="text-2xl font-semibold text-[#3A312D] tracking-tight">Journal</h1>
                    </div>

                    <div className="mb-10">
                        <h2 className="text-5xl leading-[1.05] font-semibold tracking-tight text-[#2F2926]">
                            Create your
                            <span className="text-[#8EB497]"> safe space </span>
                            for thoughts.
                        </h2>
                    </div>

                    <form className="space-y-3" onSubmit={(e) => {
                            e.preventDefault()
                            registerHandler()
                        }}>
                        <div className="bg-white/70 backdrop-blur-xl border border-[#E7E1DB] rounded-[25px] px-6 py-3 shadow-sm">
                            <label className="text-sm text-[#847D78] block mb-1" htmlFor={nameId}>
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Vedant Garg"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoComplete='on'
                                id={nameId}
                                className="w-full bg-transparent outline-none text-[#2F2926] text-lg placeholder:text-[#B5AEA9]"
                            />
                        </div>

                        <div className="bg-white/70 backdrop-blur-xl border border-[#E7E1DB] rounded-[25px] px-6 py-3 shadow-sm">
                            <label className="text-sm text-[#847D78] block mb-1" htmlFor={emailId}>
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete='on'
                                id={emailId}
                                className="w-full bg-transparent outline-none text-[#2F2926] text-lg placeholder:text-[#B5AEA9]"
                            />
                        </div>

                        <div className="bg-white/70 backdrop-blur-xl border border-[#E7E1DB] rounded-[25px] px-6 py-3 shadow-sm">
                            <label className="text-sm text-[#847D78] block mb-1" htmlFor={passwordId}>
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete='on'
                                id={passwordId}
                                className="w-full bg-transparent outline-none text-[#2F2926] text-lg placeholder:text-[#B5AEA9]"
                            />
                        </div>

                        <div className="flex items-center justify-between gap-8 mt-8">
                            <div className="shrink-0">
                                <p className="text-sm text-[#7B7470]">
                                    How often do you want to reflect? (Weekly)
                                </p>
                            </div>

                            <div className="grid grid-cols-4 gap-3 w-full max-w-xl">
                                <button
                                    type="button"
                                    onClick={() => setFreq(1)}
                                    className={`h-12 rounded-[12px] flex flex-col items-center justify-center ${freq == 1 ? 'bg-[#DDEEDC] border-2 border-[#B7D5B9] shadow-sm transition-all' : 'bg-white border border-[#E6E0DA] hover:bg-[#F2F7F2] transition'}`}>
                                    <h4 className={`text-xl font-semibold ${freq == 1 ? 'text-[#56705A]' : 'text-[#47403B]'} leading-none`}>
                                        1x
                                    </h4>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setFreq(3)}
                                    className={`h-12 rounded-[12px] flex flex-col items-center justify-center ${freq == 3 ? 'bg-[#DDEEDC] border-2 border-[#B7D5B9] shadow-sm transition-all' : 'bg-white border border-[#E6E0DA] hover:bg-[#F2F7F2] transition'}`}>
                                    <h4 className={`text-xl font-semibold ${freq == 3 ? 'text-[#56705A]' : 'text-[#47403B]'} leading-none`}>
                                        3x
                                    </h4>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setFreq(5)}
                                    className={`h-12 rounded-[12px] flex flex-col items-center justify-center ${freq == 5 ? 'bg-[#DDEEDC] border-2 border-[#B7D5B9] shadow-sm transition-all' : 'bg-white border border-[#E6E0DA] hover:bg-[#F2F7F2] transition'}`}>
                                    <h4 className={`text-xl font-semibold ${freq == 5 ? 'text-[#56705A]' : 'text-[#47403B]'} leading-none`}>
                                        5x
                                    </h4>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setFreq(7)}
                                    className={`h-12 rounded-[12px] flex flex-col items-center justify-center ${freq == 7 ? 'bg-[#DDEEDC] border-2 border-[#B7D5B9] shadow-sm transition-all' : 'bg-white border border-[#E6E0DA] hover:bg-[#F2F7F2] transition'}`}>
                                    <h4 className={`text-xl font-semibold ${freq == 7 ? 'text-[#56705A]' : 'text-[#47403B]'} leading-none`}>
                                        7x
                                    </h4>
                                </button>
                            </div>
                        </div>

                        <button className="w-full mt-8 py-5 rounded-full bg-[#B8D8BE] text-[#2E3B2F] text-lg font-semibold shadow-md hover:scale-[1.01] transition-all duration-300"
                            type="submit">
                            Begin Your Journey →
                        </button>

                        <p className="text-center text-[#7D7671] mt-6">
                            Already have an account?
                            <Link className="text-[#6F9275] font-medium cursor-pointer ml-2" to='/login'>
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>

            <div className="hidden lg:flex w-1/2 relative items-center justify-center bg-gradient-to-br from-[#EAF6EB] to-[#F6F3EC] overflow-hidden">
                <div className="absolute w-[650px] h-[650px] rounded-full bg-[#DDEEDC] blur-3xl opacity-70"></div>

                <div className="relative w-[500px] h-[500px] flex items-center justify-center overflow-hidden">
                    <img src={signing} alt="signing image" className='rounded-full' />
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