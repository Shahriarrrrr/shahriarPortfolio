import ExpertiseCard from "./ExpertiseCard"
import { useQuery } from "react-query"
import axios from "axios"

const MyExpertise = () => {
  const { isLoading, error, data } = useQuery("expertise", () =>
    axios
      .get("api/expertise")
      .then(({ data }) => data)
      .catch((error) => console.error("Error fetching testimonials:", error)),
  )

  return (
    <section className="py-16 px-4 md:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold bg-white bg-clip-text text-transparent mb-4">
            My Expertise
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Specialized skills and technologies I work with to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {isLoading
            ? [1, 2, 3, 4, 5, 6].map((index) => (
                <div key={index} className="animate-pulse">
                  <div className="rounded-xl bg-slate-800/50 border border-slate-700/30 p-6 space-y-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-slate-700 rounded-lg"></div>
                      <div className="h-6 bg-slate-700 rounded w-3/4"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 bg-slate-700 rounded w-full"></div>
                      <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                      <div className="h-4 bg-slate-700 rounded w-4/6"></div>
                    </div>
                  </div>
                </div>
              ))
            : data?.map((expertiseData, key) => <ExpertiseCard key={key} data={expertiseData} />)}
        </div>
      </div>
    </section>
  )
}

export default MyExpertise
