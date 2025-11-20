"use client";

import { useState, useMemo } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { Contact } from "@/types";
import { ContactList } from "@/components/ContactList";
import { Search, Download } from "lucide-react";

export default function ContactsPage() {
  const [contacts, setContacts] = useLocalStorage<Contact[]>("contacts", []);
  const [search, setSearch] = useState("");

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(search.toLowerCase()) ||
      contact.company.toLowerCase().includes(search.toLowerCase())
    ).sort((a, b) => b.timestamp - a.timestamp);
  }, [contacts, search]);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this contact?")) {
      setContacts(contacts.filter((c) => c.id !== id));
    }
  };

  const handleExport = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Name,Role,Company,Email,Phone\n"
      + contacts.map(c => `${c.name},${c.role},${c.company},${c.email},${c.phone}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "contacts.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="p-6 pt-12 min-h-screen">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Contacts</h1>
        {contacts.length > 0 && (
          <button
            onClick={handleExport}
            className="p-2 rounded-full bg-surface border border-white/10 hover:bg-white/5 text-primary"
            title="Export CSV"
          >
            <Download className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
        <input
          type="text"
          placeholder="Search contacts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-surface border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-white placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      <ContactList contacts={filteredContacts} onDelete={handleDelete} />
    </div>
  );
}

