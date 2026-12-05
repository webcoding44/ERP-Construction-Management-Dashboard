"use client";

import { useState } from "react";
import { File, Folder, Upload } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader, SearchBox, Table } from "@/components/ui";
import { documents as seed, folders } from "@/lib/data";

export default function DocumentsPage() {
  const [docs, setDocs] = useState(seed);
  const [q, setQ] = useState("");
  const list = docs.filter((d) => (d.name + d.project).toLowerCase().includes(q.toLowerCase()));
  const upload = (files: FileList | null) => {
    if (!files) return;
    const added = Array.from(files).map((f) => ({ name: f.name, project: "General", type: (f.name.split(".").pop() || "FILE").toUpperCase(), size: `${Math.max(1, Math.round(f.size / 1024))} KB`, by: "Raj Sharma", date: "May 20, 2026", status: "Draft" }));
    setDocs([...added, ...docs]);
  };
  return (
    <>
      <PageHeader title="Documents" subtitle="Drawings, contracts, permits and site records in one place.">
        <SearchBox value={q} onChange={setQ} placeholder="Search documents..." />
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Upload className="h-3.5 w-3.5" />Upload<input type="file" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
        </label>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {folders.map((f) => (
          <Card key={f.name} className="cursor-pointer p-4 transition hover:-translate-y-0.5 hover:shadow-md">
            <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl ${f.color}`}><Folder className="h-5 w-5" /></div>
            <div className="text-[12.5px] font-semibold text-slate-800">{f.name}</div>
            <div className="text-[11px] text-slate-400">{f.files.toLocaleString()} files</div>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader title="Recent Files" />
        <Table head={["Name", "Project", "Type", "Size", "Uploaded by", "Date", "Status"]}>
          {list.map((d) => (
            <tr key={d.name}>
              <td><span className="flex items-center gap-2 font-semibold text-slate-800"><File className="h-4 w-4 text-blue-500" />{d.name}</span></td>
              <td>{d.project}</td><td><Badge tone="slate">{d.type}</Badge></td><td>{d.size}</td><td>{d.by}</td><td>{d.date}</td><td><Badge>{d.status}</Badge></td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
