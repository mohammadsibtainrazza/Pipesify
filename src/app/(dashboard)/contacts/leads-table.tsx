"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Filter,
  Pencil,
  Building2,
  Mail,
  Phone,
  ArrowUpDown,
  X,
  Users,
} from "lucide-react";
import type { Contact } from "@/generated/prisma/client";
import { StatusBadge } from "@/components/status-badge";
import { CONTACT_STATUSES, STATUS_META } from "@/lib/contact-status";
import { DeleteContactButton } from "./delete-contact-button";

const AVATAR_GRADIENTS = [
  "from-indigo-500 to-violet-600",
  "from-blue-500 to-indigo-600",
  "from-emerald-500 to-teal-600",
  "from-amber-500 to-orange-600",
  "from-rose-500 to-pink-600",
  "from-violet-500 to-purple-600",
];

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function LeadsTable({ contacts }: { contacts: Contact[] }) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedCompany, setSelectedCompany] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"name" | "company" | "date">("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Extract unique companies
  const companies = useMemo(() => {
    const set = new Set<string>();
    contacts.forEach((c) => {
      if (c.company?.trim()) set.add(c.company.trim());
    });
    return Array.from(set).sort();
  }, [contacts]);

  // Status counts
  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: contacts.length };
    CONTACT_STATUSES.forEach((s) => (counts[s] = 0));
    contacts.forEach((c) => {
      if (counts[c.status] !== undefined) counts[c.status]++;
    });
    return counts;
  }, [contacts]);

  // Filter & Sort
  const filteredContacts = useMemo(() => {
    return contacts
      .filter((contact) => {
        // Status filter
        if (selectedStatus !== "all" && contact.status !== selectedStatus) {
          return false;
        }

        // Company filter
        if (
          selectedCompany !== "all" &&
          (contact.company?.trim() ?? "") !== selectedCompany
        ) {
          return false;
        }

        // Search filter
        if (search.trim()) {
          const q = search.toLowerCase();
          const matchName = contact.name.toLowerCase().includes(q);
          const matchEmail = contact.email.toLowerCase().includes(q);
          const matchCompany = contact.company?.toLowerCase().includes(q);
          const matchPhone = contact.phone?.toLowerCase().includes(q);
          if (!matchName && !matchEmail && !matchCompany && !matchPhone) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        let diff = 0;
        if (sortBy === "name") {
          diff = a.name.localeCompare(b.name);
        } else if (sortBy === "company") {
          diff = (a.company ?? "").localeCompare(b.company ?? "");
        } else if (sortBy === "date") {
          diff =
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        return sortOrder === "asc" ? diff : -diff;
      });
  }, [contacts, search, selectedStatus, selectedCompany, sortBy, sortOrder]);

  const toggleSort = (column: "name" | "company" | "date") => {
    if (sortBy === column) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(column);
      setSortOrder("asc");
    }
  };

  const hasActiveFilters =
    search.trim() !== "" ||
    selectedStatus !== "all" ||
    selectedCompany !== "all";

  const clearFilters = () => {
    setSearch("");
    setSelectedStatus("all");
    setSelectedCompany("all");
  };

  if (contacts.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-border bg-surface px-8 py-16 text-center shadow-[var(--shadow-card)]">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Users className="h-7 w-7" />
        </span>
        <h2 className="mt-5 text-xl font-bold tracking-tight text-foreground">
          No leads yet
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Add your first lead to start building customer relationships and filling your sales pipeline.
        </p>
        <Link
          href="/contacts/new"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-accent-fg shadow-sm transition hover:bg-accent-hover active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span>Create First Lead</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Search and Filters toolbar */}
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 shadow-[var(--shadow-card)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search leads by name, email, company, phone…"
              className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-8 text-sm text-foreground transition placeholder:text-muted focus:border-accent focus:bg-surface focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Company Filter Dropdown */}
          <div className="flex items-center gap-2">
            <div className="relative">
              <select
                value={selectedCompany}
                onChange={(e) => setSelectedCompany(e.target.value)}
                className="appearance-none rounded-lg border border-border bg-background py-2 pl-3.5 pr-8 text-xs font-medium text-foreground transition focus:border-accent focus:outline-none"
              >
                <option value="all">All Companies ({companies.length})</option>
                {companies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <Building2 className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 rounded-lg border border-border bg-surface-raised px-2.5 py-2 text-xs font-medium text-muted transition hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-3">
          <button
            type="button"
            onClick={() => setSelectedStatus("all")}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              selectedStatus === "all"
                ? "bg-accent text-accent-fg shadow-sm"
                : "text-muted hover:bg-surface-raised hover:text-foreground"
            }`}
          >
            <span>All Leads</span>
            <span
              className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                selectedStatus === "all"
                  ? "bg-white/20 text-white"
                  : "bg-surface-raised text-muted"
              }`}
            >
              {statusCounts.all}
            </span>
          </button>

          {CONTACT_STATUSES.map((status) => {
            const meta = STATUS_META[status];
            const active = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setSelectedStatus(status)}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "bg-accent text-accent-fg shadow-sm"
                    : "text-muted hover:bg-surface-raised hover:text-foreground"
                }`}
              >
                <span>{meta.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.2 text-[10px] ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-surface-raised text-muted"
                  }`}
                >
                  {statusCounts[status] ?? 0}
                </span>
              </button>
            );
          })}

          <div className="ml-auto text-xs text-muted">
            Showing <span className="font-semibold text-foreground">{filteredContacts.length}</span> of {contacts.length} leads
          </div>
        </div>
      </div>

      {/* Leads Table */}
      {filteredContacts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border bg-surface p-12 text-center shadow-[var(--shadow-card)]">
          <Filter className="mx-auto h-8 w-8 text-muted" />
          <h3 className="mt-3 text-sm font-semibold text-foreground">
            No matching leads found
          </h3>
          <p className="mt-1 text-xs text-muted">
            Try adjusting your search criteria or resetting filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 rounded-lg border border-border bg-surface-raised px-3 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-hover"
          >
            Clear all filters
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface-raised/40 text-[11px] font-semibold tracking-wider text-muted uppercase">
                  <th className="px-5 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleSort("name")}
                      className="inline-flex items-center gap-1.5 hover:text-foreground"
                    >
                      <span>Lead</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="hidden px-5 py-3.5 sm:table-cell">
                    <button
                      type="button"
                      onClick={() => toggleSort("company")}
                      className="inline-flex items-center gap-1.5 hover:text-foreground"
                    >
                      <span>Company</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="hidden px-5 py-3.5 lg:table-cell">Phone</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="hidden px-5 py-3.5 md:table-cell">
                    <button
                      type="button"
                      onClick={() => toggleSort("date")}
                      className="inline-flex items-center gap-1.5 hover:text-foreground"
                    >
                      <span>Added</span>
                      <ArrowUpDown className="h-3 w-3" />
                    </button>
                  </th>
                  <th className="px-5 py-3.5 text-right">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/60">
                {filteredContacts.map((contact, i) => (
                  <tr
                    key={contact.id}
                    className="group transition-colors hover:bg-surface-raised/50"
                  >
                    {/* Lead info (Name + Email) */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white shadow-sm ${
                            AVATAR_GRADIENTS[i % AVATAR_GRADIENTS.length]
                          }`}
                        >
                          {getInitials(contact.name)}
                        </span>
                        <div className="min-w-0">
                          <Link
                            href={`/contacts/${contact.id}/edit`}
                            className="truncate text-sm font-semibold text-foreground transition group-hover:text-accent"
                          >
                            {contact.name}
                          </Link>
                          <div className="flex items-center gap-1 text-xs text-muted">
                            <Mail className="h-3 w-3 shrink-0" />
                            <span className="truncate">{contact.email}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="hidden px-5 py-3.5 text-sm sm:table-cell">
                      {contact.company ? (
                        <div className="flex items-center gap-1.5 text-foreground-secondary">
                          <Building2 className="h-3.5 w-3.5 text-muted shrink-0" />
                          <span className="truncate font-medium">
                            {contact.company}
                          </span>
                        </div>
                      ) : (
                        <span className="text-muted/60">—</span>
                      )}
                    </td>

                    {/* Phone */}
                    <td className="hidden px-5 py-3.5 text-xs font-mono text-muted lg:table-cell">
                      {contact.phone ? (
                        <div className="flex items-center gap-1.5">
                          <Phone className="h-3 w-3 shrink-0" />
                          <span>{contact.phone}</span>
                        </div>
                      ) : (
                        <span className="text-muted/60">—</span>
                      )}
                    </td>

                    {/* Status badge */}
                    <td className="px-5 py-3.5">
                      <StatusBadge status={contact.status} />
                    </td>

                    {/* Added date */}
                    <td className="hidden px-5 py-3.5 text-xs text-muted md:table-cell">
                      {new Intl.DateTimeFormat("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }).format(new Date(contact.createdAt))}
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100">
                        <Link
                          href={`/contacts/${contact.id}/edit`}
                          className="rounded-lg p-1.5 text-muted transition hover:bg-surface-raised hover:text-foreground"
                          aria-label={`Edit ${contact.name}`}
                          title="Edit lead"
                        >
                          <Pencil className="h-4 w-4" />
                        </Link>
                        <DeleteContactButton
                          id={contact.id}
                          name={contact.name}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
