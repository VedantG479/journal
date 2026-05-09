import { Link, useNavigate } from 'react-router'
import landing from '../assets/landing.png'
import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import auth from '../appwrite/auth'
import { login, logout } from '../store/authSlice'
import checker from '../utils/checker'

export default function LandingPage() {
    checker()

    return (
        <section className="min-h-screen bg-[#F7F6F2] flex flex-col overflow-hidden">
            <header className="w-full px-10 py-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#B8D8BE] flex items-center justify-center shadow-sm">
                        <span className="text-xl">✦</span>
                    </div>

                    <h1 className="text-2xl font-semibold text-[#3A312D] tracking-tight">Journal</h1>
                </div>

                <div className="flex items-center gap-4">
                    <Link className="text-[#5E5752] text-sm font-medium hover:text-black transition mr-6"
                        to='/login'>
                        Login
                    </Link>

                    <Link className="px-6 py-3 rounded-full bg-[#B8D8BE] text-[#2E3B2F] text-sm font-semibold shadow-sm hover:scale-[1.03] transition-all duration-300"
                        to='/register'>
                        Get Started
                    </Link>
                </div>
            </header>

            <main className="flex-1 grid grid-cols-1 lg:grid-cols-2 items-center px-10 lg:px-20 py-10 gap-12">
                <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E7F1E8] text-[#56705A] text-sm mb-8">
                        <span>🌿</span>
                        A peaceful place for your thoughts
                    </div>

                    <h1 className="text-5xl lg:text-7xl leading-[1.05] font-semibold tracking-tight text-[#2F2926]">
                        Your thoughts deserve a
                        <span className="text-[#8EB497]"> beautiful </span>
                        place to rest.
                    </h1>

                    <p className="mt-8 text-lg leading-8 text-[#6A6460] max-w-xl font-light">
                        Capture your emotions, reflect on your days, and slowly understand
                        yourself through mindful journaling and mood tracking.
                    </p>

                    <div className="mt-10 flex items-center gap-5">
                        <Link className="px-8 py-4 rounded-full bg-[#B8D8BE] text-[#2E3B2F] text-base font-semibold shadow-md hover:scale-[1.03] transition-all duration-300"
                            to='/login'>
                            Start Writing →
                        </Link>
                    </div>

                    <div className="mt-16 flex items-center gap-10">
                        <div>
                            <h3 className="text-3xl font-semibold text-[#2F2926]">10k+</h3>
                            <p className="text-sm text-[#7B7470] mt-1">Thoughts captured</p>
                        </div>

                        <div className="w-px h-12 bg-[#DDD7D2]"></div>

                        <div>
                            <h3 className="text-3xl font-semibold text-[#2F2926]">4 moods</h3>
                            <p className="text-sm text-[#7B7470] mt-1">Track your emotions</p>
                        </div>

                        <div className="w-px h-12 bg-[#DDD7D2]"></div>

                        <div>
                            <h3 className="text-3xl font-semibold text-[#2F2926]">Daily</h3>
                            <p className="text-sm text-[#7B7470] mt-1">Mindful reflections</p>
                        </div>
                    </div>
                </div>

                <div className="relative flex items-center justify-center">
                    <div className="absolute w-[520px] h-[520px] rounded-full bg-[#DCEEDC] blur-3xl opacity-70"></div>

                    <div className="relative w-[500px] h-[500px] flex items-center justify-center overflow-hidden">
                        <img src={landing} alt="landing image" />
                    </div>

                    <div className="absolute top-16 left-0 bg-[#DFF2E2] backdrop-blur-xl px-6 py-5 rounded-[32px] shadow-lg w-64">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-[#B8D8BE] flex items-center justify-center">😊</div>
                            <div>
                                <p className="text-xs text-[#6D746D] uppercase">Happy</p>
                                <h4 className="text-[#2E3B2F] font-medium">A peaceful day.</h4>
                            </div>
                        </div>
                        <p className="text-sm text-[#5E665F] leading-6">
                            Finally felt calm after weeks of chaos and pressure.
                        </p>
                    </div>

                    <div className="absolute bottom-8 right-0 bg-[#E6E8F7] backdrop-blur-xl px-6 py-5 rounded-[32px] shadow-lg w-64">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full bg-[#C9CFF7] flex items-center justify-center">☁️</div>

                            <div>
                                <p className="text-xs text-[#73748A] uppercase">Calm</p>
                                <h4 className="text-[#3D4052] font-medium">Ocean Mind.</h4>
                            </div>
                        </div>
                        <p className="text-sm text-[#666879] leading-6">Some days don’t need fixing. They just need feeling.</p>
                    </div>
                </div>
            </main>
        </section>
    )
}