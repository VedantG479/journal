import JournalInput from "../components/JournalInput";
import Header from "../components/Header";
import Main from "../components/Main";

export default function HomePage() {
    return (
        <section class="min-h-screen bg-[#F7F6F2] flex flex-col overflow-hidden">
            <Header/>
            <JournalInput/>
            <Main/>
        </section>
    )
}