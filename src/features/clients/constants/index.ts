export interface Client {
  key: string;
  name: string;
  industry: string;
  contact: string;
  email: string;
  phone: string;
  status: string;
  engagements: number;
  revenue: string;
  since: string;
}

export const initialClients: Client[] = [
  { key: "1", name: "Acme Corporation", industry: "Manufacturing", contact: "John Smith", email: "jsmith@acme.com", phone: "(312) 555-0101", status: "active", engagements: 5, revenue: "$4.2M", since: "2021" },
  { key: "2", name: "Globex Industries", industry: "Technology", contact: "Jane Doe", email: "jdoe@globex.com", phone: "(312) 555-0102", status: "active", engagements: 3, revenue: "$1.8M", since: "2022" },
  { key: "3", name: "Initech LLC", industry: "Financial Services", contact: "Bob Johnson", email: "bjohnson@initech.com", phone: "(312) 555-0103", status: "active", engagements: 7, revenue: "$6.5M", since: "2019" },
  { key: "4", name: "Umbrella Corp", industry: "Healthcare", contact: "Alice Williams", email: "awilliams@umbrella.com", phone: "(312) 555-0104", status: "inactive", engagements: 2, revenue: "$3.1M", since: "2023" },
  { key: "5", name: "Wayne Enterprises", industry: "Diversified", contact: "Bruce Wayne", email: "bwayne@wayne.com", phone: "(312) 555-0105", status: "active", engagements: 12, revenue: "$18.5M", since: "2018" },
  { key: "6", name: "Stark Industries", industry: "Technology", contact: "Pepper Potts", email: "ppotts@stark.com", phone: "(312) 555-0106", status: "prospect", engagements: 0, revenue: "$0", since: "2026" },
  { key: "7", name: "Oscorp", industry: "Biotech", contact: "Norman Osborn", email: "nosborn@oscorp.com", phone: "(312) 555-0107", status: "active", engagements: 4, revenue: "$5.7M", since: "2020" },
];

export const statusColors: Record<string, string> = {
  active: "green",
  inactive: "default",
  prospect: "blue",
};

export const industryOptions = [
  { label: "Manufacturing", value: "Manufacturing" },
  { label: "Technology", value: "Technology" },
  { label: "Financial Services", value: "Financial Services" },
  { label: "Healthcare", value: "Healthcare" },
  { label: "Biotech", value: "Biotech" },
  { label: "Diversified", value: "Diversified" },
];
