"use client";

import { Database, Server, Building2, UserCheck, Calendar } from "lucide-react";

export default function ErpStatusBar({ currentUser }) {
  return (
    <footer className="flex h-7 shrink-0 items-center justify-between overflow-x-auto border-t border-slate-800 bg-[#111827] px-4 text-[10.5px] text-slate-400">
      <div className="flex items-center gap-3 whitespace-nowrap">
        <span className="flex items-center gap-1.5 font-semibold text-slate-200">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf]" />
          Elite Erp Limited
        </span>
        <span className="text-slate-700">|</span>
        <span className="flex items-center gap-1">
          <UserCheck className="h-3 w-3 text-slate-500" />
          User Logged: <strong className="font-medium text-slate-200">{currentUser.login}</strong>
        </span>
        <span className="text-slate-700">|</span>
        <span>
          User Name: <strong className="font-medium text-slate-200">{currentUser.shortName}</strong>
        </span>
        <span className="text-slate-700">|</span>
        <span className="flex items-center gap-1">
          <Building2 className="h-3 w-3 text-slate-500" />
          Branch: <strong className="font-medium text-slate-200">{currentUser.branch}</strong>
          <span className="text-slate-500">({currentUser.branchType})</span>
        </span>
        <span className="hidden text-slate-700 xl:inline">|</span>
        <span className="hidden xl:inline">
          User Group: <strong className="font-medium text-slate-200">{currentUser.group}</strong>
        </span>
        <span className="hidden text-slate-700 2xl:inline">|</span>
        <span className="hidden font-mono 2xl:inline">
          Host: <strong className="font-medium text-slate-300">{currentUser.computer}</strong>
        </span>
      </div>

      <div className="ml-4 flex items-center gap-3 whitespace-nowrap font-mono">
        <span className="flex items-center gap-1">
          <Calendar className="h-3 w-3 text-slate-500" />
          FY: <strong className="font-medium text-slate-200">{currentUser.financialYear}</strong>
        </span>
        <span className="text-slate-700">|</span>
        <span className="hidden items-center gap-1 sm:flex">
          <Server className="h-3 w-3 text-slate-500" />
          Server: <strong className="font-medium text-slate-200">{currentUser.dbServer}</strong>
        </span>
        <span className="hidden text-slate-700 sm:inline">|</span>
        <span className="flex items-center gap-1">
          <Database className="h-3 w-3 text-[#2dd4bf]" />
          DB: <strong className="font-medium text-[#5eead4]">{currentUser.dbName}</strong>
        </span>
      </div>
    </footer>
  );
}
