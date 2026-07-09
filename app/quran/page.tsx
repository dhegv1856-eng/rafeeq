"use client";

import { useState } from "react";

import SearchBar from "@/components/quran/SearchBar";
import LastRead from "@/components/quran/LastRead";

import Filter from "@/components/quran/Filter";
import SurahList from "@/components/quran/SurahList";
import BottomActions from "@/components/quran/BottomActions";

export default function QuranPage() {
  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState<
    "all" | "مكية" | "مدنية"
  >("all");

  return (
    <main className="min-h-screen bg-[#F7F6F2]">

      <div className="mx-auto max-w-7xl space-y-8 px-5 py-10">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <LastRead />

        

        <Filter
          value={filter}
          onChange={setFilter}
        />

        <SurahList
          search={search}
          filter={filter}
        />

        <BottomActions />

      </div>

    </main>
  );
}