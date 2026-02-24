export enum TicketPackage {
    Standard = 'Standard',
    VIP = 'VIP',
    WampaCaveBox = 'Wampa Cave Box',
}

export enum SeatingZone {
    IceFieldLevel = 'Ice Field Level',
    LowerBowl = 'Lower Bowl',
    UpperRidge = 'Upper Ridge',
}

export interface TicketOption {
    id: string;
    pkg: TicketPackage;
    zone: SeatingZone;
    price: number;
    features: string[];
    isAvailable: boolean;
}

export const TICKET_OPTIONS: TicketOption[] = [
    {
        id: 'tkt-1',
        pkg: TicketPackage.Standard,
        zone: SeatingZone.UpperRidge,
        price: 45,
        features: ['General Admission', 'Standard Seating'],
        isAvailable: true,
    },
    {
        id: 'tkt-2',
        pkg: TicketPackage.Standard,
        zone: SeatingZone.LowerBowl,
        price: 75,
        features: ['General Admission', 'Closer View'],
        isAvailable: true,
    },
    {
        id: 'tkt-3',
        pkg: TicketPackage.VIP,
        zone: SeatingZone.LowerBowl,
        price: 150,
        features: ['Priority Entry', 'Padded Seats', '1 Free Blue Milk'],
        isAvailable: true,
    },
    {
        id: 'tkt-4',
        pkg: TicketPackage.VIP,
        zone: SeatingZone.IceFieldLevel,
        price: 250,
        features: ['Ice-side Access', 'Heated Seats', 'Unlimited Blue Milk', 'Locker Room Tour'],
        isAvailable: false,
    },
    {
        id: 'tkt-5',
        pkg: TicketPackage.WampaCaveBox,
        zone: SeatingZone.IceFieldLevel,
        price: 1000,
        features: ['Private Suite for 10', 'Exclusive Catering', 'Heated Seats', 'Meet the Mascot'],
        isAvailable: true,
    }
];

export const MATCH_DETAILS = {
    homeTeam: 'Hoth Wampas',
    awayTeam: 'Tatooine Tusken Raiders',
    date: '2026-11-15T19:00:00Z',
    location: 'Echo Base Stadium, Hoth',
};
