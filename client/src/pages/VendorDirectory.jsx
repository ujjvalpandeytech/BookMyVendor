
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  ArrowRight,
  ArrowUpDown,
  RefreshCw,
} from "lucide-react";

import api from "../services/axios";
import VendorCard from "../components/vendors/VendorCard";

export default function VendorDirectory() {
  const [vendors, setVendors] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [cityInput, setCityInput] = useState("Rewa");
  const [city, setCity] = useState("Rewa");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("name");

  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 12,
    total: 0,
    pages: 0,
  });

  // Fetch categories from backend
  useEffect(() => {
    const controller = new AbortController();

    async function fetchCategories() {
      try {
        const response = await api.get("/categories", {
          signal: controller.signal,
        });

        setCategories(response.data.data.categories || []);
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          console.error("Category loading failed:", err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCategoryLoading(false);
        }
      }
    }

    fetchCategories();

    return () => controller.abort();
  }, []);

  // Fetch vendors from backend
  useEffect(() => {
    const controller = new AbortController();

    async function fetchVendors() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/vendors", {
          params: {
            page,
            limit: 12,
            city: city.trim(),
          },
          signal: controller.signal,
        });

        const result = response.data.data;

        setVendors(result.vendors || []);
        setPagination(
          result.pagination || {
            page: 1,
            limit: 12,
            total: 0,
            pages: 0,
          }
        );
      } catch (err) {
        if (err.code !== "ERR_CANCELED") {
          setError(
            err.response?.data?.message ||
              "Unable to load vendors. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchVendors();

    return () => controller.abort();
  }, [page, city]);

  // Apply local search, category filter and sorting
  const filteredVendors = useMemo(() => {
    let result = [...vendors];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((vendor) => {
        const serviceNames = (vendor.services || [])
          .map((service) => service.name || service.title || "")
          .join(" ");

        const searchableText = [
          vendor.businessName,
          vendor.name,
          vendor.description,
          vendor.bio,
          vendor.category?.name,
          vendor.categoryName,
          serviceNames,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      });
    }

    if (category !== "all") {
      const selectedCategory = categories.find(
        (item) => item._id === category
      );

      const selectedName = selectedCategory?.name?.toLowerCase();
      const selectedSlug = selectedCategory?.slug?.toLowerCase();

      result = result.filter((vendor) => {
        const vendorCategory = vendor.category;

        const categoryName =
          typeof vendorCategory === "object"
            ? vendorCategory?.name
            : vendorCategory;

        const categoryId =
          typeof vendorCategory === "object"
            ? vendorCategory?._id
            : vendor.categoryId;

        const vendorServices = vendor.services || [];

        const directMatch =
          categoryId === category ||
          categoryName?.toLowerCase() === selectedName ||
          vendor.categoryName?.toLowerCase() === selectedName ||
          vendor.categorySlug?.toLowerCase() === selectedSlug;

        const serviceMatch = vendorServices.some((service) => {
          const serviceCategory =
            typeof service.category === "object"
              ? service.category?.name
              : service.category;

          const serviceCategoryId =
            typeof service.category === "object"
              ? service.category?._id
              : service.categoryId;

          return (
            serviceCategoryId === category ||
            serviceCategory?.toLowerCase() === selectedName
          );
        });

        return directMatch || serviceMatch;
      });
    }

    result.sort((a, b) => {
      const nameA = (
        a.businessName || a.name || ""
      ).toLowerCase();

      const nameB = (
        b.businessName || b.name || ""
      ).toLowerCase();

      return sort === "name"
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });

    return result;
  }, [vendors, search, category, categories, sort]);

  function handleCitySearch(event) {
    event.preventDefault();

    const nextCity = cityInput.trim();

    if (!nextCity) return;

    setPage(1);
    setCity(nextCity);
  }

  function clearFilters() {
    setSearch("");
    setCategory("all");
    setSort("name");
    setCityInput("Rewa");
    setCity("Rewa");
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-[#F5F1E8]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#294B40] py-20 text-white md:py-28">
        <div className="page-container relative z-10">
          <span className="eyebrow !text-[#E7D8BA]">
            Local professionals, trusted services
          </span>

          <h1 className="font-editorial mt-6 max-w-3xl text-5xl leading-tight md:text-7xl">
            Meet the people
            <br />
            <span className="text-[#C6A36A]">
              behind the service.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 md:text-base">
            Discover local professionals, explore their services
            and find the right person for your needs.
          </p>

          <div className="mt-9 flex items-center gap-2 text-sm text-white/75">
            <MapPin size={17} className="text-[#C6A36A]" />
            {city}, Madhya Pradesh
          </div>
        </div>

        <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-20 -right-8 h-72 w-72 rounded-full border border-white/10" />
      </section>

      {/* Directory */}
      <section className="editorial-section">
        <div className="page-container">

          <div className="mb-10">
            <span className="eyebrow">
              Find your professional
            </span>

            <h2 className="editorial-heading mt-4 text-4xl md:text-5xl">
              Local service providers
            </h2>

            <p className="mt-3 text-sm text-[#788078]">
              {pagination.total} professionals listed in {city}
            </p>
          </div>

          {/* Search and city */}
          <div className="mb-5 grid gap-4 md:grid-cols-2">

            <div className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#788078]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search vendors or services..."
                className="editorial-input pl-12"
              />
            </div>

            <form
              onSubmit={handleCitySearch}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <MapPin
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#788078]"
                />

                <input
                  value={cityInput}
                  onChange={(event) =>
                    setCityInput(event.target.value)
                  }
                  placeholder="Enter city"
                  className="editorial-input pl-12"
                />
              </div>

              <button type="submit" className="btn-editorial">
                Search
              </button>
            </form>
          </div>

          {/* Category and sorting */}
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCategory("all")}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                  category === "all"
                    ? "border-[#3F6B5B] bg-[#3F6B5B] text-white"
                    : "border-[#DCDDD5] bg-white text-[#294B40] hover:border-[#3F6B5B]"
                }`}
              >
                All services
              </button>

              {categories.map((item) => (
                <button
                  key={item._id}
                  onClick={() => setCategory(item._id)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                    category === item._id
                      ? "border-[#3F6B5B] bg-[#3F6B5B] text-white"
                      : "border-[#DCDDD5] bg-white text-[#294B40] hover:border-[#3F6B5B]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <ArrowUpDown size={16} className="text-[#788078]" />

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="editorial-input min-w-[150px]"
              >
                <option value="name">Name: A to Z</option>
                <option value="reverse">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Vendor results */}
          {loading || categoryLoading ? (
            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="animate-pulse overflow-hidden bg-white"
                >
                  <div className="h-60 bg-[#EAE4D7]" />
                  <div className="space-y-4 p-5">
                    <div className="h-3 w-24 bg-[#EAE4D7]" />
                    <div className="h-6 w-3/4 bg-[#EAE4D7]" />
                    <div className="h-3 w-1/2 bg-[#EAE4D7]" />
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="border border-red-200 bg-white p-10 text-center">
              <p className="text-red-600">{error}</p>

              <button
                onClick={() => setPage((current) => current)}
                className="btn-editorial mt-5"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          ) : filteredVendors.length > 0 ? (
            <>
              <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {filteredVendors.map((vendor) => (
                  <VendorCard
                    key={vendor._id || vendor.id}
                    vendor={vendor}
                  />
                ))}
              </div>

              {pagination.pages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-4">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                    className="btn-outline disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="text-sm text-[#788078]">
                    Page {page} of {pagination.pages}
                  </span>

                  <button
                    disabled={page >= pagination.pages}
                    onClick={() => setPage((current) => current + 1)}
                    className="btn-editorial disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="border border-[#E5E2D9] bg-white px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#E5EEE8] text-[#3F6B5B]">
                <MapPin size={27} />
              </div>

              <h3 className="font-editorial mt-6 text-3xl text-[#294B40]">
                {vendors.length === 0
                  ? "Our local directory is growing."
                  : "No matching professionals found."}
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#788078]">
                {vendors.length === 0
                  ? `We're preparing local professionals in ${city}. Please check back soon.`
                  : "Try a different search or category."}
              </p>

              <button
                onClick={clearFilters}
                className="btn-outline mt-7"
              >
                Clear filters
                <ArrowRight size={16} />
              </button>
            </div>
          )}

        </div>
      </section>
    </main>
  );
}
