export default function Entry({ record }) {
    const fetchDate = (appwriteDate) => {
        const dateObj = new Date(appwriteDate);

        const day = String(dateObj.getDate()).padStart(2, '0');
        const month = String(dateObj.getMonth() + 1).padStart(2, '0');

        const formattedDate = `${day}/${month}`;
        return formattedDate
    }

    const fetchMood = (appwriteMood) => {
        if (appwriteMood == 'Happy') return '😊'
        else if (appwriteMood == 'Calm') return '☁️'
        else if (appwriteMood == 'Sad') return '😔'
        else return '😡'
    }

    return record ? (
        <div className="w-full h-[56px] border-b border-[#DCE7F2] flex items-center px-6 hover:bg-[#FAF8F5] transition overflow-hidden">

            {/* Left */}
            <div className="w-[90px] shrink-0 flex flex-row items-center">
                <span className="text-xl mr-2">
                    {fetchMood(record.mood)}
                </span>

                <span className="text-sm tracking-wide text-[#7D7772] mt-1">
                    {fetchDate(record.$createdAt)}
                </span>
            </div>

            {/* Scrollable Text */}
            <div className="flex-1 min-w-0 pl-8 overflow-x-auto overflow-y-hidden
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden">
                <p className="text-[#364032] text-base whitespace-nowrap">
                    {record.content}
                </p>
            </div>
        </div>
    ) : null
}