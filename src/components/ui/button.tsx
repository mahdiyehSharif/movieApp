'use client'

type buttonType = {
    myTitle: string;
}

export default function BaseButton ({myTitle}: buttonType) {
    return (
        <button className="bg-red-600 py-2 px-4 rounded-xl text-red-100">
            { myTitle }
        </button>
    )
}