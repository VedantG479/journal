import { useEffect, useState } from 'react'
import insights from '../assets/insights.png'
import Entry from './Entry'
import database from '../appwrite/database'
import { useSelector } from 'react-redux'

export default function Main({recordUpdated, setRecordUpdated}) {
    let [records, setRecords] = useState([])
    let [totalPages, setTotalPages] = useState(0)
    let [page, setPage] = useState(0)

    const userData = useSelector(state => state.auth.userData)

    useEffect(() => {
        database.getRecords(userData.$id)
            .then((result) => {
                setRecords(result.rows)
                if(result.total == 0)   setTotalPages(0)
                else    setTotalPages(result.total/7 + (result.total%7 == 0 ? 0 : 1))
            })
    }, [])

    useEffect(() => {
        if(!recordUpdated)  return
        database.getRecords(userData.$id)
            .then((result) => {
                setRecords(result.rows)
                if(result.total == 0)   setTotalPages(0)
                else    setTotalPages(result.total/7 + (result.total%7 == 0 ? 0 : 1))
            })
        setRecordUpdated(false)
    }, [recordUpdated])

    return (
        <main className="flex-1 px-8 lg:px-14 py-8 overflow-hidden bg-[#F7F6F2]">
            <div className="grid grid-cols-1 lg:grid-cols-[1.7fr_0.9fr] gap-10 h-full">
                {/* LEFT SECTION */}
                <section className="flex flex-col min-h-0 min-w-0">
                    <div className="mb-8">
                        <h1 className="text-3xl  tracking-tight text-[#2F2926]">
                            Good Evening, {userData.name}
                        </h1>

                        <p className="text-[#7B7470] mt-1 text-lg">
                            Your thoughts from today and beyond.
                        </p>
                    </div>

                    {/* Notebook Feed */}
                    <div className="overflow-y-auto bg-[#FFFDFC] relative">
                        {/* Notebook Red Line */}
                        <div className="absolute top-0 left-[110px] w-px h-full bg-[#DFF2E2]"></div>
                        {/* Entries */}
                        <div className="relative z-10">
                            {page*-7 < records.length && <Entry record={records[page*-7]}/>}
                            {page*-7 + 1 < records.length && <Entry record={records[page*-7 + 1]}/>}
                            {page*-7 + 2 < records.length && <Entry record={records[page*-7 + 2]}/>}
                            {page*-7 + 3 < records.length && <Entry record={records[page*-7 + 3]}/>}
                            {page*-7 + 4 < records.length && <Entry record={records[page*-7 + 4]}/>}
                            {page*-7 + 5 < records.length && <Entry record={records[page*-7 + 5]}/>}
                            {page*-7 + 6 < records.length && <Entry record={records[page*-7 + 6]}/>}
                        </div>
                    </div>

                    {/* Bottom Pagination */}
                    <div className="h-18 px-8 flex items-center justify-between bg-[#FFFCFA]">
                        <button className="h-12 px-6 rounded-full border border-[#E6E0DA] bg-white text-[#655D58] hover:bg-[#F7F6F2] transition disabled:cursor-not-allowed"
                            disabled={(page - 1) * -1 >= totalPages - 1}
                            onClick={() => setPage(page => page - 1)}>
                            ← Previous
                        </button>

                        <button className="h-12 px-6 rounded-full border border-[#E6E0DA] bg-white text-[#655D58] hover:bg-[#F7F6F2] transition disabled:cursor-not-allowed"
                            disabled={page==0}
                            onClick={() => setPage(page => page + 1)}>
                            Next →
                        </button>
                    </div>
                </section>

                {/* RIGHT SECTION */}
                <aside className="space-y-6">
                    {/* Mood Distribution */}
                    <div className="bg-[#DFF2E2] rounded-[42px] overflow-hidden shadow-sm border border-[#D7E8D8]">
                        {/* Top */}
                        <div className="px-8 pt-8 pb-6">
                            <p className="text-[#4E5E50] text-xs uppercase mb-1">
                                This month’s mood
                            </p>

                            <h2 className="text-3xl font-semibold tracking-tight text-[#2F2926]">
                                Ocean Calm
                            </h2>
                        </div>

                        {/* Distribution */}
                        <div className="relative">
                            {/* Happy */}
                            <div className="h-47 bg-[#DFF2E2] px-8 flex flex-col justify-center">
                            </div>

                            {/* Calm */}
                            <div className="h-32 bg-[#DCEAF7] px-8 flex flex-col justify-center">
                            </div>

                            {/* Sad */}
                            <div className="h-16 bg-[#DDD8F3] px-8 flex flex-col justify-center">
                            </div>

                            {/* Angry */}
                            <div className="h-5 bg-[#F5D7D1] px-8 flex flex-col justify-center">
                            </div>

                            {/* Character */}
                            <img
                                src={insights}
                                alt="Character"
                                className="absolute bottom-0 right-0 w-[240px] object-contain"
                            />
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    )
}