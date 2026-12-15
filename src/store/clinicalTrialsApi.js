import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const clinicalTrialsApi = createApi({
  reducerPath: "clinicalTrialsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://clinicaltrials.gov/api/v2/",
  }),
  endpoints: (builder) => ({
    getStudies: builder.query({
      query: () => ({
        url: "studies",
        params: { pageSize: 100, "query.intr": "drug" },
      }),
      transformResponse: (response) => response.studies ?? [],
    }),
    getStudyById: builder.query({
      query: (nctId) => `studies/${encodeURIComponent(nctId)}`,
    }),
  }),
});

export const { useGetStudiesQuery, useGetStudyByIdQuery } = clinicalTrialsApi;
