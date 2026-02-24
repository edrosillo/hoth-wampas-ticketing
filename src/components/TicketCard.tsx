import type { TicketOption } from '../lib/mockData';

export default function TicketCard({ option }: { option: TicketOption }) {
    return (
        <div className={`border p-6 rounded-2xl flex flex-col gap-4 transition-transform hover:scale-105 ${option.isAvailable ? 'bg-navy bg-opacity-80 border-ice-blue shadow-[0_0_15px_rgba(163,201,241,0.2)]' : 'bg-gray-800 border-gray-600 opacity-60'}`}>
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-2xl font-black text-snow-white tracking-wide">{option.pkg}</h3>
                    <div className="text-sm text-ice-blue font-medium mt-1">{option.zone}</div>
                </div>
                <span className="text-bold-yellow font-black text-2xl">${option.price}</span>
            </div>
            <div className="h-[1px] w-full bg-ice-blue bg-opacity-30 my-2"></div>
            <ul className="list-none p-0 m-0 text-snow-white space-y-2 flex-grow">
                {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                        <span className="text-ice-blue">❄</span>
                        {feature}
                    </li>
                ))}
            </ul>
            <button
                disabled={!option.isAvailable}
                className={`mt-4 py-3 px-4 rounded-lg font-bold text-lg transition-colors ${option.isAvailable ? 'bg-bold-yellow text-navy hover:bg-yellow-400 shadow-[0_0_10px_rgba(249,208,6,0.3)]' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
            >
                {option.isAvailable ? 'Select Package' : 'Sold Out'}
            </button>
        </div>
    );
}
