import React from 'react'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Mike",
      role: "Btech student",
      feedback: "StudySync changed how I collaborate with my classmates. Task planning and progress tracking are now effortless!",
      image:"https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
    },
    {
      name: "Jane",
      role: "BArch student",
      feedback: "The real-time communication and shared notes feature helped our study group stay in sync during exams.",
      image:"https://img.freepik.com/premium-photo/headshot-photos-indian-women-dynamic-professions-occassions-indian-girl_978786-295.jpg?w=900"
    },
    {
      name: "Max",
      role: "BCA student",
      feedback: "I love the achievement system! It keeps me motivated and helps me maintain consistent study habits.",
      image:"https://www.lensmen.ie/wp-content/uploads/2015/02/Profile-Portrait-Photographer-in-Dublin-Ireland..jpg"
    }

  ]
  return (
    <>
      <section className='text-center py-10 px-4 md:px-10 mt-20'>
        <h2 className='text-3xl md:text-4xl font-semibold mb-16'>See What Our Users Say</h2>
        <div className='grid grid-cols-1  md:grid-cols-3 gap-10'>
          {testimonials.map((t, i) => (
            <div key={i} className='bg-amber-950 text-white text-xl rounded-2xl p-6 shadow-sm hover:shadow-black transition max-w-md mx-auto'>
              <p className='italic mb-4 text-gray-300 text-base md:text-lg'>{t.feedback}</p>

          <div className='flex items-center gap-5 justify-center'>
            <img src={t.image} alt="" className='rounded-full' style={{width:"50px",height:"50px"}}/>
               <div>
                  <p className='font-semibold text-gray-200'>{t.name}</p>
                  <p className='text-sm'>{t.role}</p>
               </div>
          </div>
            </div>
          ))
          }
        </div>
      </section>
    </>
  )
}

export default Testimonials