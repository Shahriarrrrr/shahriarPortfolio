import Edu_Card from "../components/Background/Edu_Card"
import Exp_Card from "../components/Background/Exp_Card"
import BannerLayout from "../components/Common/BannerLayout"
import Footer from "../components/Footer"
import { useQuery } from "react-query"
import axios from "axios"
import ParagraphSkeleton from "../components/Common/ParagraphSkeleton"

function Background() {
  const { isLoading, error, data } = useQuery("background", () =>
    axios
      .get("api/background")
      .then(({ data }) => data)
      .catch((error) => console.error("Error fetching testimonials:", error)),
  )

  return (
    <BannerLayout>
      <div className="relative overflow-hidden min-h-screen">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"></div>
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-slate-900/20"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="text-center mb-24">
            <h1 className="text-6xl md:text-7xl font-black text-white mb-6 tracking-tight text-balance">My Journey</h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto text-pretty leading-relaxed">
              A tree-like progression through my educational foundation and professional growth
            </p>
          </div>

          <div className="relative">
            {/* Main trunk line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-emerald-400 via-cyan-400 to-purple-400 transform -translate-x-1/2 opacity-60"></div>

            {/* Root circle */}
            <div className="absolute left-1/2 top-0 w-6 h-6 bg-emerald-400 rounded-full transform -translate-x-1/2 -translate-y-3 shadow-lg shadow-emerald-400/50"></div>

            <div className="space-y-16">
              {/* Education Branch */}
              <div className="relative">
                {/* Branch connector */}
                <div className="absolute left-1/2 top-8 w-32 h-0.5 bg-gradient-to-r from-emerald-400 to-transparent transform -translate-x-1/2"></div>
                <div className="absolute left-1/2 top-8 w-4 h-4 bg-emerald-400 rounded-full transform -translate-x-1/2 -translate-y-2 shadow-lg shadow-emerald-400/50"></div>

                <div className="flex flex-col lg:flex-row items-start gap-8">
                  <div className="lg:w-1/2 lg:pr-16">
                    <div className="flex items-center gap-4 mb-12">
                      <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-400/40 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Education</h2>
                    </div>

                    {isLoading ? (
                      <div className="space-y-8">
                        {[1, 2, 3].map((index) => (
                          <div
                            key={index}
                            className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/30"
                          >
                            <ParagraphSkeleton className="h-40 w-full" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-8">
                        {data &&
                          data[0]?.eduCards?.map((data, key) => (
                            <div key={key} className="group relative">
                              {/* Connecting line to main trunk */}
                              <div className="absolute -right-8 top-1/2 w-8 h-0.5 bg-gradient-to-r from-emerald-400/60 to-transparent transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                              <div className="transform transition-all duration-500 hover:scale-105 hover:translate-x-2">
                                <Edu_Card data={data} />
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Transition Branch */}
              <div className="relative flex justify-center">
                <div className="absolute left-1/2 top-0 w-0.5 h-16 bg-gradient-to-b from-emerald-400 to-cyan-400 transform -translate-x-1/2"></div>
                <div className="absolute left-1/2 top-8 w-8 h-8 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-4 shadow-lg shadow-cyan-400/50 animate-pulse"></div>
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-full px-8 py-4 border border-slate-600/50 mt-12">
                  <span className="text-slate-300 font-semibold text-lg">Growth & Application</span>
                </div>
              </div>

              {/* Experience Branch */}
              <div className="relative">
                {/* Branch connector */}
                <div className="absolute left-1/2 top-8 w-32 h-0.5 bg-gradient-to-l from-cyan-400 to-transparent transform -translate-x-1/2"></div>
                <div className="absolute left-1/2 top-8 w-4 h-4 bg-cyan-400 rounded-full transform -translate-x-1/2 -translate-y-2 shadow-lg shadow-cyan-400/50"></div>

                <div className="flex flex-col lg:flex-row items-start gap-8">
                  <div className="lg:w-1/2 lg:ml-auto lg:pl-16">
                    <div className="flex items-center gap-4 mb-12 lg:flex-row-reverse">
                      <div className="w-16 h-16 bg-cyan-500/20 border-2 border-cyan-400/40 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H8a2 2 0 01-2-2V8a2 2 0 012-2V6"
                          />
                        </svg>
                      </div>
                      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">Experience</h2>
                    </div>

                    {isLoading ? (
                      <div className="space-y-8">
                        {[1, 2, 3].map((index) => (
                          <div
                            key={index}
                            className="bg-slate-800/30 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/30"
                          >
                            <ParagraphSkeleton className="h-40 w-full" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="space-y-8">
                        {data &&
                          data[1]?.expCards?.map((data, key) => (
                            <div key={key} className="group relative">
                              {/* Connecting line to main trunk */}
                              <div className="absolute -left-8 top-1/2 w-8 h-0.5 bg-gradient-to-l from-cyan-400/60 to-transparent transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                              <div className="transform transition-all duration-500 hover:scale-105 hover:-translate-x-2">
                                <Exp_Card data={data} />
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Tree crown */}
              <div className="relative flex justify-center pt-16">
                <div className="absolute left-1/2 top-0 w-0.5 h-8 bg-gradient-to-b from-cyan-400 to-purple-400 transform -translate-x-1/2"></div>
                <div className="absolute left-1/2 top-8 w-6 h-6 bg-purple-400 rounded-full transform -translate-x-1/2 -translate-y-3 shadow-lg shadow-purple-400/50"></div>
                <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl px-12 py-6 border border-purple-400/30 mt-8">
                  <span className="text-white font-bold text-xl">Continuous Growth</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </BannerLayout>
  )
}

export default Background
