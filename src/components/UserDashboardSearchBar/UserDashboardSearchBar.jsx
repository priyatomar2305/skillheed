import React, { useState, useEffect } from "react";
import { Search, MapPin, SlidersHorizontal, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { postapi } from "@/Api/PostApi";
import { useDebounce } from "../../hooks/Debounce";

export const UserDashboardSearchBar = ({ name = "job", searchtype = "Jobs", onSearchResults }) => {
  // Indian states list
  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];

  // State for search parameters
  const [searchParams, setSearchParams] = useState({
    location: "",
    keyword: ""
  });
  const [searchResults, setSearchResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);
  
  // Set different filter options based on job type
  const isGovernmentJob = searchtype.toLowerCase().includes('government');
  const isPrivateJob = searchtype.toLowerCase().includes('private');
  
  // Function to get initial filter state based on job type
  const getInitialFilterState = () => {
    return {
      fullTime: false,
      partTime: false,
      remote: false,
      recent: false,
      // Government job specific filters
      ...isGovernmentJob && {
        central: false,
        state: false,
        psu: false,
      },
      // Private job specific filters
      ...isPrivateJob && {
        startups: false,
        mnc: false,
        contract: false,
      }
    };
  };
  
  // Initialize filters based on job type
  const [filters, setFilters] = useState(getInitialFilterState());

  // Reset filters and search params when searchtype changes
  useEffect(() => {
    // Reset filters based on new job type
    setFilters(getInitialFilterState());
    setActiveFilters([]);
    
    // Clear search parameters
    setSearchParams({
      location: "",
      keyword: ""
    });
    
    // Clear search results if needed
    setSearchResults(null);
    
  }, [searchtype]); // Dependency on searchtype ensures this runs when job type changes
  
  // Debounce search to prevent excessive API calls
  const debouncedSearchTerm = useDebounce(searchParams, 500);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => ({ ...prev, [name]: value }));
  };

  // Handle location selection
  const handleLocationChange = (value) => {
    setSearchParams(prev => ({ ...prev, location: value }));
  };

  // Handle filter changes
  const handleFilterChange = (filterName) => {
    setFilters(prev => {
      const newFilters = { ...prev, [filterName]: !prev[filterName] };
      
      // Update active filters list
      const activeFiltersList = Object.entries(newFilters)
        .filter(([_, isActive]) => isActive)
        .map(([name]) => name);
      
      setActiveFilters(activeFiltersList);
      return newFilters;
    });
  };

  // Execute search
  const handleSearch = async () => {
    setIsLoading(true);
    try {
      // Build query parameters
      const queryParams = new URLSearchParams();
      if (searchParams.keyword) queryParams.append("search", searchParams.keyword);
      if (searchParams.location) queryParams.append("location", searchParams.location);
      
      // Add filters to query
      Object.entries(filters).forEach(([key, value]) => {
        if (value) queryParams.append(key, "true");
      });
      
      const queryString = queryParams.toString();
      
      // Determine API endpoint based on job type
      let endpoint = 'job/get_all';
      if (isGovernmentJob) {
        endpoint = 'govtjob/get_all';
      } else if (isPrivateJob) {
        endpoint = 'privatejob/get_all';
      }
      
      const data = await postapi(`${endpoint}${queryString ? `?${queryString}` : ""}`);
      
      setSearchResults(data);
      // Pass results up to parent component if callback provided
      if (typeof onSearchResults === "function") {
        onSearchResults(data);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm.keyword || debouncedSearchTerm.location) {
      handleSearch();
    }
  }, [debouncedSearchTerm]);

  return (
    <div className="w-full">
      <div className=" mx-auto bg-white rounded-full p-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch">
          {/* Location Selector */}
          <div className="relative w-full md:w-1/5">
            <Select onValueChange={handleLocationChange} value={searchParams.location || undefined}>
              <SelectTrigger className="w-full h-10 pl-9 border-2">
                <input className="hover:cursor-pointer" placeholder="Select location" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">Around You</SelectItem>
                  {states.map((state) => (
                    <SelectItem key={state} value={state}>{state}</SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          {/* Keyword Search Input */}
          <div className="relative flex-grow">
            <input
              type="text"
              name="keyword"
              placeholder={`Search ${searchtype || "job title, company or keywords"}`}
              className="w-full h-10 pl-9 rounded-md placeholder:text-sm text-sm text-gray-900 border-2"
              value={searchParams.keyword}
              onChange={handleInputChange}
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>

          {/* Actions Buttons */}
          <div className="flex gap-2">
            {/* Filter Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-10 px-4 hover:cursor-pointer">
                  <SlidersHorizontal className="w-3 h-2 mr-2" /> Filter
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Filter {searchtype}</SheetTitle>
                  <SheetDescription>
                    Refine your search with these filters.
                  </SheetDescription>
                </SheetHeader>
                
                <div className="px-4 space-y-6">
                  {/* Common Job Type Filters */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-sm">Job Type</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="fullTime" 
                          checked={filters.fullTime} 
                          onCheckedChange={() => handleFilterChange("fullTime")} 
                        />
                        <Label htmlFor="fullTime">Full-time</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="partTime" 
                          checked={filters.partTime} 
                          onCheckedChange={() => handleFilterChange("partTime")} 
                        />
                        <Label htmlFor="partTime">Part-time</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox 
                          id="remote" 
                          checked={filters.remote} 
                          onCheckedChange={() => handleFilterChange("remote")} 
                        />
                        <Label htmlFor="remote">Remote</Label>
                      </div>
                    </div>
                  </div>
                  
                  {/* Government Job Specific Filters */}
                  {isGovernmentJob && (
                    <div className="space-y-4">
                      <h4 className="font-medium text-sm">Government Sector</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="central" 
                            checked={filters.central} 
                            onCheckedChange={() => handleFilterChange("central")} 
                          />
                          <Label htmlFor="central">Central Government</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="state" 
                            checked={filters.state} 
                            onCheckedChange={() => handleFilterChange("state")} 
                          />
                          <Label htmlFor="state">State Government</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="psu" 
                            checked={filters.psu} 
                            onCheckedChange={() => handleFilterChange("psu")} 
                          />
                          <Label htmlFor="psu">PSU</Label>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Private Job Specific Filters */}
                  {isPrivateJob && (
                    <div className="space-y-4">
                      <h4 className="font-medium text-sm">Company Type</h4>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="startups" 
                            checked={filters.startups} 
                            onCheckedChange={() => handleFilterChange("startups")} 
                          />
                          <Label htmlFor="startups">Startups</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="mnc" 
                            checked={filters.mnc} 
                            onCheckedChange={() => handleFilterChange("mnc")} 
                          />
                          <Label htmlFor="mnc">MNC</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Checkbox 
                            id="contract" 
                            checked={filters.contract} 
                            onCheckedChange={() => handleFilterChange("contract")} 
                          />
                          <Label htmlFor="contract">Contract</Label>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Date Posted - Common Filter */}
                  <div className="space-y-4">
                    <h4 className="font-medium text-sm">Date Posted</h4>
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="recent" 
                        checked={filters.recent} 
                        onCheckedChange={() => handleFilterChange("recent")} 
                      />
                      <Label htmlFor="recent">Last 7 days</Label>
                    </div>
                  </div>
                </div>
                
                <SheetFooter>
                  <Button onClick={handleSearch} className="w-full hover:cursor-pointer">
                    Apply Filters
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            {/* Search Button */}
            <Button className="h-10 px-6 bg-blue-600 hover:bg-blue-700 hover:cursor-pointer" onClick={handleSearch} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Search className="h-4 w-4 mr-2" />
              )}
              Search
            </Button>
          </div>
        </div>

        {/* Active filters display */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {activeFilters.map((filter) => (
              <Badge 
                key={filter} 
                variant="secondary"
                className="px-3 py-1 cursor-pointer"
                onClick={() => handleFilterChange(filter)}
              >
                {filter.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                <span className="ml-1">×</span>
              </Badge>
            ))}
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 text-xs"
              onClick={() => {
                // Reset all filters based on job type
                setFilters(getInitialFilterState());
                setActiveFilters([]);
              }}
            >
              Clear all
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};