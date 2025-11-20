"use client";

import { Contact } from "@/types";
import { User, Phone, Mail, Briefcase, Trash2, ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ContactListProps {
  contacts: Contact[];
  onDelete: (id: string) => void;
}

export function ContactList({ contacts, onDelete }: ContactListProps) {
  if (contacts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 opacity-50">
        <User className="w-16 h-16 mb-4 text-muted" />
        <p className="text-muted text-lg">No contacts yet.</p>
        <p className="text-xs text-muted/50">Scan a QR code to add someone.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-24">
      <AnimatePresence initial={false}>
        {contacts.map((contact) => (
          <motion.div
            key={contact.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            layout
            className="glass rounded-2xl p-4 border border-white/5 shadow-lg relative group overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-lg font-bold text-white shrink-0">
                  {contact.name.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-white truncate pr-4">{contact.name}</h3>
                  <div className="flex items-center text-xs text-primary mb-1">
                    <Briefcase className="w-3 h-3 mr-1" />
                    <span className="truncate">{contact.role}</span>
                  </div>
                  <p className="text-xs text-muted truncate">{contact.company}</p>
                </div>
              </div>
              
              <button
                onClick={() => onDelete(contact.id)}
                className="p-2 text-muted hover:text-red-400 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
              <a href={`mailto:${contact.email}`} className="flex items-center justify-center py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs font-medium text-slate-300">
                <Mail className="w-3 h-3 mr-2" />
                Email
              </a>
              <a href={`tel:${contact.phone}`} className="flex items-center justify-center py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-xs font-medium text-slate-300">
                <Phone className="w-3 h-3 mr-2" />
                Call
              </a>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

