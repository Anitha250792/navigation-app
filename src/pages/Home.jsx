export default function Home() {
  return (
    <section className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent mb-4">
        Welcome to the Navigation App
      </h1>
      <p className="text-gray-600 mb-8">
        Built with <strong>React Router</strong> + <strong>Tailwind CSS</strong>.
      </p>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">✨ Modern Design</h2>
          <p className="text-gray-600">
            Clean, responsive, and polished UI using Tailwind CSS.
          </p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">📱 Fully Responsive</h2>
          <p className="text-gray-600">
            Works seamlessly on desktop and mobile with smooth navigation.
          </p>
        </div>
      </div>
    </section>
  );
}
