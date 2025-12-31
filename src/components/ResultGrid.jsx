import React, { useEffect } from "react";
import { fetchGIF, fetchPhotos, fetchVideos } from "../api/mediaAPi";
import {
  setLoading,
  setResults,
  setError,
} from "../redux/features/searchSlice";
import { useSelector, useDispatch } from "react-redux";
import ResultCard from './ResultCard'

const ResultGrid = () => {
  const { query, loading, result, error, activeTab } = useSelector(
    (store) => store.search
  );

  const dispatch = useDispatch();

  useEffect(() => {
    // Do not fetch if query is empty
    if (!query) return;

    const getData = async () => {
      try {
        dispatch(setLoading());

        let data = [];

        if (activeTab === "photos") {
          const response = await fetchPhotos(query);
          data = response.results.map((item) => ({
            id: item.id,
            type: "photo",
            title: item.alt_description || "photo",
            thumbnail: item.urls.small,
            src: item.urls.full,
            url:item.links.html
          }));

        } else if (activeTab === "videos") {
          const response = await fetchVideos(query);
          data = response.videos.map((item) => ({
            id: item.id,
            type: "video",
            title: item.user?.name || "video",
            thumbnail: item.image,
            src: item.video_files?.[0]?.link,
            url:item.url
          }));

        } else if (activeTab === "gif") {
          const response = await fetchGIF(query);
          data = response.data.results.map((item) => ({
            id: item.id,
            type: "gif",
            title: item.title || "GIF",
            thumbnail: item.media_formats?.tinygif?.url,
            src: item.media_formats?.gif?.url,
            url:item.url
          }));
        }

        dispatch(setResults(data));
      } catch (err) {
        dispatch(
          setError(
            err.response?.data?.message ||
            err.message ||
            "Something went wrong"
          )
        );
      }
    };

    getData();
  }, [query, activeTab, dispatch]);

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>{error}</h1>;

  return (
    <div>
      {result.length === 0 ? (
        <h2>No results found</h2>
      ) : (
        <>
        <h2>Results loaded: {result.length}</h2>
        <div className="flex justify-center w-full flex-wrap gap-6 overflow-auto px-10 ">
          {
            result.map((item,idx)=>(
              <div key={idx}>

                <ResultCard item={item} />
              </div>
            ))
          }
        </div>
          </>
      )}
    </div>
  );
};

export default ResultGrid;
