export type Branch = {
  id: number;
  name: string;
  address: string;
  city: string;
  phone?: string;
  hours?: string;      // Horario
  mapUrl?: string;     // Google Maps
};

export const BRANCHES: Branch[] = [
  {
    id: 1,
    name: "Sucursal Central",
    address: "Av. Siempre Viva 123",
    city: "La Paz",
    phone: "+591 2 222 2222",
    hours: "Lun–Sáb 08:30–19:00",
    mapUrl: "https://maps.google.com/?q=La+Paz"
  },
  {
    id: 2,
    name: "Sucursal Sur",
    address: "Calle Los Pinos 456",
    city: "La Paz",
    phone: "+591 2 333 3333",
    hours: "Lun–Sáb 09:00–18:30",
    mapUrl: "https://maps.google.com/?q=Los+Pinos+La+Paz"
  },
  {
    id: 3,
    name: "Sucursal Santa Cruz",
    address: "Av. Grigotá 789",
    city: "Santa Cruz",
    phone: "+591 3 444 4444",
    hours: "Lun–Sáb 09:00–19:30",
    mapUrl: "https://maps.google.com/?q=Santa+Cruz+Bolivia"
  },
];
