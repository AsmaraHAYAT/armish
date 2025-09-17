const Home = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-16">
      <img
        src="img.jpg"
        alt="img.jpg"
        className="w-64 max-w-3xl rounded-xl shadow-md"
      />
      <h1 className="text-4xl font-bold mt-8">Welcome to My Simple Site</h1>
      <p className="mt-4 text-lg text-gray-600">This is the home page built with Next.js 15 + TailwindCSS.</p>
    </section>
  )
}

export default Home
