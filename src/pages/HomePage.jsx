import JournalInput from "../components/JournalInput";
import Header from "../components/Header";
import Main from "../components/Main";
import { useSelector } from "react-redux";
import { Link } from "react-router";
import { useState } from "react";
import checker from "../utils/checker";

export default function HomePage() {
    checker()
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated)
    const [recordUpdated, setRecordUpdated] = useState(false)

    return(
        <section className="min-h-screen bg-[#F7F6F2] flex flex-col overflow-hidden">
            {
                isAuthenticated ? (
                    <>
                        <Header />
                        <JournalInput setRecordUpdated={setRecordUpdated}/>
                        <Main recordUpdated={recordUpdated} setRecordUpdated={setRecordUpdated}/>
                    </>
                ) : unauthPage
            }
        </section>
    )
}

const unauthPage = (
    <section className="flex-1 flex items-center justify-center px-6 bg-[#F7F6F2]">
        <div className="max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8F1E8] text-[#5D735F] text-sm mb-8">
                🌿 Your peaceful journal space
            </div>

            <h1 className="text-6xl font-semibold tracking-tight text-[#2F2926] leading-[1.1]">
                Your thoughts deserve
                <span className="text-[#8EB497]"> a safe place.</span>
            </h1>

            <p className="mt-8 text-xl leading-9 text-[#6F6965]">
                Capture emotions, reflect on your days, and slowly understand
                yourself through mindful journaling.
            </p>

            <div className="mt-12 flex items-center justify-center gap-5">
                <Link
                    to="/login"
                    className="inline-flex px-8 py-4 rounded-full bg-[#B8D8BE] text-[#2E3B2F] text-lg font-medium shadow-sm hover:scale-[1.03] transition-all duration-300">
                    Login →
                </Link>

                <Link
                    to="/register"
                    className="inline-flex px-8 py-4 rounded-full border border-[#DED7D1] text-[#655D58] text-lg hover:bg-white transition">
                    Create Account
                </Link>
            </div>

            <p className="mt-14 text-[#9A938E] italic text-lg">
                “Some thoughts become lighter once written.”
            </p>
        </div>
    </section>
)