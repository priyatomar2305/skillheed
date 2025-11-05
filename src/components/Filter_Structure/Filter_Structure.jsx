import React, { lazy, Suspense, memo } from 'react';

// List Cards (Left Side)
const Filter_list_competition_card = lazy(() => import('./Filter_List_card/Filter_list_competition_card'));
const Filter_list_course_card = lazy(() => import('./Filter_List_card/Filter_list_course_card'));
const Filter_list_job_card = lazy(() => import('./Filter_List_card/Filter_list_job_card'));
const Filter_list_practice_card = lazy(() => import('./Filter_List_card/Filter_list_practice_card'));

// Preview Cards (Right Side)
const Filter_competition_card = lazy(() => import('./Filter_desc_card/Filter_compition_card'));
const Filter_course_Card = lazy(() => import('./Filter_desc_card/Filter_course_Card'));
const Filter_job_Card = lazy(() => import('./Filter_desc_card/Filter_job_Card'));
const Filter_practice_Card = lazy(() => import('./Filter_desc_card/Filter_practice_Card'));

// Component Mapping
const COMPONENT_MAP = {
  job: { preview: memo(Filter_job_Card), list: memo(Filter_list_job_card) },
  course: { preview: memo(Filter_course_Card), list: memo(Filter_list_course_card) },
  competition: { preview: memo(Filter_competition_card), list: memo(Filter_list_competition_card) },
  practice: { preview: memo(Filter_practice_Card), list: memo(Filter_list_practice_card) },
};

// Memoized Filter Component
const Filter_Structure = memo(({ selectedFilter, data, selectedData, handleclick }) => {







  // Get the correct components based on the selected filter
  const ListComponent = COMPONENT_MAP[selectedFilter]?.list;
  const PreviewComponent = COMPONENT_MAP[selectedFilter]?.preview;

  return (
    <div className="w-full bg-gray-100 h-[calc(100vh-148px)] flex px-[1rem] md:px-[4rem] pt-[.5rem]">

      <div className="w-full md:w-1/3 bg-transparent p-2 border-r overflow-auto">
        <Suspense fallback={<p>Loading List...</p>}>
          {ListComponent ? <ListComponent data={data} handleclick={handleclick} /> : <p>No List Available</p>}
        </Suspense>
      </div>


      <div className="hidden md:block w-2/3 p-2 bg-transparent shadow-md overflow-auto">
        <Suspense fallback={<p>Loading Preview...</p>}>
          {PreviewComponent ? <PreviewComponent selectedData={selectedData} /> : <p>No Preview Available</p>}
        </Suspense>
      </div>


      {selectedData && (
        <div className="fixed md:hidden bottom-0 left-0 w-full max-h-[80%] bg-white shadow-xl border-t z-50 rounded-t-xl overflow-y-auto transition-transform duration-300">
          <div className="p-4">

            <Suspense fallback={<p>Loading Preview...</p>}>
              {PreviewComponent ? <PreviewComponent selectedData={selectedData} /> : <p>No Preview Available</p>}
            </Suspense>
          </div>
        </div>
      )}
    </div>
  );
});

export default Filter_Structure;
