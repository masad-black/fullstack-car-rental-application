"use client";

import { useState, type FormEvent } from "react";

type SearchStatus = "idle" | "missing-city" | "not-available";

const statusMessages: Record<SearchStatus, string> = {
  idle: "",
  "missing-city": "Enter a city to search.",
  "not-available": "Search by city isn't available yet. Browse the cars above in the meantime.",
};

export function CitySearchForm() {
  const [city, setCity] = useState("");
  const [status, setStatus] = useState<SearchStatus>("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // No search API exists yet. Once it does, send the trimmed city here.
    setStatus(city.trim() ? "not-available" : "missing-city");
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="mt-[37px]">
      <div className="flex h-[60px] w-full max-w-[464px] items-center gap-3 rounded-[20px] bg-white pr-2.5 pl-[25px]">
        <label htmlFor="city-search" className="sr-only">
          City
        </label>
        <input
          id="city-search"
          type="text"
          autoComplete="address-level2"
          placeholder="City"
          value={city}
          onChange={(event) => {
            setCity(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          aria-describedby="city-search-status"
          className="min-w-0 flex-1 bg-transparent font-inter text-base font-semibold text-black placeholder:text-placeholder focus:outline-none"
        />
        <button
          type="submit"
          className="flex h-10 shrink-0 items-center justify-center rounded-xl bg-accent px-7 font-inter text-base font-semibold text-white hover:brightness-95"
        >
          Search
        </button>
      </div>
      <p id="city-search-status" role="status" className="mt-3 text-sm text-white empty:hidden">
        {statusMessages[status]}
      </p>
    </form>
  );
}
