export default function HomePage() {
    return (
        <section class="min-h-screen bg-[#F7F6F2] flex flex-col overflow-hidden">
            <header class="h-24 border-b border-[#E8E2DC] px-8 lg:px-14 flex items-center justify-between bg-[#F7F6F2]/80 backdrop-blur-xl">
                <div class="flex items-center gap-3">
                    <div class="w-11 h-11 rounded-full bg-[#B8D8BE] flex items-center justify-center shadow-sm">
                        <span class="text-xl">✦</span>
                    </div>

                    <h1 class="text-2xl font-semibold tracking-tight text-[#342D29]">
                        Journal
                    </h1>
                </div>

                <button class="w-12 h-12 rounded-full bg-white border border-[#E6E0DA] flex items-center justify-center text-[#655D58] shadow-sm hover:bg-[#EEF6EF] transition">
                    ↗
                </button>
            </header>

            <main class="flex-1 overflow-hidden">
            </main>

            <footer class="h-28 border-t border-[#E8E2DC] bg-[#F7F6F2]/80 backdrop-blur-xl px-6 lg:px-12 flex items-center">
            </footer>
        </section>
    )
}