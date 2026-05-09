import { useEffect, useState } from 'react'
import insights from '../assets/insights.png'
import Entry from './Entry'
import database from '../appwrite/database'
import { useSelector } from 'react-redux'

export default function Main({ recordUpdated, setRecordUpdated }) {
    let [records, setRecords] = useState([])
    let [totalPages, setTotalPages] = useState(0)
    let [page, setPage] = useState(0)

    let [moodProgress, setMoodProgress] = useState({
        happy: 0,
        sad: 0,
        calm: 0,
        angry: 0
    })
    let [moodStatement, setMoodStatement] = useState('')

    let statements = ['Golden Bloom', 'Ocean Calm', 'Silent Rain', 'Burning Static']

    const userData = useSelector(state => state.auth.userData)

    const setValues = (result) => {
        if (result.total == 0) setTotalPages(0)
        else setTotalPages(result.total / 7 + (result.total % 7 == 0 ? 0 : 1))

        const tempMoodProgress = {
            happy: 0,
            sad: 0,
            calm: 0,
            angry: 0
        }

        let maxIndex = 0, maxValue = 0
        for (let i = 0; i < 31 && i < result.total; i++) {
            if (result.rows[i].mood == 'Happy') {
                tempMoodProgress.happy++
                if (tempMoodProgress.happy > maxValue) {
                    maxIndex = 0
                    maxValue = tempMoodProgress.happy
                }
            }
            else if (result.rows[i].mood == 'Calm') {
                tempMoodProgress.calm++
                if (tempMoodProgress.calm > maxValue) {
                    maxIndex = 1
                    maxValue = tempMoodProgress.calm
                }
            }
            else if (result.rows[i].mood == 'Sad') {
                tempMoodProgress.sad++
                if (tempMoodProgress.sad > maxValue) {
                    maxIndex = 2
                    maxValue = tempMoodProgress.sad
                }
            }
            else if (result.rows[i].mood == 'Angry') {
                tempMoodProgress.angry++
                if (tempMoodProgress.angry > maxValue) {
                    maxIndex = 3
                    maxValue = tempMoodProgress.angry
                }
            }
        }
        let total = Math.min(30, result.total)

        tempMoodProgress.happy = tempMoodProgress.happy * 100 / total
        tempMoodProgress.sad = tempMoodProgress.sad * 100 / total
        tempMoodProgress.calm = tempMoodProgress.calm * 100 / total
        tempMoodProgress.angry = tempMoodProgress.angry * 100 / total
        setMoodProgress(tempMoodProgress)
        setMoodStatement(statements[maxIndex])
    }

    useEffect(() => {
        database.getRecords(userData.$id)
            .then((result) => {
                setRecords(result.rows)
                setValues(result)
            })
    }, [])

    useEffect(() => {
        if (!recordUpdated) return
        database.getRecords(userData.$id)
            .then((result) => {
                setRecords(result.rows)
                setValues(result)
            })
        setRecordUpdated(false)
        console.log(records)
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
                            {
                                records
                                    .slice(
                                        Math.max(records.length + page * 7 - 7, 0),
                                        records.length + page * 7
                                    )
                                    .reverse()
                                    .map((record) => (
                                        <Entry
                                            key={record.$id}
                                            record={record}
                                        />
                                    ))
                            }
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
                            disabled={page == 0}
                            onClick={() => setPage(page => page + 1)}>
                            Next →
                        </button>
                    </div>
                </section>

                {/* RIGHT SECTION */}
                <aside className="space-y-6">

                    {/* Mood Distribution */}
                    <div className="relative rounded-[42px] overflow-hidden shadow-sm border border-[#D7E8D8] h-[560px]">

                        {/* Distribution Background Layers */}
                        <div className="absolute inset-0">

                            <div
                                style={{ height: `${moodProgress.happy}%` }}
                                className="bg-[#DFF2E2]"
                            ></div>

                            <div
                                style={{ height: `${moodProgress.calm}%` }}
                                className="bg-[#DCEAF7]"
                            ></div>

                            <div
                                style={{ height: `${moodProgress.sad}%` }}
                                className="bg-[#DDD8F3]"
                            ></div>

                            <div
                                style={{ height: `${moodProgress.angry}%` }}
                                className="bg-[#F5D7D1]"
                            ></div>
                        </div>

                        {/* Content */}
                        <div className="relative z-10 h-full flex flex-col">

                            {/* Top */}
                            <div className="px-8 pt-8 pb-6">
                                <p className="text-[#4E5E50] text-xs uppercase mb-1">
                                    This month’s mood
                                </p>

                                <h2 className="text-3xl font-semibold tracking-tight text-[#2F2926]">
                                    {moodStatement}
                                </h2>
                            </div>

                            {/* Spacer */}
                            <div className="flex-1"></div>

                            {/* Character */}
                            <img
                                src={insights}
                                alt="Character"
                                className="absolute bottom-0 right-0 w-[360px] object-contain"
                            />
                        </div>
                    </div>
                </aside>
            </div>
        </main>
    )
}