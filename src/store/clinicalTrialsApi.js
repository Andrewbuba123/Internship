import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const STUDIES_PAGE_SIZE = 500;
const STUDY_LIST_FIELDS = [
  "NCTId",
  "BriefTitle",
  "OverallStatus",
  "StartDate",
  "CompletionDate",
  "LeadSponsorName",
  "Phase",
  "EnrollmentCount",
  "InterventionName",
].join(",");

export const clinicalTrialsApi = createApi({
  reducerPath: "clinicalTrialsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://clinicaltrials.gov/api/v2/",
  }),
  endpoints: (builder) => ({
    getStudies: builder.query({
      query: () => ({
        url: "studies",
        params: {
          pageSize: STUDIES_PAGE_SIZE,
          "query.intr": "drug",
          fields: STUDY_LIST_FIELDS,
        },
      }),
      transformResponse: (response) => response.studies ?? [],
    }),
    getStudyById: builder.query({
      query: (nctId) => `studies/${encodeURIComponent(nctId)}`,
    }),
  }),
});

export const { useGetStudiesQuery, useGetStudyByIdQuery } = clinicalTrialsApi;
