import { useState } from 'react'
import { useQuery } from 'react-query'
import BannerLayout from '../components/Common/BannerLayout'
import Footer from '../components/Footer'
import PortfolioCard from '../components/Portfolio/PortfolioCard'
import axios from 'axios'
import { Skeleton } from 'antd'
import ImageAndParagraphSkeleton from '../components/Common/ImageAndParagraphSkeleton'

const Portfolio = () => {
  const { isLoading, error, data } = useQuery('portfolio', () =>
    axios
      .get('api/portfolio')
      .then(({ data }) => data)
      .catch(error => console.error('Error fetching portfolio:', error))
  )

  const [visibleCount, setVisibleCount] = useState(6)

  const handleToggle = () => {
    setVisibleCount(prev => (prev === 4 ? data.length : 4))
  }

  return (
    <BannerLayout>
      <div className='grid justify items-center grid-flow-row md:grid-cols-2 grid-rows-auto gap-4 px-8 my-6'>
        {isLoading
          ? [1, 2, 3, 4].map((_, index) => (
              <ImageAndParagraphSkeleton
                key={index}
                className='w-full object-cover'
              />
            ))
          : data
              ?.slice(0, visibleCount)
              .map((item, key) => <PortfolioCard key={key} data={item} />)}
      </div>

      {!isLoading && data?.length > 6 && (
        <div className='flex justify-center my-6'>
          <button
            onClick={handleToggle}
            className='px-6 py-2 text-white bg-green-600 rounded hover:bg-green-700 transition duration-200'
          >
            {visibleCount === 6 ? 'See More' : 'See Less'}
          </button>
        </div>
      )}

      <Footer />
    </BannerLayout>
  )
}

export default Portfolio
