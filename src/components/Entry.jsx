export default function Entry() {
    return (
        <>
            {/* Entry */}
            <div className="min-h-[56px] border-b border-[#DCE7F2] flex items-center px-6 hover:bg-[#FAF8F5] transition">
                {/* Left */}
                <div className="w-[90px] shrink-0 flex flex-row items-center">
                    <span className="text-xl mr-2">😊</span>
                    <span className="text-sm tracking-wide text-[#7D7772] mt-1">
                        09/05
                    </span>
                </div>
                {/* Text */}
                <div className="flex-1 overflow-x-auto whitespace-nowrap pl-8">
                    <p className="text-[#364032] text-base">
                        Finally completed a difficult task today and somehow the evening felt lighter than usual.
                    </p>
                </div>
            </div>
        </>
    )
}