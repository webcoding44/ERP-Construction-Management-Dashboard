"use client";

import { useState } from "react";
import { File as FileIcon, Folder, Upload } from "lucide-react";
import { Badge, Btn, Card, CardHeader, PageHeader, SearchBox, Table } from "@/components/ui";
import { useDemoData } from "@/lib/mock-data/provider";
import { selectDocumentFolders, selectDocumentRows } from "@/lib/mock-data/selectors";

export default function DocumentsPage() {
  const { data, addDocuments } = useDemoData();
  const docs = selectDocumentRows(data);
  const folders = selectDocumentFolders(data);
  const [q, setQ] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("All files");
  const [projectId, setProjectId] = useState("PRJ-101");
  const list = docs.filter((d) => (selectedFolder === "All files" || d.folder === selectedFolder) && (d.name + d.project + d.by + d.folder).toLowerCase().includes(q.toLowerCase()));
  const upload = async (files: FileList | null) => {
    if (!files) return;
    const project = data.projects.find((item) => item.id === projectId);
    if (!project) return;
    await addDocuments(Array.from(files).map((file) => ({ name: file.name, size: file.size })), project.id, project.projectManagerId);
  };
  return (
    <>
      <PageHeader title="Documents" subtitle="Drawings, contracts, permits and site records in one place.">
        <SearchBox value={q} onChange={setQ} placeholder="Search documents..." />
        <select aria-label="Upload to project" value={projectId} onChange={(e) => setProjectId(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-600">
          {data.projects.filter((project) => project.status === "Active").map((project) => <option key={project.id} value={project.id}>{project.projectName}</option>)}
        </select>
        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700">
          <Upload className="h-3.5 w-3.5" />Upload<input type="file" multiple className="hidden" onChange={(e) => { void upload(e.target.files); e.currentTarget.value = ""; }} />
        </label>
      </PageHeader>
      <div className="mb-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {folders.map((f) => (
          <Card key={f.name} className={`cursor-pointer p-4 transition hover:-translate-y-0.5 hover:shadow-md ${selectedFolder === f.name ? "ring-2 ring-blue-200" : ""}`}>
            <button type="button" aria-pressed={selectedFolder === f.name} onClick={() => setSelectedFolder(selectedFolder === f.name ? "All files" : f.name)} className="w-full text-left">
            <div className={`mb-3 grid h-10 w-10 place-items-center rounded-xl ${f.color}`}><Folder className="h-5 w-5" /></div>
            <div className="text-[12.5px] font-semibold text-slate-800">{f.name}</div>
            <div className="text-[11px] text-slate-400">{f.files.toLocaleString()} files</div>
            </button>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader title="Recent Files" />
        <Table head={["Name", "Project", "Type", "Size", "Uploaded by", "Date", "Status"]}>
          {list.map((d) => (
            <tr key={d.id}>
              <td><span className="flex items-center gap-2 font-semibold text-slate-800"><FileIcon className="h-4 w-4 text-blue-500" />{d.name}</span></td>
              <td>{d.project}</td><td><Badge tone="slate">{d.type}</Badge></td><td>{d.size}</td><td>{d.by}</td><td>{d.date}</td><td><Badge>{d.status}</Badge></td>
            </tr>
          ))}
        </Table>
      </Card>
    </>
  );
}
