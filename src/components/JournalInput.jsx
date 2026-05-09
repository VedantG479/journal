import { SendHorizonal, ChevronDown } from "lucide-react"
import { useState } from "react"
import database from "../appwrite/database"
import { useSelector } from "react-redux"

export default function JournalInput({setRecordUpdated}){
    const [input, setInput] = useState('')
    const [mood, setMood] = useState('Happy')
    const userData = useSelector(state => state.auth.userData)

    const sendInput = () => {
        if(!input.trim())   return
        database.createRecord(
            userData.$id, 
            input, 
            mood, 
        )
        .then(() => setRecordUpdated(true))
        .catch((error) => {
            console.log('error creating record: ', error)
        })
        .finally(() => {
            setInput('')
            setMood('Happy')
        })
    }

    return (
        <div className="h-28 bg-[#F7F6F2]/80 backdrop-blur-xl px-6 lg:px-12 flex items-center">
            <div className="w-[75%] max-w-7xl mx-auto">
                <div className="w-full bg-white border border-[#E7E1DB] rounded-full px-4 py-3 flex items-center gap-4 shadow-sm">
                    <input
                        type="text"
                        placeholder="How are you feeling today?"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1 bg-transparent outline-none text-[#342D29] placeholder:text-[#A39B96] text-base px-2"
                    />

                    <div className="relative">
                        <select
                            className="appearance-none h-12 pl-5 pr-12 rounded-full bg-[#EEF6EF] border border-[#D8E8D9] text-[#56705A] text-sm font-medium outline-none cursor-pointer hover:bg-[#E3F1E5] transition"
                            value={mood}
                            onChange={(e) => setMood(e.target.value)}>

                            <option value='Happy'>😊 Happy</option>
                            <option value='Calm'>☁️ Calm</option>
                            <option value='Sad'>😔 Sad</option>
                            <option value='Angry'>😡 Angry</option>
                        </select>

                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-[#6E7E70]">
                            <ChevronDown size={20} strokeWidth={2}/>
                        </div>
                    </div>

                    <button className="w-12 h-12 rounded-full bg-[#B8D8BE] flex items-center justify-center text-[#2E3B2F] shadow-sm hover:scale-[1.03] transition-all duration-300"
                        onClick={sendInput}>
                        <SendHorizonal size={20} strokeWidth={2}/>
                    </button>
                </div>
            </div>
        </div>
    )
}